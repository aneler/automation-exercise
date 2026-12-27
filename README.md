# automation-exercise testing

E2E test automation for automationexercise.com using Playwright + TypeScript

![Playwright Tests](https://github.com/aneler/automation-exercise/actions/workflows/playwright.yml/badge.svg) 

## What is tested

- UI
    - Registration: successful, without optional fields, incorrect email format, existing email
    - Login: successful login, logout, wrong password, unregistered email
    - Shopping cart: add item to the cart, delete item from the cart
- API: GET products and brands lists, rejection of unsupported methods

## Tech stack

Playwright, TypeScript, Faker, Allure, GitHub Actions

## Design decisions 

- Page Object Model
- Test data managed through fixtures: `newUser`, `registeredUser`. Each test gets its own user and cleans up after itself, tests are independent and can be executed in parallel
- Test data is prepared via API, which is faster and more stable than through UI
- All API requests are in one place, and are reused by tests, fixtures and global setup
- Retries are enabled only in CI, because the site sometimes responds with "heavy load (queue full)"
- Ads are blocked in the page fixture through `page.route()` because google ad overlays appeared randomly and blocked page elements.

## Getting started

### Prerequisites 
- Node.js 22+ 

### Install

- Install project dependencies: `npm ci`
- Install browser for Playwright: `npx playwright install chromium`

### Run tests

- Run all tests: `npm test`
- Run UI tests: `npm run test:ui`
- Run API tests: `npm run test:api`
- Run a single test by name: `npx playwright test tests/tests/ui/specs/signup-test.spec.ts -g "existing email"`

### Reports

- Allure report: `npm run report`
- HTML report (Playwright): `npx playwright show-report`
- CI: the HTML report of every run is saved as the `playwright-report` artifact for 7 days (Actions → select a run → Artifacts)

## API behavior notes

- The API always returns HTTP 200, even for errors. The actual status code is in the `responseCode` field of the response body. This differs from HTTP conventions. Tests check both the HTTP status and `responseCode`

## Project tree
```
tests
├── constants
├── interfaces
├── setup
├── tests
│   ├── api
│   │   ├── requests
│   │   └── specs
│   └── ui
│       ├── fixtures
│       ├── pages
│       └── specs
└── utils
```