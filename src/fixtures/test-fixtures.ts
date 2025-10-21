import AxeBuilder from "@axe-core/playwright";
import { test as base, expect } from "@playwright/test";

type A11yScanOptions = {
  includedImpacts?: Array<"minor" | "moderate" | "serious" | "critical">;
};

export const test = base.extend<{
  a11yScan: (options?: A11yScanOptions) => Promise<{ violations: number }>;
}>({
  a11yScan: async ({ page }, use) => {
    await use(async (options?: A11yScanOptions) => {
      const results = await new AxeBuilder({ page }).analyze();
      const filtered = results.violations.filter((v) => {
        if (!options?.includedImpacts?.length) return true;
        return options.includedImpacts.includes((v.impact || "serious") as any);
      });
      return { violations: filtered.length };
    });
  },
});

export { expect };
