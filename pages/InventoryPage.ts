import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly cartIcon: Locator;
  readonly inventoryItems: Locator;
  readonly addToCartButtons: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartIcon = page.locator('.shopping_cart_link');
    this.inventoryItems = page.locator('.inventory_item');
    this.addToCartButtons = page.locator('button').filter({ hasText: 'Add to cart' });
  }

  async addProduct(productName: string): Promise<void> {
    const product = this.page
      .locator('.inventory_item')
      .filter({ has: this.page.getByText(productName, { exact: true }) });
    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  async addFirstProduct(): Promise<void> {
    await this.addToCartButtons.first().click();
  }

  async addProductByName(productName: string): Promise<void> {
    await this.addProduct(productName);
  }

  async goToCart(): Promise<void> {
    await this.cartIcon.click();
  }

  async openCart(): Promise<void> {
    await this.goToCart();
  }

  async getInventoryItemNames(): Promise<string[]> {
    return this.page.locator('.inventory_item_name').allTextContents();
  }
}
