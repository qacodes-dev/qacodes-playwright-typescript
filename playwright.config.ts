import { defineConfig, devices } from '@playwright/test';
import { env } from './utils/env.js';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env['CI'] ? 1 : 0,
  workers: process.env['CI'] ? 2 : undefined,
  reporter: [
    ['html'],
    ['json', { outputFile: 'playwright-report/results.json' }],
  ],
  use: {
    baseURL: env.BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      // Primary browser — runs all tests; shop tests use the auth fixture which
      // manages storage-state/auth.json; login tests use the base page fixture.
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      // Logged-out tests only — validates the login flow without stored state.
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
      testMatch: ['**/auth/login.spec.ts'],
    },
    {
      // Logged-out tests only — validates the login flow without stored state.
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
      testMatch: ['**/auth/login.spec.ts'],
    },
  ],
});
