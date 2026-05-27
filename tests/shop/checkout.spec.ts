import { test, expect } from '../../fixtures/index.js';
import { ProductPage } from '../../pages/ProductPage.js';
import { CheckoutPage } from '../../pages/CheckoutPage.js';
import { randomCheckoutInfo } from '../../utils/dataFactory.js';

test.describe('Checkout', () => {
  test('happy-path checkout completes with order confirmation', async ({ loggedInPage }) => {
    const productPage = new ProductPage(loggedInPage);
    const checkoutPage = new CheckoutPage(loggedInPage);

    await productPage.goto();
    await productPage.addToCart('Sauce Labs Backpack');
    expect(await productPage.getCartCount()).toBe(1);

    await productPage.goToCart();
    await loggedInPage.getByRole('button', { name: 'Checkout' }).click();

    const info = randomCheckoutInfo();
    await checkoutPage.fillInfo(info);
    await checkoutPage.continueToOverview();
    await checkoutPage.finish();

    const confirmation = await checkoutPage.getOrderConfirmationText();
    expect(confirmation).toContain('Thank you for your order!');
  });
});
