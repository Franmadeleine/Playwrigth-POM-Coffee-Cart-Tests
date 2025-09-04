import { test } from '@playwright/test';
import { MenuPage } from '../../src/pages/MenuPage';
import { CartPage } from '../../src/pages/CartPage';

test('Cart updated correctly after clicking plus for drinks', async ({ page }) => {
  const menuPage = new MenuPage(page);
  const cartPage = new CartPage(page);

  await menuPage.goto();
  await menuPage.addItem('Cappuccino');
  await menuPage.addItem('Espresso');
  await menuPage.goToCart();

  // Espresso
  await cartPage.assertItemCost('Espresso', '$10.00');
  await cartPage.addItemFromCart('Espresso'); // clica no +
  await cartPage.assertItemCost('Espresso', '$20.00');

  // Cappuccino
  await cartPage.assertItemCost('Cappuccino', '$19.00');
  await cartPage.addItemFromCart('Cappuccino'); // clica no +
  await cartPage.assertItemCost('Cappuccino', '$38.00');

  // Total
  await menuPage.assertTotalIs('$58.00');
});
