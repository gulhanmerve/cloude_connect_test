import { customer } from '../data/customer';
import { products, TAX_RATE } from '../data/products';
import { expect, test } from '../fixtures/test';

const { backpack, bikeLight } = products;

test.describe('Checkout', () => {
  test.beforeEach(async ({ loggedIn, inventoryPage, header, cartPage }) => {
    await inventoryPage.addToCart(backpack.name, bikeLight.name);
    await header.openCart();
    await cartPage.checkoutButton.click();
  });

  test('a customer can place an order', { tag: '@smoke' }, async ({ page, checkoutPage, header }) => {
    await checkoutPage.fillDetails(customer);
    await expect(checkoutPage.itemNames).toHaveText([backpack.name, bikeLight.name]);
    await checkoutPage.finishButton.click();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.confirmation).toHaveText('Thank you for your order!');
    await expect(header.cartBadge).toBeHidden();
  });

  test('the overview shows the correct subtotal, tax and total', async ({ checkoutPage }) => {
    await checkoutPage.fillDetails(customer);
    await expect(checkoutPage.finishButton).toBeVisible();

    const subtotal = backpack.price + bikeLight.price;
    const tax = subtotal * TAX_RATE;
    const summary = await checkoutPage.summary();

    expect(summary.subtotal).toBeCloseTo(subtotal, 2);
    expect(summary.tax).toBeCloseTo(tax, 2);
    expect(summary.total).toBeCloseTo(subtotal + tax, 2);
  });

  test('cancel returns to the cart and keeps its products', async ({ page, checkoutPage, cartPage }) => {
    await checkoutPage.cancelButton.click();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.itemNames).toHaveText([backpack.name, bikeLight.name]);
  });

  const missingFields = [
    { field: 'firstName', error: 'First Name is required' },
    { field: 'lastName', error: 'Last Name is required' },
    { field: 'postalCode', error: 'Postal Code is required' },
  ] as const;

  for (const { field, error } of missingFields) {
    test(`${field} is required`, async ({ page, checkoutPage }) => {
      await checkoutPage.fillDetails({ ...customer, [field]: '' });

      await expect(checkoutPage.error).toContainText(error);
      await expect(page).toHaveURL(/checkout-step-one\.html/);
    });
  }
});
