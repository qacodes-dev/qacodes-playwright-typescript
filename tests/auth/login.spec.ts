import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';

test.describe('Login', () => {
  test('happy path — standard user can log in', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/\/inventory\.html/);
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('wrong credentials show error message', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('wrong_user', 'wrong_pass');
    const errorText = await loginPage.getErrorText();
    expect(errorText).toContain('Username and password do not match');
  });

  test('locked-out user sees locked-out error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('locked_out_user', 'secret_sauce');
    const errorText = await loginPage.getErrorText();
    expect(errorText).toContain('Sorry, this user has been locked out');
  });
});
