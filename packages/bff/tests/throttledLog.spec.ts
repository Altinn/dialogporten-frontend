import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const log = vi.hoisted(() => ({ error: vi.fn(), warn: vi.fn(), debug: vi.fn() }));
vi.mock('@altinn/dialogporten-node-logger', () => ({ logger: log }));

import { logThrottled } from '../src/throttledLog.ts';

beforeEach(() => {
  vi.useFakeTimers();
  vi.clearAllMocks();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('logThrottled', () => {
  it('logs a repeated error once per interval and reports how many were suppressed', () => {
    const err = new Error('connect ECONNREFUSED');
    logThrottled('error', 'a', err, 'Redis error');
    logThrottled('error', 'a', err, 'Redis error');
    logThrottled('error', 'a', err, 'Redis error');
    expect(log.error).toHaveBeenCalledTimes(1);
    expect(log.debug).toHaveBeenCalledTimes(2);

    vi.advanceTimersByTime(60_000);
    logThrottled('error', 'a', err, 'Redis error');
    expect(log.error).toHaveBeenCalledTimes(2);
    expect(log.error).toHaveBeenLastCalledWith(err, 'Redis error (2 similar suppressed)');
  });

  it('does not let one error hide another', () => {
    logThrottled('error', 'ECONNREFUSED', new Error('refused'), 'Redis error');
    logThrottled('error', 'WRONGPASS', new Error('wrong'), 'Redis error');
    expect(log.error).toHaveBeenCalledTimes(2);
  });

  it('logs at the requested level', () => {
    logThrottled('warn', 'k', new Error('x'), 'careful');
    expect(log.warn).toHaveBeenCalledTimes(1);
  });
});
