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

  it('reads the password file once at startup', async () => {
    const passwordFile = join(dir, 'password');
    await writeFile(passwordFile, 'first\n');
    client = createRedisClient(
      { ...baseConfig, clusterHost: 'valkey', clusterUsername: 'app', clusterPasswordFile: passwordFile },
      { lazyConnect: true },
    );

    expect((client as Cluster).options.redisOptions).toMatchObject({ username: 'app', password: 'first' });
  });

  it('fails at startup when the password file cannot be read', () => {
    expect(() =>
      createRedisClient(
        { ...baseConfig, clusterHost: 'valkey', clusterPasswordFile: join(dir, 'missing') },
        { lazyConnect: true },
      ),
    ).toThrow(/Could not read REDIS_CLUSTER_PASSWORD_FILE/);
  });
});
