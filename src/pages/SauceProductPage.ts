import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SauceProductPage extends BasePage {
  readonly name: Locator;
  readonly price: Locator;
  readonly addOrRemoveButton: Locator;
  readonly backButton: Locator;

  constructor(page: Page) {
    super(page);
    this.name = page.locator('.inventory_details_name');
    this.price = page.locator('.inventory_details_price');
    this.addOrRemoveButton = page.getByRole('button', { name: /(add to cart|remove)/i });
    this.backButton = page.locator('[data-test="back-to-products"]');
  }

  async assertLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/inventory-item\.html/);
    await expect(this.name).toBeVisible();
  }

  async addToCart(): Promise<void> {
    if (await this.addOrRemoveButton.innerText()).match(/add to cart/i) {
      await this.addOrRemoveButton.click();
    }
  }

  async removeFromCart(): Promise<void> {
    if (await this.addOrRemoveButton.innerText()).match(/remove/i) {
      await this.addOrRemoveButton.click();
    }
  }

  async backToProducts(): Promise<void> {
    await this.backButton.click();
  }
}


