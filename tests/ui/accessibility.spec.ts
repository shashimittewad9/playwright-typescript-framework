import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../../src/fixtures/test';

test.describe('Accessibility', () => {
  test('inventory page has no critical WCAG A or AA issues', async ({ page, inventoryPage }) => {
    await inventoryPage.expectLoaded();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    const critical = results.violations.filter((v) => v.impact === 'critical');
    test.info().attach('axe-results', {
      body: JSON.stringify(results.violations, null, 2),
      contentType: 'application/json',
    });
    expect(critical, critical.map((v) => v.id).join(', ')).toEqual([]);
  });
});
