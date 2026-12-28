---
id: CHG-0036
title: Apply the saved theme before the page first displays
status: implemented
created: 2026-12-27
amends: [features/theme-toggle, quality/performance-budget]
superseded_by:
---

# Apply the saved theme before the page first displays

## Purpose
The server sends the light page and dark is applied after Angular starts, so dark-mode visitors can see a light flash. Reading `localStorage` is also unguarded, and it can throw when storage is blocked.

## Requirements
- **R1.** A small inline script in the `<head>` sets the `dark` class before anything is displayed, using the existing rule: saved choice first, then the system setting.
- **R2.** The toggle button reads its starting state from the page, so the two never disagree.
- **R3.** If storage is blocked, the page follows the system setting, and the toggle still works for that visit.
- **R4.** The saved key and values (`theme`: `dark` or `light`) do not change.
- **R5.** The full stylesheet loads before the first paint, so the dark styles are available together with the `dark` class.

## Acceptance criteria
- [x] AC1. With dark saved and the network throttled, no light frame appears in a performance recording.
- [x] AC2. With nothing saved and the system set to dark, the page loads dark.
- [x] AC3. With storage blocked, the page loads without console errors and the toggle works.
- [x] AC4. The button's label matches the current theme on load.

## Accessibility
The button's label and contrast are unchanged. `npm run test:a11y` passes in both themes.

## Edge cases and errors
A future Content Security Policy would need to allow this inline script by hash.

## Out of scope
A third "system" option in the toggle.

## Files
`src/index.html`, `angular.json` (`inlineCritical: false`), `src/app/components/theme-toggle/theme-toggle.component.ts` and its `.spec.ts`.

## Verification
With dark saved, a slow network and a 4x slower CPU, the first painted frame is dark. Before R5 it stayed light until the stylesheet arrived.

## Related
[theme-toggle](../features/theme-toggle.md).

## Change log
- 2026-12-27: created.
- 2026-12-27: approved and implemented. R5 added after a recording showed that the script alone did not stop the flash.
