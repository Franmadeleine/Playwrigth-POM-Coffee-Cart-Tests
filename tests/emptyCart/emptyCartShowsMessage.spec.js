import { test } from '@playwright/test';
import { CartPage } from '../../src/pages/CartPage';

test.describe('Carrinho vazio', () => {
  test('Exibe mensagem correta quando não há itens', async ({ page }) => {
    const cartPage = new CartPage(page);

    await cartPage.goto();
    await cartPage.assertEmptyCartMessage();
  });
});
