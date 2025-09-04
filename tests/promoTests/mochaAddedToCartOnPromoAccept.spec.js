import { test } from '@playwright/test';
import { MenuPage } from '../../src/pages/MenuPage';
import { CartPage } from '../../src/pages/CartPage';

test('Discounted Mocha added to the Cart after promo accepting', async ({ page }) => {
  const menuPage = new MenuPage(page);
  const cartPage = new CartPage(page);

  await menuPage.goto();
  await menuPage.addItem('Cappuccino');
  await menuPage.addItem('Espresso');
  await menuPage.addItem('Americano');
  await menuPage.acceptPromo();
  await menuPage.goToCart();

  await cartPage.assertItemCost('Espresso', '$10.00');
  await cartPage.assertItemCost('(Discounted) Mocha', '$4.00');
  await cartPage.assertItemCost('Cappuccino', '$19.00');
  await cartPage.assertItemCost('Americano', '$7.00');
});
