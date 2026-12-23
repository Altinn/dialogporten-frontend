import { createPublicKey, type KeyObject } from 'node:crypto';
import axios from 'axios';
import jwt from 'jsonwebtoken';
import z from 'zod';

const jwksSchema = z.object({ keys: z.array(z.unknown()) });
const signingKeySchema = z.object({
  kid: z.string().min(1),
  use: z.literal('sig'),
  n: z.string().min(1),
  e: z.string().min(1),
});

// Altinn Test Tools person tokens for a test environment have no aud claim.
const testTokenSchema = z.object({
  actual_iss: z.literal('altinn-test-tools'),
  aud: z.undefined().optional(),
  token_type: z.literal('Bearer'),
  pid: z.string().regex(/^\d{11}$/),
  exp: z.number().int().positive().max(8_640_000_000_000),
  scope: z.string().refine((scope) => {
    const scopes = scope.split(/\s+/);
    return scopes.includes('altinn:portal/enduser') && scopes.includes('digdir:dialogporten.noconsent');
  }),
});

export const createInitSessionTokenVerifier = (issuer: string, jwksUri: string) => {
  let keys: Promise<Map<string, KeyObject>> | undefined;
  let refreshAt = 0;

  const loadSigningKeys = async () => {
    const url = URL.parse(jwksUri);
    if (url?.protocol !== 'https:' || url.origin !== new URL(issuer).origin) {
      throw new Error('Unexpected Altinn JWKS URL');
    }

    const { data } = await axios.get<unknown>(url.href, { timeout: 5000, maxRedirects: 0, maxContentLength: 128_000 });
    const publicKeys = new Map<string, KeyObject>();
    for (const entry of jwksSchema.parse(data).keys) {
      const result = signingKeySchema.safeParse(entry);
      if (!result.success) continue;

      // Altinn's JWKS publishes the RSA parameters in standard Base64.
      const { kid, n, e } = result.data;
      const key = createPublicKey({
        format: 'jwk',
        key: {
          kty: 'RSA',
          n: Buffer.from(n, 'base64').toString('base64url'),
          e: Buffer.from(e, 'base64').toString('base64url'),
        },
      });
      publicKeys.set(kid, key);
    }
    return publicKeys;
  };

  const getSigningKeys = () => {
    if (!keys || Date.now() >= refreshAt) {
      refreshAt = Number.POSITIVE_INFINITY;
      keys = loadSigningKeys().then(
        (publicKeys) => {
          refreshAt = Date.now() + 60_000;
          return publicKeys;
        },
        (error: unknown) => {
          refreshAt = Date.now() + 5000;
          throw error;
        },
      );
    }
    return keys;
  };

  return async (token: string) => {
    let decoded: ReturnType<typeof jwt.decode>;
    try {
      decoded = jwt.decode(token, { complete: true });
    } catch {
      return null;
    }
    if (!decoded || typeof decoded === 'string' || !decoded.signature || decoded.header.alg !== 'RS256') return null;

    const { kid } = decoded.header;
    if (typeof kid !== 'string' || !kid) return null;

    const key = (await getSigningKeys()).get(kid);
    if (!key) return null;

    try {
      const verified = jwt.verify(token, key, { algorithms: ['RS256'], issuer });
      const result = testTokenSchema.safeParse(verified);
      return result.success ? result.data : null;
    } catch {
      return null;
    }
  };
};
