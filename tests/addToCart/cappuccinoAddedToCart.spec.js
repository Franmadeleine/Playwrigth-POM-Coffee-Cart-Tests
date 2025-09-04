import { test } from '@playwright/test';
import { MenuPage } from '../../src/pages/MenuPage';
import { CartPage } from '../../src/pages/CartPage';

test.describe('Adicionar Cappuccino ao Carrinho', () => {
  test('Usuário consegue adicionar cappuccino ao carrinho', async ({ page }) => {
    const menuPage = new MenuPage(page);
    const cartPage = new CartPage(page);

    await menuPage.goto();
    await menuPage.addCappuccinoToCart();
    await menuPage.openCart();

    await cartPage.assertCappuccinoDetails();
  });
});
