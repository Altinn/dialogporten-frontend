import crypto from 'node:crypto';
import { logger } from '@altinn/dialogporten-node-logger';
import axios from 'axios';
import type {
  FastifyPluginAsync,
  FastifyReply,
  FastifyRequest,
  HookHandlerDoneFunction,
  ProviderConfig,
} from 'fastify';
import fp from 'fastify-plugin';
import jwt from 'jsonwebtoken';
import config from '../config.js';
import { waitUntilReady } from '../createRedisClient.ts';
import redisClient from '../redisClient.js';
import { createInitSessionTokenVerifier } from './initSessionToken.ts';
import { sessionKey } from './sessionStore.ts';

declare module 'fastify' {
  interface FastifyInstance {
    verifyToken: (
      shouldRefresh: boolean,
    ) => (request: FastifyRequest, reply: FastifyReply, done: HookHandlerDoneFunction) => void;
  }

  interface FastifyRequest {
    tokenIsValid: boolean;
  }

  export type ProviderConfig = {
    issuer: string;
    jwks_uri: string;
    authorization_endpoint: string;
    token_endpoint: string;
    end_session_endpoint: string;
    response_types_supported: string[];
    subject_types_supported: string[];
    id_token_signing_alg_values_supported: string[];
  };

  interface IdPortenUpdatedToken {
    access_token: string;
    refresh_token_expires_in: number;
    refresh_token: string;
    scope: string;
    token_type: string;
    expires_in: number;
    id_token?: string;
    token_updated_at: string;
  }

  interface Session {
    token: SessionStorageToken;
    codeVerifier: string;
    codeChallenge: string;
    pid: string;
    locale: string;
    state?: string;
    verifier?: string;
    nonce?: string;
    idpSid?: string;
  }
}

export interface Context {
  session: {
    get: (key: string) => SessionStorageToken | string | undefined;
  };
  request: {
    raw: {
      cookies?: {
        altinnPersistentContext?: string;
      };
    };
  };
}

interface IdportenToken {
  access_token: string;
  refresh_token: string;
  id_token: string;
  scope: string;
  token_type: string;
  expires_in: number;
  expires_at: string;
  refresh_token_expires_in: number;
}

export interface IdTokenPayload {
  pid: string;
  locale: string;
  jwt: string;
  nonce: string;
  sid: string;
  sub: string;
}

/* interface is common denominator of /login and /token DTO */
export interface SessionStorageToken {
  id_token: string;
  access_token: string;
  refresh_token: string;
  refresh_token_expires_at: string;
  access_token_expires_at: string;
  scope: string;
  tokenUpdatedAt: string;
  nonce?: string;
}

export const getSessionToken = (context: Context): SessionStorageToken | null => {
  const token = context.session.get('token');
  return typeof token === 'object' ? token : null;
};

export const generateSessionId = () => {
  return crypto
    .randomBytes(24)
    .toString('base64') // standard base64
    .replace(/\+/g, '-') // base64url
    .replace(/\//g, '_')
    .replace(/=+$/, '');
};

export const fetchOpenIDConfig = async (issuerURL: string): Promise<ProviderConfig> => {
  const response = await axios.get(issuerURL, {
    timeout: 30000,
  });
  return response.data;
};

const generateCodeVerifier = () => {
  return crypto.randomBytes(32).toString('hex');
};

const generateCodeChallenge = async (codeVerifier: string) => {
  const hash = crypto.createHash('sha256').update(codeVerifier).digest();
  return Buffer.from(hash).toString('base64url');
};

interface OpenIDConfig {
  authorization_endpoint: string;
}

const buildAuthorizationUrl = (config: OpenIDConfig, params: Record<string, string>) => {
  const url = new URL(config.authorization_endpoint);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.append(key, value);
  }
  return url.toString();
};

export const handleLogout = async (request: FastifyRequest, reply: FastifyReply, providerConfig: ProviderConfig) => {
  const token = request.session.get('token') as SessionStorageToken | undefined;

  if (!token?.id_token) {
    return reply.code(401).send('Unauthorized: No token found');
  }

  const logoutUrl = `${providerConfig.end_session_endpoint}?${new URLSearchParams({ id_token_hint: token.id_token })}`;

  await request.session.destroy();
  return reply.redirect(logoutUrl);
};

