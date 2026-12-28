/** Text and images for the case study pages (CHG-0034). Mirrors section 3b of docs/portfolio-content.md; a test compares them. */
export interface CaseStudyItem {
  lead?: string;
  text: string;
}

export interface CaseStudyImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export type CaseStudyBlock =
  | ({ kind: 'text' } & CaseStudyItem)
  | { kind: 'list'; items: CaseStudyItem[] }
  | { kind: 'figure'; images: CaseStudyImage[]; caption: string };

export interface CaseStudy {
  title: string;
  summary: string;
  pageTitle: string;
  description: string;
  link: string;
  facts: { label: string; value: string }[];
  intro: CaseStudyBlock[];
  sections: { heading: string; blocks: CaseStudyBlock[] }[];
}

export type CaseStudySlug = 'capataz' | 'fintrack';

export const CASE_STUDIES: Record<CaseStudySlug, CaseStudy> = {
  capataz: {
    title: 'Capataz: workforce management on web and mobile',
    summary: 'A web and mobile system that 10,000+ employees use every day for timekeeping, scheduling, billing and reports.',
    pageTitle: 'Capataz case study | Marco O. Amira',
    description: 'How Marco O. Amira worked on Capataz, a web and mobile workforce management system used daily by 10,000+ employees.',
    link: 'https://capataz.ph/',
    facts: [
      { label: 'Role', value: 'Junior Software Engineer, Eclectus Technologies Inc.' },
      { label: 'Dates', value: 'Jul 2023 – May 2025' },
      { label: 'Technologies', value: 'Angular, TypeScript, C#, ASP.NET Core, SQL Server, Ionic' }
    ],
    intro: [],
    sections: [
      { heading: 'The problem', blocks: [
        { kind: 'text', text: 'Timekeeping was done by hand or on paper. It was hard to confirm who was on site, and reports were slow to produce and spread across different places.' }
      ] },
      { heading: 'What I worked on', blocks: [
        {
          kind: 'list',
          items: [
            { text: 'Timekeeping and attendance, scheduling and shifts, and billing, cost and reports.' },
            { text: 'The department, facility, items and equipment, and user management modules.' },
            { text: 'In the mobile app, offline sync, which keeps drafts on the phone and sends them when the connection returns, and GPS checks when workers clock in.' },
            { text: 'Keeping features working the same way on web and mobile.' }
          ]
        }
      ] },
      { heading: 'The hardest parts', blocks: [
        {
          kind: 'list',
          items: [
            { lead: 'Slow queries on large data.', text: 'I rewrote slow queries, loaded less data at a time, and prepared some results in advance.' },
            { lead: 'Complex schedule and time rules.', text: 'Scheduling and timekeeping had many rules that had to work together correctly.' }
          ]
        }
      ] },
      { heading: 'Keeping releases safe', blocks: [
        { kind: 'text', text: 'Not everyone updates a mobile app on the same day, so older versions had to keep working. We kept old API fields and endpoints working, used separate API versions, tested older app versions before each release, and released the server before the app.' }
      ] },
      { heading: 'Results', blocks: [
        {
          kind: 'list',
          items: [
            { text: 'Key reports, scheduling and timekeeping transactions took 50% less time, measured before and after the changes.' },
            { text: '80% unit test coverage across the modules I delivered.' }
          ]
        }
      ] }
    ]
  },
  fintrack: {
    title: 'FinTrack',
    summary: 'A web app that helps people plan their spending before it happens.',
    pageTitle: 'FinTrack case study | Marco O. Amira',
    description: 'How Marco O. Amira built FinTrack, a full-stack web app that helps people plan their spending before it happens.',
    link: 'https://fintrack-marcodes.vercel.app',
    facts: [
      { label: 'Role', value: 'Personal project, only contributor' },
      { label: 'Status', value: 'Live and still in development' }
    ],
    intro: [
      {
        kind: 'figure',
        images: [
          { src: 'assets/image/fintrack/fintrack-01-dashboard.webp', width: 1600, height: 1861, alt: 'FinTrack dashboard with net worth, monthly totals, the active budget plan and spending against each target' }
        ],
        caption: 'The dashboard shows net worth, the active plan and spending against each target. Design preview with sample data.'
      }
    ],
    sections: [
      { heading: 'The problem', blocks: [
        { kind: 'text', text: 'Other budget apps only log past spending. They tell you where your money went after it is gone. I wanted to plan first, then check my spending against the plan.' },
        { kind: 'text', text: 'I built FinTrack for my own budget, and I use it regularly. It was also a way to learn full-stack work. I am the only contributor.' }
      ] },
      { heading: 'What I built', blocks: [
        {
          kind: 'list',
          items: [
            { lead: 'Budget plans.', text: 'You plan income, expenses, savings and transfers for a period. When you activate a plan, it can create the real transactions for you.' },
            { lead: 'Budget goals.', text: 'You split your income into groups, such as 50% for needs. The dashboard compares each target with what you spent.' },
            { lead: 'One ledger.', text: 'Income, expenses, transfers and savings share one history. Every change also updates the account balances.' },
            { lead: 'Dashboard.', text: 'You see net worth, monthly totals, savings progress and the active plan on one page.' },
            { lead: 'Accounts.', text: 'You can track cash, bank, credit, savings and e-wallet accounts.' }
          ]
        },
        {
          kind: 'figure',
          images: [
            { src: 'assets/image/fintrack/fintrack-03-budget-goal-groups.webp', width: 1600, height: 1221, alt: 'Budget Plans page with four percentage groups and two saved plans' }
          ],
          caption: 'Income is split into percentage groups, and plans are saved for reuse. Design preview with sample data.'
        },
        {
          kind: 'figure',
          images: [
            { src: 'assets/image/fintrack/fintrack-02-activate-budget-plan.webp', width: 1600, height: 999, alt: 'Dialog for activating a budget plan, with a start date and an option to create transactions' }
          ],
          caption: 'A plan can become real transactions in one step. Design preview with sample data.'
        }
      ] },
      { heading: 'Key decisions', blocks: [
        { kind: 'text', lead: 'Moving trust to the server.', text: 'The first version was built for speed and trusted the user ID sent by the browser. That was not safe for financial data. I changed the API to take the user from a signed session, and later moved that session into an httpOnly cookie. The first step alone touched 33 files.' },
        { kind: 'text', lead: 'One table for all money movement.', text: 'I could have used a table for each type. One table gives a single history and simpler pages. The cost is that stored balances must always match that history.' },
        { kind: 'text', lead: 'Each plan period runs once.', text: 'Activating a plan twice used to double every transaction. FinTrack now records each run and refuses dates that overlap.' }
      ] },
      { heading: 'The hardest problem', blocks: [
        { kind: 'text', text: 'Editing a transaction did not update the account balance. If you changed ₱100 to ₱1,000, the balance stayed the same. A code check also found an edit form that opened blank, so saving it could replace real details with default values.' },
        { kind: 'text', text: 'I fixed the forms first, so they load the saved details. Then I moved every balance change into one ledger service. It undoes the old amount, applies the new one, and locks the records while it works.' },
        { kind: 'text', text: 'Reviews found two more cases. A page left open from before the update could still send wrong details, and a background refresh could undo a newer balance. I fixed both before release.' },
        {
          kind: 'figure',
          images: [
            { src: 'assets/image/fintrack/fintrack-04-transactions-desktop.webp', width: 1600, height: 1096, alt: 'Transactions table on desktop, listing expenses, a transfer and savings together' },
            { src: 'assets/image/fintrack/fintrack-05-transactions-phone.webp', width: 780, height: 1688, alt: 'The same transactions shown as cards on a phone' }
          ],
          caption: 'The same ledger as a table on desktop and as cards on a phone. Design preview with sample data.'
        }
      ] },
      { heading: 'Results', blocks: [
        {
          kind: 'list',
          items: [
            { text: 'Live, and in regular use for my own budget' },
            { text: '13 pages and 47 API endpoints' },
            { text: '65 passing web tests' },
            { text: 'About 91 kB compressed on first load' },
            { text: '62 decisions logged, with the reasons behind them' }
          ]
        }
      ] },
      { heading: 'Technologies', blocks: [
        {
          kind: 'list',
          items: [
            { lead: 'Frontend:', text: 'Angular 22, Tailwind CSS 4, TypeScript' },
            { lead: 'API:', text: 'Express 5, Prisma 6, PostgreSQL' },
            { lead: 'Security:', text: 'bcrypt, JWT cookies, email verification' },
            { lead: 'Testing:', text: 'Vitest, Supertest' },
            { lead: 'Hosting:', text: 'Vercel, Render, Supabase' },
            { lead: 'AI assistance:', text: 'Claude, for code, planning and reviews' }
          ]
        }
      ] },
      { heading: 'What is next', blocks: [
        { kind: 'text', text: 'A separate mobile app is in progress. It will use the same API as the web app. I also plan to load transactions one month at a time and show a plan\'s effect before it is activated.' }
      ] }
    ]
  }
};
