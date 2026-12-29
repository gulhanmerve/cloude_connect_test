import type { Locator, Page } from '@playwright/test';

/** The detail page of one product. */
export class ProductPage {
  /** Only the detail page has this button, so it proves that the page is open. */
  readonly backButton: Locator;
  readonly name: Locator;
  readonly price: Locator;

  constructor(page: Page) {
    this.backButton = page.getByTestId('back-to-products');
    this.name = page.getByTestId('inventory-item-name');
    this.price = page.getByTestId('inventory-item-price');
  }
}
