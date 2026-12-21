# Playwright + TypeScript test automation framework

[![playwright](https://github.com/shashimittewad9/playwright-typescript-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/shashimittewad9/playwright-typescript-framework/actions/workflows/playwright.yml)
[![Test reports](https://img.shields.io/badge/reports-live-orange)](https://shashimittewad9.github.io/playwright-typescript-framework/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Live test reports:** https://shashimittewad9.github.io/playwright-typescript-framework/ (Allure and the Playwright HTML report, updated after every run on `main` and every night)

UI, API, mobile-web, visual and accessibility tests built with **@playwright/test** and **TypeScript**.
It tests the public demo shop [Sauce Demo](https://www.saucedemo.com) and the
[Restful Booker](https://restful-booker.herokuapp.com) API.

## What it shows

| Area                   | How                                                                                                                                                |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Page Object Model      | `src/pages/`: one class per page, locators by role, placeholder or `data-test` id                                                                  |
| Custom fixtures        | `src/fixtures/test.ts` extends `test` so specs receive ready page objects and an API client                                                        |
| Log in once            | A `setup` project saves the session; UI projects depend on it and reuse `storageState`                                                             |
| Cross-browser          | Chromium, Firefox and WebKit projects                                                                                                              |
| Mobile web             | Pixel 7 and iPhone 14 emulation for tests tagged `@mobile`                                                                                         |
| API testing            | `APIRequestContext` behind a `BookingClient` class                                                                                                 |
| Accessibility          | `@axe-core/playwright` check for WCAG A and AA issues                                                                                              |
| Visual regression      | `toHaveScreenshot` on the login page, a product card and the header; baselines recorded on the CI runner                                           |
| Test data              | Faker data factories plus JSON for data-driven login cases                                                                                         |
| Config per environment | `config/qa.env`, `config/staging.env`, picked with `ENV=`                                                                                          |
| Reporting              | HTML report and Allure; trace, screenshot and video kept on failure                                                                                |
| CI                     | GitHub Actions: type check and lint, API job, UI tests sharded across 2 runners, merged reports published to GitHub Pages, nightly run, run-by-tag |
| Code quality           | Strict TypeScript, ESLint, Prettier                                                                                                                |
| Docker                 | Official Playwright image                                                                                                                          |

## Project structure

```
playwright-typescript-framework/
├── config/              # env.ts + one .env file per environment
├── src/
│   ├── pages/           # BasePage and page objects
│   ├── fixtures/        # custom test fixtures
│   ├── api/             # BookingClient
│   └── utils/           # data factories
├── tests/
│   ├── setup/           # auth.setup.ts (saves the session)
│   ├── ui/              # login, inventory, checkout, accessibility
│   ├── visual/          # screenshot comparisons and their baselines
│   └── api/             # booking CRUD
├── test-data/           # users.json
├── playwright.config.ts # projects, retries, reporters, devices
├── Dockerfile
└── .github/workflows/playwright.yml
```

## Run it locally

You need **Node.js 20 or newer** and **Git**. Playwright downloads its own browsers.

```bash
git clone https://github.com/shashimittewad9/playwright-typescript-framework.git
cd playwright-typescript-framework
npm ci
npx playwright install
```

Then run (the same on Windows, macOS and Linux):

```bash
npm test                    # everything: setup, desktop browsers, mobile web, API
npm run test:smoke          # tests tagged @smoke
npm run test:api            # API project only
npm run test:mobile         # Pixel 7 and iPhone 14 emulation
npm run test:visual         # screenshot comparisons (baselines come from CI's Linux runner)
npx playwright test --headed --project=chromium   # watch the browser
npx playwright test --ui    # interactive mode, best for exploring
npm run report              # open the HTML report after a run
```

Switch environment: `ENV=staging npm test` on macOS or Linux, `$env:ENV="staging"; npm test` in PowerShell.

Allure report (needs the [Allure CLI](https://allurereport.org/docs/install/)): `npm run allure`.

## Run it in Docker

```bash
docker build -t pw-ts-tests .
docker run --rm pw-ts-tests
```

## CI

Every push to `main`, and a nightly run at 7:30 IST, runs the type check and lint, then the API job
and the UI tests split across two runners. The shard reports are merged into one Playwright HTML
report and one Allure report (with trend), and both are published to [GitHub Pages](https://shashimittewad9.github.io/playwright-typescript-framework/).

From **Actions** > **playwright** > **Run workflow** you can:

- run only one tag, such as `@smoke`, `@mobile` or `@visual`
- tick **update snapshots** to record new visual baselines on the CI runner (they are committed to
  the branch), so screenshots are always compared on the same Linux setup

## Author

Shashikant Mittewad, Senior SDET / QA Automation Engineer
[Portfolio](https://shashimittewad9.github.io/) · [LinkedIn](https://www.linkedin.com/in/shashikant-mittewad)

## License

MIT, see [LICENSE](LICENSE).
