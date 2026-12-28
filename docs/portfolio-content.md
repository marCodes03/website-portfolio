# Marco O. Amira — Portfolio Content

> **Source of truth.** This file is authoritative for all portfolio content. Edit it first, then mirror the change into the Angular components in `src/app/components/`; if they disagree, this file wins. The chatbot embeds it via `npm run generate:chat-context` (see `AGENTS.md`).

Consolidated copy of everything listed on the portfolio site.

## About

Software Engineer at Eclectus Technologies, building full-stack .NET backend architectures and Angular frontends for production, enterprise-grade platforms. Graduated Cum Laude in BS Computer Science from Taguig City University, and teaches as a Part-time Professor at AMA Computer College. Work spans scalable API engineering, cross-platform mobile development, relational database administration, and shipping systems that hold up under real production load.

**Quick facts:** 9+ years coding experience · 20+ projects (web, desktop & mobile apps; the 7 below are featured) · Backend & frontend focus · Part-time Professor · Taguig City, PH · Cum Laude graduate

---

## 1. Work Experience

Headline numbers in the role bullets below (10,000+, 50%, 80%) are emphasised on the page.

### Software Engineer — Eclectus Technologies Inc.
Taguig City, PH · May 2025 – Present
- Work full-stack on a production agricultural IoT platform, covering backend services, Angular front-end dashboards, and device management.
- Integrated the platform with ThingsBoard.
- Coordinate with cross-functional teams using Azure DevOps for sprint planning and release workflows.

### Junior Software Engineer — Eclectus Technologies Inc.
Taguig City, PH · Jul 2023 – May 2025
- Built backend services for Capataz, a cross-platform workforce management system used daily by 10,000+ employees (timekeeping, scheduling, billing, reporting).
- Optimized SQL queries, cutting key report load times and work schedule and timekeeping transaction times by 50%, and maintained 80% unit test coverage across delivered modules.
- Managed version control and release workflows in Azure DevOps as part of an Agile team.

### Part-time Professor — AMA Computer College
Parañaque, PH · Feb 2025 – Present
- Teach undergraduate courses: Computer Programming, Database Management Systems, Information Assurance and Security (IAS), and Microcontroller Operations using Arduino.
- Deliver hands-on lab exercises, design practical database projects, and guide student teams building IoT projects with Arduino.

### Student Intern — Eclectus Technologies Inc.
Taguig City, PH · Feb 2023 – Jun 2023
- Developed small applications using AngularJS; performed test plans, regression, exploratory, and automation testing.
- Attended daily scrums, sprint planning, reviews, and retrospectives; trained in Git, Azure DevOps, UI/UX, and Marketing.

### Main Developer — Eyeko Application (Thesis)
Taguig City University · 2023
- Developed an Android app in Java using text, object, and currency recognition (computer vision).
- Integrated Firebase; won 3rd place, Best System, at the CICT Systems Fair.

### Main Developer, formerly Assistant Programmer — VestiCare Application (Competitions)
Philam-Lifehackers and 11th IT Skills Olympics · 2020 – 2022

VestiCare is an Android app for an insurance company to track, manage, and incentivize mental health insurance plans. It has two versions, each with its own role and result:
- **Version 2 (2022), Main Developer:** built the version entered in the 11th IT Skills Olympics. Won 1st Runner-up (2nd Place), Android Development, Microfinance Category.
- **Version 1 (2020), Assistant Programmer:** helped program the first version, named Step Up. Won 3rd place, Technology Category, Philam-Lifehackers 2020.

---

## 2. Background

- **Education:** BS Computer Science, Taguig City University — Cum Laude, batch valedictorian (2023). Admitted 2019.
- **Senior High School:** ICT Tech-Voc, Computer Programming track, Lyceum of Alabang (2017–2019).
- **Current roles:** Software Engineer (Smart Farming) at Eclectus Technologies Inc.; Part-time Professor at AMA Computer College.
- **Location:** Taguig City, PH.
- **Leadership:** InComTech Council President, ITS President, ICT-SF Student Director, USSC Board of Directors (see Programming Journey).

---

## 3. Projects

