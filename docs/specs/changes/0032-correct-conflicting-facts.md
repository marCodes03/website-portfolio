---
id: CHG-0032
title: Correct facts that conflict between the site and the CV
status: approved
created: 2026-12-27
amends: [pages/experience, pages/portfolio, pages/journey, pages/certificates]
superseded_by:
---

# Correct facts that conflict between the site and the CV

## Purpose
Employers may compare the site with the CV. The award year, VestiCare role and 50% claim currently disagree. The owner confirmed the facts below on 2026-12-27.

## Requirements
- **R1.** `docs/portfolio-content.md` is corrected first, then the components.
- **R2.** The 11th IT Skills Olympics award reads "1st Runner-up (2nd Place)", 2022, everywhere it appears. The Journey timeline currently says 2023; the owner checked and chose 2022.
- **R3.** VestiCare version 1: Assistant Programmer; 3rd place, Technology Category, Philam-Lifehackers 2020.
- **R4.** VestiCare version 2: Main Developer; the 11th IT Skills Olympics entry.
- **R5.** The VestiCare experience entry shows both versions, each with its own role, year and result.
- **R6.** The Philam-Lifehackers award is added to Certificates and the Journey timeline, using `project-philamlife-stepup-app.png`, a screenshot of version 1.
- **R7.** The 50% claim covers both report load times and work schedule and timekeeping transaction time.
- **R8.** "Web Design & Layouts" is 80% Advanced everywhere (the content file lists both 80% and 100%).
- **R9.** The downloadable CV states the same facts. The owner supplies the updated file.
- **R10.** The Best Research Paper award (1st IRCMSW 2023) is stated as being for Eyeko, in the content file and Certificates. The owner confirmed this.
- **R11.** The 1st IRCMSW 2023 is the "1st International Research Conference on Multidisciplinary Studies for Scientific Writing", as printed on the award slides.

## Acceptance criteria
- [ ] AC1. Searching the site, content file and CV finds no IT Skills Olympics entry dated 2023.
- [ ] AC2. Asking the chatbot about VestiCare returns both versions with the right roles and results.
- [x] AC3. The new Philam-Lifehackers entry appears in Certificates and Journey at 1280px and 390px.

## Accessibility
New entries use the existing card and timeline markup, headings and alt text.

## Edge cases and errors
The version 1 screenshot is a tall phone image (433x939), so its card must frame it without cutting off the key content.

## Out of scope
Rewriting other CV or site copy.

## Files
`docs/portfolio-content.md`, the experience, portfolio, journey, certificates and skills components, `certificate-modal.component.ts`, `src/testing/facts.spec.ts`, `public/assets/image/project-philamlife-stepup-app.webp`.

**Open:** R9 and the CV part of AC1 wait for the updated CV from the owner. AC2 needs the real model, so it is checked on the preview.

## Related
`docs/decisions.md`: "VestiCare award contradiction" (2026-11-18).

## Change log
- 2026-12-27: created.
- 2026-12-27: owner answers added (award year 2022, version 1 screenshot, 80% level).
- 2026-12-27: R10 added after the owner confirmed the paper was about Eyeko.
- 2026-12-27: approved. R1 to R8 and R10 implemented; R9 is waiting for the CV.
- 2026-12-28: R11 added and implemented after the owner confirmed the conference name.
