import { test, expect } from '../../src/fixtures/test';
import { newCustomer } from '../../src/utils/dataFactory';

const PRODUCTS = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];

test('completes an order end to end', async ({ inventoryPage, cartPage, checkoutPage }) => {
  let expectedTotal = 0;
  for (const product of PRODUCTS) {
    await inventoryPage.addToCart(product);
    const price = await inventoryPage.item(product).getByTestId('inventory-item-price').innerText();
    expectedTotal += Number(price.replace('$', ''));
  }

  await inventoryPage.cartLink.click();
  expect((await cartPage.itemNames()).sort()).toEqual([...PRODUCTS].sort());

  await cartPage.checkout();
  await checkoutPage.fillCustomer(newCustomer());
  expect(await checkoutPage.itemTotal()).toBeCloseTo(expectedTotal, 2);
  await checkoutPage.finish();
  await checkoutPage.expectComplete();
});
