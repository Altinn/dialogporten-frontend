import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { config, exitAfterCrash, runMigrationApp, startServer } = vi.hoisted(() => ({
  config: { migrationRun: false },
  exitAfterCrash: vi.fn(),
  runMigrationApp: vi.fn(),
  startServer: vi.fn(),
}));

vi.mock('../src/config.ts', () => ({ default: config }));
vi.mock('../src/instrumentation.ts', () => ({}));
vi.mock('../src/crashHandlers.ts', () => ({ exitAfterCrash, registerCrashHandlers: vi.fn() }));
vi.mock('../src/run-migration.ts', () => ({ runMigrationApp }));
vi.mock('../src/server.ts', () => ({ default: startServer }));

const runApp = async () => {
  vi.resetModules();
  await import('../src/app.ts');
};

describe('app', () => {
  beforeEach(() => {
    runMigrationApp.mockResolvedValue(undefined);
    startServer.mockResolvedValue(undefined);
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.doUnmock('../src/run-migration.ts');
  });

  it('runs the migration without exiting when MIGRATION_RUN is set', async () => {
    config.migrationRun = true;

    await runApp();

    expect(runMigrationApp).toHaveBeenCalledTimes(1);
    expect(startServer).not.toHaveBeenCalled();
    expect(exitAfterCrash).not.toHaveBeenCalled();
  });

  it('exits with an error when the migration cannot be loaded', async () => {
    config.migrationRun = true;
    const error = new Error('cannot load run-migration');
    vi.doMock('../src/run-migration.ts', () => {
      throw error;
    });

    await runApp();

    expect(exitAfterCrash).toHaveBeenCalledWith('Migration failed to start', expect.anything());
  });

  it('exits with an error when the server fails to start', async () => {
    config.migrationRun = false;
    const error = new Error('redis unavailable');
    startServer.mockRejectedValue(error);

    await runApp();

    expect(exitAfterCrash).toHaveBeenCalledWith('Server failed to start', error);
  });
});
