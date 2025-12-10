import { test, expect, Page } from '@playwright/test';

test.describe.serial('E2E Cart + Checkout Flow', () => {

  let page: Page;

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    page = await context.newPage();

    console.log("Logging in once...");

    await page.goto('https://www.saucedemo.com');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('Add multiple items to cart', async () => {
    console.log("Adding items...");

    await page.click('#add-to-cart-sauce-labs-backpack');
    await page.click('#add-to-cart-sauce-labs-bike-light');
    await page.click('#add-to-cart-sauce-labs-bolt-t-shirt');

    await expect(page.locator('.shopping_cart_badge')).toHaveText('3');
  });

  test('Checkout all items', async () => {
    console.log("Checking out...");

    await page.click('.shopping_cart_link');

    await expect(page.locator('.cart_item')).toHaveCount(3);

    await page.click('#checkout');

    await page.fill('#first-name', 'John');
    await page.fill('#last-name', 'Doe');
    await page.fill('#postal-code', '12345');
    await page.click('#continue');

    await expect(page.locator('.summary_info')).toBeVisible();

    await page.click('#finish');

    await expect(page.locator('h2.complete-header')).toHaveText(
      'THANK YOU FOR YOUR ORDER'
    );
  });
});

