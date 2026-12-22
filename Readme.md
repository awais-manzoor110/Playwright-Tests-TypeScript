# Playwright tests in TypeScript

UI and API tests for [demoqa.com](https://demoqa.com), written with Playwright and TypeScript. The UI tests use the Page Object Model.

- `tests/ui-tests`: web tables, broken image, practice form, progress bar, tooltip, and drag and drop
- `tests/api-tests`: Book Store API flows with valid and invalid data; usernames are generated with Faker

## Setup

You need Node.js and npm.

```sh
git clone https://github.com/awais-manzoor110/Playwright-Tests-TypeScript.git
cd Playwright-Tests-TypeScript
npm ci
npx playwright install chromium
```

## Run

```sh
npm run ui-tests
npm run api-tests
```

To run against another address, set `BASE_URL`. Other settings are in `playwright.config.ts`.
