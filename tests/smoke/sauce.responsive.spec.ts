import { test, expect } from "@playwright/test";
import { SauceLoginPage } from "../../src/pages/SauceLoginPage";
import { SauceInventoryPage } from "../../src/pages/SauceInventoryPage";

test.describe("Sauce Demo - Responsive", () => {
  test("login and inventory render across projects", async ({ page }) => {
    const login = new SauceLoginPage(page);
    await login.goto();
    await login.assertLoaded();
    await login.login("standard_user", "secret_sauce");

    const inventory = new SauceInventoryPage(page);
    await inventory.assertLoaded();

    // Basic responsive assertions that hold across desktop/mobile
    await expect(inventory.cartLink).toBeVisible();
    await expect(inventory.title).toHaveText(/Products/i);
  });
});


