import { logger } from '@altinn/dialogporten-node-logger';
import config from './config.ts';
import { createRedisClient } from './createRedisClient.ts';
import { logThrottled } from './throttledLog.ts';

const redisClient = createRedisClient(config.redis);

const errorKey = (kind: string, err: Error & { code?: string }) => `${kind}:${err.code ?? err.message}`;

redisClient.on('error', (err) => {
  logThrottled('error', errorKey('client', err), err, 'Redis Client Error');
});

redisClient.on('node error', (err, node) => {
  logThrottled('error', errorKey('node', err), err, `Redis Cluster node error (${node})`);
});

redisClient.on('connect', () => {
  logger.info('Redis Client Connected');
});

redisClient.on('ready', () => {
  logger.info('Redis Client Ready');
});

redisClient.on('close', () => {
  logger.info('Redis Client Closed');
});

redisClient.on('reconnecting', () => {
  logger.info('Redis Client Reconnecting');
});

export default redisClient;
