---
id: CHG-0037
title: Fix the contact form API crash on Vercel
status: implemented
created: 2026-12-27
amends: [platform/api-contact, platform/ssr-and-deploy]
superseded_by:
---

# Fix the contact form API crash on Vercel

## Purpose
On the live site `/api/contact` fails with `500 FUNCTION_INVOCATION_FAILED`, so no visitor can send a message. The function crashes while loading: Vercel runs it as an ES module, where the import `./_lib/request-guard` needs its file extension. It works locally because the local build bundles that file. Building commits `f270f23` (November) and `4f674ea` with Vercel's tool shows the same crash, so the package update (CHG-0028) did not cause it.

## Requirements
- **R1.** `api/contact.ts` imports its shared file with the `.js` extension, so it loads on Vercel's Node.js runtime.
- **R2.** The handler is exported in the form Vercel documents for Node.js functions: `export default { fetch }`. The current plain function export is treated as the older request/response style, so it would fail next.
- **R3.** `src/server.ts` mounts the new export, so local behaviour does not change.
- **R4.** Validation, rate limiting, responses and the email format do not change.
- **R5.** The chat API does not change.
- **R6.** `package.json` sets `"type": "module"`, so Node treats the function as an ES module without having to detect it.

## Acceptance criteria
- [ ] AC1. On the live site, opening `/api/contact` returns 405 `{"error":"Method not allowed"}` instead of a crash page.
- [ ] AC2. An incomplete request returns 400.
- [ ] AC3. A real message sent from the live form arrives, with the right subject, body and reply-to address.
- [ ] AC4. The contact form and chat still work through the local server.
- [ ] AC5. The function built by `vercel build` loads in Node without errors.

## Accessibility
None affected.

## Edge cases and errors
If the Upstash variables are missing on Vercel, the API returns 503 by design (CHG-0023). If the Gmail settings are missing, it returns 500 with a JSON error. Either would show up once the crash is fixed, and needs a Vercel setting, not code.

## Out of scope
Automatic checks for this kind of failure; add a check that loads the built function to CHG-0030.

## Files
`api/contact.ts`, `src/server.ts`, `package.json`.

## Related
[CHG-0023](0023-api-hardening-and-clock.md), [CHG-0028](0028-dependency-security-update.md), [Vercel Node.js functions](https://vercel.com/docs/functions/runtimes/node-js).

## Change log
- 2026-12-27: created, approved and implemented. AC3 (a real message) is checked after deploy.
- 2026-12-27: R6 added. R1-R3 were deployed and the live function still crashed.
