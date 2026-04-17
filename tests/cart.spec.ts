import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import usersData from '../data/users.json';

const users = usersData.users;

test.describe('Cart Functionality - POM', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let page: Page;

  test.beforeEach(async ({ page: testPage }) => {
    page = testPage;
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    // Login before each test
    await loginPage.navigate();
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(/inventory/);
  });

  test('Add items to cart and verify', async ({ page }) => {
    // Add items to cart
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await page.waitForTimeout(1000); // Small delay between actions
    await inventoryPage.addProduct('Sauce Labs Bike Light');

    // Go to cart and verify items
    await page.waitForTimeout(1000); // Ensure items are added
    await inventoryPage.goToCart();
    await page.waitForURL('**/cart.html');
    await cartPage.verifyOnCartPage();

    // Verify cart items
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(2);

    const itemNames = await cartPage.getItemNames();
    expect(itemNames).toContain('Sauce Labs Backpack');
    expect(itemNames).toContain('Sauce Labs Bike Light');
  });

  test('Remove item from cart', async ({ page }) => {
    // Add item to cart
    await inventoryPage.addProduct('Sauce Labs Backpack');
    await page.waitForTimeout(1000); // Ensure item is added
    await inventoryPage.goToCart();
    await page.waitForURL('**/cart.html');

    // Remove item and verify
    await cartPage.removeItem('Sauce Labs Backpack');
    await page.waitForSelector(
      'div.cart_item:nth-child(1) > div.cart_item_label > div.inventory_item_name',
      { state: 'hidden' }
    );
    expect(await cartPage.getCartItemCount()).toBe(0);
  });

  test('Continue shopping works', async () => {
    // Go to cart
    await inventoryPage.goToCart();

    // Test continue shopping
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/inventory/);
  });

  test('Checkout button works', async () => {
    // Go to cart
    await inventoryPage.goToCart();

    // Test checkout
    await cartPage.goToCheckout();
    await expect(page).toHaveURL(/checkout-step-one/);
  });
});
