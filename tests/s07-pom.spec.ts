import { test, expect } from '../fixtures/pages';
import { randomCustomer } from '../utils/data';

/**
 * Session 7 - Page Object Model + custom fixtures.
 * Tests must use the page objects - no raw locators (page.getByTestId) inside this file.
 */

test('1. locked-out user sees an error (LoginPage)', async ({ loginPage }) => {
  await loginPage.open();
  await loginPage.login('locked_out_user', 'secret_sauce');
  await loginPage.expectError('locked out');
});

test('2. sort by price high to low (InventoryPage)', async ({ loggedIn }) => {
 

  // TODO: sort by 'hilo', get the prices, assert they are in descending order
  
});

test('3. sort by name Z to A (InventoryPage)', async ({ loggedIn }) => {
  
  // TODO: sort by 'za', get the names, assert they equal [...names].sort().reverse()
  //throw new Error('TODO: test 3');
});





test('4. full purchase of two items (all page objects)', async ({ loggedIn, cartPage, checkoutPage,page }) => {
 

  

  

  // TODO: add 'Sauce Labs Backpack' and 'Sauce Labs Bike Light', check the badge says 2,
  //       open the cart, check both names, checkout, fill a randomCustomer(), finish,
  //       assert completeHeader is 'Thank you for your order!'
  //throw new Error('TODO: test 4');
});








test('5. checkout without postal code shows an error', async ({ loggedIn, cartPage, checkoutPage }) => {
  

});
 
 
 
 
  // TODO: add any item, go to checkout, fill a customer with postalCode: ''
  //       assert the error contains 'Postal Code is required'
  //       hint: { ...randomCustomer(), postalCode: '' }
 // throw new Error('TODO: test 5');
//});

// TODO (Part C): add removeItem(productName) to pages/CartPage.ts, then write test 6 here:
// test('6. remove one of two items in the cart (CartPage.removeItem)', async ({ loggedIn, cartPage }) => { ... });
