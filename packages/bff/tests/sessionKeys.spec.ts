import { describe, expect, it } from 'vitest';
import { revokedSessionKey, sessionKey } from '../src/auth/sessionStore.ts';

describe('session keys', () => {
  it('keeps the existing key names on a single Redis', () => {
    expect(sessionKey('abc')).toBe('sess:abc');
    expect(revokedSessionKey('abc')).toBe('sess-revoked:abc');
  });

  it('puts the session and its revocation marker in the same hash slot in a cluster', () => {
    expect(sessionKey('abc', true)).toBe('sess:{abc}');
    expect(revokedSessionKey('abc', true)).toBe('sess-revoked:{abc}');
  });
});
