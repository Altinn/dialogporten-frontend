import type { SessionStore } from '@fastify/session';
import type { Session } from 'fastify';
import type { Cluster, Redis } from 'ioredis';

type Callback = Parameters<SessionStore['destroy']>[1];
type CallbackSession = Parameters<SessionStore['get']>[1];
type RedisSession = Session & { __redisSessionId?: string; initSessionVerified?: true };

// In a cluster, the braces make both keys of a session hash to the same slot, which the EVAL and MULTI below need.
// A single Redis keeps the unbraced names so existing sessions survive the deploy.
const keyId = (sessionId: string, cluster: boolean) => (cluster ? `{${sessionId}}` : sessionId);
export const sessionKey = (sessionId: string, cluster = false) => `sess:${keyId(sessionId, cluster)}`;
export const revokedSessionKey = (sessionId: string, cluster = false) => `sess-revoked:${keyId(sessionId, cluster)}`;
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
  private readonly cluster: boolean;

  constructor(private readonly redis: Redis | Cluster) {
    this.cluster = redis.isCluster === true;
  }

  get(sessionId: string, callback: CallbackSession) {
    settle(
      this.redis.get(sessionKey(sessionId, this.cluster)).then((data) => {
        if (!data) return null;
        const session = JSON.parse(data) as RedisSession;
        // Existing sessions created by the test route before token verification cannot be trusted.
        if (session.token && !session.token.id_token && session.initSessionVerified !== true) return null;
        // Fastify reconstructs sessions by copying enumerable string keys, including for legacy Redis data.
        return { ...session, __redisSessionId: sessionId };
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
          sessionKey(sessionId, this.cluster),
          revokedSessionKey(sessionId, this.cluster),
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
    // A cluster MULTI waits for the slot map even with the offline queue disabled, so logout would hang during an outage.
    if (this.cluster && this.redis.status !== 'ready') {
      callback(new Error('Session not destroyed: the Redis cluster is not ready'));
      return;
    }
    settle(
      this.redis
        .multi()
        .set(revokedSessionKey(sessionId, this.cluster), '1', 'EX', revokedSessionTtlSeconds)
        .del(sessionKey(sessionId, this.cluster))
        .exec(),
      callback,
    );
  }
}
