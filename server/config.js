import process from 'node:process';

export function loadConfig(overrides = {}) {
  const env = { ...process.env, ...overrides };
  const sessionSecret = env.SESSION_SECRET;
  if (!sessionSecret || sessionSecret.length < 32) {
    throw new Error('SESSION_SECRET must be at least 32 characters');
  }

  return {
    sessionSecret,
    databasePath: env.DATABASE_PATH || 'data/mpt-academy.sqlite',
    publicBaseUrl: env.PUBLIC_BASE_URL || 'http://localhost:3000',
    port: Number(env.PORT || 3000),
    nodeEnv: env.NODE_ENV || 'development',
  };
}
