import { products } from '../data/products';
import { expect, test } from '../fixtures/test';

test.describe('Product list', () => {
  test.beforeEach(async ({ loggedIn }) => {});

  test('shows every product with the correct price', { tag: '@smoke' }, async ({ inventoryPage }) => {
    await expect(inventoryPage.items).toHaveCount(Object.keys(products).length);

    for (const { name, price } of Object.values(products)) {
      await expect(inventoryPage.item(name).getByTestId('inventory-item-price')).toHaveText(`$${price}`);
    }
  });

  const names = Object.values(products).map((product) => product.name);
  const ascending = [...names].sort((a, b) => a.localeCompare(b, 'en'));

  test('sorts by name, A to Z', async ({ inventoryPage }) => {
    // A to Z is the default, so change the order first.
    await inventoryPage.sortBy('za');
    await inventoryPage.sortBy('az');
    await expect(inventoryPage.itemNames).toHaveText(ascending);
  });

  test('sorts by name, Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za');
    await expect(inventoryPage.itemNames).toHaveText([...ascending].reverse());
  });

  const prices = Object.values(products).map((product) => product.price);

  test('sorts by price, low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    await expect.poll(() => inventoryPage.prices()).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sorts by price, high to low', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('hilo');
    await expect.poll(() => inventoryPage.prices()).toEqual([...prices].sort((a, b) => b - a));
  });

  test('opens the detail page of the chosen product', async ({ page, inventoryPage, productPage }) => {
    const { name, price } = products.fleeceJacket;
    await inventoryPage.openDetails(name);

    await expect(page).toHaveURL(/inventory-item\.html/);
    // The URL changes before the new page is drawn, so wait for the page itself.
    await expect(productPage.backButton).toBeVisible();
    await expect(productPage.name).toHaveText(name);
    await expect(productPage.price).toHaveText(`$${price}`);
  });
});
