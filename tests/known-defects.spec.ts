import { customer } from '../data/customer';
import { products } from '../data/products';
import { users } from '../data/users';
import { expect, test } from '../fixtures/test';

/**
 * Each test describes the CORRECT behaviour of something the shop gets wrong.
 * test.fail() tells Playwright to expect the failure. When the shop fixes the
 * defect, the test is reported as "expected to fail, but passed", and the
 * test.fail() line can be deleted.
 */
test.describe('Known defects', () => {
  test('checkout is disabled while the cart is empty', async ({ loggedIn, header, cartPage }) => {
    test.fail(true, 'The shop lets a customer check out without any product.');

    await header.openCart();
    await expect(cartPage.checkoutButton).toBeDisabled();
  });

  test.describe('problem_user', () => {
    test.beforeEach(async ({ page, loginPage }) => {
      await loginPage.goto();
      await loginPage.login(users.problem);
      await expect(page).toHaveURL(/inventory\.html/);
    });

    test('products can be sorted', async ({ inventoryPage }) => {
      test.fail(true, 'The sort menu does nothing for this user.');

      await inventoryPage.sortBy('za');
      await expect(inventoryPage.itemNames.first()).toHaveText(products.redShirt.name);
    });

    test('the last name can be entered at checkout', async ({ header, cartPage, checkoutPage }) => {
      test.fail(true, 'Text typed into Last Name goes into First Name.');

      await header.openCart();
      await cartPage.checkoutButton.click();
      await checkoutPage.lastName.fill(customer.lastName);
      await expect(checkoutPage.lastName).toHaveValue(customer.lastName);
    });
  });
});
