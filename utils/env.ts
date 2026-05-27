import 'dotenv/config';

function requireEnv(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined || value === '') {
    throw new Error(`Missing required env var: ${name}`);
  }
  return value;
}

const isCI = process.env['CI'] === 'true' || process.env['CI'] === '1';

export const env = {
  BASE_URL: process.env['BASE_URL'] ?? 'https://www.saucedemo.com',
  TEST_USER_USERNAME: requireEnv(
    'TEST_USER_USERNAME',
    isCI ? undefined : 'standard_user'
  ),
  TEST_USER_PASSWORD: requireEnv(
    'TEST_USER_PASSWORD',
    isCI ? undefined : 'secret_sauce'
  ),
  HEADLESS: process.env['HEADLESS'] !== 'false',
  CI: isCI,
} as const;
