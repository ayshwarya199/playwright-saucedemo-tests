import { test, expect } from '@playwright/test';

test('Cart badge updates correctly with multiple add/remove actions', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // Add multiple items
  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('#add-to-cart-sauce-labs-bike-light');
  await page.click('#add-to-cart-sauce-labs-bolt-t-shirt');

  await expect(page.locator('.shopping_cart_badge')).toHaveText('3');

  // Remove one item
  await page.click('#remove-sauce-labs-bike-light');
  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
});
