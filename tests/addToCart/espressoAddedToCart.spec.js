import { test } from '@playwright/test';
import { MenuPage } from '../../src/pages/MenuPage';
import { CartPage } from '../../src/pages/CartPage';

test.describe('Adicionar Espresso ao Carrinho', () => {
  test('Usuário consegue adicionar espresso ao carrinho', async ({ page }) => {
    const menuPage = new MenuPage(page);
    const cartPage = new CartPage(page);

    await menuPage.goto();
    await menuPage.addEspressoToCart();
    await menuPage.openCart();

    await cartPage.assertEspressoDetails();
  });
});
