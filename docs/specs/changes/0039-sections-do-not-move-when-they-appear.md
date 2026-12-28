---
id: CHG-0039
title: Sections do not move under the pointer when they appear
status: implemented
created: 2026-12-27
amends: [features/scroll-reveal]
superseded_by:
---

# Sections do not move under the pointer when they appear

## Purpose
When a section scrolls into view it jumps up by 40px. A click made in that same moment lands beside the button and is lost. It was reproduced with a scripted scroll and click; a normal scroll and click worked. The slide was also meant to be smooth, but the transition lists `transform` while the class changes `translate`, so it jumps.

## Requirements
- **R1.** A section appears with a fade only. Its position does not change.
- **R2.** The other scroll-reveal rules stay: nothing in view is hidden, keyboard focus reveals a section at once, and reduced motion skips the effect.

## Acceptance criteria
- [x] AC1. Scrolling to "Get in touch" and clicking "Send a message" in the same moment opens the form.
- [x] AC2. The button's position is the same before and after the section appears.
- [x] AC3. `npm run test:a11y` passes.

## Accessibility
Less movement on the page. Focus behaviour is unchanged.

## Edge cases and errors
A click on a section that is still fading in works normally.

## Out of scope
The Journey cards' own reveal animation.

## Files
`src/app/app.ts`, `certificates.component.ts` (unused animation classes removed).

## Verification
A script scrolled to the button and clicked it in the same moment, with short and longer presses. The form opened every time and the button did not move. Before the change, the click was lost.

## Related
[scroll-reveal](../features/scroll-reveal.md), [CHG-0011](0011-safe-scroll-reveal.md).

## Change log
- 2026-12-27: created.
- 2026-12-28: approved and implemented.
