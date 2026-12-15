import { logger } from '@altinn/dialogporten-node-logger';
import config from './config.ts';
import { createRedisClient } from './createRedisClient.ts';

const redisClient = createRedisClient(config.redis);

redisClient.on('error', (err) => {
  logger.error(err, 'Redis Client Error');
});

redisClient.on('node error', (err, node) => {
  logger.error(err, `Redis Cluster node error (${node})`);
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
