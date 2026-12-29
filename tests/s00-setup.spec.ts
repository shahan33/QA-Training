import { test, expect } from '@playwright/test';

// Setup check: if this test is green, your machine is ready for Week 2.
test('setup check - Sauce Demo login page opens', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Swag Labs');
  await expect(page.getByTestId('login-button')).toBeVisible();
});
