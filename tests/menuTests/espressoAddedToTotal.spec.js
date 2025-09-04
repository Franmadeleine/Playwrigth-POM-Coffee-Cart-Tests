import { test } from '@playwright/test';
import { MenuPage } from '../../src/pages/MenuPage';

test('Espresso cost is added to Total on menu page', async ({ page }) => {
  const menuPage = new MenuPage(page);

  await menuPage.goto();
  await menuPage.addItem('Espresso');
  await menuPage.assertTotalIs('$10.00');
});
