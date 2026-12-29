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

const readPassword = (file: string) => {
  try {
    return readFileSync(file, 'utf8').trim();
  } catch (error) {
    throw new Error(`Could not read REDIS_CLUSTER_PASSWORD_FILE ${file}`, { cause: error });
  }
};

export const createRedisClient = (
  { connectionString, clusterHost, clusterPort, clusterUsername, clusterPasswordFile }: RedisConfig,
  clusterOptions: ClusterOptions = {},
): RedisClient => {
  if (!clusterHost) {
    return new Redis(connectionString, { enableAutoPipelining: true });
  }

  // The DIS cache ACL denies INFO, which the per-node ready check sends.
  const redisOptions: RedisOptions = {
    username: clusterUsername || undefined,
    password: clusterPasswordFile ? readPassword(clusterPasswordFile) : undefined,
    enableReadyCheck: false,
    commandTimeout: commandTimeoutMs,
  };

  return new Cluster([{ host: clusterHost, port: clusterPort }], {
    // Cluster auto-pipelining waits for the first slot map regardless of the offline queue, and it crashes on a command
    // for a slot missing from a partial slot map.
    enableAutoPipelining: false,
    // While no node is reachable the cluster would queue commands until it reconnects, hanging requests during an outage.
    enableOfflineQueue: false,
    // The cluster ready check runs after the slots refresh, while commands resumed by that refresh already hit the
    // disabled offline queue. Without it the cluster is ready as soon as the slots are known.
    enableReadyCheck: false,
    ...clusterOptions,
    redisOptions,
  });
};
