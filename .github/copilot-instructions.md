## Quick orientation — what this repo is
- Playwright-based test homework scaffold for "SDET with Playwright" (single small test-suite).
- Key runtime pieces: `playwright.config.ts` (baseURL, global setup, reporter, storageState) and `.auth/auth-setup.ts` (performs sign-in and writes storage state).

## Important files to read first
- `playwright.config.ts` — defines baseURL (`https://petclinic.bondaracademy.com`), globalSetup (`.auth/auth-setup.ts`), and test `use` defaults (storageState, extraHTTPHeaders using `process.env.ACCESS_TOKEN`).
- `.auth/auth-setup.ts` — script that:
  - reads/creates `.auth/user.json` (cookies/origins),
  - opens the app, signs in using `process.env.EMAIL` / `process.env.PASSWORD`,
  - captures the token from a `**/token` response and sets `process.env.ACCESS_TOKEN`,
  - writes Playwright storage state to the file referenced by `playwright.config.ts`.
- `tests/homework.spec.ts` — example test; uses relative `page.goto('/')` so tests rely on the `baseURL` in `playwright.config.ts`.
- `.env-SAMPLE` — example env values for `EMAIL` and `PASSWORD`. Copy this to `.env` (it's in `.gitignore`).

## How to run and debug (concrete commands)
- Setup dependencies:
  ```powershell
  npm install
  ```
- Create `.env` from the sample and fill credentials:
  ```powershell
  copy .env-SAMPLE .env
  # then edit .env to put valid Bondar Academy credentials
  ```
- Run the tests (this repo doesn't define npm scripts; use npx):
  ```powershell
  npx playwright test            # runs all tests
  npx playwright test tests/homework.spec.ts   # run single file
  npx playwright test --headed   # run with browser visible for debugging
  npx playwright show-report     # view the HTML report after a run (reporter: html)
  ```

## Key behavior and gotchas for agents
- Global setup signs in and writes `.auth/user.json` and a storageState (`.auth/user.json` and `.auth/user.json` are ignored in `.gitignore`). If the auth file is missing the setup will create it and perform sign-in.
- `playwright.config.ts` loads `.env` via `require('dotenv').config()`; ensure `.env` exists before running tests so `EMAIL`/`PASSWORD` are available.
- During globalSetup the code extracts an `access_token` from a `**/token` response and puts it into `process.env.ACCESS_TOKEN` — that value is then used in `extraHTTPHeaders` for authenticated requests. This is a project-specific flow: do not remove the token-setting step unless you also remove `extraHTTPHeaders`.
- Tests use relative URLs (e.g., `page.goto('/')`), so never hardcode the full URL in tests unless intentionally bypassing `baseURL`.

## Examples of common tasks for an AI agent
- To re-run authentication/setup manually: delete `.auth/user.json` and run `npx playwright test` — globalSetup will recreate the file and sign in.
- To inspect or update selectors, open `tests/homework.spec.ts` and `.auth/auth-setup.ts`.
  Common selectors used in the auth flow:
  - `#username`
  - `#password`
  - `.login`
  - Continue button (role: button, name: "Continue")

## Conventions and patterns to follow
- Tests live under `tests/` and use Playwright fixtures via `test(...)`. Keep tests small and rely on `playwright.config.ts` defaults.
- Authentication is centralized in `.auth/auth-setup.ts` (globalSetup). Prefer adding new auth helpers to `.auth/` rather than duplicating sign-in flows in tests.
- Persisted state lives in `.auth/user.json` and the file path is referenced from the config; the repo intentionally ignores auth artifacts.

## When to ask the human
- If you need valid credentials (EMAIL/PASSWORD) — request them (they should be stored in the developer's local `.env`).
- If you need to change the baseURL or token extraction endpoint, ask before editing `playwright.config.ts` or `.auth/auth-setup.ts`.

---
If anything here is unclear or you want more examples (e.g., a test to assert auth token usage or a sample debug run), tell me which part to expand.