### Smart Farming App — IoT / Agri-Tech
IoT application to monitor soil moisture and temperature, integrated with the ThingsBoard IoT platform for data visualization.
- **Skills:** ThingsBoard, .NET Core, Angular, IoT, MQTT, SQL Server, Git
- Configured ThingsBoard telemetry dashboards for soil moisture and ambient temperature trends.
- Developed backend telemetry ingestion APIs in .NET Core with dynamic database logs.
- Built interactive Angular widget dashboards visualizing crop sensor data.
- Assisted with hardware sensor integration, rule-engine configuration, and local server deployment.

### Capataz Web Application — Web Application
Enterprise construction management and operations platform for project tracking, staff management, and workflows. Link: <https://capataz.ph/>
- **Skills:** Angular, C#, SQL Server, ASP.NET Core, TypeScript, RESTful API
- Designed and implemented core project progress dashboards and employee workspace modules.
- Developed C# REST endpoints for workflows, shift tracking, and materials reporting.
- Optimized SQL schema designs and query execution plans for dashboard logs.
- Implemented role-based access control (RBAC) to segment client and staff data.

### Capataz Mobile Application — Mobile Application
Mobile app for on-site construction workers to report attendance, log project progress, and track resources in real time. Link: <https://capataz.ph/>
- **Skills:** Ionic, Angular, ASP.NET Core, TypeScript, C#, GPS API
- Built offline synchronization: local draft caching with automatic sync when connectivity returns.
- Integrated GPS checks to validate shift clock-ins on site.
- Programmed image compression for photo uploads, cutting mobile data usage by 40%.
- Maintained 60 FPS navigation using Capacitor and Ionic.

### FinTrack — Full-Stack / Fintech
Full-stack budgeting app focused on planning spending ahead rather than just logging it after the fact. Built with Angular 22 (standalone components and Signals) and an Express/Prisma/PostgreSQL API, with JWT-based auth, bcrypt password hashing, rate limiting on the sign-in, code and password endpoints, and email verification. Live demo: <https://fintrack-marcodes.vercel.app/> · Source: <https://github.com/marCodes03/fintrack-web>
- **Skills:** Angular 22, Signals, Tailwind CSS 4, Node.js, Express 5, Prisma, PostgreSQL, JWT Auth
- Built a plan-first budgeting app: a unified transaction ledger (income, expenses, transfers, savings) plus budget plans, percentage-based budget goals and a monthly savings target, summarized on a net-worth and goal-progress dashboard.
- Developed the frontend with Angular 22 standalone components and Signals, and the API with Express 5, Prisma, and PostgreSQL.
- Went back and fixed the auth model after shipping a working version with client-trusted user IDs, and documented the whole decision and hardening history rather than silently patching it.
- Hardened the backend in stages: bcrypt password hashing, JWT sessions in httpOnly cookies, CSRF protection, per-IP rate limiting on the sign-in, code and password endpoints, an explicit CORS allowlist, and email verification.
- Deployed the stack across Vercel (frontend), Render (API), and Supabase (Postgres).

### Eyeko App — Mobile / Computer Vision
Android app in Java using text, object, and currency recognition, integrated with Firebase.
- **Skills:** Java, Android SDK, Computer Vision, Firebase, ML Kit, TensorFlow Lite
- Real-time text recognition with Google ML Kit to extract book and product label contents.
- Custom TensorFlow Lite models for object and Philippine currency recognition.
- Real-time Firebase configuration for syncing profiles and user logs.
- Presented at CICT Systems Fair 2023: 3rd Place, Best System Presentation.

### VestiCare App — Mobile / Fintech / Healthcare
Android app for an insurance company to track, manage, and incentivize mental health insurance plans. Version 1 competed in Philam-Lifehackers 2020 and version 2 in the 11th IT Skills Olympics (2022).
- **Skills:** Java, Android SDK, Firebase, UI/UX Design, RESTful API
- Designed mental wellness tracking UI with an accessibility-first color scheme.
- Programmed health step metrics that award token points for insurance reductions.
- Built registration flows and automated policy payout claims modules.
- Version 2 (2022, as Main Developer): 1st Runner-up (2nd Place), Android Development (Microfinance), 11th IT Skills Olympics.
- Version 1 (2020, as Assistant Programmer): 3rd place, Technology Category, Philam-Lifehackers 2020.

