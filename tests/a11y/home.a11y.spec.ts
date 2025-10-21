import { test, expect } from "../../src/fixtures/test-fixtures";

// Basic a11y validation for homepage
// Scans entire page; customize by scoping to container if needed

test("homepage has no critical accessibility violations", async ({ page, a11yScan }) => {
  await page.goto("/");
  const { violations } = await a11yScan({
    includedImpacts: ["critical", "serious"],
  });
  expect(violations).toBe(0);
});
