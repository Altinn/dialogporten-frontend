import { describe, expect, it } from 'vitest';
import { createUuidV7 } from './uuidV7.ts';

describe('createUuidV7', () => {
  it('creates a version 7 UUID with the RFC 9562 variant', () => {
    expect(createUuidV7()).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });

  it('starts with the timestamp in milliseconds', () => {
    const now = Date.UTC(2026, 11, 14, 12, 0, 0);
    const timestamp = createUuidV7(now).replace(/-/g, '').slice(0, 12);
    expect(Number.parseInt(timestamp, 16)).toBe(now);
  });

  it('creates a new id every time', () => {
    expect(createUuidV7(0)).not.toBe(createUuidV7(0));
  });
});
