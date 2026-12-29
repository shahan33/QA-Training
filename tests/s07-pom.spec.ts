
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
  await loggedIn.sortBy('hilo')
  const prices = await loggedIn.getPrices()
  expect(prices).toEqual([...prices].sort((a,b)=> b -a));
  // TODO: sort by 'hilo', get the prices, assert they are in descending order
  
});

test('3. sort by name Z to A (InventoryPage)', async ({ loggedIn }) => {
  const sorting2 = await loggedIn.sortBy('za')
  const name2=await loggedIn.getNames()
  //console.log(name2)
  const name3=expect(name2).toEqual([...name2].sort().reverse());
  //console.log (name3)
  // TODO: sort by 'za', get the names, assert they equal [...names].sort().reverse()
  //throw new Error('TODO: test 3');
});





test('4. full purchase of two items (all page objects)', async ({ loggedIn, cartPage, checkoutPage,page }) => {
  const value_1 = 'Sauce Labs Backpack';
  const value_2 = 'Sauce Labs Bike Light';
  await loggedIn.two_items(value_1)
  await loggedIn.two_items(value_2)

  await loggedIn.Verify_count('2');
  await loggedIn.openCart()
  await cartPage.verify_product_listing(value_1, value_2)

  await cartPage.checkout()

  await checkoutPage.fillCustomer({
  firstName: 'Shahan',
  lastName: 'Butt',
  postalCode: '46001'
});
  await checkoutPage.Continue1()
  await checkoutPage.finish()

  

  // TODO: add 'Sauce Labs Backpack' and 'Sauce Labs Bike Light', check the badge says 2,
  //       open the cart, check both names, checkout, fill a randomCustomer(), finish,
  //       assert completeHeader is 'Thank you for your order!'
  //throw new Error('TODO: test 4');
});








test('5. checkout without postal code shows an error', async ({ loggedIn, cartPage, checkoutPage }) => {
   await loggedIn.two_items('Sauce Labs Backpack');

  await loggedIn.openCart();

  await cartPage.checkout();

  await checkoutPage.fillCustomer({
    ...randomCustomer(),
    postalCode: ''
  });

  await checkoutPage.Continue1();

  await expect(checkoutPage.page.getByTestId('error'))
    .toContainText('Postal Code is required');

});
 
 
 
 
  // TODO: add any item, go to checkout, fill a customer with postalCode: ''
  //       assert the error contains 'Postal Code is required'
  //       hint: { ...randomCustomer(), postalCode: '' }
 // throw new Error('TODO: test 5');
//});

// TODO (Part C): add removeItem(productName) to pages/CartPage.ts, then write test 6 here:
// test('6. remove one of two items in the cart (CartPage.removeItem)', async ({ loggedIn, cartPage }) => { ... });


