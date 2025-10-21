import { test, expect } from "@playwright/test";
import { SauceLoginPage } from "../../src/pages/SauceLoginPage";
import { SauceInventoryPage } from "../../src/pages/SauceInventoryPage";
import { SauceCartPage } from "../../src/pages/SauceCartPage";

test.describe("Sauce Demo - Workflow with console monitoring", () => {
  test("no console errors during add-to-cart workflow", async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    const login = new SauceLoginPage(page);
    await login.goto();
    await login.login("standard_user", "secret_sauce");

    const inventory = new SauceInventoryPage(page);
    await inventory.assertLoaded();
    await inventory.addToCartByName("Sauce Labs Bike Light");
    await inventory.addToCartByName("Sauce Labs Bolt T-Shirt");
    await inventory.goToCart();

    const cart = new SauceCartPage(page);
    await cart.assertLoaded();
    await cart.assertHasItem("Sauce Labs Bike Light");
    await cart.assertHasItem("Sauce Labs Bolt T-Shirt");

    expect(consoleErrors, `Console errors during workflow:\n${consoleErrors.join("\n")}`).toHaveLength(0);
  });
});


