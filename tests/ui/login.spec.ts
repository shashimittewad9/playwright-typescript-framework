import { test } from '../../src/fixtures/test';
import { InventoryPage } from '../../src/pages/InventoryPage';
import users from '../../test-data/users.json';

// Login tests start signed out, so they drop the saved session
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test('standard user can log in @smoke @mobile', async ({ page, loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);
    await new InventoryPage(page).expectLoaded();
  });

  test('locked out user sees an error', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.locked.username, users.locked.password);
    await loginPage.expectError('Sorry, this user has been locked out');
  });

  for (const c of users.invalid) {
    test(`shows an error for ${c.title}`, async ({ loginPage }) => {
      await loginPage.open();
      await loginPage.login(c.username, c.password);
      await loginPage.expectError(c.error);
    });
  }
});
