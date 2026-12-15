import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Cluster, Redis, type RedisOptions } from 'ioredis';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { revokedSessionKey, sessionKey } from '../src/auth/sessionStore.ts';
import { createRedisClient, type RedisClient, type RedisConfig } from '../src/createRedisClient.ts';

const baseConfig: RedisConfig = {
  connectionString: 'redis://:secret@redis.example:6380/2',
  clusterHost: '',
  clusterPort: 6379,
  clusterUsername: '',
  clusterPasswordFile: '',
};

let client: RedisClient | undefined;
let dir: string;

beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'bff-redis-'));
});

afterEach(async () => {
  client?.disconnect();
  client = undefined;
  await rm(dir, { recursive: true, force: true });
});

describe('createRedisClient', () => {
  it('connects to a single Redis from the connection string when no cluster host is set', () => {
    client = createRedisClient(baseConfig);

    expect(client).toBeInstanceOf(Redis);
    expect((client as Redis).options).toMatchObject({ host: 'redis.example', port: 6380, password: 'secret', db: 2 });
  });

  it('connects to a cluster from the cluster host, ignoring the connection string', () => {
    client = createRedisClient(
      { ...baseConfig, clusterHost: 'valkey-bff.product-arbeidsflate.svc.cluster.local', clusterUsername: 'app' },
      { lazyConnect: true },
    );

    expect(client).toBeInstanceOf(Cluster);
    expect((client as Cluster).options).toMatchObject({ autoPipeliningIgnoredCommands: ['eval'] });
    expect((client as Cluster).options.redisOptions).toMatchObject({ username: 'app', enableReadyCheck: false });
  });

  it('reads the cluster password file again for every node connection, so a rotated password is used', async () => {
    const passwordFile = join(dir, 'password');
    await writeFile(passwordFile, 'first\n');
    client = createRedisClient(
      { ...baseConfig, clusterHost: 'valkey', clusterUsername: 'app', clusterPasswordFile: passwordFile },
      { lazyConnect: true },
    );
    const redisOptions = (client as Cluster).options.redisOptions as RedisOptions;

    expect({ ...redisOptions }.password).toBe('first');
    await writeFile(passwordFile, 'second');
    expect({ ...redisOptions }.password).toBe('second');
  });
});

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
