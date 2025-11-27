# SauceDemo - CodeceptJS (TypeScript) Example

This repository contains example UI and API automation tests implemented with **CodeceptJS**, **TypeScript**, **Playwright** and **REST** helper, and configured to produce **Allure** results.

## What is included
- `codecept.conf.ts` - CodeceptJS configuration (Playwright + REST + Allure)
- `package.json` - Node project manifest with useful scripts
- `tsconfig.json` - TypeScript config
- `tests/ui/saucedemo_ui.spec.ts` - Web (UI) tests (scenarios requested)
- `tests/api/reqres_api.spec.ts` - API tests against reqres.in (scenarios requested)
- `steps_file.ts` - empty example for step definitions (keeps TypeScript happy)

## Setup (on your machine)
1. Make sure Node.js (>=16) and npm are installed.
2. Unzip the project or clone the repo.
3. From project root run:
```bash
npm install
npx playwright install
```

## Run tests
- Run all tests (UI + API):
```bash
npx codeceptjs run --plugins allure
```
- Run only UI tests:
```bash
npx codeceptjs run tests/ui --plugins allure
```
- Run only API tests:
```bash
npx codeceptjs run tests/api --plugins allure
```

Add `--steps` if you want step-by-step output, e.g.:
```bash
npx codeceptjs run --steps
```

## Generate Allure report
1. Make sure `allure` CLI is installed. You can install via npm:
```bash
npm i -D allure-commandline
```
2. Run tests to generate results in `allure-results/` (Codecept will drop results there).
3. Generate and open report:
```bash
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```

## Notes / Limitations
- I could not run the tests in this sandbox environment to produce screenshots because the environment may not have Node.js and browsers installed. The code provided follows CodeceptJS + Playwright patterns and should run locally following the steps above.
- Credentials for SauceDemo (standard_user, problem_user, locked_out_user) are used as documented on the site.
- The framework is minimal and keeps things DRY: shared locators are used and utility helpers are simple functions inside tests for readability.

If you want, I can:
- Convert this into a GitHub repo and push (if you provide a token & repo name).
- Add CI workflow (GitHub Actions) to run tests and publish Allure results.
