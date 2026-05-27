# qacodes-playwright-typescript

A production-style Playwright + TypeScript test framework targeting [Sauce Demo](https://www.saucedemo.com), demonstrating Page Object Model, fixture-based authentication reuse via `storageState`, parallel cross-browser execution, and GitHub Actions CI.

---

## Overview

This repository is part of the [qa.codes Practice section](https://qa.codes/practice/project-samples/playwright-typescript). It shows how to structure a real-world Playwright project: strict TypeScript, data-test selectors, worker-safe data factories, a reusable auth fixture, and a CI pipeline that uploads HTML reports as artifacts.

---

## Prerequisites

- Node 18 or later
- npm 9 or later
- Git

---

## Folder structure

```
qacodes-playwright-typescript/
├── .github/workflows/playwright.yml
├── fixtures/
│   ├── auth.fixture.ts
│   └── index.ts
├── pages/
│   ├── CheckoutPage.ts
│   ├── LoginPage.ts
│   └── ProductPage.ts
├── tests/
│   ├── auth/
│   │   └── login.spec.ts
│   └── shop/
│       ├── checkout.spec.ts
│       └── product-filters.spec.ts
├── utils/
│   ├── apiClient.ts
│   ├── dataFactory.ts
│   └── env.ts
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

---

## Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/qacodes-dev/qacodes-playwright-typescript.git
   cd qacodes-playwright-typescript
   ```

2. **Install Node dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

4. **Copy the environment file**
   ```bash
   cp .env.example .env
   ```

5. **Edit `.env` if needed** — the defaults point at the public Sauce Demo site with the standard test credentials, so a fresh clone runs without changes.

6. **Run the tests**
   ```bash
   npm test
   ```

---

## Environment variables

| Variable | Default | Description |
|---|---|---|
| `BASE_URL` | `https://www.saucedemo.com` | Base URL for all tests |
| `TEST_USER_USERNAME` | `standard_user` | Login username |
| `TEST_USER_PASSWORD` | `secret_sauce` | Login password |
| `HEADLESS` | `true` | Run browsers headlessly |

---

## Commands

| Command | Description |
|---|---|
| `npm test` | Run all tests across all configured browsers |
| `npm run test:chromium` | Run tests in Chromium only |
| `npm run test:headed` | Run tests with browser windows visible |
| `npm run test:ui` | Open the Playwright UI mode |
| `npm run test:debug` | Run tests in debug mode (Playwright Inspector) |
| `npm run report` | Open the last HTML report |
| `npm run typecheck` | Type-check all TypeScript without emitting |

---

## CI/CD

The `.github/workflows/playwright.yml` workflow triggers on every push to `main` and on pull requests. It runs Chromium only (to keep CI fast), uploads the HTML report as a workflow artifact for 14 days, and falls back to the public Sauce Demo credentials if repository secrets are not configured.

---

## Common issues

**`storage-state/auth.json` not found** — this file is created automatically on the first test run by the auth fixture. If you see an error referencing it, run the full suite once so the fixture can generate it.

**`Missing required env var`** — copy `.env.example` to `.env`. In non-CI environments the framework falls back to the default Sauce Demo credentials, but the file must exist for `dotenv` to load.

**Tests time out in headed mode** — Sauce Demo can be slow on some networks. Increase `timeout` in `playwright.config.ts` or switch to headless mode (`HEADLESS=true`).

**TypeScript errors after `npm install`** — run `npm run typecheck` and check that your Node version meets the `>=18` engine requirement.

**Firefox/WebKit browsers not installed** — run `npx playwright install` (without `--with-deps chromium`) to install all three browsers.

---

## Learn more

This repo is part of the qa.codes Practice section:
https://qa.codes/practice/project-samples/playwright-typescript

---

## License

MIT. See the [qa.codes terms](https://qa.codes) for details about the practice content.
