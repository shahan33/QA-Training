
import { Page, Locator, expect } from '@playwright/test';
import { count } from 'node:console';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByTestId('title');
    this.items = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }


  async two_items(Allproduct: string){
    const product = this.items.filter({ hasText: Allproduct });
    const addButton = product.getByRole('button', { name: 'Add to cart' });

    await addButton.click();
    //  await product.locator('xpath=../../..').getByRole('button', { name: 'Add to cart' }).click();
  }
  
  

  async Verify_count(Count: string) {
  await expect(this.cartBadge).toHaveText(Count);
   }

  // 'Sauce Labs Backpack' -> add-to-cart-sauce-labs-backpack
  async addToCart(productName: string) {
    const id = productName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
    await this.page.getByTestId(`add-to-cart-${id}`).click();
  }

  async sortBy(option: SortOption) {
    await this.sortDropdown.selectOption(option )


    // TODO: select the option on this.sortDropdown
    
  }

  async getPrices(): Promise<number[]> {
    const All_prices =await this.itemPrices.allTextContents()
    return All_prices.map(All_prices => Number(All_prices.replace('$', '')));
    // TODO: read all texts of this.itemPrices, turn '$29.99' into 29.99
    //throw new Error('TODO: InventoryPage.getPrices');
  }

  async getNames(): Promise<string[]> {
    const itemname = this.itemNames.allTextContents()
    return itemname

    // TODO: return all texts of this.itemNames

    //throw new Error('TODO: InventoryPage.getNames');
  }

  async openCart() {
    // TODO: click this.cartLink
    await this.cartLink.click();
    //throw new Error('TODO: InventoryPage.openCart');
  }
}
