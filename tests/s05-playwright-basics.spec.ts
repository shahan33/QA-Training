import { test, expect } from '@playwright/test';

/**
 * Session 5 - Playwright basics on https://www.saucedemo.com
 * Write each test where it says TODO, then delete the `throw` line.
 * Run:  npm run check:s05      (add --headed to watch, --ui for UI mode)
 * Tip:  npx playwright codegen https://www.saucedemo.com  records clicks as code - use it to find locators.
 * This config sets testIdAttribute to 'data-test', so  page.getByTestId('username')  finds  data-test="username".
 */

test.describe('Login', () => {
  // EXAMPLE - this one is complete. Read every line and make sure you can explain it.
  test('1. standard_user can log in and sees Products', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('title')).toHaveText('Products');
  });

  test('2. locked_out_user sees the locked-out error', async ({ page }) => {

    await page.goto('/');
    await page.getByTestId('username').fill('locked_out_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();
     await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Sorry, this user has been locked out.')
    // TODO: log in as locked_out_user / secret_sauce
    // TODO: assert the element with data-test="error" has the exact text:
    //       Epic sadface: Sorry, this user has been locked out.
    //throw new Error('TODO: test 2 not written yet');
  });


  test('3. empty username shows "Username is required"', async ({ page }) => {
    await page.goto('/')
    await page.getByTestId('login-button').click();
    await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username is required')

   // TODO: open the page, click Login without typing anything

   // TODO: assert the error CONTAINS 'Username is required'  (hint: toContainText)

  ///throw new Error('TODO: test 3 not written yet');

 });
 
});

test.describe('Shopping', () => {

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();
   

// TODO: log in as standard_user here so every test below starts on the Products page

 });




test('4. the inventory shows 6 products', async ({ page }) => {
   
await expect(page.locator('[data-test="inventory-item-name"]')).toHaveCount(6);

 // TODO: assert there are 6 elements with data-test="inventory-item"  (hint: toHaveCount)

//  throw new Error('TODO: test 4 not written yet');

 });




test('5. adding the backpack shows 1 on the cart badge', async ({ page }) => {

  await page.getByTestId('add-to-cart-sauce-labs-backpack').click()
  expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  
 // TODO: click data-test="add-to-cart-sauce-labs-backpack"

 // TODO: assert data-test="shopping-cart-badge" has text '1'
expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible()

 // TODO: assert the button data-test="remove-sauce-labs-backpack" is visible
 

 //throw new Error('TODO: test 5 not written yet');

 });




test('6. logout returns to the login page', async ({ page }) => {
  await page.locator('#react-burger-menu-btn').click();
  await page.locator('[data-test="logout-sidebar-link"]').click();
 await expect(page.locator('[data-test="login-button"]')).toBeVisible();
 

 // TODO: open the menu (the button has id="react-burger-menu-btn" - use page.locator('#react-burger-menu-btn'))

 // TODO: click data-test="logout-sidebar-link"

 // TODO: assert the Login button is visible again

  //throw new Error('TODO: test 6 not written yet');

 });

});