import { test, expect } from "@playwright/test";
import { SauceLoginPage } from "../../src/pages/SauceLoginPage";
import { SauceInventoryPage } from "../../src/pages/SauceInventoryPage";
import { SauceProductPage } from "../../src/pages/SauceProductPage";
import { SauceCartPage } from "../../src/pages/SauceCartPage";
import { SauceCheckoutStepOnePage } from "../../src/pages/SauceCheckoutStepOnePage";
import { SauceCheckoutStepTwoPage } from "../../src/pages/SauceCheckoutStepTwoPage";
import { SauceCheckoutCompletePage } from "../../src/pages/SauceCheckoutCompletePage";

test.describe("Sauce Demo - E2E", () => {
  test("can login, add product, and complete checkout", async ({ page }) => {
    const login = new SauceLoginPage(page);
    await login.goto();
    await login.assertLoaded();
    await login.login("standard_user", "secret_sauce");

    const inventory = new SauceInventoryPage(page);
    await inventory.assertLoaded();

    // Choose a stable product name present on the site
    const productName = "Sauce Labs Backpack";
    await inventory.addToCartByName(productName);
    await inventory.goToCart();

    const cart = new SauceCartPage(page);
    await cart.assertLoaded();
    await cart.assertHasItem(productName);
    await cart.checkout();

    const step1 = new SauceCheckoutStepOnePage(page);
    await step1.assertLoaded();
    await step1.fillInformation("John", "Doe", "12345");
    await step1.continue();

    const step2 = new SauceCheckoutStepTwoPage(page);
    await step2.assertLoaded();
    await step2.finish();

    const complete = new SauceCheckoutCompletePage(page);
    await complete.assertLoaded();
  });
});


