import { test, expect } from '@playwright/test';

/**
 * Session 6 - Part B: this file has 4 bugs. (Bugs in the TEST, not in the website.)
 * Run:  npx playwright test tests/s06-debug-me.spec.ts --debug     (or --ui)
 * Find and fix each bug. Write a 1-line comment  // FIX: ...  above every line you change.
 * Do NOT fix by deleting assertions or adding waitForTimeout.
 */

test('sort products by price, low to high', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.locator('[data-test="login-btn"]').click();

  await expect(page.getByTestId('title')).toHaveText('Product');

  page.getByTestId('product-sort-container').selectOption('lohi');

  const priceTexts = await page.getByTestId('inventory-item-price').allTextContents();
  const prices = priceTexts.map((t) => Number(t.replace('$', '')));

  expect(prices[prices.length - 1]).toBe(Math.min(...prices));
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});
