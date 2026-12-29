import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Cluster, Redis } from 'ioredis';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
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
    expect((client as Redis).options).toMatchObject({
      host: 'redis.example',
      port: 6380,
      password: 'secret',
      db: 2,
      enableAutoPipelining: true,
    });
  });

  it('connects to a cluster from the cluster host, ignoring the connection string', () => {
    client = createRedisClient(
      { ...baseConfig, clusterHost: 'valkey-bff.product-arbeidsflate.svc.cluster.local', clusterUsername: 'app' },
      { lazyConnect: true },
    );

    expect(client).toBeInstanceOf(Cluster);
    expect((client as Cluster).options).toMatchObject({ enableAutoPipelining: false, enableOfflineQueue: false });
    expect((client as Cluster).options.redisOptions).toMatchObject({ username: 'app', enableReadyCheck: false });
  });

  it('rejects commands at once instead of queueing them while no node is reachable, and keeps reconnecting', async () => {
    client = createRedisClient({ ...baseConfig, clusterHost: '127.0.0.1', clusterPort: 1 }) as Cluster;
    client.on('error', () => {});
    client.on('node error', () => {});

    const startedAt = Date.now();
    await expect(client.get('key')).rejects.toThrow();
    expect(Date.now() - startedAt).toBeLessThan(1000);

    await vi.waitFor(() => expect(client?.status).toBe('reconnecting'), { timeout: 3000 });
    const evalStartedAt = Date.now();
    await expect(client.eval('return 1', 0)).rejects.toThrow(/Cluster isn't ready/);
    expect(Date.now() - evalStartedAt).toBeLessThan(1000);
    await new Promise((resolve) => client?.once('reconnecting', resolve));
    expect((client as Cluster).options.redisOptions?.commandTimeout).toBeGreaterThan(0);
    expect((client as Cluster).options.enableReadyCheck).toBe(false);
  });

  it('rejects commands at once while the first slot map is still being discovered', async () => {
    client = createRedisClient(
      { ...baseConfig, clusterHost: 'valkey-bff.product-arbeidsflate.svc.cluster.local' },
      { dnsLookup: () => {} },
    ) as Cluster;
    expect(client.status).toBe('connecting');

    const startedAt = Date.now();
    await expect(client.get('key')).rejects.toThrow(/Cluster isn't ready/);
    await expect(client.ping()).rejects.toThrow(/Cluster isn't ready/);
    expect(Date.now() - startedAt).toBeLessThan(1000);
  });

  it('reads the password file for every node connection, including nodes created before a rotation', async () => {
    const passwordFile = join(dir, 'password');
    await writeFile(passwordFile, 'first\n');
    client = createRedisClient(
      { ...baseConfig, clusterHost: 'valkey', clusterUsername: 'app', clusterPasswordFile: passwordFile },
      { lazyConnect: true },
    );
    const cluster = client as Cluster;
    const pool = (cluster as unknown as { connectionPool: { findOrCreate: (node: object) => Redis } }).connectionPool;

    const node = pool.findOrCreate({ host: '127.0.0.1', port: 7000 });
    expect(node.options.password).toBe('first');
    expect({ ...node.options }.password).toBe('first');

    await writeFile(passwordFile, 'second');
    expect(node.options.password).toBe('second');
    expect(node.duplicate().options.password).toBe('second');
    expect(pool.findOrCreate({ host: '127.0.0.1', port: 7001 }).options.password).toBe('second');
  });
});

describe('password file errors', () => {
  it('fails at startup when the password file cannot be read', () => {
    expect(() =>
      createRedisClient(
        { ...baseConfig, clusterHost: 'valkey', clusterPasswordFile: join(dir, 'missing') },
        { lazyConnect: true },
      ),
    ).toThrow(/Could not read REDIS_CLUSTER_PASSWORD_FILE/);
  });

  it('keeps the last password when the file cannot be read', async () => {
    const passwordFile = join(dir, 'password');
    await writeFile(passwordFile, 'first\n');
    client = createRedisClient(
      { ...baseConfig, clusterHost: 'valkey', clusterUsername: 'app', clusterPasswordFile: passwordFile },
      { lazyConnect: true },
    );
    const pool = (client as unknown as { connectionPool: { findOrCreate: (node: object) => Redis } }).connectionPool;
    const node = pool.findOrCreate({ host: '127.0.0.1', port: 7000 });
    expect(node.options.password).toBe('first');

    await rm(passwordFile);
    expect(node.options.password).toBe('first');
    expect(node.duplicate().options.password).toBe('first');

    await writeFile(passwordFile, 'second');
    expect(node.options.password).toBe('second');
  });
});
