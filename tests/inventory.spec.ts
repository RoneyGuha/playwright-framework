import { test, expect } from '../fixtures/pageFixtures';

test.describe('Inventory', () => {
  test('Products are sorted by price low to high', { tag: '@TC-5' }, async ({ loggedIn }) => {
    await loggedIn.sortBy('lohi');
    const prices = await loggedIn.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('Products are sorted by name Z to A', { tag: '@TC-6' }, async ({ loggedIn }) => {
    await loggedIn.sortBy('za');
    const names = await loggedIn.getNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('Product details page shows correct product', { tag: '@TC-7' }, async ({ loggedIn, productDetailsPage }) => {
    const product = 'Sauce Labs Backpack';
    await loggedIn.openItem(product);
    await expect(productDetailsPage.name).toHaveText(product);
    await expect(productDetailsPage.price).toHaveText('$29.99');
  });
});
