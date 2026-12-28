---
id: CHG-0040
title: Correct the Smart Farming and FinTrack claims
status: implemented
created: 2026-12-28
amends: [pages/portfolio, pages/experience]
superseded_by:
---

# Correct the Smart Farming and FinTrack claims

## Purpose
The owner checked both projects. Some lines on the site say more than he can confirm. Change them so every claim is accurate.

## Requirements
- **R1.** Experience, Software Engineer, second bullet becomes: "Integrated the platform with ThingsBoard." "100+" is no longer a headline number.
- **R2.** The Smart Farming description becomes: "An IoT-based application developed to monitor soil moisture and temperature. Integrated with the ThingsBoard IoT platform for data visualization."
- **R3.** The Smart Farming dashboard bullet becomes: "Built interactive widget dashboards in Angular to visualize crop sensor data."
- **R4.** In the first FinTrack bullet, "budget plans and percentage-based savings goals" becomes "budget plans, percentage-based budget goals and a monthly savings target".
- **R5.** FinTrack rate limiting is described as covering the sign-in, code and password endpoints, in both the description and the security bullet.
- **R6.** `docs/portfolio-content.md` is changed first, and the chatbot content is generated from it.

## Acceptance criteria
- [x] AC1. None of the old wording remains in `src/`, `docs/portfolio-content.md` or the generated chatbot content.
- [x] AC2. The other headline numbers (10,000+, 50%, 80%) are still emphasised.
- [x] AC3. Tests, build and `npm run test:a11y` pass.

## Out of scope
The CV file, which the owner updates himself (CHG-0032 R9). Other Smart Farming lines.

## Files
`docs/portfolio-content.md`, `src/app/components/experience/experience.component.ts`, `src/app/components/portfolio/portfolio.component.ts`.

## Related
[CHG-0032](0032-correct-conflicting-facts.md), CHG-0034 (case study pages, not committed yet).

## Change log
- 2026-12-28: created.
- 2026-12-28: approved and implemented.
