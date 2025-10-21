import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SauceCheckoutStepTwoPage extends BasePage {
  readonly title: Locator;
  readonly summary: Locator;
  readonly finishButton: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.locator('span.title');
    this.summary = page.locator('.summary_info');
    this.finishButton = page.locator('[data-test="finish"]');
  }

  async assertLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/checkout-step-two\.html/);
    await expect(this.title).toHaveText(/Checkout: Overview/i);
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}


