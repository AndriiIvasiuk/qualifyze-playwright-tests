# Playwright E2E Tests

End-to-end browser tests written with Playwright and TypeScript. The current page objects and test scenarios target the Sauce Demo application.

## Requirements

- Node.js LTS (20 or newer recommended)
- npm
- Git, if cloning the repository

## Install

Clone the repository and install its locked dependencies:

```bash
git clone <repository-url>
cd <repository-directory>
npm ci
npx playwright install
```

On Linux CI machines, install browser system dependencies as well:

```bash
npx playwright install --with-deps
```

## Environment

Create a `.env` file in the project root:

```env
BASE_URL=https://www.saucedemo.com/
```

Playwright loads this file from `playwright.config.ts` using `dotenv`. `.env` is ignored by Git; do not commit it. The committed `.env.example` is a template and can be copied to `.env`.

The current tests use Sauce Demo selectors and workflows. Changing `BASE_URL` alone does not adapt them to another site; page objects and test scenarios must also match that site's UI.

## Run Locally

Run all tests in all configured browsers:

```bash
npx playwright test
```

Run only Chromium:

```bash
npx playwright test --project=chromium
```

Run one spec file:

```bash
npx playwright test tests/login.spec.ts
npx playwright test tests/purchase-flow.spec.ts
npx playwright test tests/product-sorting.spec.ts
```

Run one test by title:

```bash
npx playwright test -g "Login with standard_user"
```

Open Playwright's interactive UI mode:

```bash
npx playwright test --ui
```

Show the most recent HTML report:

```bash
npx playwright show-report
```

## Tests

- `login.spec.ts` verifies the user lands on the product listing after login.
- `purchase-flow.spec.ts` adds two products, checks the cart and checkout totals, and completes the purchase.
- `product-sorting.spec.ts` checks product name and price sorting in both directions.

The `pages` fixture creates the page objects and logs in as `standard_user` before each test. User credentials and supported user types are defined in `app/fixtures/users.ts`.

## GitHub Actions

The workflow is at `.github/workflows/playwright.yml`. It runs on pushes and pull requests targeting `main` or `master`. It installs dependencies and browsers, then runs `npx playwright test` on Chromium, Firefox, and WebKit. The HTML report is uploaded as a workflow artifact, including when a run fails.

The workflow defines `BASE_URL` as `https://www.saucedemo.com/`. If the test target changes, update the workflow environment value too; changing the URL does not update the page objects or locators.

To check a run, open the repository on GitHub and select **Actions**. Open a workflow run to see its test results and download the `playwright-report` artifact.

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── playwright.yml       # GitHub Actions workflow
├── app/
│   ├── fixtures/
│   │   ├── BaseFixture.ts       # Page-object and login fixture
│   │   └── users.ts             # Test account data and UserType
│   └── pages/
│       ├── BasePage.ts          # Shared page functionality
│       ├── PageManager.ts       # Creates and exposes page objects
│       ├── LoginPage.ts
│       ├── ProductListingPage.ts
│       ├── ProductPage.ts
│       ├── CartPage.ts
│       ├── CheckoutPage.ts
│       ├── CheckoutOverviewPage.ts
│       └── CheckoutCompletePage.ts
├── tests/
│   ├── login.spec.ts
│   ├── purchase-flow.spec.ts
│   └── product-sorting.spec.ts
├── utils/
│   └── currency.ts              # Currency string-to-cents helper
├── .env                         # Local environment config (not committed)
├── .env.example                 # Environment config template
├── package.json
├── package-lock.json
├── playwright.config.ts         # Playwright, dotenv, browsers and reporters
└── tsconfig.json                # TypeScript configuration and aliases
```
