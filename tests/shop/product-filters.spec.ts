import { test, expect } from '../../fixtures/index.js';
import { ProductPage } from '../../pages/ProductPage.js';

test.describe('Product filters', () => {
  test('sort by price low to high — first item is cheapest', async ({ loggedInPage }) => {
    const productPage = new ProductPage(loggedInPage);
    await productPage.goto();
    await productPage.sortBy('lohi');

    const prices = await productPage.getInventoryItemPrices();
    expect(prices.length).toBeGreaterThan(1);
    expect(prices[0]).toBeLessThanOrEqual(prices[1] as number);
  });

  test('sort by name Z to A — first item starts with T', async ({ loggedInPage }) => {
    const productPage = new ProductPage(loggedInPage);
    await productPage.goto();
    await productPage.sortBy('za');

    const names = await productPage.getInventoryItemNames();
    expect(names.length).toBeGreaterThan(0);
    expect(names[0]).toMatch(/^T/);
  });
});
