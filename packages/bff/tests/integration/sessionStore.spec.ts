import { randomUUID } from 'node:crypto';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import cookie from '@fastify/cookie';
import session from '@fastify/session';
import { RedisContainer, type StartedRedisContainer } from '@testcontainers/redis';
import Fastify, { type FastifyInstance, type Session } from 'fastify';
import { Redis } from 'ioredis';
import { GenericContainer } from 'testcontainers';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  RevocableRedisStore,
  revokedSessionKey,
  revokedSessionTtlSeconds,
  sessionKey,
} from '../../src/auth/sessionStore.ts';
import { createRedisClient, type RedisClient } from '../../src/createRedisClient.ts';

type StartedBackend = { redis: RedisClient; stop: () => Promise<void> };

const startStandaloneRedis = async (): Promise<StartedBackend> => {
  let url = process.env.TEST_REDIS_URL;
  let container: StartedRedisContainer | undefined;
  if (!url) {
    container = await new RedisContainer('redis:6.2-alpine').start();
    url = container.getConnectionUrl();
  }
  const redis = createRedisClient({
    connectionString: url,
    clusterHost: '',
    clusterPort: 6379,
    clusterUsername: '',
    clusterPasswordFile: '',
  });
  return {
    redis,
    stop: async () => {
      redis.disconnect();
      await container?.stop();
    },
  };
};

const appPassword = 'app-password';

// Mirrors a DIS Cache: Valkey in cluster mode, the default user off, and an `app` user without
// @admin and @dangerous commands, authenticated with a mounted password file.
const startValkeyCluster = async (): Promise<StartedBackend> => {
  const container = await new GenericContainer('valkey/valkey:9.2.2-alpine')
    .withCommand(['valkey-server', '--cluster-enabled', 'yes', '--cluster-announce-ip', '127.0.0.1'])
    .withExposedPorts(6379)
    .start();
  const host = container.getHost();
  const port = container.getMappedPort(6379);

  const admin = new Redis(port, host);
  await admin.call('CLUSTER', 'ADDSLOTSRANGE', '0', '16383');
  await vi.waitFor(async () => expect(await admin.call('CLUSTER', 'INFO')).toContain('cluster_state:ok'), {
    timeout: 10_000,
    interval: 100,
  });
  await admin.call('ACL', 'SETUSER', 'app', 'on', `>${appPassword}`, '~*', '&*', '+@all', '-@admin', '-@dangerous');
  await admin.call('ACL', 'SETUSER', 'default', 'off');
  admin.disconnect();

  const passwordDir = await mkdtemp(join(tmpdir(), 'bff-valkey-'));
  const passwordFile = join(passwordDir, 'password');
  await writeFile(passwordFile, `${appPassword}\n`);

  const redis = createRedisClient(
    {
      connectionString: '',
      clusterHost: host,
      clusterPort: port,
      clusterUsername: 'app',
      clusterPasswordFile: passwordFile,
    },
    { natMap: () => ({ host, port }) },
  );
  await vi.waitFor(() => expect(redis.status).toBe('ready'), { timeout: 10_000, interval: 50 });
  return {
    redis,
    stop: async () => {
      redis.disconnect();
      await container.stop();
      await rm(passwordDir, { recursive: true, force: true });
    },
  };
};

let backend: StartedBackend;
let redis: RedisClient;
let store: RevocableRedisStore;
let server: FastifyInstance;
let slowRequest: { started: PromiseWithResolvers<void>; release: PromiseWithResolvers<void> };

const startServer = async () => {
  server = Fastify();
  await server.register(cookie);
  await server.register(session, {
    secret: 'test-secret-that-is-at-least-32-characters-long',
    rolling: true,
    cookieName: 'arbeidsflate',
    saveUninitialized: false,
    cookie: { secure: false, httpOnly: true },
    store,
  });

  server.post('/login', async (request) => {
    request.session.set('pid', 'test-pid');
    return { sessionId: request.session.sessionId };
  });
  server.get('/slow', async () => {
    slowRequest.started.resolve();
    await slowRequest.release.promise;
    return { ok: true };
  });
  server.get('/logout', async (request) => {
    await request.session.destroy();
    return { ok: true };
  });
  server.get('/whoami', async (request) => ({ pid: request.session.get('pid') ?? null }));
  server.post('/locale', async (request) => {
    request.session.set('locale', 'nn');
    return { ok: true };
  });
};

