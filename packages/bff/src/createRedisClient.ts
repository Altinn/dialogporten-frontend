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

const commandTimeoutMs = 3000;

export const createRedisClient = (
  { connectionString, clusterHost, clusterPort, clusterUsername, clusterPasswordFile }: RedisConfig,
  clusterOptions: ClusterOptions = {},
): RedisClient => {
  if (!clusterHost) {
    return new Redis(connectionString, { enableAutoPipelining: true });
  }

  // The DIS cache ACL denies INFO, which the ready check sends.
  const redisOptions: RedisOptions = {
    username: clusterUsername || undefined,
    enableReadyCheck: false,
    commandTimeout: commandTimeoutMs,
  };

  const cluster = new Cluster([{ host: clusterHost, port: clusterPort }], {
    enableAutoPipelining: true,
    // Auto-pipelining routes a command by its first argument, which for EVAL is the script, not a key.
    autoPipeliningIgnoredCommands: ['eval'],
    // While no node is reachable the cluster would queue commands until it reconnects, hanging requests during an outage.
    enableOfflineQueue: false,
    ...clusterOptions,
    redisOptions,
  });

  if (clusterPasswordFile) {
    // ioredis copies the password value into every node's options, and slot refreshes duplicate those options.
    // Defining a getter on each node reads the mounted Secret on every connection, so a rotated password
    // is used without a restart even by nodes created before the rotation.
    cluster.on('+node', (node: Redis) => {
      Object.defineProperty(node.options, 'password', {
        enumerable: true,
        configurable: true,
        get: () => readFileSync(clusterPasswordFile, 'utf8').trim(),
      });
    });
  }

  return cluster;
};
