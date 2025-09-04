import { test } from '@playwright/test';
import { MenuPage } from '../../src/pages/MenuPage';

test('Cappuccino cup has correct cost', async ({ page }) => {
  const menuPage = new MenuPage(page);

  await menuPage.goto();
  await menuPage.assertItemCost('Cappuccino', '$19.00');
});
