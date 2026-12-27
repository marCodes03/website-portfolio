---
id: CHG-0035
title: Smaller images and removal of unused files
status: implemented
created: 2026-12-27
amends: [quality/performance-budget, pages/reviews]
superseded_by:
---

# Smaller images and removal of unused files

## Purpose
Several photos on the page are 650-830 KB, and the repository carries about 11 MB of unused public files plus a 14 MB duplicate asset folder.

## Requirements
- **R1.** Photos and screenshots used on the page are WebP, no larger than needed for their display size, and at most 200 KB each.
- **R2.** The hero image keeps its transparency and its high-priority loading.
- **R3.** These unused files in `public/assets/image/` are deleted: `activities-awards.jpg`, `activities-tech-and-seminars.jpg`, `activities-student-leadership.jpg`, `activities-gerry-roxas.jpg` and `activities-arts.jpg` (the copies directly in that folder), `tech_seminars.png`, `student_leadership.png`, `leadership_camp.png`, `academic_awards.png`.
- **R4.** `src/app/assets/`, `scratch/` and `implementation_plan_email` are deleted. One script in `scratch/` prints the Gemini API key to the console.
- **R5.** `ReviewsComponent` and `public/assets/image/reviews/` are deleted, and the reviews spec is marked `superseded`.
- **R6.** Kept: the FinTrack login and transactions screenshots (for CHG-0034), the logos, and `project-philamlife-stepup-app.png` (used by CHG-0032).
- **R7.** `README.md` no longer mentions the deleted folders.

## Acceptance criteria
- [x] AC1. No image request on the home page is over 200 KB.
- [x] AC2. No image returns 404 on any page or in any pop-up.
- [x] AC3. Side by side, screenshots stay readable in the pop-ups and photos show no visible damage.
- [x] AC4. `npm run build`, `npm test` and `npm run test:a11y` pass.

## Accessibility
Alt text is unchanged.

## Edge cases and errors
Some `.png` files actually contain JPEG data, so convert from the real format. Link previews keep using the PNG `og-image.png`. Deleted files stay recoverable from Git history.

## Out of scope
Replacing the AI-looking illustration photos and adding an image CDN.

## Files
`public/assets/image/` (21 images now WebP), `hero`, `portfolio`, `certificates` and `off-screen-activities` components, `src/styles.css`, `README.md`. Deleted: the files in R3 to R5.

## Verification
The 21 images went from 6.5 MB to 1.5 MB; the largest is 176 KB. Every image was loaded once, including each pop-up: no 404 and no broken image. Original and WebP were compared side by side. The FinTrack login and transactions screenshots stay PNG until CHG-0034 uses them.

## Related
[performance-budget](../quality/performance-budget.md), [CHG-0009](0009-remove-dead-feedbacks-nav-link.md).

## Change log
- 2026-12-27: created.
- 2026-12-27: approved and implemented.
