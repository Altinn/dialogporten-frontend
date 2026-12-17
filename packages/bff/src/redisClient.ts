import { logger } from '@altinn/dialogporten-node-logger';
import config from './config.ts';
import { createRedisClient } from './createRedisClient.ts';

const redisClient = createRedisClient(config.redis);

const errorLogIntervalMs = 60_000;
let lastErrorLoggedAt = 0;

// During an outage the cluster reports an error every couple of seconds, so only one per interval is logged as an error.
const logRedisError = (err: Error, message: string) => {
  const now = Date.now();
  if (now - lastErrorLoggedAt < errorLogIntervalMs) {
    logger.debug(err, message);
    return;
  }
  lastErrorLoggedAt = now;
  logger.error(err, message);
};

redisClient.on('error', (err) => {
  logRedisError(err, 'Redis Client Error');
});

redisClient.on('node error', (err, node) => {
  logRedisError(err, `Redis Cluster node error (${node})`);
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
