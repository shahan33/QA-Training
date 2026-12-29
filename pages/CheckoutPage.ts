
import { Page, Locator, expect } from '@playwright/test';
//import { Customer } from '../utils/data';

type Customer = {
  firstName: string;
  lastName: string;
  postalCode: string;
};
// TODO: complete this page object. data-test values on the checkout pages:
// firstName, lastName, postalCode, continue, finish, error, complete-header
export class CheckoutPage {
  readonly page: Page;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly error: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstName = page.getByTestId('firstName'); // example
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.finishButton = page.getByTestId('finish');
    this.error = page.getByTestId('error-button');
    this.completeHeader = page.getByTestId('complete-header');
  }

  async fillCustomer(customer: Customer) {
    await this.firstName.fill(customer.firstName)
    await this.lastName.fill(customer.lastName)
    await this.postalCode.fill(customer.postalCode);
    
    // TODO: fill first name, last name, postal code, then click Continue
    //throw new Error('TODO: CheckoutPage.fillCustomer');
  }

  async Continue1() {
    this.continueButton.click()
    // TODO: click Finish
    //throw new Error('TODO: CheckoutPage.finish');
  }
  async finish() {
    this.finishButton.click()
    await expect (this.completeHeader).toHaveText('Thank you for your order!');
    // TODO: click Finish
    //throw new Error('TODO: CheckoutPage.finish');
  }
}

