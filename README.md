# Playwright E2E Tests

End-to-end browser tests written with Playwright and TypeScript. The current page objects and test scenarios target the Sauce Demo application.

## Requirements

- Node.js LTS (24 recommended; CI uses the latest LTS)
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

Create a `.env` file in the project root for local runs:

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
npx playwright test -g "Login shows blocked-user error"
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

- `login.spec.ts` verifies successful login with `standard_user` and confirms `locked_out_user` sees a blocked-user error without accessing the product listing.
- `purchase-flow.spec.ts` adds two products, checks the cart and checkout totals, and completes the purchase.
- `product-sorting.spec.ts` checks product name and price sorting in both directions.

The `pages` fixture creates the page objects and logs in before each test. It uses `standard_user` by default; tests can select another supported account type, such as `locked_out_user`, with `test.use({ userType: "locked_out_user" })`. Credentials and supported user types are defined in `app/fixtures/users.ts`.

## Performance and Core Web Vitals

The project includes a small k6 load-test script for the `performance_glitch_user` account:

```text
k6/performance-glitch-login.js
```

The script ramps from 0 to 5 virtual users, keeps 5 users active for 30 seconds, and verifies the login response and inventory page. Run it locally when k6 is available:

```bash
k6 run k6/performance-glitch-login.js
```

To test another Sauce Demo deployment, set `BASE_URL`:

```bash
BASE_URL=https://www.saucedemo.com k6 run k6/performance-glitch-login.js
```

Core Web Vitals are measured by `tests/core-web-vitals.spec.ts` in Chromium. The test checks the inventory page after login and applies common targets:

- LCP below 2500 ms
- CLS below 0.1
- INP below 200 ms

Run the check with:

```bash
npx playwright test tests/core-web-vitals.spec.ts --project=chromium
```

The test also reports TTFB in the console for additional context.

## GitHub Actions

The workflow is at `.github/workflows/playwright.yml`. It is started manually from the repository's **Actions** tab using **Run workflow**. It installs dependencies and browsers, then runs `npx playwright test` on Chromium, Firefox, and WebKit. The HTML report is uploaded as a workflow artifact, including when a run fails.

For CI, add a repository variable named `BASE_URL` under **Settings → Secrets and variables → Actions → Variables**. Set its value to `https://www.saucedemo.com/`. The workflow exposes that variable to Playwright as `BASE_URL`; the local `.env` file is not committed and is not available in GitHub Actions. If the test target changes, update the variable too; changing the URL does not update the page objects or locators.

The workflow uses Node 24-compatible major versions of the official checkout, setup-node, and artifact upload actions to avoid the Node.js 20 deprecation warning.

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
│   ├── product-sorting.spec.ts
│   └── core-web-vitals.spec.ts
├── utils/
│   └── currency.ts              # Currency string-to-cents helper
├── .env                         # Local environment config (not committed)
├── .env.example                 # Environment config template
├── package.json
├── package-lock.json
├── playwright.config.ts         # Playwright, dotenv, browsers and reporters
└── tsconfig.json                # TypeScript configuration and aliases
```

The k6 scenario uses real Chromium navigation and should be run with a k6 build that includes browser support.
