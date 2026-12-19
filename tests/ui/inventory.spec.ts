import { test, expect } from '../../src/fixtures/test';

test.describe('Inventory', () => {
  test('adding and removing an item updates the cart badge @smoke @mobile', async ({
    inventoryPage,
  }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.removeFromCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  for (const [label, descending] of [
    ['Price (low to high)', false],
    ['Price (high to low)', true],
  ] as const) {
    test(`sorts by ${label}`, async ({ inventoryPage }) => {
      await inventoryPage.sortBy(label);
      const prices = await inventoryPage.prices();
      const sorted = [...prices].sort((a, b) => (descending ? b - a : a - b));
      expect(prices).toEqual(sorted);
    });
  }
});
