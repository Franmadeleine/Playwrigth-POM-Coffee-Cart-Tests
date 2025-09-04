import { expect } from '@playwright/test';

export class MenuPage {
  constructor(page) {
    this.page = page;
    this.totalPrice = this.page.locator('[data-test="checkout"]');
    this.cartButton = this.page.getByRole('link', { name: 'Cart page' });
  }

  async goto() {
    await this.page.goto('https://coffee-cart.app/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async addItem(itemName) {
    const card = this.page.locator(`[data-test="${itemName}"]`);
    await card.waitFor({ state: 'visible' });
    await card.click();
  }

  async addMultipleItems(itemName, quantity) {
    for (let i = 0; i < quantity; i++) {
      await this.addItem(itemName);
    }
  }

  async assertTotalIs(expectedTotal) {
    await expect(this.totalPrice).toContainText(`Total: ${expectedTotal}`);
  }

  async assertItemCost(itemName, expectedCost) {
    const itemLocator = this.page.locator(`[data-test="${itemName}"]`);
    const parent = this.page.getByRole('listitem').filter({ has: itemLocator });
    await expect(parent).toContainText(expectedCost);
  }

  async goToCart() {
    await this.cartButton.click();
    await this.page.waitForURL('**/cart');
  }

  async openCart() {
    await this.goToCart();
  }

  async acceptPromo() {
    await expect(this.page.getByText("It's your lucky day! Get an extra cup of Mocha for $4.")).toBeVisible();
    await this.page.getByRole('button', { name: 'Yes, of course!' }).click();
  }

  async declinePromo() {
    await expect(this.page.getByText("It's your lucky day! Get an extra cup of Mocha for $4.")).toBeVisible();
    await this.page.getByRole('button', { name: "Nah, I'll skip." }).click();
  }

  async addCappuccinoToCart() {
    await this.addItem('Cappuccino');
  }

  async addEspressoToCart() {
    await this.addItem('Espresso');
  }
}