beforeEach(() => {
  slowRequest = { started: Promise.withResolvers(), release: Promise.withResolvers() };
});

afterEach(() => {
  slowRequest.release.resolve();
});

const destroySession = (sessionId: string) =>
  new Promise<void>((resolve, reject) => store.destroy(sessionId, (err) => (err ? reject(err) : resolve())));

const saveSession = (sessionId: string, session: Session) =>
  new Promise<void>((resolve, reject) => store.set(sessionId, session, (err) => (err ? reject(err) : resolve())));

const login = async () => {
  const response = await server.inject({ method: 'POST', url: '/login' });
  const sessionCookie = response.cookies.find((c) => c.name === 'arbeidsflate')!;
  return {
    sessionId: response.json<{ sessionId: string }>().sessionId,
    cookies: { arbeidsflate: sessionCookie.value },
  };
};

const startSlowRequest = async (cookies: Record<string, string>) => {
  const response = server.inject().get('/slow').cookies(cookies).end();
  await slowRequest.started.promise;
  return async () => {
    slowRequest.release.resolve();
    expect((await response).statusCode).toBe(200);
  };
};

describe.each([
  { backend: 'a standalone Redis', start: startStandaloneRedis },
  { backend: 'a cluster-mode Valkey with the DIS cache ACL', start: startValkeyCluster },
])('session store against $backend', ({ start }) => {
  beforeAll(async () => {
    backend = await start();
    redis = backend.redis;
    store = new RevocableRedisStore(redis);
    await startServer();
  });

  afterAll(async () => {
    await server?.close();
    await backend?.stop();
  });

  it('keeps a session across requests', async () => {
    const { sessionId, cookies } = await login();

    const response = await server.inject({ method: 'GET', url: '/whoami', cookies });

    expect(response.json()).toEqual({ pid: 'test-pid' });
    expect(await redis.ttl(sessionKey(sessionId, redis.isCluster))).toBeGreaterThan(0);
  });

  it('persists changes to an existing session', async () => {
    const { sessionId, cookies } = await login();

    const response = await server.inject({ method: 'POST', url: '/locale', cookies });

    expect(response.statusCode).toBe(200);
    const storedSession = JSON.parse((await redis.get(sessionKey(sessionId, redis.isCluster)))!);
    expect(storedSession).toMatchObject({ pid: 'test-pid', locale: 'nn' });
  });

  it('does not let a request that was in flight during logout bring the session back', async () => {
    const { sessionId, cookies } = await login();
    const finishSlowRequest = await startSlowRequest(cookies);

    await server.inject({ method: 'GET', url: '/logout', cookies });
    await finishSlowRequest();

    const response = await server.inject({ method: 'GET', url: '/whoami', cookies });
    expect(response.json()).toEqual({ pid: null });
    expect(await redis.exists(sessionKey(sessionId, redis.isCluster))).toBe(0);
  });

  it('does not let a request that was in flight during front-channel logout bring the session back', async () => {
    const { sessionId, cookies } = await login();
    const finishSlowRequest = await startSlowRequest(cookies);

    await destroySession(sessionId);
    await finishSlowRequest();

    const response = await server.inject({ method: 'GET', url: '/whoami', cookies });
    expect(response.json()).toEqual({ pid: null });
    expect(await redis.exists(sessionKey(sessionId, redis.isCluster))).toBe(0);
  });

  it.each(['logout', 'front-channel logout'])(
    'keeps a legacy session revoked after the marker expires during %s',
    async (logoutType) => {
      const { sessionId, cookies } = await login();
      await redis.set(
        sessionKey(sessionId, redis.isCluster),
        JSON.stringify({ cookie: { secure: false, httpOnly: true }, pid: 'test-pid' }),
        'EX',
        60,
      );
      const finishSlowRequest = await startSlowRequest(cookies);

      if (logoutType === 'logout') {
        await server.inject({ method: 'GET', url: '/logout', cookies });
      } else {
        await destroySession(sessionId);
      }
      expect(await redis.expire(revokedSessionKey(sessionId, redis.isCluster), 0)).toBe(1);
      expect(await redis.exists(revokedSessionKey(sessionId, redis.isCluster))).toBe(0);
      await finishSlowRequest();

      const response = await server.inject({ method: 'GET', url: '/whoami', cookies });
      expect(response.json()).toEqual({ pid: null });
      expect(await redis.exists(sessionKey(sessionId, redis.isCluster))).toBe(0);
    },
  );

  it('does not recreate a newly saved session on a later save after revocation expires', async () => {
    const sessionId = randomUUID();
    const session = { cookie: {}, pid: 'test-pid' } as Session;
    await saveSession(sessionId, session);
    await destroySession(sessionId);
    await redis.expire(revokedSessionKey(sessionId, redis.isCluster), 0);

    await saveSession(sessionId, session);

    expect(await redis.exists(sessionKey(sessionId, redis.isCluster))).toBe(0);
  });

  it('rejects a new session that would overwrite an existing session ID', async () => {
    const { sessionId } = await login();
    const original = await redis.get(sessionKey(sessionId, redis.isCluster));

    await expect(saveSession(sessionId, { cookie: {}, pid: 'another-pid' } as Session)).rejects.toThrow();

    expect(await redis.get(sessionKey(sessionId, redis.isCluster))).toBe(original);
  });

  it('expires the revocation marker after a short while', async () => {
    const { sessionId, cookies } = await login();

    await server.inject({ method: 'GET', url: '/logout', cookies });

    const ttl = await redis.ttl(revokedSessionKey(sessionId, redis.isCluster));
    expect(ttl).toBeGreaterThan(0);
    expect(ttl).toBeLessThanOrEqual(revokedSessionTtlSeconds);
  });
});

