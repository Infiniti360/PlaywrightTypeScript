import { test, expect } from "../../src/fixtures/test-fixtures";
import { SauceLoginPage } from "../../src/pages/SauceLoginPage";

test.describe("Sauce Demo login smoke", () => {
  test("login page loads and shows key elements with no console errors", async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    const login = new SauceLoginPage(page);
    await login.goto();
    await login.assertLoaded();

    expect(consoleErrors, `Console errors:\n${consoleErrors.join("\n")}`).toHaveLength(0);
  });

  test("all links respond < 400 via HEAD", async ({ page }) => {
    await page.goto("/");
    const hrefs = await page
      .locator("a[href]")
      .evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));

    for (const url of hrefs) {
      const resp = await page.request.head(url);
      expect(resp.status(), `Broken link: ${url}`).toBeLessThan(400);
    }
  });
});
