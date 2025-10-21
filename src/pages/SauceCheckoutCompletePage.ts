import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SauceCheckoutCompletePage extends BasePage {
  readonly title: Locator;
  readonly header: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.locator('span.title');
    this.header = page.locator('.complete-header');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  async assertLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/checkout-complete\.html/);
    await expect(this.title).toHaveText(/Checkout: Complete!/i);
    await expect(this.header).toHaveText(/Thank you for your order!/i);
  }

  async backHome(): Promise<void> {
    await this.backHomeButton.click();
  }
}


