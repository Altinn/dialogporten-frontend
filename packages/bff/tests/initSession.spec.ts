import { generateKeyPairSync } from 'node:crypto';
import cookie from '@fastify/cookie';
import session from '@fastify/session';
import axios from 'axios';
import Fastify, { type FastifyInstance } from 'fastify';
import jwt from 'jsonwebtoken';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import oidc from '../src/auth/oidc.ts';
import { RevocableRedisStore, sessionKey } from '../src/auth/sessionStore.ts';
import config from '../src/config.ts';
import redisClient from '../src/redisClient.ts';

vi.mock('axios', () => ({ default: { get: vi.fn() } }));
vi.mock('../src/redisClient.ts', () => ({ default: { get: vi.fn(), set: vi.fn() } }));

const issuer = `https://${config.oidc_url}/`;
const jwksUri = `${issuer}.well-known/openid-configuration/jwks`;
const kid = 'test-key';
const pid = '01010112345';
const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const differentKey = generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey;
const jwk = publicKey.export({ format: 'jwk' });
const signingKey = {
  kid,
  kty: 'RSA',
  use: 'sig',
  n: Buffer.from(jwk.n ?? '', 'base64url').toString('base64'),
  e: Buffer.from(jwk.e ?? '', 'base64url').toString('base64'),
};

const createToken = (overrides: jwt.JwtPayload = {}, key = privateKey) =>
  jwt.sign(
    {
      actual_iss: 'altinn-test-tools',
      token_type: 'Bearer',
      scope: 'digdir:dialogporten.noconsent openid altinn:portal/enduser',
      iss: issuer,
      pid,
      exp: Math.floor(Date.now() / 1000) + 3600,
      ...overrides,
    },
    key,
    { algorithm: 'RS256', keyid: kid },
  );

describe('/api/init-session', () => {
  let server: FastifyInstance;
  const wasEnabled = config.enableInitSessionEndpoint;
  const sessions = new Map<string, string>();

  beforeEach(async () => {
    vi.resetAllMocks();
    sessions.clear();
    config.enableInitSessionEndpoint = true;
    vi.mocked(axios.get)
      .mockResolvedValueOnce({ data: { issuer, jwks_uri: jwksUri } })
      .mockResolvedValue({ data: { keys: [signingKey] } });
    vi.mocked(redisClient.get).mockImplementation(async (key) => sessions.get(key.toString()) ?? null);
    vi.mocked(redisClient.set).mockImplementation(async (key, value) => {
      sessions.set(key.toString(), value.toString());
      return 'OK';
    });

    server = Fastify();
    await server.register(cookie);
    await server.register(session, {
      secret: config.secret,
      cookieName: 'arbeidsflate',
      saveUninitialized: false,
      rolling: false,
      store: new RevocableRedisStore(redisClient),
    });
    server.decorate('verifyToken', () => (_request, _reply, done) => done());
    await server.register(oidc);
    server.get('/session', async (request) => ({ pid: request.session.get('pid') ?? null }));
  });

  afterEach(async () => {
    config.enableInitSessionEndpoint = wasEnabled;
    await server.close();
  });

  const initialize = (token: string) => server.inject({ method: 'POST', url: '/api/init-session', payload: { token } });

  it('preserves the k6 cookie contract and shares cached signing keys across session requests', async () => {
    const token = createToken();
    const responses = await Promise.all([initialize(token), initialize(token)]);

    for (const response of responses) {
      expect(response.statusCode).toBe(200);
      const { cookie: header, expires } = response.json<{ cookie: string; expires: string }>();
      expect(expires).toBe(new Date((jwt.decode(token) as jwt.JwtPayload).exp! * 1000).toISOString());
      const restored = await server.inject({ method: 'GET', url: '/session', headers: { cookie: header } });
      expect(restored.json()).toEqual({ pid });
    }
    expect(vi.mocked(axios.get).mock.calls.map(([url]) => url)).toEqual([
      `${issuer}.well-known/openid-configuration`,
      jwksUri,
    ]);
  });

  it.each([
    ['a different signature', () => createToken({}, differentKey)],
    ['a different issuer', () => createToken({ iss: 'https://other.example/' })],
    ['a different token profile', () => createToken({ actual_iss: undefined })],
    ['a token for another audience', () => createToken({ aud: 'another-api' })],
    ['a token without the required scope', () => createToken({ scope: 'openid' })],
    ['an expired token', () => createToken({ exp: Math.floor(Date.now() / 1000) - 1 })],
  ] as const)('rejects %s before persisting a session', async (_description, getToken) => {
    const response = await initialize(getToken());
    expect(response.statusCode).toBe(401);
    expect(redisClient.set).not.toHaveBeenCalled();
  });

  it('fails closed when signing keys are unavailable', async () => {
    vi.mocked(axios.get).mockRejectedValueOnce(new Error('JWKS unavailable'));
    const response = await initialize(createToken());
    expect(response.statusCode).toBe(503);
    expect(redisClient.set).not.toHaveBeenCalled();
  });

  it('hash-tags the session key when Redis is a cluster', async () => {
    Object.assign(redisClient, { isCluster: true });
    try {
      const response = await initialize(createToken());
      expect(response.statusCode).toBe(200);
      const sessionId = response.json<{ cookie: string }>().cookie.split('=')[1].split('.')[0];
      expect(vi.mocked(redisClient.set).mock.calls[0][0]).toBe(`sess:{${sessionId}}`);
    } finally {
      Object.assign(redisClient, { isCluster: undefined });
    }
  });

  it('discards legacy test sessions without discarding sessions from normal OIDC login', async () => {
    sessions.set(sessionKey('old-test'), JSON.stringify({ pid, token: { access_token: 'stored-token' } }));
    sessions.set(sessionKey('oidc'), JSON.stringify({ pid, token: { id_token: 'stored-id-token' } }));
    const store = new RevocableRedisStore(redisClient);
    const restore = (id: string) => new Promise((resolve) => store.get(id, (_error, value) => resolve(value)));

    expect(await restore('old-test')).toBeNull();
    expect(await restore('oidc')).toMatchObject({ pid });
  });
});
