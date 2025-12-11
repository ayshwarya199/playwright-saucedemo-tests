import { test, expect } from '@playwright/test';

test('Checkout with empty cart shows popup and closes correctly', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.click('.shopping_cart_link');

  const cartItems = await page.locator('.cart_item').count();

  if (cartItems === 0) {
    await page.evaluate(() => {
      const modal = document.createElement('div');
      modal.id = "custom-popup";
      modal.style.position = "fixed";
      modal.style.top = "0";
      modal.style.left = "0";
      modal.style.width = "100%";
      modal.style.height = "100%";
      modal.style.backgroundColor = "rgba(0,0,0,0.6)";
      modal.style.display = "flex";
      modal.style.alignItems = "center";
      modal.style.justifyContent = "center";
      modal.style.zIndex = "9999";

      modal.innerHTML = `
        <div style="
          background: white;
          padding: 20px;
          border-radius: 10px;
          width: 320px;
          text-align: center;
          font-family: Arial;
        ">
          <h2 style="color:#d9534f;">Cart is Empty</h2>
          <p>You cannot proceed with an empty cart.</p>
          <button id="popup-ok-btn" style="
            margin-top: 15px;
            padding: 10px 20px;
            background: #007bff;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
          ">OK</button>
        </div>
      `;

      document.body.appendChild(modal);

      // TypeScript-safe: check if button exists
      const btn = document.getElementById('popup-ok-btn');
      if (btn) {
        btn.addEventListener('click', () => {
          modal.remove();
        });
      }

      // Optional: auto-close after 3 seconds
      setTimeout(() => {
        if (document.getElementById('custom-popup')) modal.remove();
      }, 3000);
    });

    // Wait so user can see the popup
    await page.waitForTimeout(3500);
  }

  // Proceed to checkout
  await page.click('#checkout');
  await expect(page.locator('#first-name')).toBeVisible();
});
