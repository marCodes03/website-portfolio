---
id: CHG-0029
title: Automated tests for the contact, chat and rate-limit flows
status: implemented
created: 2026-12-27
amends: [platform/ssr-and-deploy]
superseded_by:
---

# Automated tests for the contact, chat and rate-limit flows

## Purpose
Only two smoke tests exist, and they log `window.matchMedia is not a function` errors while passing. Cover the flows visitors rely on before the chatbot changes.

## Requirements
- **R1.** Contact API tests cover: success, each missing or invalid field, over-long fields, a wrong method, missing configuration, and a mail failure.
- **R2.** Contact API tests confirm that HTML in the message is escaped and that line breaks cannot enter the subject header.
- **R3.** Chat API tests cover: success, a blank, non-text or 501-character message, a missing key, and a model failure (502 with the fixed apology and no error detail).
- **R4.** Rate-limit tests cover: the 11th request in a minute returns 429, missing or failing Upstash on Vercel returns 503, and the trusted client IP order.
- **R5.** Contact dialog tests cover: field errors, disabled while sending, closing on success, and keeping the typed text on failure.
- **R6.** Tests never call Gemini, Resend or Upstash, and need no secrets.
- **R7.** The `matchMedia` errors no longer appear in the test output.

## Acceptance criteria
- [ ] AC1. `npm test` passes with no logged errors.
- [ ] AC2. Deliberately breaking each behaviour above makes at least one test fail.
- [ ] AC3. `npm test` passes with no `.env` file and no network access.

## Accessibility
No visible change. The dialog tests also check that errors are linked to their fields with `aria-describedby`.

## Edge cases and errors
The rate limiter keeps state in module memory, so tests must reset it between cases.

## Out of scope
End-to-end browser tests and a coverage percentage target.

## Files
`src/testing/` (API and rate-limit tests, test setup), `src/app/components/contact-dialog/contact-dialog.component.spec.ts`, `angular.json`, `tsconfig.spec.json`, `tsconfig.app.json`. The API tests are not in `api/` because Vercel turns every file there into a public function.

## Related
[api-chat](../platform/api-chat.md), [api-contact](../platform/api-contact.md), [request-guard](../platform/request-guard.md).

## Change log
- 2026-12-27: created.
- 2026-12-27: approved and implemented.