const plugin: FastifyPluginAsync = async (fastify) => {
  const { client_id, oidc_url, hostname, client_secret } = config;
  const testTokenIssuer = `https://${oidc_url.replace(/\/$/, '')}/`;
  const issuerURL = `${testTokenIssuer}.well-known/openid-configuration`;
  const providerConfig = await fetchOpenIDConfig(issuerURL);

  const handleFrontChannelLogout = async (request: FastifyRequest, reply: FastifyReply) => {
    const { iss, sid } = request.query as { iss?: string; sid?: string };

    if (iss !== providerConfig.issuer) {
      return reply.status(400).send({ error: 'Invalid issuer' });
    }

    if (!sid) {
      return reply.status(400).send({ error: 'Missing sid' });
    }

    try {
      // ID-porten does not retry the front-channel iframe, so a failure here leaves the session valid until it expires.
      await waitUntilReady(redisClient);
      const appSessionId = await redisClient.get(`idp-sid:${sid}`);

      if (!appSessionId) {
        request.log.warn(`No session found for idp sid: ${sid}`);
        return reply.status(200).type('text/html').send('<!DOCTYPE html><html><body>Logged out</body></html>');
      }

      await new Promise<void>((resolve, reject) => {
        request.sessionStore.destroy(appSessionId, (err) => {
          if (err) return reject(err);
          resolve();
        });
      });

      await redisClient.del(`idp-sid:${sid}`);
    } catch (err) {
      request.log.error({ err }, 'Failed to destroy session via idp sid');
      return reply.status(500).send({ error: 'Failed to destroy session' });
    }
  };

  const verifyInitSessionToken = createInitSessionTokenVerifier(testTokenIssuer, providerConfig.jwks_uri);
  const handleInitSession = async (request: FastifyRequest, reply: FastifyReply) => {
    const token = (request.body as { token?: unknown } | null)?.token;
    if (typeof token !== 'string' || !token) {
      return reply.status(400).send({ error: 'Token is required' });
    }

    let verified: Awaited<ReturnType<typeof verifyInitSessionToken>>;
    try {
      verified = await verifyInitSessionToken(token);
    } catch {
      request.log.error('Could not load Altinn signing keys for test session');
      return reply.status(503).send({ error: 'Token verification is unavailable' });
    }
    if (!verified) {
      return reply.status(401).send({ error: 'Invalid test token' });
    }

    const now = new Date();
    const expiresAt = new Date(verified.exp * 1000);
    const ttl = expiresAt.getTime() - now.getTime();
    if (ttl <= 0) {
      return reply.status(401).send({ error: 'Invalid test token' });
    }

    try {
      const expires = expiresAt.toISOString();
      const session = {
        cookie: { expires, secure: true },
        token: {
          access_token: token,
          access_token_expires_at: expires,
          tokenUpdatedAt: now.toISOString(),
        },
        pid: verified.pid,
        locale: 'en',
        initSessionVerified: true,
      };

      const base64PaddingRE = /=/gu;
      const sessionId = generateSessionId();
      const signature = crypto
        .createHmac('sha256', config.secret)
        .update(sessionId)
        .digest('base64')
        .replace(base64PaddingRE, '');

      const cookie = `arbeidsflate=${sessionId}.${signature}`;
      const key = sessionKey(sessionId, redisClient.isCluster);
      const saved = await redisClient.set(key, JSON.stringify(session), 'PX', ttl, 'NX');
      if (saved !== 'OK') {
        return reply.status(500).send({ error: 'Failed to initialize session' });
      }

      return reply.status(200).send({ cookie, expires });
    } catch {
      request.log.error('Could not store verified test session');
      return reply.status(500).send({ error: 'Failed to initialize session' });
    }
  };

  const handleAuthRequest = async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const now = new Date();

      const { code: authorizationCode } = request.query as { code: string; state: string; iss: string };

      const codeVerifier = request.session.get('codeVerifier') ?? '';
      const storedNonceTruth = request.session.get('nonce') ?? '';
      const tokenEndpoint = providerConfig.token_endpoint;
      const basicAuthString = `${client_id}:${client_secret}`;
      const authEncoded = `Basic ${Buffer.from(basicAuthString).toString('base64')}`;

      const body = new URLSearchParams();
      body.append('grant_type', 'authorization_code');
      body.append('client_id', client_id);
      body.append('code_verifier', codeVerifier);
      body.append('code', authorizationCode);
      body.append('storedNonceTruth', storedNonceTruth);
      body.append('redirect_uri', `${hostname}/api/cb`);

      const { data: token } = await axios.post(tokenEndpoint, body, {
        timeout: 30000,
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: authEncoded,
        },
      });

      const customToken: IdportenToken = token as unknown as IdportenToken;

      const decodedIDToken = jwt.decode(customToken.id_token) as IdTokenPayload;
      const { locale = 'nb', nonce: receivedNonce, sid: idpSid } = decodedIDToken;
      // use sub as fallback for self-identified users
      const pid = decodedIDToken.pid || decodedIDToken.sub;

      const nonceIsAMatch = storedNonceTruth === receivedNonce && storedNonceTruth !== '';
      const refreshTokenExpiresAt = new Date(now.getTime() + customToken.refresh_token_expires_in * 1000).toISOString();
      const accessTokenExpiresAt = new Date(now.getTime() + customToken.expires_in * 1000).toISOString();

      if (!nonceIsAMatch) {
        return reply.status(401).send('Nonce mismatch');
      }

      const sessionStorageToken: SessionStorageToken = {
        access_token: customToken.access_token,
        access_token_expires_at: accessTokenExpiresAt,
        id_token: customToken.id_token,
        refresh_token: customToken.refresh_token,
        refresh_token_expires_at: refreshTokenExpiresAt,
        scope: customToken.scope,
        tokenUpdatedAt: new Date().toISOString(),
      };

      request.session.set('token', sessionStorageToken);
      request.session.set('pid', pid);
      request.session.set('locale', locale);

      if (idpSid) {
        request.session.set('idpSid', idpSid);

        const appSessionId = request.session.sessionId;
        if (!appSessionId) {
          throw new Error('Session ID not available');
        }
        await redisClient.set(`idp-sid:${idpSid}`, appSessionId, 'EX', 3600 * 8);
      }

      return reply.code(302).redirect('/');
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        logger.error({ data: e.response?.data }, 'handleAuthRequest error e.data');
      } else {
        logger.error(e, 'handleAuthRequest error');
      }
      if (!reply.sent) {
        return reply.code(500).send('Authentication error');
      }
      return;
    }
  };

  const redirectToAuthorizationURI = async (request: FastifyRequest, reply: FastifyReply) => {
    const { hostname } = config;
    const codeVerifier = generateCodeVerifier();
    const codeChallenge = await generateCodeChallenge(codeVerifier);
    const state = crypto.randomBytes(16).toString('hex');
    const nonce = crypto.randomBytes(16).toString('hex');
    const queryParameters = request.query as {
      idporten_loa_high?: boolean;
    };

    request.session.set('codeVerifier', codeVerifier);
    request.session.set('codeChallenge', codeChallenge);
    request.session.set('state', state);
    request.session.set('nonce', nonce);

    const parameters: Record<string, string> = {
      redirect_uri: `${hostname}/api/cb`,
      scope: 'digdir:dialogporten.noconsent openid altinn:portal/enduser altinn:correspondence.forward.check',
      acr_values: queryParameters?.idporten_loa_high ? 'idporten-loa-high' : 'idporten-loa-substantial',
      state,
      client_id,
      response_type: 'code',
      nonce,
      code_challenge: codeChallenge,
      code_challenge_method: 'S256',
    };

    const authUrl = buildAuthorizationUrl(providerConfig, parameters);

    const redirectTo: URL = new URL(authUrl);
    return reply.redirect(redirectTo.href);
  };

  fastify.get('/api/login', async (request: FastifyRequest, reply: FastifyReply) => {
    return redirectToAuthorizationURI(request, reply);
  });

  /* Post login: retrieves token, stores values to user session and redirects to client */
  fastify.get('/api/cb', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const storedStateTruth = request.session.get('state') || '';
      const receivedState = (request.query as { state: string }).state || '';
      const stateIsAMatch = storedStateTruth === receivedState && storedStateTruth !== '';

      if (!stateIsAMatch) {
        if (!reply.sent) {
          return reply.redirect('/api/login');
        }
        return;
      }

      /* Handle the callback from the OIDC provider */
      return await handleAuthRequest(request, reply);
    } catch (error) {
      logger.error(error, 'Error in /api/cb callback handler');
      if (!reply.sent) {
        return reply.code(500).send('Authentication callback error');
      }
    }
  });

  fastify.get('/api/logout', { preHandler: fastify.verifyToken(false) }, async (request, reply) =>
    handleLogout(request, reply, providerConfig),
  );
  fastify.get('/api/frontchannel-logout', handleFrontChannelLogout);

  if (config.enableInitSessionEndpoint) {
    fastify.post('/api/init-session', handleInitSession);
  }
};

export default fp(plugin, {
  fastify: '5.x',
  name: 'fastify-oicd',
});
