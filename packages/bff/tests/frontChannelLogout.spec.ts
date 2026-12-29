import type { EventEmitter } from 'node:events';
import cookie from '@fastify/cookie';
import session, { type SessionStore } from '@fastify/session';
import axios from 'axios';
import Fastify, { type FastifyInstance } from 'fastify';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import oidc from '../src/auth/oidc.ts';
import config from '../src/config.ts';
import redisClient from '../src/redisClient.ts';

vi.mock('axios', () => ({ default: { get: vi.fn() } }));
vi.mock('../src/redisClient.ts', async () => {
  const { EventEmitter } = await import('node:events');
  return {
    default: Object.assign(new EventEmitter(), { isCluster: true, status: 'connecting', get: vi.fn(), del: vi.fn() }),
  };
});

const issuer = `https://${config.oidc_url}/`;
const cluster = redisClient as unknown as EventEmitter & { status: string };

describe('/api/frontchannel-logout against a cluster that is not ready yet', () => {
  let server: FastifyInstance;
  const destroy = vi.fn<SessionStore['destroy']>((_sessionId, callback) => callback());

  beforeEach(async () => {
    vi.clearAllMocks();
    cluster.status = 'connecting';
    vi.mocked(axios.get).mockResolvedValue({ data: { issuer, jwks_uri: `${issuer}jwks` } });
    vi.mocked(redisClient.get).mockImplementation(async () => {
      if (cluster.status !== 'ready') throw new Error("Cluster isn't ready");
      return 'app-session';
    });
    vi.mocked(redisClient.del).mockResolvedValue(1);

    server = Fastify();
    await server.register(cookie);
    await server.register(session, {
      secret: config.secret,
      cookieName: 'arbeidsflate',
      store: { get: (_id, callback) => callback(null, null), set: (_id, _session, callback) => callback(), destroy },
    });
    server.decorate('verifyToken', () => (_request, _reply, done) => done());
    await server.register(oidc);
  });

  afterEach(async () => {
    await server.close();
  });

  const logout = () =>
    server.inject({ method: 'GET', url: '/api/frontchannel-logout', query: { iss: issuer, sid: 'idp-sid' } });

  it('destroys the session once the cluster becomes ready within the wait', async () => {
    const response = logout();
    setTimeout(() => {
      cluster.status = 'ready';
      cluster.emit('ready');
    }, 200);

    await response;
    expect(redisClient.get).toHaveBeenCalledTimes(1);
    expect(destroy).toHaveBeenCalledWith('app-session', expect.any(Function));
    expect(redisClient.del).toHaveBeenCalledWith('idp-sid:idp-sid');
  });

  it('fails within the wait when the cluster stays unavailable', async () => {
    const startedAt = Date.now();
    const response = await logout();

    expect(response.statusCode).toBe(500);
    const elapsed = Date.now() - startedAt;
    expect(elapsed).toBeGreaterThanOrEqual(2900);
    expect(elapsed).toBeLessThan(4000);
    expect(destroy).not.toHaveBeenCalled();
  }, 10_000);
});
