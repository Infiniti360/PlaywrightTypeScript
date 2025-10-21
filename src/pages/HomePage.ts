import { expect, Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  readonly heading: Locator;
  readonly moreInfo: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.locator("h1");
    // Be robust to content text variations by anchoring on destination domain
    this.moreInfo = page.locator('a[href*="iana.org/domains/example"]');
  }

  async assertLoaded(): Promise<void> {
    await expect(this.heading).toHaveText(/Example Domain/i);
    await expect(this.moreInfo).toBeVisible();
  }
}
