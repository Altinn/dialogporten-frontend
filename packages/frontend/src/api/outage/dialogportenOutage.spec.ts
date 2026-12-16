import { ClientError } from 'graphql-request';
import { describe, expect, it } from 'vitest';
import {
  getDialogportenOutage,
  getPartiesOutage,
  getRecoveryCheckDelay,
  parseRetryAfter,
} from './dialogportenOutage.ts';

const clientError = (...extensions: (Record<string, unknown> | undefined)[]) =>
  new ClientError(
    {
      status: 200,
      headers: new Headers(),
      errors: extensions.map((extension) => ({ message: 'Upstream GraphQL request failed', extensions: extension })),
    } as unknown as ConstructorParameters<typeof ClientError>[0],
    { query: 'query parties { parties { party } }' },
  );

describe('getDialogportenOutage', () => {
  it('treats the Dialogporten-Maintenance header as maintenance', () => {
    const error = clientError({ dialogporten: { status: 503, retryAfter: '300', maintenance: 'true' } });
    expect(getDialogportenOutage(error)).toEqual({ kind: 'maintenance', retryAfter: '300' });
  });

  it('treats a 503 without the header as a general outage', () => {
    const error = clientError({ dialogporten: { status: 503, retryAfter: '300' } });
    expect(getDialogportenOutage(error)).toEqual({ kind: 'error', retryAfter: '300' });
  });

  it('treats a header value other than true as a general outage', () => {
    const error = clientError({ dialogporten: { status: 503, maintenance: 'false' } });
    expect(getDialogportenOutage(error)).toEqual({ kind: 'error', retryAfter: undefined });
  });

  it('goes by the header, not the status', () => {
    const error = clientError({ dialogporten: { status: 500, maintenance: 'true' } });
    expect(getDialogportenOutage(error)).toEqual({ kind: 'maintenance', retryAfter: undefined });
  });

  it('prefers the maintenance details when several fields fail', () => {
    const error = clientError(
      { dialogporten: { status: 503 } },
      { dialogporten: { status: 503, retryAfter: '300', maintenance: 'true' } },
    );
    expect(getDialogportenOutage(error)).toEqual({ kind: 'maintenance', retryAfter: '300' });
  });

  it.each([
    ['another Dialogporten status', clientError({ dialogporten: { status: 500 } })],
    ['a GraphQL error without Dialogporten details', clientError({ code: 'DIALOG_ACCESS_CHECK_UNAVAILABLE' })],
    ['a network error', new TypeError('Failed to fetch')],
  ])('ignores %s', (_, error) => {
    expect(getDialogportenOutage(error)).toBeUndefined();
  });
});

describe('getPartiesOutage', () => {
  it('falls back to a general outage when parties fails without a Dialogporten signal', () => {
    expect(getPartiesOutage(new TypeError('Failed to fetch'))).toEqual({ kind: 'error' });
    expect(getPartiesOutage(clientError({ dialogporten: { status: 500 } }))).toEqual({ kind: 'error' });
  });

  it('keeps maintenance when parties fails with the maintenance header', () => {
    const error = clientError({ dialogporten: { status: 503, retryAfter: '300', maintenance: 'true' } });
    expect(getPartiesOutage(error)).toEqual({ kind: 'maintenance', retryAfter: '300' });
  });
});

describe('parseRetryAfter', () => {
  const now = Date.parse('2026-12-14T12:00:00Z');

  it('reads delta-seconds', () => {
    expect(parseRetryAfter('300', now)).toBe(300_000);
    expect(parseRetryAfter(' 0 ', now)).toBe(0);
  });

  it('reads an HTTP date', () => {
    expect(parseRetryAfter('Mon, 14 Dec 2026 12:02:00 GMT', now)).toBe(120_000);
    expect(parseRetryAfter('Mon, 14 Dec 2026 11:00:00 GMT', now)).toBe(0);
  });

  it.each([undefined, '', 'soon', '-5', '1.5'])('ignores %j', (value) => {
    expect(parseRetryAfter(value, now)).toBeUndefined();
  });
});

describe('getRecoveryCheckDelay', () => {
  it('waits at least Retry-After and adds up to 10% jitter, capped at 30 seconds', () => {
    const outage = { kind: 'maintenance' as const, retryAfter: '300' };
    expect(getRecoveryCheckDelay(outage, 0, () => 0)).toBe(300_000);
    expect(getRecoveryCheckDelay(outage, 0, () => 1)).toBe(330_000);
    expect(getRecoveryCheckDelay({ kind: 'error', retryAfter: '3600' }, 0, () => 1)).toBe(3_630_000);
  });

  it('adds at least a second of jitter range to a short Retry-After', () => {
    expect(getRecoveryCheckDelay({ kind: 'error', retryAfter: '1' }, 4, () => 1)).toBe(2000);
  });

  it('uses capped exponential backoff with jitter without a usable Retry-After', () => {
    const outage = { kind: 'error' as const, retryAfter: 'soon' };
    expect(getRecoveryCheckDelay(outage, 0, () => 0)).toBe(2500);
    expect(getRecoveryCheckDelay(outage, 0, () => 1)).toBe(5000);
    expect(getRecoveryCheckDelay(outage, 2, () => 1)).toBe(20_000);
    expect(getRecoveryCheckDelay(outage, 20, () => 0)).toBe(150_000);
    expect(getRecoveryCheckDelay(outage, 20, () => 1)).toBe(300_000);
  });
});
