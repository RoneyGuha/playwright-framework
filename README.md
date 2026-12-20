# Playwright + TypeScript Framework (POM + Allure)

Automated UI tests for the public demo shop https://www.saucedemo.com.

## Structure
```
pages/          Page Objects (BasePage, LoginPage, InventoryPage, ProductDetailsPage, CartPage, CheckoutPage)
fixtures/       Custom Playwright fixtures that inject page objects (+ a `loggedIn` fixture)
test-data/      Users and checkout data
tests/          Spec files (login, inventory, cart-checkout)
playwright.config.ts
```

## Setup
```bash
npm install
npx playwright install chromium
```
Allure CLI needs Java 8+ on PATH.

## Run
```bash
npm test                              # all tests
npm run test:headed                   # with browser visible
npx playwright test --grep "@TC-5\b"  # one test case by tag
npx playwright test --grep @smoke     # smoke suite
```
Use `\b` when filtering by ID so `@TC-1` does not also match `@TC-10` / `@TC-11`.

## Allure report
```bash
npm run allure:generate   # allure-results -> allure-report
npm run allure:open       # open the generated report
npm run allure:serve      # generate + open in one step (temporary)
npm run test:report       # run tests, then generate and open the report
```

## Test cases
| ID | Spec | Scenario |
|----|------|----------|
| @TC-1 | login | Valid user can log in |
| @TC-2 | login | Invalid credentials show an error |
| @TC-3 | login | Locked out user cannot log in |
| @TC-4 | login | User can log out |
| @TC-5 | inventory | Sort by price low → high |
| @TC-6 | inventory | Sort by name Z → A |
| @TC-7 | inventory | Product details page shows correct product |
| @TC-8 | cart-checkout | Adding products updates badge and cart |
| @TC-9 | cart-checkout | Removing a product from cart |
| @TC-10 | cart-checkout | Checkout requires first name |
| @TC-11 | cart-checkout | Complete an order end to end |

## CI (GitHub Actions)
[.github/workflows/playwright.yml](.github/workflows/playwright.yml) runs on every push / PR to `main`, and manually:

1. GitHub → **Actions** → **Playwright Tests** → **Run workflow**
2. Optionally enter a tag filter (`@smoke`, `@TC-5\b`, `@TC-1\b|@TC-4\b`); leave empty for all tests.
3. Open the run: its **summary page** has a link to that run's Allure report.

### Hosted Allure reports (GitHub Pages)
Every run publishes its report to the `gh-pages` branch:

- `https://<owner>.github.io/<repo>/<run-number>/` – report of a specific run
- `https://<owner>.github.io/<repo>/latest/` – most recent run (with trend history)

**One-time setup** (after the first pipeline run creates the `gh-pages` branch):
Repo **Settings → Pages → Source: Deploy from a branch → Branch: `gh-pages` / `(root)` → Save**.

Note: GitHub Pages on a private repo needs a paid GitHub plan; on a public repo it is free. Pages sites are publicly readable.
