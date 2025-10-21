import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SauceInventoryPage extends BasePage {
  readonly title: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.locator("span.title");
    this.cartLink = page.locator(".shopping_cart_link");
    this.cartBadge = page.locator(".shopping_cart_badge");
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  async assertLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/inventory\.html/);
    await expect(this.title).toHaveText(/Products/i);
  }

  productCardByName(name: string): Locator {
    return this.page.locator('.inventory_item').filter({ has: this.page.locator('.inventory_item_name', { hasText: name }) });
  }

  async addToCartByName(name: string): Promise<void> {
    const card = this.productCardByName(name);
    await card.getByRole('button', { name: /add to cart/i }).click();
  }

  async openProductByName(name: string): Promise<void> {
    await this.page.locator('.inventory_item_name', { hasText: name }).click();
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async logout(): Promise<void> {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}


