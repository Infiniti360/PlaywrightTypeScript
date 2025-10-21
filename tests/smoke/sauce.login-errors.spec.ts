import { test, expect } from "@playwright/test";
import { SauceLoginPage } from "../../src/pages/SauceLoginPage";

test.describe("Sauce Demo - Login error validations", () => {
  test("shows error when both fields are empty", async ({ page }) => {
    const login = new SauceLoginPage(page);
    await login.goto();
    await login.assertLoaded();
    await login.login("", "");
    await expect(login.error).toContainText(/Username is required/i);
  });

  test("shows error when password is missing", async ({ page }) => {
    const login = new SauceLoginPage(page);
    await login.goto();
    await login.assertLoaded();
    await login.login("standard_user", "");
    await expect(login.error).toContainText(/Password is required/i);
  });

  test("shows error when user is locked out", async ({ page }) => {
    const login = new SauceLoginPage(page);
    await login.goto();
    await login.assertLoaded();
    await login.login("locked_out_user", "secret_sauce");
    await expect(login.error).toContainText(/locked out/i);
  });

  test("shows error on invalid credentials", async ({ page }) => {
    const login = new SauceLoginPage(page);
    await login.goto();
    await login.assertLoaded();
    await login.login("not_a_user", "bad_password");
    await expect(login.error).toContainText(/do not match any user/i);
  });
});


