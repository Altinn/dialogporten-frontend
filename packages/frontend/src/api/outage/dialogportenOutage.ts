import { ClientError } from 'graphql-request';

export type DialogportenOutageKind = 'maintenance' | 'error';

export interface DialogportenOutage {
  kind: DialogportenOutageKind;
  retryAfter?: string;
}

export interface DialogportenErrorDetails {
  status: number;
  retryAfter?: string;
  maintenance?: string;
}

const SERVICE_UNAVAILABLE = 503;
const MIN_JITTER_MS = 1000;
const MAX_JITTER_MS = 30_000;
const BACKOFF_BASE_MS = 5000;
const BACKOFF_CAP_MS = 5 * 60_000;

const isErrorDetails = (value: unknown): value is DialogportenErrorDetails =>
  typeof value === 'object' && value !== null && typeof (value as { status?: unknown }).status === 'number';

export const getDialogportenErrorDetails = (error: unknown): DialogportenErrorDetails[] => {
  if (!(error instanceof ClientError)) {
    return [];
  }
  return (error.response.errors ?? []).flatMap((graphQLError) => {
    const details = graphQLError.extensions?.dialogporten;
    return isErrorDetails(details) ? [details] : [];
  });
};

const isMaintenance = (details: DialogportenErrorDetails) => details.maintenance === 'true';

export const getDialogportenOutage = (error: unknown): DialogportenOutage | undefined => {
  const details = getDialogportenErrorDetails(error);
  const maintenance = details.find(isMaintenance);
  if (maintenance) {
    return { kind: 'maintenance', retryAfter: maintenance.retryAfter };
  }
  const unavailable = details.find((detail) => detail.status === SERVICE_UNAVAILABLE);
  return unavailable ? { kind: 'error', retryAfter: unavailable.retryAfter } : undefined;
};

export const getPartiesOutage = (error: unknown): DialogportenOutage =>
  getDialogportenOutage(error) ?? { kind: 'error' };

export const parseRetryAfter = (value: string | undefined, now: number = Date.now()): number | undefined => {
  const trimmed = value?.trim();
  if (!trimmed) {
    return undefined;
  }
  if (/^\d+$/.test(trimmed)) {
    return Number(trimmed) * 1000;
  }
  const date = trimmed.endsWith('GMT') ? Date.parse(trimmed) : Number.NaN;
  return Number.isNaN(date) ? undefined : Math.max(0, date - now);
};

export const getRecoveryCheckDelay = (
  outage: DialogportenOutage,
  attempt: number,
  random: () => number = Math.random,
  now: number = Date.now(),
): number => {
  const retryAfterMs = parseRetryAfter(outage.retryAfter, now);
  if (retryAfterMs !== undefined) {
    const jitterRange = Math.min(MAX_JITTER_MS, Math.max(MIN_JITTER_MS, retryAfterMs / 10));
    return Math.round(retryAfterMs + random() * jitterRange);
  }
  const ceiling = Math.min(BACKOFF_CAP_MS, BACKOFF_BASE_MS * 2 ** attempt);
  return Math.round(ceiling / 2 + (random() * ceiling) / 2);
};

export const isSameOutage = (a: DialogportenOutage | null | undefined, b: DialogportenOutage | null | undefined) =>
  a?.kind === b?.kind && a?.retryAfter === b?.retryAfter;
