
import { Page, Locator,expect } from '@playwright/test';
import test from 'node:test';

// TODO: complete this page object, following the pattern in LoginPage.ts
export class CartPage {
  readonly page: Page;
  readonly itemNames: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // TODO: itemNames = elements with data-test="inventory-item-name"
    // TODO: checkoutButton = data-test="checkout"
    this.itemNames = page.getByTestId('inventory-item-name');
    this.checkoutButton = page.getByTestId('checkout');
  }



  async verify_product_listing(item1: string, item2: string) {
  await expect(this.itemNames).toContainText([item1,item2]) 

  }
  async checkout() {
    this.checkoutButton.click();
    // TODO: click the checkout button
    //throw new Error('TODO: CartPage.checkout');
  }
}

