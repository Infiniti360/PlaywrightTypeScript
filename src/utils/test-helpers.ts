import { Page } from "@playwright/test";

export async function waitForNetworkIdle(page: Page, quietMs = 500): Promise<void> {
  let timeout: NodeJS.Timeout | undefined;
  let resolveFn: () => void;
  let inflight = 0;

  await new Promise<void>((resolve) => {
    resolveFn = resolve;

    const done = () => {
      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(() => resolveFn(), quietMs);
    };

    page.on("request", () => {
      inflight += 1;
      if (timeout) clearTimeout(timeout);
    });

    page.on("requestfinished", () => {
      inflight -= 1;
      if (inflight === 0) done();
    });

    page.on("requestfailed", () => {
      inflight -= 1;
      if (inflight === 0) done();
    });
  });
}

export function collectConsoleErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  return errors;
}
