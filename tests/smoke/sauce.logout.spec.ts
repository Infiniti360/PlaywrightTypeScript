import { test, expect } from "@playwright/test";
import { SauceLoginPage } from "../../src/pages/SauceLoginPage";
import { SauceInventoryPage } from "../../src/pages/SauceInventoryPage";

test.describe("Sauce Demo - Logout", () => {
  test("logs out via burger menu", async ({ page }) => {
    const login = new SauceLoginPage(page);
    await login.goto();
    await login.assertLoaded();
    await login.login("standard_user", "secret_sauce");

    const inventory = new SauceInventoryPage(page);
    await inventory.assertLoaded();
    await inventory.logout();

    // After logout, we should be back on login page
    await expect(page).toHaveURL(/\/\/?$/); // base login path
  });
});


