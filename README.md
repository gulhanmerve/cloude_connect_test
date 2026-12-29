# E-commerce test automation with Playwright

[![Tests](https://github.com/gulhanmerve/cloude_connect_test/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/gulhanmerve/cloude_connect_test/actions/workflows/tests.yml)

End-to-end tests for [Swag Labs](https://www.saucedemo.com), a public demo shop made for test automation practice. Written with **Playwright** and **TypeScript**. GitHub Actions runs them in Chromium, Firefox and WebKit on every push.

🇹🇷 [Türkçe açıklama](README.tr.md)

## What is tested

| Area | File | Examples |
|---|---|---|
| Login and session | `tests/login.spec.ts` | valid login, 5 rejected logins, protected pages, logout |
| Product list | `tests/inventory.spec.ts` | names and prices, 4 sort orders, product details |
| Cart | `tests/cart.spec.ts` | add, remove, cart kept after a reload |
| Checkout | `tests/checkout.spec.ts` | full order, subtotal, tax and total, required fields |
| Known defects | `tests/known-defects.spec.ts` | 3 defects of the shop, documented as tests |

There are 27 tests, and each one runs in 3 browsers.

## Run the tests

You need Node.js 20 or newer.

```bash
npm ci
npx playwright install
npm test
```

| Command | What it does |
|---|---|
| `npm run test:chromium` | runs all tests in Chromium only |
| `npm run test:smoke` | runs only the most important tests |
| `npm run test:ui` | opens Playwright's UI mode |
| `npm run report` | opens the last HTML report |

To test another copy of the shop, set `BASE_URL`:

```bash
BASE_URL=http://localhost:3000 npm test
```

## Project structure

```text
tests/      test scenarios
pages/      page objects: locators and actions for each page
fixtures/   gives the tests their page objects and a logged-in user
data/       users, products and customer details
```

## Design decisions

- **Page objects** keep locators in one place. If the shop changes a page, only one file changes.
- **Independent tests.** Every test starts in a clean browser and logs in by itself, so tests can run in parallel and in any order.
- **No fixed waits.** The tests use Playwright's automatic waiting instead of `sleep`.
- **Known defects stay visible.** `test.fail()` marks tests that describe the correct behaviour but fail today. When a defect is fixed, Playwright reports it.
