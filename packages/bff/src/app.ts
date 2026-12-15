#!/usr/bin/env -S node --import @swc-node/register/esm-register
import 'reflect-metadata';
import config from './config.ts';
import { exitAfterCrash, registerCrashHandlers } from './crashHandlers.ts';
import './instrumentation.ts';

registerCrashHandlers();

try {
  // There is a race-condition where fastify, redis and postgres is booted before the instrumentation is ready.
  // By starting the app or migration in a function we avoid the imports being hoisted, and we ensure that the instrumentation is ready before the app is started.
  if (config.migrationRun) {
    const { runMigrationApp } = await import('./run-migration.ts');
    await runMigrationApp();
  } else {
    const { default: startServer } = await import('./server.ts');
    await startServer();
  }
} catch (error) {
  exitAfterCrash(config.migrationRun ? 'Migration failed to start' : 'Server failed to start', error);
}
