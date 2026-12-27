---
id: CHG-0030
title: Automatic checks on every pull request
status: implemented
created: 2026-12-27
amends: [platform/ssr-and-deploy, quality/accessibility]
superseded_by:
---

# Automatic checks on every pull request

## Purpose
The site describes a CI/CD workflow, but the repository has none. Catch broken builds, tests and accessibility before merge.

## Requirements
- **R1.** A GitHub Actions workflow runs on every pull request to `main` and every push to `main`.
- **R2.** It runs, in order: `npm ci`, `npm test`, `npm run build`, `npm run test:a11y`. Any failure fails the check.
- **R3.** It uses the npm version declared in `package.json` and a fixed Node major version, which is also recorded in `package.json` under `engines`.
- **R4.** It has read-only repository permission and uses no secrets.
- **R5.** It does not deploy. Vercel keeps doing that.
- **R6.** `npm run test:api-load` loads each Node.js function in `api/` unbundled, as Vercel does, and fails if it cannot load. It runs before the build.

## Acceptance criteria
- [ ] AC1. A pull request with a failing test shows a failed check.
- [ ] AC2. A pull request with an accessibility violation shows a failed check.
- [ ] AC3. A clean pull request passes.

## Accessibility
This enforces the existing AXE requirement automatically. Manual keyboard and screen-reader checks are still needed.

## Edge cases and errors
The build downloads Google Fonts, so a Google outage can fail a run; re-run it. Chrome must be found by `a11y-check.mjs` on the runner, or set through `CHROME_PATH`.

## Out of scope
Requiring the check before merge, which is a GitHub setting the owner turns on.

## Files
`.github/workflows/ci.yml`, `scripts/check-api-load.mjs`, `package.json`, `.gitignore`, `README.md`.

## Related
[CHG-0012](0012-automated-axe-check.md), [CHG-0029](0029-automated-tests-for-key-flows.md).

## Change log
- 2026-12-27: created.
- 2026-12-27: approved and implemented. R6 added after CHG-0037.
