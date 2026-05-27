import type { Page, Locator } from '@playwright/test';

type SortOption = 'az' | 'za' | 'lohi' | 'hihi';

const SORT_VALUES: Record<SortOption, string> = {
  az: 'az',
  za: 'za',
  lohi: 'lohi',
  hihi: 'hihi',
};

// Maps product display names to their data-test add-to-cart button IDs.
const ADD_TO_CART_DATA_TEST: Record<string, string> = {
  'Sauce Labs Backpack': 'add-to-cart-sauce-labs-backpack',
  'Sauce Labs Bike Light': 'add-to-cart-sauce-labs-bike-light',
  'Sauce Labs Bolt T-Shirt': 'add-to-cart-sauce-labs-bolt-t-shirt',
  'Sauce Labs Fleece Jacket': 'add-to-cart-sauce-labs-fleece-jacket',
  'Sauce Labs Onesie': 'add-to-cart-sauce-labs-onesie',
  'Test.allTheThings() T-Shirt (Red)': 'add-to-cart-test.allthethings()-t-shirt-(red)',
};

export class ProductPage {
  readonly title: Locator;
  readonly inventoryList: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(readonly page: Page) {
    this.title = page.locator('.title');
    this.inventoryList = page.locator('.inventory_list');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async goto(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortDropdown.selectOption(SORT_VALUES[option]);
  }

  async addToCart(productName: string): Promise<void> {
    const dataTest = ADD_TO_CART_DATA_TEST[productName];
    if (dataTest !== undefined) {
      await this.page.locator(`[data-test="${dataTest}"]`).click();
    } else {
      // Fallback: locate the inventory card containing the product name,
      // then click its "Add to cart" button within that card.
      const card = this.page.locator('.inventory_item').filter({ hasText: productName });
      await card.getByRole('button', { name: 'Add to cart' }).click();
    }
  }

  async getCartCount(): Promise<number> {
    if (await this.cartBadge.isVisible()) {
      const text = await this.cartBadge.innerText();
      return parseInt(text, 10);
    }
    return 0;
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async getInventoryItemPrices(): Promise<number[]> {
    const priceLocators = this.page.locator('.inventory_item_price');
    const count = await priceLocators.count();
    const prices: number[] = [];
    for (let i = 0; i < count; i++) {
      const text = await priceLocators.nth(i).innerText();
      prices.push(parseFloat(text.replace('$', '')));
    }
    return prices;
  }

  async getInventoryItemNames(): Promise<string[]> {
    const nameLocators = this.page.locator('.inventory_item_name');
    const count = await nameLocators.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
      names.push(await nameLocators.nth(i).innerText());
    }
    return names;
  }
}
