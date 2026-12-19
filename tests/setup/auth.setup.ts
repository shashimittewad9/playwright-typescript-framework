import { test as setup } from '@playwright/test';
import users from '../../test-data/users.json';

export const STORAGE_STATE = '.auth/standard-user.json';

/** Logs in once and saves the session, so UI tests start already signed in. */
setup('log in as the standard user', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(users.standard.username);
  await page.getByPlaceholder('Password').fill(users.standard.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL('**/inventory.html');
  await page.context().storageState({ path: STORAGE_STATE });
});
