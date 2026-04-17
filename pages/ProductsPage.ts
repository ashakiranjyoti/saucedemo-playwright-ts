import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async addProductToCart(productName: string): Promise<void> {
    const product = this.page
      .locator('.inventory_item')
      .filter({ has: this.page.getByText(productName, { exact: true }) });

    await product.locator('button').filter({ hasText: 'Add to cart' }).click();
  }

  async removeProductFromCart(productName: string): Promise<void> {
    const product = this.page
      .locator('.inventory_item')
      .filter({ has: this.page.getByText(productName, { exact: true }) });

    await product.locator('button').filter({ hasText: 'Remove' }).click();
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async getProductByName(productName: string): Promise<{ button: Locator }> {
    const product = this.page
      .locator('.inventory_item')
      .filter({ has: this.page.getByText(productName, { exact: true }) });

    return {
      button: product.locator('button'),
    };
  }

  async getCartBadgeCount(): Promise<number> {
    const count = await this.cartBadge.textContent();
    return parseInt(count ?? '0', 10);
  }
}
