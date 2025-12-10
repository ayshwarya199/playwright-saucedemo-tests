import { test, expect } from '@playwright/test';

test('Negative Login Test - Invalid Credentials', async ({ page }) => {
  // Go to login page
  await page.goto('https://www.saucedemo.com/');

  // Enter wrong username and password
  await page.fill('#user-name', 'wrong_user');
  await page.fill('#password', 'wrong_password');

  // Click Login
  await page.click('#login-button');

  // Verify error message is visible
  const errorMsg = page.locator('[data-test="error"]');
  await expect(errorMsg).toBeVisible();

  // Verify exact error text
  await expect(errorMsg).toHaveText(
    'Epic sadface: Username and password do not match any user in this service'
  );
});