### Student Cafeteria Management System — Web / Database
Cashless, credit-based cafeteria system connecting students and store owners through a cashless transaction terminal.
- **Skills:** C#, SQL Server, Windows Forms, QR Scan, POS
- Coded QR scanning for secure student identification at POS checkout.
- Created storeowner transaction record screens for cashier checkout.
- Designed unified database structures for student balances, menus, and transaction history.
- Showcased the hardware-linked terminal at CICT Systems Fair 2023.

---

## 3b. Case studies

Each case study has its own page. The text below is the exact page text.

### Case study: Capataz (`/projects/capataz`)

- **Title:** Capataz: workforce management on web and mobile
- **Summary:** A web and mobile system that 10,000+ employees use every day for timekeeping, scheduling, billing and reports.
- **Role:** Junior Software Engineer, Eclectus Technologies Inc.
- **Dates:** Jul 2023 – May 2025
- **Technologies:** Angular, TypeScript, C#, ASP.NET Core, SQL Server, Ionic
- **Link:** <https://capataz.ph/>

#### The problem

Timekeeping was done by hand or on paper. It was hard to confirm who was on site, and reports were slow to produce and spread across different places.

#### What I worked on

- Timekeeping and attendance, scheduling and shifts, and billing, cost and reports.
- The department, facility, items and equipment, and user management modules.
- In the mobile app, offline sync, which keeps drafts on the phone and sends them when the connection returns, and GPS checks when workers clock in.
- Keeping features working the same way on web and mobile.

#### The hardest parts

- **Slow queries on large data.** I rewrote slow queries, loaded less data at a time, and prepared some results in advance.
- **Complex schedule and time rules.** Scheduling and timekeeping had many rules that had to work together correctly.

#### Keeping releases safe

Not everyone updates a mobile app on the same day, so older versions had to keep working. We kept old API fields and endpoints working, used separate API versions, tested older app versions before each release, and released the server before the app.

#### Results

- Key reports, scheduling and timekeeping transactions took 50% less time, measured before and after the changes.
- 80% unit test coverage across the modules I delivered.

### Case study: FinTrack (`/projects/fintrack`)

- **Title:** FinTrack
- **Summary:** A web app that helps people plan their spending before it happens.
- **Role:** Personal project, only contributor
- **Status:** Live and still in development
- **Link:** <https://fintrack-marcodes.vercel.app>

![FinTrack dashboard with net worth, monthly totals, the active budget plan and spending against each target](../public/assets/image/fintrack/fintrack-01-dashboard.webp)

*The dashboard shows net worth, the active plan and spending against each target. Design preview with sample data.*

#### The problem

Other budget apps only log past spending. They tell you where your money went after it is gone. I wanted to plan first, then check my spending against the plan.

I built FinTrack for my own budget, and I use it regularly. It was also a way to learn full-stack work. I am the only contributor.

#### What I built

- **Budget plans.** You plan income, expenses, savings and transfers for a period. When you activate a plan, it can create the real transactions for you.
- **Budget goals.** You split your income into groups, such as 50% for needs. The dashboard compares each target with what you spent.
- **One ledger.** Income, expenses, transfers and savings share one history. Every change also updates the account balances.
- **Dashboard.** You see net worth, monthly totals, savings progress and the active plan on one page.
- **Accounts.** You can track cash, bank, credit, savings and e-wallet accounts.

![Budget Plans page with four percentage groups and two saved plans](../public/assets/image/fintrack/fintrack-03-budget-goal-groups.webp)

*Income is split into percentage groups, and plans are saved for reuse. Design preview with sample data.*

![Dialog for activating a budget plan, with a start date and an option to create transactions](../public/assets/image/fintrack/fintrack-02-activate-budget-plan.webp)

*A plan can become real transactions in one step. Design preview with sample data.*

#### Key decisions

**Moving trust to the server.** The first version was built for speed and trusted the user ID sent by the browser. That was not safe for financial data. I changed the API to take the user from a signed session, and later moved that session into an httpOnly cookie. The first step alone touched 33 files.

**One table for all money movement.** I could have used a table for each type. One table gives a single history and simpler pages. The cost is that stored balances must always match that history.

**Each plan period runs once.** Activating a plan twice used to double every transaction. FinTrack now records each run and refuses dates that overlap.

#### The hardest problem

