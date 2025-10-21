# Playwright + TypeScript Boilerplate

Industry-grade Playwright test setup with TypeScript, ESLint, Prettier, custom fixtures, page objects, smoke and accessibility tests, and CI-ready scripts.

## Scripts

- `npm test` — run all tests across browsers
- `npm run test:ui` — open Playwright UI mode
- `npm run test:report` — open last HTML report
- `npm run lint` — lint code
- `npm run format` — format with Prettier
- `npm run typecheck` — TypeScript type-check
- `npm run a11y` — run accessibility tests (chromium)

## Structure

```
src/
  fixtures/
  pages/
  utils/
tests/
  smoke/
  a11y/
playwright.config.ts
```

## Config
- Base URL: `process.env.BASE_URL` (defaults to `https://example.com`)
- Retries: `2` on CI
- Tracing: `on-first-retry`
- Projects: Chromium, Firefox, WebKit, and representative mobile profiles

## Getting Started
1. Install: `npm i`
2. Install browsers (already done): `npx playwright install`
3. Run tests: `npm test`
4. Set a base URL: `BASE_URL=https://your-app.example npm test`

## Accessibility
Uses `@axe-core/playwright` via a fixture `a11yScan`. Example included in `tests/a11y/home.a11y.spec.ts`.

## Watch tests step-by-step

- Live headed run (shows the browser window):
```bash
npx playwright test --project=chromium --headed
```

- Playwright Inspector (step through, see logs/selectors):
```bash
PWDEBUG=1 npx playwright test --project=chromium
```

- UI mode (interactive runner):
```bash
npm run test:ui
```

- Capture traces for replay after the run:
```bash
npx playwright test --trace on
npx playwright show-report
```

- Configure slow-motion in config (no CLI flag for slow-mo):
```ts
// playwright.config.ts
use: {
  headless: false,
  launchOptions: { slowMo: 300 },
  // ...other options
}
```

- Run a single test headed:
```bash
npx playwright test tests/smoke/sauce.e2e.spec.ts --project=chromium --headed
```
