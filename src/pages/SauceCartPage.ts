import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SauceCartPage extends BasePage {
  readonly title: Locator;
  readonly items: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.locator('span.title');
    this.items = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  async assertLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/cart\.html/);
    await expect(this.title).toHaveText(/Your Cart/i);
  }

  async assertHasItem(name: string): Promise<void> {
    const item = this.items.filter({ has: this.page.locator('.inventory_item_name', { hasText: name }) });
    await expect(item).toHaveCount(1);
  }

  async removeItem(name: string): Promise<void> {
    const item = this.items.filter({ has: this.page.locator('.inventory_item_name', { hasText: name }) });
    await item.getByRole('button', { name: /remove/i }).click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}


