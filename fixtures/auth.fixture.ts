/**
 * Auth fixture — provides a `loggedInPage` that carries a valid Sauce Demo session.
 *
 * Strategy: on first use, it logs in via the UI and persists the browser storage
 * state to `storage-state/auth.json`. Subsequent test runs re-use that file,
 * avoiding redundant logins without coupling tests through shared browser context
 * state. Each test gets its own fresh context loaded from the saved state.
 */

import { test as base, type BrowserContext, type Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { LoginPage } from '../pages/LoginPage.js';
import { env } from '../utils/env.js';

const STATE_PATH = path.join(process.cwd(), 'storage-state', 'auth.json');

type AuthFixtures = {
  loggedInPage: Page;
};

export const test = base.extend<AuthFixtures>({
  loggedInPage: async ({ browser }, use) => {
    let context: BrowserContext;

    if (!fs.existsSync(STATE_PATH)) {
      const setupContext = await browser.newContext();
      const setupPage = await setupContext.newPage();
      const loginPage = new LoginPage(setupPage);
      await loginPage.goto();
      await loginPage.login(env.TEST_USER_USERNAME, env.TEST_USER_PASSWORD);
      fs.mkdirSync(path.dirname(STATE_PATH), { recursive: true });
      await setupPage.context().storageState({ path: STATE_PATH });
      await setupContext.close();
    }

    context = await browser.newContext({ storageState: STATE_PATH });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },
});
