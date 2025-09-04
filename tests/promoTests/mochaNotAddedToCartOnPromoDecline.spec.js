import { test } from '@playwright/test';
import { MenuPage } from '../../src/pages/MenuPage';
import { CartPage } from '../../src/pages/CartPage';

test('Discounted Mocha is not added to the Cart after promo rejecting', async ({ page }) => {
  const menuPage = new MenuPage(page);
  const cartPage = new CartPage(page);

  await menuPage.goto();
  await menuPage.addItem('Cappuccino');
  await menuPage.addItem('Espresso');
  await menuPage.addItem('Americano');
  await menuPage.declinePromo();
  await menuPage.goToCart();

  await cartPage.assertItemVisible('Espresso');
  await cartPage.assertItemVisible('Cappuccino');
  await cartPage.assertItemVisible('Americano');
  await cartPage.assertItemHidden('(Discounted) Mocha');
});
