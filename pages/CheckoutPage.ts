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
    this.lastName = page.getByTestId('');
    this.postalCode = page.getByTestId('');
    this.continueButton = page.getByTestId('');
    this.finishButton = page.getByTestId('');
    this.error = page.getByTestId('');
    this.completeHeader = page.getByTestId('');
  }

  async fillCustomer(customer: Customer) {
    
    
    // TODO: fill first name, last name, postal code, then click Continue
    //throw new Error('TODO: CheckoutPage.fillCustomer');
  }

  async Continue1() {
  
    // TODO: click Finish
    //throw new Error('TODO: CheckoutPage.finish');
  }
  async finish() {
   
    // TODO: click Finish
    //throw new Error('TODO: CheckoutPage.finish');
  }
}