Editing a transaction did not update the account balance. If you changed ₱100 to ₱1,000, the balance stayed the same. A code check also found an edit form that opened blank, so saving it could replace real details with default values.

I fixed the forms first, so they load the saved details. Then I moved every balance change into one ledger service. It undoes the old amount, applies the new one, and locks the records while it works.

Reviews found two more cases. A page left open from before the update could still send wrong details, and a background refresh could undo a newer balance. I fixed both before release.

![Transactions table on desktop, listing expenses, a transfer and savings together](../public/assets/image/fintrack/fintrack-04-transactions-desktop.webp)

![The same transactions shown as cards on a phone](../public/assets/image/fintrack/fintrack-05-transactions-phone.webp)

*The same ledger as a table on desktop and as cards on a phone. Design preview with sample data.*

#### Results

- Live, and in regular use for my own budget
- 13 pages and 47 API endpoints
- 65 passing web tests
- About 91 kB compressed on first load
- 62 decisions logged, with the reasons behind them

#### Technologies

- **Frontend:** Angular 22, Tailwind CSS 4, TypeScript
- **API:** Express 5, Prisma 6, PostgreSQL
- **Security:** bcrypt, JWT cookies, email verification
- **Testing:** Vitest, Supertest
- **Hosting:** Vercel, Render, Supabase
- **AI assistance:** Claude, for code, planning and reviews

#### What is next

A separate mobile app is in progress. It will use the same API as the web app. I also plan to load transactions one month at a time and show a plan's effect before it is activated.

## 4. Tech Stacks and Skills

Proficiency is one of five levels. Equivalent is the label for that level.

| Proficiency | Equivalent | Meaning |
|---|---|---|
| 100% | Expert | Deep mastery; designs architecture, mentors others, handles edge cases independently. |
| 80% | Advanced | Strong production experience; works independently on complex tasks. |
| 60% | Proficient | Solid working knowledge; handles typical tasks with little guidance. |
| 40% | Developing | Practical basics; needs reference or guidance on harder tasks. |
| 20% | Familiar | Introductory exposure; can read and make small changes. |

**Core skills (the main tech stack, what Marco builds with every day), in this order:** C# & .NET Core, ASP.NET, Entity Framework, REST API, Angular, TypeScript, SQL Server, Git & Azure DevOps. When asked about the main tech stack, name these first.

Skills are shown in four groups, each skill once: **Core** (exactly the eight above, chosen by hand and not by percentage), **Also experienced with** (every other skill at 100% Expert or 80% Advanced), **Working** (60% Proficient), **Familiar** (40% Developing and 20% Familiar). Outside Core, skills are ordered by proficiency, then name. Where a skill appears in more than one table, the highest level counts.

### Backend
| Skill | Proficiency | Equivalent |
|---|---|---|
| C# & .NET Core | 100% | Expert |
| ASP.NET | 80% | Advanced |
| Entity Framework | 80% | Advanced |
| REST API | 100% | Expert |
| Java | 60% | Proficient |
| Visual Basic | 60% | Proficient |
| Python | 40% | Developing |
| C++ | 40% | Developing |

### Frontend
| Skill | Proficiency | Equivalent |
|---|---|---|
| Angular | 80% | Advanced |
| React JS | 80% | Advanced |
| JavaScript & Bootstrap | 60% | Proficient |
| HTML5 & CSS / Sass | 80% | Advanced |
| TypeScript | 80% | Advanced |
| Tailwind CSS | 80% | Advanced |
| Ionic Framework | 80% | Advanced |

### Database & Cloud
| Skill | Proficiency | Equivalent |
|---|---|---|
| Relational Database | 100% | Expert |
| SQL Server | 80% | Advanced |
| MySQL | 80% | Advanced |
| AWS | 80% | Advanced |
| Microsoft Azure | 80% | Advanced |

### Design & AI
| Skill | Proficiency | Equivalent |
|---|---|---|
| Figma | 80% | Advanced |
| UI/UX Design | 60% | Proficient |
| Mobile Development | 80% | Advanced |
| Web Design & Layouts | 80% | Advanced |
| Wireframing & Flows | 80% | Advanced |
| Prompt Engineering | 80% | Advanced |
| AI-Assisted Dev | 80% | Advanced |
| Antigravity | 100% | Expert |
| Gemini | 100% | Expert |
| ChatGPT | 60% | Proficient |
| Claude | 100% | Expert |

