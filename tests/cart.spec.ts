import { products } from '../data/products';
import { expect, test } from '../fixtures/test';

const { backpack, bikeLight } = products;

test.describe('Cart', () => {
  test.beforeEach(async ({ loggedIn }) => {});

  test('contains the products that were added', { tag: '@smoke' }, async ({ inventoryPage, header, cartPage }) => {
    await expect(header.cartBadge).toBeHidden();
    await inventoryPage.addToCart(backpack.name, bikeLight.name);
    await expect(header.cartBadge).toHaveText('2');

    await header.openCart();
    await expect(cartPage.itemNames).toHaveText([backpack.name, bikeLight.name]);
  });

  test('a product can be removed on the product list', async ({ inventoryPage, header }) => {
    await inventoryPage.addToCart(backpack.name);
    await inventoryPage.removeButton(backpack.name).click();

    await expect(inventoryPage.addButton(backpack.name)).toBeVisible();
    await expect(header.cartBadge).toBeHidden();
  });

  test('a product can be removed in the cart', async ({ inventoryPage, header, cartPage }) => {
    await inventoryPage.addToCart(backpack.name, bikeLight.name);
    await header.openCart();
    await cartPage.remove(backpack.name);

    await expect(cartPage.itemNames).toHaveText([bikeLight.name]);
    await expect(header.cartBadge).toHaveText('1');
  });

  test('is empty after the last product is removed', async ({ inventoryPage, header, cartPage }) => {
    await inventoryPage.addToCart(backpack.name);
    await header.openCart();
    await cartPage.remove(backpack.name);

    await expect(cartPage.items).toHaveCount(0);
    await expect(header.cartBadge).toBeHidden();
  });

  test('keeps its products after a page reload', async ({ page, inventoryPage, header }) => {
    await inventoryPage.addToCart(backpack.name);
    await page.reload();

    await expect(header.cartBadge).toHaveText('1');
    await expect(inventoryPage.removeButton(backpack.name)).toBeVisible();
  });

  test('keeps its products when the customer continues shopping', async ({ page, inventoryPage, header, cartPage }) => {
    await inventoryPage.addToCart(backpack.name);
    await header.openCart();
    await cartPage.continueShoppingButton.click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(header.cartBadge).toHaveText('1');
  });
});
