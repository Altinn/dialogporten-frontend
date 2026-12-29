import { readFileSync } from 'node:fs';
import { Cluster, type ClusterOptions, Redis, type RedisOptions } from 'ioredis';
import { logThrottled } from './throttledLog.ts';

export type RedisClient = Redis | Cluster;

export interface RedisConfig {
  connectionString: string;
  clusterHost: string;
  clusterPort: number;
  clusterUsername: string;
  clusterPasswordFile: string;
}

const commandTimeoutMs = 3000;

export const waitUntilReady = (client: RedisClient, timeoutMs = commandTimeoutMs) => {
  if (!client.isCluster || client.status === 'ready') return Promise.resolve();
  return new Promise<void>((resolve) => {
    const done = () => {
      clearTimeout(timer);
      client.off('ready', done);
      resolve();
    };
    const timer = setTimeout(done, timeoutMs);
    client.once('ready', done);
  });
};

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

  let password = clusterPasswordFile ? readPassword(clusterPasswordFile) : undefined;

  // The DIS cache ACL denies INFO, which the per-node ready check sends.
  const redisOptions: RedisOptions = {
    username: clusterUsername || undefined,
    password,
    enableReadyCheck: false,
    commandTimeout: commandTimeoutMs,
  };

  const cluster = new Cluster([{ host: clusterHost, port: clusterPort }], {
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

  if (clusterPasswordFile) {
    const currentPassword = () => {
      try {
        password = readPassword(clusterPasswordFile);
      } catch (error) {
        logThrottled('warn', 'password-file', error, 'Could not read the Redis password file, using the last password');
      }
      return password;
    };
    // ioredis copies the password value into every node's options, and slot refreshes duplicate those options.
    // Defining a getter on each node reads the mounted Secret on every connection, so a rotated password
    // is used without a restart even by nodes created before the rotation.
    cluster.on('+node', (node: Redis) => {
      Object.defineProperty(node.options, 'password', {
        enumerable: true,
        configurable: true,
        get: currentPassword,
      });
    });
  }

  return cluster;
};
