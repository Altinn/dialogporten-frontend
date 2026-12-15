import { readFileSync } from 'node:fs';
import { Cluster, type ClusterOptions, Redis, type RedisOptions } from 'ioredis';

export type RedisClient = Redis | Cluster;

export interface RedisConfig {
  connectionString: string;
  clusterHost: string;
  clusterPort: number;
  clusterUsername: string;
  clusterPasswordFile: string;
}

export const createRedisClient = (
  { connectionString, clusterHost, clusterPort, clusterUsername, clusterPasswordFile }: RedisConfig,
  clusterOptions: ClusterOptions = {},
): RedisClient => {
  if (!clusterHost) {
    return new Redis(connectionString, { enableAutoPipelining: true });
  }

  // The DIS cache ACL denies INFO, which the ready check sends.
  const redisOptions: RedisOptions = { username: clusterUsername || undefined, enableReadyCheck: false };
  if (clusterPasswordFile) {
    // ioredis copies redisOptions into every node connection it opens, so reading the mounted
    // Secret here lets new connections use a rotated password without a restart.
    Object.defineProperty(redisOptions, 'password', {
      enumerable: true,
      get: () => readFileSync(clusterPasswordFile, 'utf8').trim(),
    });
  }

  return new Cluster([{ host: clusterHost, port: clusterPort }], {
    enableAutoPipelining: true,
    // Auto-pipelining routes a command by its first argument, which for EVAL is the script, not a key.
    autoPipeliningIgnoredCommands: ['eval'],
    ...clusterOptions,
    redisOptions,
  });
};
