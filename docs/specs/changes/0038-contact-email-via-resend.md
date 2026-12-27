---
id: CHG-0038
title: Send contact form messages through Resend instead of Gmail
status: implemented
created: 2026-12-27
amends: [platform/api-contact, platform/ssr-and-deploy]
superseded_by:
---

# Send contact form messages through Resend

## Purpose
The contact form needs a Gmail address and app password that were never added to Vercel, so it cannot send. The owner chose an email service so that no mailbox password is stored. Resend needs one API key that can only send email.

## Requirements
- **R1.** `/api/contact` sends through Resend's HTTP API (`POST https://api.resend.com/emails`) using `fetch`. No Resend package is added.
- **R2.** The only setting is `RESEND_API_KEY`. `EMAIL_USER` and `EMAIL_APP_PASSWORD` are no longer used.
- **R3.** The sender is `Portfolio Contact Form <onboarding@resend.dev>` and the recipient is `amira.coder03@gmail.com`, the address already shown on the site. Resend's shared sender can only deliver to the email of the Resend account, so the account must use that same address.
- **R4.** Reply-to is the visitor's email. The subject, text and HTML keep their current format, including HTML escaping and removal of line breaks from the subject.
- **R5.** If `RESEND_API_KEY` is missing, return 500 `{ error: "Server configuration error" }`, as today.
- **R6.** If Resend refuses, fails or takes more than 10 seconds, return the existing generic 500 error. Log only the status and error name, never the message, the visitor's details or the key.
- **R7.** Success is returned only after Resend accepts the email.
- **R8.** `nodemailer` is removed.
- **R9.** Validation, rate limiting and the form itself do not change.

## Acceptance criteria
- [ ] AC1. A message sent from the live form arrives in the owner's inbox, with the right subject and body, and Reply goes to the visitor.
- [ ] AC2. `<b>` typed in a message arrives as text, not bold.
- [ ] AC3. With no key, a wrong key, or Resend unreachable, the form shows its existing error and keeps the typed message.
- [ ] AC4. `npm audit` still reports 0 issues, and no code or setup instruction mentions the Gmail settings.
- [ ] AC5. The API loads on the Vercel preview before merging.

## Accessibility
None affected. The form's messages do not change.

## Edge cases and errors
The free plan allows 100 emails a day and 3,000 a month; past that, visitors see the existing error with the suggestion to email directly. Mail from a shared sender can land in spam, so check there first and mark it as not spam. Resend also keeps a copy of each message for a limited time, so visitor details pass through a third party.

## Out of scope
A custom sending domain, an automatic reply to the visitor, and a privacy notice.

## Files
`api/contact.ts`, `package.json`, `package-lock.json`, `README.md`, `PRODUCT.md`.

## Related
[CHG-0023](0023-api-hardening-and-clock.md), [CHG-0037](0037-contact-api-crash-on-vercel.md), [Resend send email API](https://resend.com/docs/api-reference/emails/send-email), [Resend shared sender limits](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain).

## Change log
- 2026-12-27: created, approved and implemented. AC1 (a real message) is checked after deploy.
