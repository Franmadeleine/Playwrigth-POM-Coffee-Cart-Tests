import { expect } from '@playwright/test';

export class CartPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://coffee-cart.app/cart');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async assertItemCost(itemName, expectedCost) {
    const row = this.page.locator('.list-item').filter({
      has: this.page.getByRole('button', { name: `Add one ${itemName}` }),
    });
    await expect(row).toContainText(expectedCost);
  }

  async addItemFromCart(itemName) {
    const plusButton = this.page.getByRole('button', { name: `Add one ${itemName}` });
    await plusButton.click();
  }

  async removeItemFromCart(itemName) {
    const minusButton = this.page.getByRole('button', { name: `Remove one ${itemName}` });
    await minusButton.click();
  }

  async removeOneItem(itemName) {
    // ✅ Método que estava faltando e causou erro
    await this.removeItemFromCart(itemName);
  }

  async removeItem(itemName) {
    await this.page.getByLabel(`Remove all ${itemName}`).click();
  }

  async assertItemVisible(itemName) {
    const item = this.page.getByRole('listitem').filter({ hasText: itemName });
    await expect(item).toBeVisible();
  }

  async assertItemHidden(itemName) {
    const item = this.page.getByRole('listitem').filter({ hasText: itemName });
    await expect(item).toBeHidden();
  }

  async assertEmptyMessageVisible() {
    await expect(this.page.getByText('No coffee, go add some.')).toBeVisible();
  }

  async assertEmptyCartMessage() {
    return this.assertEmptyMessageVisible();
  }

  async assertCappuccinoDetails() {
    await this.assertItemCost('Cappuccino', '$19.00');
  }

  async assertEspressoDetails() {
    await this.assertItemCost('Espresso', '$10.00');
  }
}
