import fs from 'node:fs';
import { test, expect } from '../../src/fixtures/test';
import { LoginPage } from '../../src/pages/LoginPage';

/**
 * Visual regression checks. Baselines are recorded on the CI Linux runner (Actions > playwright >
 * Run workflow > update snapshots), so fonts and rendering match. Until a baseline exists the
 * test is skipped instead of failing.
 */
function skipWithoutBaseline(name: string) {
  const baseline = test.info().snapshotPath(name);
  test.skip(
    !fs.existsSync(baseline) && test.info().config.updateSnapshots !== 'all',
    `No baseline yet for ${name}`,
  );
}

test.describe('Visual @visual', () => {
  test('login page looks the same', async ({ browser }) => {
    skipWithoutBaseline('login-page.png');
    const context = await browser.newContext({ storageState: { cookies: [], origins: [] } });
    const page = await context.newPage();
    await new LoginPage(page).open();
    await expect(page).toHaveScreenshot('login-page.png', { fullPage: true });
    await context.close();
  });

  test('product card looks the same', async ({ inventoryPage }) => {
    skipWithoutBaseline('backpack-card.png');
    await expect(inventoryPage.item('Sauce Labs Backpack')).toHaveScreenshot('backpack-card.png');
  });

  test('cart badge looks the same after adding an item', async ({ page, inventoryPage }) => {
    skipWithoutBaseline('header-with-badge.png');
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await expect(page.getByTestId('primary-header')).toHaveScreenshot('header-with-badge.png');
    await inventoryPage.removeFromCart('Sauce Labs Backpack');
  });
});
