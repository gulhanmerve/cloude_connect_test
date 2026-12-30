import type { Locator, Page } from '@playwright/test';
import type { Customer } from '../data/customer';

/** Covers the three checkout steps: customer details, overview, confirmation. */
export class CheckoutPage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly error: Locator;
  readonly itemNames: Locator;
  readonly finishButton: Locator;
  readonly confirmation: Locator;
  private readonly subtotal: Locator;
  private readonly tax: Locator;
  private readonly total: Locator;

  constructor(page: Page) {
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.cancelButton = page.getByTestId('cancel');
    this.error = page.getByTestId('error');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.finishButton = page.getByTestId('finish');
    this.confirmation = page.getByTestId('complete-header');
    this.subtotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
  }

  async fillDetails(details: Customer) {
    await this.firstName.fill(details.firstName);
    await this.lastName.fill(details.lastName);
    await this.postalCode.fill(details.postalCode);
    await this.continueButton.click();
  }

  async summary() {
    return {
      subtotal: await readAmount(this.subtotal),
      tax: await readAmount(this.tax),
      total: await readAmount(this.total),
    };
  }
}

async function readAmount(label: Locator): Promise<number> {
  const text = (await label.textContent()) ?? '';
  const amount = text.split('$')[1];
  if (!amount) throw new Error(`No amount found in "${text}"`);
  return Number(amount);
}