### Methodologies
| Skill | Proficiency | Equivalent |
|---|---|---|
| Software Testing (QA) | 80% | Advanced |
| Playwright | 60% | Proficient |
| Agile & Scrum | 100% | Expert |
| Git & Azure DevOps | 100% | Expert |
| Version Control | 100% | Expert |
| Web Design & Layouts | 80% | Advanced |

---

## 5. Workflow Process

Each stage is two short lines on the page. Stage 4 names the AI-assisted part of the workflow (supported by the Design & AI skills rows in section 4).

1. **Research & Discovery** — *Technical Scope Definition.* Define the technical scope, target users and edge-case business logic before any code. *Requirement Analysis, Domain Modeling, Use Case Mapping.*
2. **Analyze & Model** — *Architectural Blueprinting.* Turn requirements into normalized MSSQL/MySQL schemas and secure REST endpoint plans. *MSSQL, MySQL, Relational Databases, API Design.*
3. **System Design & UI** — *Interface & Component Engineering.* Wireframe in Figma, then build accessible, modular Angular, TypeScript and Tailwind components. *Angular, TypeScript, Tailwind CSS, Figma, UI/UX Design.*
4. **Full-Stack Development** — *Backend Logic & Integration.* Build C# and .NET Core services with Entity Framework and ThingsBoard integration, drafting and reviewing with AI assistants (Claude, Gemini). *C#, .NET Core, ASP.NET Core, Entity Framework, ThingsBoard, IoT Telemetry, AI-Assisted Dev.*
5. **Quality Assurance** — *Testing & Version Control.* Unit, regression and exploratory testing, with branching and pull requests in Azure DevOps. *Unit Testing, Software Testing (QA), Azure DevOps, Git Control.*
6. **Launch & Optimize** — *Deployment & Monitoring.* Ship through automated Git pipelines, then watch logs, SQL performance and live telemetry. *Microsoft Azure, AWS, CI/CD Pipelines, System Monitoring.*

The page also offers a link, "Ask the chat about my workflow", that opens the chatbot.

---

## 6. Programming Journey

Timeline is split into three tracks: **main** (career/education), **org** (leadership roles), **award** (achievements). Award-track entries are short and link to the matching card in section 8; the full award cards live only in Certificates.

| Year | Track | Milestone |
|---|---|---|
| 2017–2019 | main | **SHS Tech-Voc Computer Programming Track** — ICT Tech-Voc at Lyceum of Alabang; started learning Java, VB.Net, C#, and web basics. |
| 2018–2019 | org | **InComTech Council President** — elected President of the student organization. |
| 2019 | award | **Academic Honors & Leadership Award** — Dr. Danilo V. Ayap Academic Excellence "With Honor"; Gerry Roxas Leadership Award. |
| 2019 | main | **Admitted to Taguig City University** — BS Computer Science. |
| 2019–2021 | org | **CICT Events Committee** — CSS Events Committee; organized Technolympics 2019 and Systems Fair 2019. |
| 2019–2021 | award | **Web Design Champion** — Champion, Web Design, Technolympics 2019. |
| 2020 | award | **Philam-Lifehackers 3rd Place** — 3rd place, Technology Category, with VestiCare version 1. |
| 2021–2022 | org | **Information Technology Society President** — elected ITS President; represented the society externally and managed events and seminars. |
| 2022 | award | **IT Skills Olympics 1st Runner-up** — 1st Runner-up (2nd Place), Android Development, 11th IT Skills Olympics, with VestiCare version 2. |
| 2022–2023 | org | **ICT-SF Student Director & USSC Board** — managed multiple college organizations, planned college-wide activities, served on the University Supreme Student Council Board of Directors. |
| 2023 | award | **Best Research & Eyeko Thesis Accolades** — 3rd Place Best System (Eyeko) at TCU CICT Systems Fair, where the Student Cafeteria Management System was also shown; Best Research Paper (for Eyeko) and International Presentation at the 1st IRCMSW 2023. |
| 2023 | main | **Absorbed as Junior Software Engineer** — from internship at Eclectus Technologies Inc.; Capataz Web and Mobile modules. |
| 2023 | award | **Graduated BS CS (Cum Laude)** — delivered the valedictory address of the graduating batch. |
| 2025–Present | main | **Software Engineer (Smart Farming)** — promoted at Eclectus Technologies Inc. |
| 2025–Present | main | **Part-time Professor at AMA Computer College** — programming, databases, IAS, IoT Arduino. |

