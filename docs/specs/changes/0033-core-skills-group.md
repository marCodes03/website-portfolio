---
id: CHG-0033
title: Tech Stack leads with eight core skills
status: implemented
created: 2026-12-27
amends: [pages/skills]
superseded_by:
---

# Tech Stack leads with eight core skills

## Purpose
The "Primary" group lists 28 skills as "what I build with every day", which is hard to believe and hides the .NET and Angular focus.

## Requirements
- **R1.** The first group is "Core" and holds exactly these, in this order: C# & .NET Core, ASP.NET, Entity Framework, REST API, Angular, TypeScript, SQL Server, Git & Azure DevOps.
- **R2.** The other skills at 80% or above move to a second group, "Also experienced with", in the compact style used by "Working".
- **R3.** "Working" and "Familiar" keep their current rules.
- **R4.** Core membership is set in `docs/portfolio-content.md` and mirrored in the component. It is not worked out from the percentage.
- **R5.** "MSSQL" is shown as "SQL Server", and "Angular (JS & v14+)" as "Angular".
- **R6.** Each skill appears once, and no skill is removed from the page.

## Acceptance criteria
- [x] AC1. Core shows 8 skills in the listed order.
- [x] AC2. React JS, AWS and the AI tools are not in Core but are still on the page.
- [x] AC3. The section is shorter than before at 1280px and 390px.
- [ ] AC4. Asking the chatbot for the main tech stack returns the core skills first.

## Accessibility
The group headings and list markup stay. The new group has a visible heading and is announced as a group.

## Edge cases and errors
Long names wrap at 390px. Both themes keep AA contrast.

## Out of scope
Changing proficiency levels.

## Files
`docs/portfolio-content.md`, `src/app/components/skills/skills.component.ts` and its `.spec.ts`.

## Verification
Section height went from 2220px to 1608px at 1280px wide, and from 3465px to 2773px at 390px. A test compares the core list and the full skill list with the content file. AC4 needs the real model, so it is checked on the preview.

## Related
[CHG-0014](0014-critique-round-chat-entry-and-page-flow.md).

## Change log
- 2026-12-27: created.
- 2026-12-27: approved and implemented.
