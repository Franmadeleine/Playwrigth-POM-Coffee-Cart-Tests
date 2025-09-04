import { test } from '@playwright/test';
import { MenuPage } from '../../src/pages/MenuPage';
import { CartPage } from '../../src/pages/CartPage';

test('Cart updated correctly after clicking minus for drinks', async ({ page }) => {
  const menuPage = new MenuPage(page);
  const cartPage = new CartPage(page);

  await menuPage.goto();
  await menuPage.addItem('Cappuccino');
  await menuPage.addItem('Espresso');
  await menuPage.goToCart();

  await cartPage.assertItemVisible('Espresso');
  await cartPage.removeOneItem('Espresso');
  await cartPage.assertItemHidden('Espresso');

  await cartPage.assertItemVisible('Cappuccino');
  await cartPage.removeOneItem('Cappuccino');
  await cartPage.assertItemHidden('Cappuccino');

  await cartPage.assertEmptyMessageVisible();
});
