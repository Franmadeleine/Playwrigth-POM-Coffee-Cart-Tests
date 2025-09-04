import { test } from '@playwright/test';
import { MenuPage } from '../../src/pages/MenuPage';
import { CartPage } from '../../src/pages/CartPage';

test('Cart cleaned after page refresh', async ({ page }) => {
  const menuPage = new MenuPage(page);
  const cartPage = new CartPage(page);

  await menuPage.goto();
  await menuPage.addItem('Cappuccino');
  await menuPage.addItem('Espresso');
  await menuPage.goToCart();

  await cartPage.assertItemVisible('Cappuccino');
  await page.reload();
  await cartPage.assertItemHidden('Cappuccino');
  await cartPage.assertEmptyMessageVisible();
});
