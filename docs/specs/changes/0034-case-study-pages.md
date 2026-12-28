---
id: CHG-0034
title: Case study pages for Capataz and FinTrack
status: implemented
created: 2026-12-27
amends: [pages/portfolio, features/site-navigation, features/detail-modals, platform/seo-and-social-meta, platform/ssr-and-deploy]
superseded_by:
---

# Case study pages for Capataz and FinTrack

## Purpose
Project details exist only in pop-ups, which cannot be shared or indexed. Give the strongest projects their own page.

## Requirements
- **R1.** Pages exist at `/projects/capataz` and `/projects/fintrack`. A Smart Farming page may follow in its own change. The home page stays at `/`, with its sections and `#` links unchanged.
- **R2.** Each page has: title, one-line summary, the owner's role, dates or status, the problem, what he worked on, the hardest parts or key decisions, results, technologies, and a link to the live site.
- **R3.** All copy is written in `docs/portfolio-content.md` first and approved by the owner before it goes on a page.
- **R4.** The Capataz page uses general details only: no internal architecture, client names or data, code, or new screenshots. FinTrack images are labelled "Design preview with sample data".
- **R5.** Capataz is one page covering both web and mobile.
- **R6.** The project pop-ups for Capataz (web and mobile) and FinTrack show a "Read case study" link. Other projects are unchanged.
- **R7.** Each page has its own title, description, canonical URL and social tags, is prerendered, and is listed in `sitemap.xml`.
- **R8.** Each page links back to Projects and ends with Download CV and contact actions.
- **R9.** Each page, the home page included, is its own chunk, so a visitor downloads only the page they open.
- **R10.** An unknown address shows a "Page not found" page with a link home and returns status 404.

## Acceptance criteria
- [x] AC1. Opening each URL directly shows the full page, and its content is in the page source.
- [x] AC2. From a case study, header links go to the right home page section, and Back returns to the previous page.
- [x] AC3. A link preview shows that project's own title.
- [x] AC4. `npm run test:a11y` covers both pages and the "Page not found" page, and passes, light and dark, at 1280px and 390px.
- [x] AC5. The home page's initial bundle stays within the 560 kB warning.
- [ ] AC6. The chatbot can answer from the new copy.

## Accessibility
One `h1` per page and ordered headings. Links between pages are ordinary links, so the browser announces the new title and starts at the top. The skip link works on every page.

## Edge cases and errors
Opening another page is a full page load of a ready-made file, so an open chat starts again. On a case study the header marks "Projects" as current. Before this change an unknown address showed the home page with status 200.

## Out of scope
A blog, a CMS, and case studies for other projects. A link to the FinTrack source stays on its project pop-up and is left off the page.

## Files
`src/app/pages/` (home, case study, not found), `src/app/app.*`, `src/app/shared/page-meta.service.ts`, `header.component.ts`, `portfolio.component.ts`, `project-modal.component.ts`, `src/index.html`, `vercel.json`, `public/sitemap.xml`, `public/assets/image/fintrack/`, `scripts/a11y-check.mjs`, `src/testing/case-studies.spec.ts`, `docs/portfolio-content.md` (section 3b, the page text).

## Related
[CHG-0026](0026-fintrack-project-and-source-link.md), [CHG-0012](0012-automated-axe-check.md).

## Change log
- 2026-12-27: created.
- 2026-12-28: approved. Scope reduced to Capataz and FinTrack, and both texts approved by the owner. Implemented.
