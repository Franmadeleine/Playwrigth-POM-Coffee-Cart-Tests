import { test } from '@playwright/test';
import { MenuPage } from '../../src/pages/MenuPage';

test('valor do Cappuccino no $19.00 é corretamente no total', async ({ page }) => {
  const menuPage = new MenuPage(page);

  await menuPage.goto();
  await menuPage.addItem('Cappuccino'); 
  await menuPage.assertTotalIs('$19.00');
});
