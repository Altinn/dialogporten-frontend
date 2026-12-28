import { logger } from '@altinn/dialogporten-node-logger';

const intervalMs = 60_000;
const states = new Map<string, { loggedAt: number; suppressed: number }>();

// During an outage the same error recurs every couple of seconds, so each key is logged at most once per interval.
export const logThrottled = (level: 'error' | 'warn', key: string, err: unknown, message: string) => {
  const now = Date.now();
  const state = states.get(key);
  if (state && now - state.loggedAt < intervalMs) {
    state.suppressed++;
    logger.debug(err, message);
    return;
  }
  const suppressed = state?.suppressed ?? 0;
  states.set(key, { loggedAt: now, suppressed: 0 });
  logger[level](err, suppressed > 0 ? `${message} (${suppressed} similar suppressed)` : message);
};