describe('cluster client against a Valkey that serves only part of the slots', () => {
  it('survives a read issued before slot discovery and serves a slot assigned after discovery', async () => {
    const container = await new GenericContainer('valkey/valkey:9.2.2-alpine')
      .withCommand(['valkey-server', '--cluster-enabled', 'yes', '--cluster-announce-ip', '127.0.0.1'])
      .withExposedPorts(6379)
      .start();
    let admin: Redis | undefined;
    let client: RedisClient | undefined;
    try {
      const host = container.getHost();
      const port = container.getMappedPort(6379);
      admin = new Redis(port, host);
      await admin.call('CLUSTER', 'ADDSLOTSRANGE', '0', '8191');
      client = createRedisClient(
        { connectionString: '', clusterHost: host, clusterPort: port, clusterUsername: '', clusterPasswordFile: '' },
        { natMap: () => ({ host, port }) },
      );
      client.on('error', () => {});
      client.on('node error', () => {});
      // Slot 16148, outside the assigned range.
      const key = sessionKey('def', true);

      await expect(client.get(key)).rejects.toThrow(/Cluster isn't ready/);
      await vi.waitFor(() => expect(client?.status).toBe('ready'), { timeout: 10_000, interval: 50 });

      await admin.call('CLUSTER', 'ADDSLOTSRANGE', '8192', '16383');
      await vi.waitFor(async () => expect(await admin?.call('CLUSTER', 'INFO')).toContain('cluster_state:ok'), {
        timeout: 10_000,
        interval: 100,
      });
      await vi.waitFor(async () => expect(await client?.set(key, 'value')).toBe('OK'), {
        timeout: 10_000,
        interval: 100,
      });
      expect(await client.get(key)).toBe('value');
    } finally {
      client?.disconnect();
      admin?.disconnect();
      await container.stop();
    }
  });
});