---

## 7. Off-Screen Activities

Awards are not repeated here; see section 8 (Certificates) and the Journey award track.

- **Coding & Build Sessions** (2018 – Present) — Long hours designing interfaces, fixing bugs, trying new stacks, and turning ideas into working systems; the bridge between school projects, freelance work, and professional development. *"Most of my best ideas start while building."*
- **Student Leadership** (2018 – 2023) — Officer roles as ITS President, ICT-SF Student Director, and Lyceum of Alabang InComTech Council President. *"Leadership taught me how to serve and organize at the same time."*
- **Gerry Roxas Foundation** (2019 – Present) — Active member of the Gerry Roxas Student Leaders network; leadership workshops, community service camps, and the Bayanihan Awardees Camp. *"Serving the community starts with building leadership character."*
- **Tech & Seminars** (2018 – Present) — Advanced technology webinars and seminars on Wearable Tech, Machine Learning Optimization, Big Data, and Cyber Security. *"Learning is an endless journey that expands beyond daily coding."*
- **Hardware & Servicing** (2019) — Computer System Servicing National Certificate II (CSS NC II): PC assembly, network configuration, server setup, hardware diagnostics. *"Understanding software starts with mastering the physical machine."*
- **Arts & Commission Work** (2016 – Present) — Fine arts: watercolor, charcoal and graphite sketching, colored pencils; commissioned artworks since 2016. *"Traditional art keeps my eyes sharp and my design thinking grounded."*

---

## 7b. Contact

There is no separate Contact section. The last section, "Get in touch", offers four actions: Download CV, Send a message (opens the contact form in a dialog), Ask my AI (opens the chatbot) and the email address as a mailto link. Email: amira.coder03@gmail.com. Location (shown in the footer): Taguig City, Philippines. Availability line (shown in the form dialog): "I am currently available for high-impact projects and remote collaborations."

---

## 8. Certificates and Trainings

### Awards and certificates
| Title | Year | Issuer / Event | Category | Details |
|---|---|---|---|---|
| Cum Laude & Valedictorian | 2023 | Taguig City University | Academic Honor | Graduated BS Computer Science Cum Laude; batch Valedictorian, delivered the valedictory address. |
| Best Research Paper | 2023 | 1st IRCMSW 2023 | Research | Best Research Paper, for Eyeko, and Certificate of International Presentation at the 1st International Research Conference on Multidisciplinary Studies for Scientific Writing. |
| 3rd Place Best System | 2023 | CICT Systems Fair 2023 | Systems Fair | Eyeko computer vision app; recognized for interface design, computer vision integration, and execution. |
| 1st Runner-up (2nd Place) Android Dev (Microfinance) | 2022 | 11th IT Skills Olympics | Competition | Main Developer of VestiCare version 2, a mobile health insurance tracking system. |
| 3rd Place, Philam-Lifehackers | 2020 | Philam-Lifehackers 2020 | Competition | Technology Category. Assistant Programmer of VestiCare version 1, named Step Up. |
| Student Director | 2022–2023 | ICT-SF | Management | Elected Student Director of the Information Technology Student Federation; organized systems fair, tech seminars, outreach programs, and school activities. |
| Gerry Roxas Leadership | 2019 | Gerry Roxas Foundation | Leadership | Gerry Roxas Leadership Award for student leadership, academic integrity, and civic service. |
| Champion: Web Design | 2019 | Technolympics 2019 | Award | Champion in Web Design. |
| CSS NC II | 2019 | TESDA | Certification | Computer System Servicing National Certificate II. |

### Trainings and seminars
| Training | Year |
|---|---|
| Internet of Things Conference | 2025 |
| Internet of Things Conference | 2024 |
| Innovation Practices in Wearable Technology | 2023 |
| Grey Wolf Optimization Technique on ML | 2023 |
| ASP.NET Core 3 MVC Webinar Series | 2020 |
