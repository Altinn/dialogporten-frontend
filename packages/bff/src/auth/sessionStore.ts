import type { SessionStore } from '@fastify/session';
import type { Session } from 'fastify';
import type { Cluster, Redis } from 'ioredis';

type Callback = Parameters<SessionStore['destroy']>[1];
type CallbackSession = Parameters<SessionStore['get']>[1];
type RedisSession = Session & { __redisSessionId?: string };

// The braces make both keys of a session hash to the same cluster slot, which the EVAL and MULTI below need.
export const sessionKey = (sessionId: string) => `sess:{${sessionId}}`;
export const revokedSessionKey = (sessionId: string) => `sess-revoked:{${sessionId}}`;
const defaultTtlSeconds = 60 * 60 * 24;
export const revokedSessionTtlSeconds = 2 * 60;

const setUnlessRevokedScript = `
if redis.call('EXISTS', KEYS[2]) == 1 then
  return 0
end
return redis.call('SET', KEYS[1], ARGV[1], 'EX', ARGV[2], ARGV[3])
`;

const getTtlSeconds = (session: Session) => {
  const expires = session.cookie.expires;
  return expires ? Math.ceil((new Date(expires).getTime() - Date.now()) / 1000) : defaultTtlSeconds;
};

const settle = <T>(promise: Promise<T>, callback: (error: unknown, result?: T) => void) => {
  promise.then(
    (result) => callback(null, result),
    (error) => callback(error),
  );
};

export class RevocableRedisStore implements SessionStore {
  constructor(private readonly redis: Redis | Cluster) {}

  get(sessionId: string, callback: CallbackSession) {
    settle(
      this.redis.get(sessionKey(sessionId)).then((data) => {
        if (!data) return null;
        // Fastify reconstructs sessions by copying enumerable string keys, including for legacy Redis data.
        return { ...JSON.parse(data), __redisSessionId: sessionId } as RedisSession;
      }),
      callback,
    );
  }

  set(sessionId: string, session: RedisSession, callback: Callback) {
    const ttlSeconds = getTtlSeconds(session);
    if (ttlSeconds <= 0) {
      this.destroy(sessionId, callback);
      return;
    }
    const isPersisted = session.__redisSessionId === sessionId;
    settle(
      this.redis
        .eval(
          setUnlessRevokedScript,
          2,
          sessionKey(sessionId),
          revokedSessionKey(sessionId),
          JSON.stringify(session),
          ttlSeconds,
          isPersisted ? 'XX' : 'NX',
        )
        .then((result) => {
          if (result === 'OK') {
            session.__redisSessionId = sessionId;
          } else if (!isPersisted) {
            throw new Error('Session could not be created');
          }
        }),
      callback,
    );
  }

  destroy(sessionId: string, callback: Callback) {
    settle(
      this.redis
        .multi()
        .set(revokedSessionKey(sessionId), '1', 'EX', revokedSessionTtlSeconds)
        .del(sessionKey(sessionId))
        .exec(),
      callback,
    );
  }
}
