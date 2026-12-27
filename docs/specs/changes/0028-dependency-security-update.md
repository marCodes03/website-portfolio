---
id: CHG-0028
title: Update packages with known security issues
status: implemented
created: 2026-12-27
amends: [platform/ssr-and-deploy, platform/api-contact]
superseded_by:
---

# Update packages with known security issues

## Purpose
`npm audit` reported 56 issues (5 critical) on 2026-12-27. Move to patched versions without changing how the site behaves.

## Requirements
- **R1.** `package-lock.json` is regenerated with the project's declared npm version (11.13.0). `npm audit fix` is not used: it crashes with npm 10.9 and only partly works with 11.13.0.
- **R2.** Angular packages move to the latest 22.x that the existing ranges allow (22.3.x when tested).
- **R3.** `nodemailer` moves from 8 to a patched major version (11.4.1 when tested). It ships its own types, so `@types/nodemailer` is removed.
- **R4.** `/api/contact` keeps its request, response, validation and email format.
- **R5.** `heic-convert` is removed if nothing uses it (no script or component references it).
- **R6.** `axe-core` stays on 4.10.x. Version 4.14 turns on an extra rule (`label-content-name-mismatch`) that fails controls whose visible text is not in their accessible name.

## Acceptance criteria
- [ ] AC1. `npm audit` reports no high or critical issues.
- [ ] AC2. `npm ci`, `npm run build`, `npm test` and `npm run test:a11y` all pass, and the initial bundle stays within the 560 kB warning.
- [ ] AC3. One real contact form message arrives, with the right subject, body and reply-to address.
- [ ] AC4. The home page looks unchanged at 1280px and 390px, light and dark.

## Accessibility
No intended change; confirmed by `npm run test:a11y`.

## Edge cases and errors
Checked on 2026-12-27 in a scratch copy: 0 audit issues; unit tests pass; the production build is 550 kB initial (was 542 kB); 32 of 32 axe checks pass; full-page screenshots before and after differ only by 1-2px in two lines of text; the composed email is the same with `nodemailer` 8 and 11. That build ran with font inlining off, because the test environment blocks Google Fonts. Still to do: one real contact form message after deploy. If a package update breaks the build, pin that package and record why in `docs/decisions.md`.

## Out of scope
Major upgrades other than `nodemailer`, and fixing the labels the newer axe rule reports (for example "View All Experience", whose label is "Toggle all experience cards display").

## Files
`package.json`, `package-lock.json`. `api/contact.ts` needed no change.

## Related
[api-contact](../platform/api-contact.md), [performance-budget](../quality/performance-budget.md).

## Change log
- 2026-12-27: created.
- 2026-12-27: approved.
- 2026-12-27: implemented; R6 added.
