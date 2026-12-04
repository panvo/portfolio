// ─────────────────────────────────────────────────────────────
//  ALL editable copy lives here. Change text in this one file and
//  the whole site updates. No design code to touch.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Jhon Rey Bañaga',
  firstName: 'Jhon Rey',
  role: 'QA Engineer · Software Tester',
  location: 'Paniqui, Tarlac, Philippines',
  available: false, // shows the "Available for work" badge

  // The big hero statement. Keep it punchy.
  headline: [
    'I make complex software',
    'harder to break —',
    'and build the AI tools',
    'that keep it reliable.',
  ],

  // One-liner under the headline.
  intro:
    'Software Tester with 9+ years of manual, functional, regression and database testing on enterprise web applications for the law-enforcement and forensic domain, validated with SQL on SQL Server and Oracle. Creator of TestOps Hub, a 21-module QA platform approved in November 2026 for an in-house rollout.',

  // Shown in the footer so visitors can tell the content is current.
  updated: 'December 2026',

  // Contact + socials
  email: 'iamjhondrey@yahoo.com',
  linkedin: 'https://www.linkedin.com/in/panvo/',
  github: 'https://github.com/panvo',

  // Résumé — drop the PDF at public/resume.pdf; buttons link here.
  resumeUrl: '/resume.pdf',
  resumeName: 'Jhon-Rey-Banaga-QA-Resume.pdf',

  // Hero stats — career-level (platform-specific numbers live in the flagship panel, no overlap)
  stats: [
    { value: 9, label: 'Years in QA' },
    { value: 7800, label: 'Tests on my QA platform', compact: true },
    { value: 21, label: 'Modules built' },
  ],
}

// ── TestOps Hub — the numbers, in one place ───────────────────
// Source: the TestOps Hub repo (build history, package.json gates, the
// Supabase migrations). Refresh these when the platform moves; every
// section below reads from here so the site never disagrees with itself.
export const hub = {
  modules: 21,
  gates: 52, // contract checks in `npm run check:contracts`
  // policies standing after replaying all 79 migrations (creates − drops,
  // including the five created in a loop by 0022). The same count gives 97
  // policies on 74 tables for the 22 Oct snapshot — the figure published then.
  rls: 162,
  rlsTables: 90, // tables those policies guard
  tests: 7800, // 7,337 unit + ~606 end-to-end ≈ 7,940 (4 Dec 2026)
  unit: 7300, // `vitest list`: 7,337 cases across 516 files
  e2e: 600, // `playwright test --list`, main suite: ~606 committed cases
  a11ySpecs: 28, // end-to-end specs that run an axe accessibility scan
  liveTests: 47, // e2e-live: real AI, real database, two devices — 24 files
  probes: 25, // scripts/probe-*: live checks of isolation and access rules
  migrations: 79, // Supabase migrations, all applied to the live database
  revisions: 1190, // commits since the first version (1,208 at last count, 4 Dec 2026)
  days: 183, // 5 Jun 2026 → 4 Dec 2026
  sinceDemo: 119, // revisions since the 19 Nov 2026 demo (after r1089)
  firstVersion: 'Jun 2026',
}

// ── The approval — the Nov 2026 demo and the on-prem rollout ──
export const rollout = {
  kicker: 'Milestone · 19 Nov 2026',
  title: ['Demoed.', 'Approved.', 'Moving on-premises.'],
  sub: 'One live demo to leadership turned TestOps Hub from a side project into a system the company is investing in.',
  demo: {
    date: 'Thu, 19 Nov 2026',
    focus: ['Test Studio', 'Cortex'],
    audience: ['Management', 'Project Manager', 'Dev Lead', 'QA Lead', 'Developers'],
    story:
      'I walked leadership and the delivery team through the two features that save the most time: Test Studio turning a vague client requirement into reviewed, traceable scenarios, and Cortex answering questions from years of QA documents with citations. Both ran live, after three pre-demo audit rounds rehearsed every step.',
    verdict: 'Approved',
    decision:
      'The company is buying a dedicated server. TestOps Hub will run on-premises with a local AI model, so client data, Cortex documents and everything Test Studio extracts never leave the office.',
  },
  // the data path once it is installed — everything inside the office boundary
  architecture: {
    inside: [
      { k: 'team', label: 'QA & delivery team', sub: 'Browsers on the office network', icon: 'Users' },
      { k: 'app', label: 'TestOps Hub server', sub: 'Node.js · one AI gateway', icon: 'Server' },
      { k: 'ai', label: 'Local AI model', sub: 'Ollama · vLLM · LM Studio', icon: 'Cpu' },
      { k: 'db', label: 'PostgreSQL', sub: 'Self-hosted Supabase · RLS', icon: 'Database' },
    ],
    outside: 'Cloud AI — switched off for restricted data',
  },
  // what was built so the install is a configuration change, not a rewrite
  ready: [
    { date: 'Nov 6', title: 'AI privacy gate', detail: 'Every model request is masked before it leaves the device.' },
    { date: 'Nov 12', title: 'One provider layer', detail: 'Claude, Gemini, OpenRouter and local AI behind the same server.' },
    { date: 'Nov 13', title: 'Local AI, measured', detail: 'Any OpenAI-format runtime at $0 per call, with a guard that refuses silent truncation.' },
    { date: 'Nov 13', title: 'Runs on a plain Node.js server', detail: 'Not tied to Netlify — the same app on an office machine.' },
    { date: 'Nov 13', title: 'Self-hosted database runbook', detail: 'A dry-run-first migration runner, and a move tool that keeps every browser file.' },
    { date: 'Nov 13', title: 'Roles for the whole company', detail: 'Developer, QA Lead, Project Manager and Management, each with its own tool access.' },
    { date: 'Nov 27', title: 'Two-administrator approval', detail: 'Risky admin actions need a second admin; server data can be restored.' },
    { date: 'Dec 3', title: 'Download my data', detail: 'Anyone can export what the system holds on them — proven 40/40 live.' },
  ],
  // the road from approval to the team using it every day
  path: [
    { label: 'Live demo', note: '19 Nov', state: 'done' },
    { label: 'Approved', note: 'Server purchase', state: 'done' },
    { label: 'Production pass', note: 'Module by module, to 10/10', state: 'now' },
    { label: 'On-prem install', note: 'Local AI + PostgreSQL', state: 'next' },
    { label: 'Team rollout', note: 'Every role, one system', state: 'next' },
  ],
}

// Two vibrant feature cards in the hero (à la the reference)
export const heroCards = [
  { label: 'Functional · Regression · Database Testing', icon: 'Layers', color: 'accent' },
  { label: 'SQL Server · Oracle · Backend Data Validation', icon: 'Boxes', color: 'lime' },
]

export const about = {
  title: 'About',
  kicker: 'Who I am',
  paragraphs: [
    'My work lives at the intersection of requirements analysis, test-case design, and SQL-based backend validation across Microsoft SQL Server and Oracle. I partner closely with developers and stakeholders to reproduce issues, validate business rules, and protect software reliability and data integrity.',
    'I put that experience into TestOps Hub, a QA platform I designed and built for requirements analysis, test design, knowledge management and AI-assisted testing. In November 2026 leadership approved it for an in-house rollout on the company’s own server.',
    'I also care about the process around the testing: turning scattered documents and repetitive manual work into workflows that are repeatable, traceable and documented.',
  ],
  // At-a-glance facts (all true, from experience + education)
  facts: [
    { label: 'Based in', value: 'Paniqui, Tarlac, PH' },
    { label: 'Experience', value: '9+ years in QA' },
    { label: 'Role', value: 'Software Tester' },
    { label: 'Company', value: 'Austin Alba Consulting, Inc.' },
    { label: 'Focus', value: 'Functional & database testing · QA tooling' },
    { label: 'Databases', value: 'Microsoft SQL Server · Oracle' },
    { label: 'Methodology', value: 'Agile / Scrum' },
    { label: 'Building', value: 'TestOps Hub — approved for rollout' },
    { label: 'Open to', value: 'QA roles & testing consulting' },
  ],
}

// ── Recognition (a premium pull-quote band) ───────────────────
export const recognition = {
  quote: 'Nine years of QA on law-enforcement and forensic software used across multiple states and countries.',
  context:
    'CJIS security-trained enterprise QA in the law-enforcement and forensic domain at Austin Alba Consulting — the credentials below back the work.',
  highlights: [
    { label: 'Cum Laude', sub: 'BS Information Technology · GWA 1.73' },
    { label: 'Civil Service Eligible', sub: 'PD 907 · Civil Service Commission' },
    { label: 'CJIS · Privileged Role', sub: 'Security & Privacy certified' },
  ],
}

// ── Flagship case study ───────────────────────────────────────
export const flagship = {
  kicker: 'Flagship project',
  name: 'TestOps Hub',
  tagline: 'An AI-assisted QA platform for manual testers',
  period: 'Jun 2026 — Present',
  summary:
    'One platform for test analysis, test design, documentation, knowledge management and AI-assisted testing — built to fix four recurring problems in our QA work: scattered documents, repetitive manual work, incomplete coverage and missing traceability.',
  metrics: [
    { value: hub.tests, suffix: '+', compact: true, label: 'Automated tests', note: `${hub.unit.toLocaleString('en-US')}+ unit · ${hub.e2e}+ end-to-end` },
    { value: hub.gates, suffix: '', label: 'Quality gates', note: 'automated checks that block a risky merge' },
    { value: hub.rls, suffix: '', label: 'RLS policies', note: `per-user isolation across ${hub.rlsTables} tables` },
    { value: 100, suffix: '%', label: 'Cortex retrieval', note: 'right passage on 38 of 38 audit searches' },
  ],
  // what's shipped lately — surfaced as a compact "latest" strip on the panel
  latest: [
    'Approved for an on-prem rollout',
    'Local AI — data stays in the office',
    'AI privacy gate on every request',
    'Test Studio team sync',
    'Cortex Coverage & team library',
    '10/10 production passes, module by module',
  ],
  status: 'Approved · on-prem rollout',
  // how it was built — said plainly, so 7,800+ tests read as coverage I directed
  builtWith:
    'I designed every workflow, reviewed every change and tested it hands-on, audit after audit. Claude wrote most of the code under my direction.',
  stack: ['React 19', 'Vite', 'Tailwind v4', 'Supabase · Postgres', 'Node.js', 'Claude API', 'Local AI', 'Transformers.js', 'Vitest', 'Playwright'],
}

// ── How the platform grew — real milestones from the build history ──
export const buildLog = {
  kicker: 'Build log',
  title: 'From four tools to a platform',
  sub: 'TestOps Hub started as four small QA utilities. Every number and milestone below comes straight from its revision history.',
  stats: [
    { value: hub.revisions, suffix: '+', label: 'Revisions' },
    { value: hub.days, suffix: '', label: 'Days, and counting' },
    { value: hub.migrations, suffix: '', label: 'Migrations, all live' },
    { value: hub.sinceDemo, suffix: '', label: 'Revisions since the demo' },
  ],
  // Revisions per day (2026, MM-DD → count) from the build history. Days not
  // listed had no revisions. The calendar runs firstDay → lastDay.
  firstDay: '2026-06-05',
  lastDay: '2026-12-04',
  daily: {
    '06-05': 7, '06-06': 2, '06-08': 4, '06-13': 2, '06-14': 2, '06-15': 1, '06-22': 1,
    '07-01': 1, '07-04': 1, '07-05': 1, '07-10': 3, '07-12': 2, '07-13': 1, '07-14': 3,
    '07-15': 22, '07-16': 23, '07-17': 37, '07-18': 27, '07-19': 17, '07-20': 2, '07-21': 3,
    '07-22': 51, '07-23': 93, '07-24': 30, '07-26': 2, '07-29': 40, '07-30': 24, '07-31': 10,
    '08-01': 12, '08-02': 4, '08-04': 3, '08-05': 8, '08-06': 5, '08-07': 17, '08-08': 1,
    '08-09': 1, '08-12': 10, '08-13': 9, '08-14': 32, '08-15': 14, '08-16': 24, '08-17': 18,
    '08-18': 44, '08-19': 18, '08-20': 5, '08-23': 1, '08-24': 2, '08-28': 7, '09-01': 1,
    '09-03': 7, '09-08': 8, '09-09': 15, '09-10': 22, '09-11': 5, '09-15': 10, '09-16': 22,
    '09-19': 1, '09-24': 9, '09-25': 28, '09-26': 3, '09-30': 17, '10-01': 12, '10-02': 8,
    '10-03': 5, '10-04': 1, '10-07': 1, '10-08': 8, '10-09': 14, '10-10': 5, '10-13': 4,
    '10-14': 20, '10-15': 22, '10-21': 7, '10-22': 10, '11-06': 5, '11-07': 9, '11-08': 14,
    '11-09': 23, '11-10': 8, '11-11': 20, '11-12': 20, '11-13': 36, '11-14': 20, '11-18': 19,
    '11-19': 8, '11-20': 6, '11-21': 7, '11-24': 2, '11-25': 16, '11-26': 18, '11-27': 22,
    '12-02': 13, '12-03': 22, '12-04': 8,
  },
  longestStreak: 13,
  // revisions that touched each area (one revision can touch several), from
  // `git log --name-only` at r1208. Generated files (source manifest, code
  // index) are ignored. Areas by path: tests = __tests__/, *.test.*, *.spec.*,
  // e2e*/ · docs = docs/, *.md · build = scripts/, package.json, configs ·
  // Test Studio / Cortex / Copilot = src/ paths naming them · shell =
  // src/shell, design, styles, motion · database = supabase/
  areas: [
    ['Automated tests', 651], ['Documentation', 559], ['Build & tooling', 395], ['Test Studio', 361],
    ['Cortex', 322], ['Copilot', 188], ['App shell & design system', 147], ['Database & security', 70],
  ],
  milestones: [
    { date: 'Jun 5', rev: 1, title: 'The first version', detail: 'Four QA tools — Decision Table, EP/BVA, a script builder and a character counter.' },
    { date: 'Jun 6', rev: 9, title: 'AI through a secure server', detail: 'No API key in the browser — every AI call goes through a server function.' },
    { date: 'Jun 13', rev: 14, title: 'Cortex, the knowledge engine', detail: 'Ingest QA documents and ask questions answered with citations.' },
    { date: 'Jul 14', rev: 29, title: 'Architecture & reliability', detail: 'One AI gateway, a capability registry, exact costing and the first contract gates.' },
    { date: 'Jul 17', rev: 108, title: 'Test Copilot', detail: 'An assistant that reads the whole workspace, not just the page you are on.' },
    { date: 'Jul 18', rev: 119, title: 'Team accounts & Admin Console', detail: 'Sign-in for every user, roles, per-user tool access and cost reports.' },
    { date: 'Jul 31', rev: 405, title: 'Exchange', detail: 'Team knowledge sharing — questions, guides, feature requests and moderation.' },
    { date: 'Aug 6', rev: 442, title: 'Command center', detail: 'Ctrl + K reaches every tool, project, requirement, defect and document.' },
    { date: 'Aug 7', rev: 446, title: 'Test Studio in the cloud', detail: 'Projects sync to Supabase, isolated per user by row-level security.' },
    { date: 'Aug 13', rev: 474, title: 'Word and PDF exports', detail: 'Real Word documents and print-ready PDFs across the app.' },
    { date: 'Sep 24', rev: 742, title: 'Model choice on every AI feature', detail: 'Opus, Sonnet or Haiku — with an accurate cost shown before each call.' },
    { date: 'Oct 1', rev: 797, title: 'Two-factor sign-in', detail: 'Authenticator codes, a modern password policy and brute-force protection.' },
    { date: 'Oct 1', rev: 804, title: 'Suite authoring', detail: 'Write scenarios first and let one suite cover several requirements.' },
    { date: 'Oct 13', rev: 851, title: 'Module variants', detail: 'One requirement tested across every module it appears in.' },
    { date: 'Oct 14', rev: 863, title: 'Demo rehearsal', detail: 'Every demo path walked end to end and made to hold.' },
    { date: 'Oct 21', rev: 901, title: 'Every export is a report', detail: 'One report kit behind every PDF, Word and text download across the app.' },
    { date: 'Oct 22', rev: 905, title: 'Every admin action, run live', detail: 'Suspend, roles, tools, credits and messages exercised for real, with an audit trail that reads in words.' },
    { date: 'Oct 22', rev: 907, title: 'Demo ready', detail: 'The final audit: every main feature rehearsed, the full test suite green, production AI verified — then deployed.' },
    { date: 'Nov 6', rev: 913, title: 'AI privacy gate', detail: 'Every model request is masked before it leaves the device.' },
    { date: 'Nov 9', rev: 948, title: 'The defect document', detail: 'One Word document per project, sent to the developer in one step, with every retest recorded wherever it happens.' },
    { date: 'Nov 12', rev: 1005, title: 'A provider layer beside Claude', detail: 'One server that speaks to Claude, Gemini, OpenRouter and a local model — every model priced and measured first.' },
    { date: 'Nov 13', rev: 1015, title: 'Ready for an office server', detail: 'A plain Node.js server, a self-hosted database runbook, local AI and four new company roles.' },
    { date: 'Nov 14', rev: 1063, title: 'Cortex for the whole team', detail: 'A shared, server-searched library, sharing per person, agentic Ask, and answers that show what they read.' },
    { date: 'Nov 19', rev: 1090, title: 'The demo — approved', detail: 'Test Studio and Cortex shown live to leadership. Approved, with a dedicated server for an on-prem install.' },
    { date: 'Nov 25', rev: 1120, title: 'Team sync & Cortex Coverage', detail: 'Test Studio projects shared across devices without lost edits, and every requirement a spec states matched to its tests.' },
    { date: 'Nov 27', rev: 1144, title: 'One design language', detail: 'A design pass across the app — one type and colour system, every screen accessible in three themes.' },
    { date: 'Dec 3', rev: 1194, title: 'Production pass, module by module', detail: 'Audits to 10/10, one module at a time — Toolbox, Delivery, Exchange, Trace Log, Settings and the design tools so far.' },
    { date: 'Dec 4', rev: 1204, title: 'A gap audit across the whole app', detail: 'Every non-admin role tried against every live table (349 of 349 checks held), every sign-in path tested, offline saves checked, and a 1,000-requirement search cut from 6.9 s to 0.5 s.' },
  ],
}

// ── How TestOps Hub is tested — a pyramid, live checks on top ──
export const testing = {
  title: 'How it’s tested',
  sub: 'I test my own platform the way I test enterprise software: every layer, on every change, with the highest-risk checks run against the live system.',
  // top of the pyramid first
  layers: [
    { value: hub.probes, label: 'Live probes', tool: 'Node scripts', note: 'Try to cross access and isolation rules on the live database' },
    { value: hub.liveTests, label: 'Live end-to-end', tool: 'Playwright', note: 'Real AI, the real database, two people on two devices' },
    { value: hub.e2e, suffix: '+', label: 'End-to-end', tool: 'Playwright', note: `Every user journey — ${hub.a11ySpecs} specs also run an axe accessibility scan` },
    { value: hub.unit, suffix: '+', label: 'Unit', tool: 'Vitest', note: 'Rules, costing, retrieval and storage, in 516 files' },
  ],
  gate: `${hub.gates} quality gates — rule checks, coverage floors, lint and a production build — block every merge.`,
}

// ── The full case study (the flagship story) ──────────────────
export const caseStudy = {
  kicker: 'Case study',
  title: 'How TestOps Hub got built',
  intro:
    'Why I built TestOps Hub, how it is designed, the hardest problems along the way, and the results.',
  // one-line teaser surfaced on the flagship panel
  teaser:
    'Built solo over six months outside working hours: 1,190+ revisions, a live demo to leadership, and approval for an in-house rollout. The full case study covers how.',
  readingTime: '~6 min read',
  tldr:
    'In short: a QA platform I built alone that brings scattered manual testing work into one traceable, measured system — 21 modules and 7,800+ automated tests, approved by leadership for an in-house rollout with local AI.',

  chapters: [
    {
      no: '01',
      eyebrow: 'The problem',
      title: 'Test knowledge lived in memory and scattered documents',
      body: [
        'A ticket travels from our project manager to a developer, then to our QA lead, who assigns it to a tester like me. The requirements arrive buried in a client email or the ticket itself — often vague, rarely complete.',
        'From there the work was mine, and manual. Test cases came from what I knew about the system and the right checks to run. To reuse anything, I hand-scanned years of QA documents looking for a relevant case — nothing was linked to anything else, so every search was a test of memory.',
      ],
      pains: [
        { t: 'Hand-scanning the archive', d: 'Years of QA documents, searched by eye every time I needed to reuse a case or reference a past test.' },
        { t: 'Vague requirements', d: 'Client requirements arrived unclear or incomplete — reconstructing the real intent was on me.' },
        { t: 'Test creation from scratch', d: 'Writing manual cases and scenarios by hand, ticket after ticket, was slow and repetitive.' },
        { t: 'Nothing was linked', d: 'Requirements, cases, results and knowledge lived in separate places with no traceability between them.' },
      ],
      cost: 'The cost fell on the tester. Developers waited for results and the client waited for the release, while I spent, by my estimate, 1–2 extra hours per ticket on manual searching and writing.',
      tools: 'We had no Jira, TestRail or Zephyr. Ticketing ran on Trac — an open-source logger that records tickets but does nothing for test design or traceability. Everything past “here is a ticket” was manual.',
    },
    {
      no: '02',
      eyebrow: 'The idea',
      title: 'A QA assistant, not another tracker',
      body: [
        'Use AI for the parts it does well — extracting requirements, reasoning over them, finding the right past work — inside tools shaped around how testing actually happens on my team.',
        'An off-the-shelf tool would not fit our process. Building it myself let me apply years of testing judgment, match our real workflow and keep improving it. The goal was a single hub for manual testers, with oversight for the QA lead and reports management can act on.',
      ],
      quote:
        'This is more than a tracker. What I built is closer to a personal assistant for testing — one that knows the system, the process, and my own years of documents.',
    },
    {
      no: '03',
      eyebrow: 'The constraints',
      title: 'Built solo, in the hours around a full-time job',
      body: [
        'It is a personal project, built in my own time — before and after my 9-to-6 shift and on weekends.',
        'Because it ingests real QA documents, I cleared data handling with my manager before anything went into Cortex, and looked into how Claude treats data first. Keeping our information safe came before any feature.',
      ],
      stats: [
        { k: 'Solo', v: 'One builder, start to finish' },
        { k: '183 days', v: 'Jun → Dec 2026 — and still shipping' },
        { k: '6–8 hrs/day', v: 'Around work · more on weekends' },
        { k: '1,190+ revisions', v: 'Small, verified steps' },
      ],
      principles: [
        'Cortex must retrieve accurately — grounded in my own documents, never guesses.',
        'Extracted requirements pass through review and approval before they become real.',
        'A clear, fast interface the team will use every day.',
        'Client data protected end to end.',
      ],
    },
    {
      no: '04',
      eyebrow: 'The architecture',
      title: 'React, Supabase and Claude — each doing one job well',
      body: [
        'React runs the interface. Supabase is the cloud store, with PostgreSQL underneath and row-level security isolating every user. Claude is both the engine I build with and the reasoning inside the tools — extraction, retrieval, drafting. Embeddings run locally in the browser, so retrieval works without shipping every document to a third party.',
        'AI is never left to run unchecked. Claude writes code; I review every change, audit for gaps and weaknesses, and fix them. I let it propose enhancements, then decide what earns a place. It drafts documentation; I verify it. Testing my own platform is what keeps it improving — and testing is my core skill.',
      ],
      decisions: [
        { t: 'Supabase + PostgreSQL', d: 'Integrates cleanly with the stack and Netlify, with a clear path to a local PostgreSQL deployment on-prem later.' },
        { t: 'Retrieval-augmented Cortex', d: 'A query returns answers grounded in my own QA artifacts — with real logic tuned for retrieving the right document.' },
        { t: 'Row-level security', d: 'Per-user isolation enforced in the database itself, not just the UI — 162 policies across 90 tables.' },
        { t: 'One AI gateway, any provider', d: 'Every AI call goes through one server that masks sensitive values first — so moving from Claude to a local model is a setting, not a rewrite.' },
      ],
    },
    {
      no: '05',
      eyebrow: 'The core three',
      title: 'Test Studio, Cortex and Copilot',
      body: ['Of the twenty-one modules, three do most of the work: the workspace where tests are written, the engine that holds the team’s knowledge, and the assistant that connects them.'],
      modules: [
        {
          name: 'Test Studio',
          organ: 'Test authoring',
          shot: 'test-studio-extraction',
          problem: 'Turning vague requirements into reviewed, traceable test scenarios by hand.',
          how: 'Paste or upload a requirement; the system extracts requirement candidates for you to review and approve. Approved requirements become scenarios — authored with AI, pulled from a Cortex document, or added by hand — surrounded by defect management, test rounds, multi-database testing, execution runs, versioning, a data library and a live traceability matrix. Suites can be written scenario-first to cover several requirements, and module variants test one requirement across every module it touches.',
          wow: 'A built-in chat explains how each requirement was extracted, so the reasoning can be questioned, not just accepted.',
        },
        {
          name: 'Cortex',
          organ: 'Knowledge engine',
          shot: 'cortex-answer',
          problem: 'Years of QA knowledge trapped in unsearchable documents.',
          how: 'Ingest documents once; Cortex retrieves the right passages on demand with tuned retrieval logic, presents grounded answers, and shows its work. It carries a knowledge base, an insights tool that flags specs that disagree, and its own evaluation harness.',
          wow: 'A built-in evaluation harness, plus a question bank I audit it against — so accuracy is measured and repeatable, not assumed.',
        },
        {
          name: 'Copilot Chat',
          organ: 'AI assistant',
          shot: 'copilot-answer',
          problem: 'Switching between tools, and not knowing what the app can already do.',
          how: 'An app-aware assistant that knows every module and surface — it drafts, answers from your own data, and guides you across the whole platform from a single chat.',
          wow: 'It is docked on every page, so help is available without leaving the task.',
        },
      ],
    },
    {
      no: '06',
      eyebrow: 'The hard parts',
      title: 'The hardest problems',
      items: [
        { t: 'Tuning Cortex retrieval', d: 'I treated it like any critical feature — audit, find where it returned the wrong passage, fix, and re-check. Before the demo I audited it on the demo files with a 98-question bank: Find returned the right passage for 38 of 38 searches, and 57 of 60 questions reached the AI with everything a correct answer needs on the first read — the other three after live research, all answered correctly.' },
        { t: '52 automated quality gates', d: 'Every change runs a verify pipeline: 52 automated checks — AI, storage, auth, security, migration-safety, design-system, docs-sync and more — plus lint, 7,800+ unit and end-to-end tests with coverage floors, and a production build. A failing gate blocks the merge. I test the platform the way I test enterprise software.' },
        { t: '162 row-level security policies', d: 'Isolation is enforced inside PostgreSQL across 90 tables — each user sees only what they own or what was shared with them — so a missed check in the UI can never leak another user’s data. Every migration is applied to the live database, 25 live probes try to cross those boundaries, and two-factor sign-in guards the front door.' },
        { t: 'Keeping client data in the building', d: 'Before any data reached an AI model, I built a privacy gate that masks every request on the device. Then a provider layer, a measured local model, and a guard that refuses to cut a document off silently — the groundwork that made an on-prem install with local AI a realistic ask.' },
        { t: 'Trustworthy AI costing', d: 'Every tool computed AI cost differently, so the numbers were inaccurate. I built one costing engine that auto-fetches the correct per-model rate and its peso equivalent, shows the cost before each call for every model, and the Trace Log records every call. Spend is exact, not estimated.' },
      ],
    },
    {
      no: '07',
      eyebrow: 'The results',
      title: 'What changed',
      body: ['It turned the slowest, most manual parts of my work into steps that are faster and repeatable. The times below are my own estimates from daily use.'],
      beforeAfter: [
        { label: 'Testing a ticket, end to end', before: '6–8 hrs', after: '3–6 hrs' },
        { label: 'Reusing past QA work', before: 'Manual archive scan', after: 'Cortex search, in seconds' },
        { label: 'Requirement → scenarios', before: 'Written from scratch', after: 'Extracted, reviewed, linked' },
      ],
      metrics: [
        { value: hub.modules, label: 'Modules', note: 'one platform' },
        { value: hub.tests, suffix: '+', compact: true, label: 'Automated tests', note: 'unit + end-to-end' },
        { value: hub.gates, label: 'Quality gates', note: 'block every risky merge' },
        { value: 100, suffix: '%', label: 'Cortex retrieval', note: '38 of 38 audit searches' },
      ],
      note: 'Used by our five-person QA operation, rehearsed in three pre-demo audit rounds, then shown live to leadership on 19 November 2026 — and approved.',
    },
    {
      no: '08',
      eyebrow: 'Approved',
      title: 'From personal tool to company system',
      body: [
        'On 19 November 2026 I demoed Test Studio and Cortex to management, our project manager, dev lead, QA lead and the developers on the project. It was approved. The company is buying a dedicated server, and TestOps Hub will run in-house with a local AI model — so client data, Cortex documents and Test Studio extractions never leave the office.',
        'Since the demo I have been taking the platform through a production pass, one module at a time. The main lesson: making many features work together cleanly, without duplication or weak spots, is harder than building any single feature.',
        'What it does not do yet: it is not installed on the office server, the local AI model still has to be measured on that hardware before it replaces Claude, and so far one five-person QA team uses it. Those are the next three steps.',
      ],
      quote:
        'It shows I can turn slow, manual QA work into tools that make a team faster — and that I test what I build as carefully as anything I test at work.',
    },
  ],
}

// ── Experience — a vertical timeline ──────────────────────────
export const experienceHeading = {
  kicker: 'Experience',
  title: '9+ years in enterprise QA',
}

// Real history only. Add earlier roles here if you held them (title/org/period/summary).
export const timeline = [
  {
    kind: 'work',
    role: 'Software Tester',
    org: 'Austin Alba Consulting, Inc.',
    meta: 'Full-time',
    period: 'Jul 2017 — Present',
    start: '2017-07', // duration is computed live from this
    location: 'Makati City, Philippines',
    summary:
      'Analyze requirements to identify scenarios, risks and coverage, then design, maintain, and run functional, regression, exploratory, GUI and database test cases for mission-critical enterprise applications in the law-enforcement and forensic domain. Validate backend data and transactions across Microsoft SQL Server and Oracle, prepare SQL scripts, test data and technical/user documentation, and drive client-reported defects to closure with developers, working in an Agile/Scrum team.',
    highlights: [
      'Highest-throughput tester on the team — personally covering 25–30% of all QA-bound tickets, sustained for five years.',
      'One of the lowest defect-escape rates on the team — among the fewest tickets returned for client-side issues after release.',
      'Support law-enforcement and forensic workflows deployed across multiple states and countries.',
    ],
    tags: ['Functional & Regression', 'SQL Server', 'Oracle', 'Trac', 'TortoiseSVN', 'SharePoint', 'Agile/Scrum'],
    now: true,
  },
  {
    kind: 'build',
    role: 'Creator — TestOps Hub',
    org: 'Personal project · AI-assisted QA platform',
    meta: 'Side project',
    period: 'Jun 2026 — Present',
    start: '2026-06',
    summary:
      'Designed and built a 21-module QA platform end to end — Cortex knowledge retrieval, a governed Test Studio, an app-aware AI copilot, design tools (decision tables, EP/BVA, state modeling), a Toolbox for SQL and test data, delivery tracking and team governance — to fix fragmented docs, thin coverage, and broken traceability. 1,190+ revisions in six months, backed by 7,800+ automated tests, 52 quality gates and 162 row-level-security policies.',
    highlights: [
      'Demoed live to leadership on 19 Nov 2026 and approved for an in-house, on-prem rollout with local AI.',
      'Built the privacy gate, provider layer and self-hosted runbooks that keep client data inside the office.',
    ],
    tags: ['React 19', 'Supabase', 'PostgreSQL RLS', 'Claude API', 'Local AI', 'Vitest', 'Playwright'],
    now: true,
  },
  {
    kind: 'edu',
    role: 'BS in Information Technology',
    org: 'Tarlac State University',
    meta: 'Cum Laude',
    period: '2013 — 2017',
    location: 'Tarlac, Philippines',
    summary:
      'Graduated Cum Laude with a General Weighted Average of 1.73, an Academic Excellence Award (2015–2017), and Dean’s Lister standing (2014–2016). Served as Vice President of a campus student organization (2015–2016) — the foundation that launched a QA career.',
    tags: ['Cum Laude', 'GWA 1.73', 'Dean’s Lister', 'Academic Excellence Award'],
  },
]

// ── Sample QA work — excerpts from the AUTH-101 demo test pack ──
// Everything here is fictional (CaseBridge Records Portal, Westbridge PD and
// every name and account). Source: qa-assistant/demo-kit/AUTH-101, files 03
// (test pack rev 2.1) and 10 (verification queries). Quote it, do not embellish it.
export const samples = {
  kicker: 'Sample work',
  title: 'How I test: one ticket, start to finish',
  sub: 'Excerpts from AUTH-101, a manual test pack I prepared on a fictional records system for the TestOps Hub demo. The system, agency, people and data are invented; the method is the one I use at work.',
  facts: ['6 QA requirements', '18 manual scenarios', '38 expected results', 'SQL Server 2022 + Oracle 19c'],
  design: {
    requirement: {
      id: 'QA-REQ-05',
      source: 'AUTH-05',
      title: 'Lock an account after five consecutive failed attempts',
      text: 'A locked account stays unable to sign in, even with the correct password, until an agency administrator unlocks it; a lock never lifts by itself. A successful sign-in before the fifth failure clears the failed-attempt count.',
    },
    cases: [
      { id: 'TC-AUTH-05-001', type: 'Boundary', check: 'Four consecutive failed attempts', expect: 'Each shows the general sign-in error; the account is not locked.' },
      { id: 'TC-AUTH-05-002', type: 'Boundary', check: 'The fifth consecutive failure', expect: 'The account locks and the user is not signed in.' },
      { id: 'TC-AUTH-05-003', type: 'Boundary', check: 'One failure, a successful sign-in, then four new failures', expect: 'The success cleared the count; the account is still unlocked.' },
      { id: 'TC-AUTH-05-004', type: 'Security', check: 'Correct password while locked, and again 31 minutes later', expect: 'Refused both times — the lock never lifts by itself.' },
      { id: 'TC-AUTH-05-005', type: 'Happy path', check: 'Administrator unlocks the account', expect: 'The user can sign in again.' },
    ],
    note: 'TC-AUTH-05-004 was added in revision 2, after the client rejected the shared library’s automatic 30-minute unlock.',
  },
  risks: {
    items: [
      { risk: 'Account state revealed by the error message', why: 'Confirms which staff accounts exist (enumeration).', guard: 'TC-AUTH-04-002, 04-003', incident: 'INC-2024-077' },
      { risk: 'Lock lifted by a timer', why: 'The shared sign-in library unlocks after 30 minutes.', guard: 'TC-AUTH-05-004', incident: 'INC-2025-031' },
      { risk: 'Protected page shown from the cache', why: 'A case page after Sign Out on a shared workstation.', guard: 'TC-AUTH-06-003', incident: 'INC-2025-114' },
      { risk: 'Idle session never ends', why: 'A notifications badge refreshes every 60 seconds.', guard: 'TC-AUTH-06-001', incident: 'INC-2025-162' },
    ],
    severity: [
      { level: 'Critical', rule: 'Protected records reachable without signing in, or another user’s session exposed.' },
      { level: 'Major', rule: 'A security rule is broken or a required behavior is missing.' },
      { level: 'Minor', rule: 'A message or label is wrong, but the rule holds.' },
      { level: 'Trivial', rule: 'Cosmetic.' },
    ],
  },
  sql: {
    title: 'Locks lifted without an administrator unlock',
    purpose: 'Backs up TC-AUTH-05-004 in the database: any account locked more than 31 minutes ago that is active again with no administrator unlock in the audit trail is an automatic unlock — the defect pattern this ticket guards against.',
    rules: ['QA environment only — never UAT or production', 'Read-only login; SELECT statements only', 'Never select or log a password column'],
    queries: [
      { db: 'SQL Server', code: `SELECT a.USERNAME, a.LOCKED_AT, a.STATUS
FROM   dbo.STAFF_ACCOUNT a
WHERE  a.LOCKED_AT < DATEADD(MINUTE, -31, SYSUTCDATETIME())
  AND  a.STATUS = 'active'
  AND  NOT EXISTS (SELECT 1 FROM dbo.AUTH_AUDIT u
                   WHERE u.USERNAME = a.USERNAME
                     AND u.EVENT_TYPE = 'ADMIN_UNLOCK'
                     AND u.EVENT_AT >= a.LOCKED_AT);` },
      { db: 'Oracle', code: `SELECT a.USERNAME, a.LOCKED_AT, a.STATUS
FROM   CB.STAFF_ACCOUNT a
WHERE  a.LOCKED_AT < SYSTIMESTAMP - INTERVAL '31' MINUTE
  AND  a.STATUS = 'active'
  AND  NOT EXISTS (SELECT 1 FROM CB.AUTH_AUDIT u
                   WHERE u.USERNAME = a.USERNAME
                     AND u.EVENT_TYPE = 'ADMIN_UNLOCK'
                     AND u.EVENT_AT >= a.LOCKED_AT);` },
    ],
  },
  plan: {
    rounds: [
      { label: 'Round 1', text: 'Build 1.0.0, SQL Server first, then Oracle.' },
      { label: 'Retests', text: 'Within Round 1, against each fix build — all open defects together.' },
      { label: 'Round 2', text: 'Full regression on the last fix build, once every defect is verified or closed.' },
    ],
    estimate: { perDb: 154, withClock: 108, note: 'Minutes of execution per database; 108 when the administrator advances the test clock past the 31-minute and 15-minute waits.' },
    exit: [
      'All 18 scenarios run on both databases in the latest round.',
      'Every High-priority scenario passes, or its failure is a logged defect the release owner accepted.',
      'No Critical or Major defect is open.',
      'Every fixed defect has a passed retest against its fix.',
      'Requirements stay traceable to their scenarios and results.',
    ],
    out: [
      'Audit-log events — need server-log access, which this manual pack does not use.',
      'Whether the badge refresh keeps a session alive — waiting on a decision (open item OI-01).',
      'Password expiry and change — out of the ticket’s scope.',
    ],
  },
}

// ── Certifications & licenses ─────────────────────────────────
export const certHeading = {
  kicker: 'Credentials',
  title: 'Certifications & licenses',
  sub: 'Professional credentials, plus courses that keep my skills current.',
}

export const certifications = [
  {
    name: 'Security and Privacy: Privileged Role',
    issuer: 'Peak Performance Solutions',
    date: 'Apr 2026',
    expires: 'Apr 2027',
    tag: 'CJIS',
    icon: 'ShieldCheck',
    active: true,
  },
  {
    name: 'Civil Service Eligibility — Presidential Decree No. 907',
    issuer: 'Civil Service Commission (Philippines)',
    date: 'Nov 2019',
    credentialId: '03190707',
    icon: 'Landmark',
  },
  {
    name: 'Test Automation Foundations',
    issuer: 'LinkedIn Learning',
    date: 'Nov 2023',
    icon: 'Linkedin',
    course: true,
  },
  {
    name: 'Agile Testing',
    issuer: 'LinkedIn Learning',
    date: 'Nov 2023',
    icon: 'Linkedin',
    course: true,
  },
  {
    name: 'Software Development Life Cycle (SDLC)',
    issuer: 'LinkedIn Learning',
    date: 'Nov 2023',
    icon: 'Linkedin',
    course: true,
  },
]

// ── Skills, grouped (curated — the ones that matter) ──────────
export const skillGroups = [
  {
    title: 'Testing',
    items: [
      'Functional Testing',
      'Regression Testing',
      'Integration Testing',
      'System Testing',
      'Database Testing',
      'End-to-End Testing',
      'Exploratory Testing',
      'GUI Testing',
      'Smoke & Sanity',
      'Black / Gray Box',
    ],
  },
  {
    title: 'Design & Analysis',
    items: [
      'Requirements Analysis',
      'Test Design',
      'Test Planning',
      'Equivalence Partitioning',
      'Boundary-Value Analysis',
      'Decision Tables',
      'State Transition Testing',
      'Use Case Testing',
      'Traceability',
    ],
  },
  {
    title: 'Databases',
    items: ['Microsoft SQL Server', 'Oracle SQL Developer', 'PostgreSQL', 'Supabase', 'SQL', 'T-SQL', 'PL/SQL', 'Row-Level Security'],
  },
  {
    title: 'Build & AI',
    note: 'Used to build TestOps Hub',
    items: ['JavaScript', 'React', 'Tailwind CSS', 'Vite', 'Node.js', 'Netlify', 'Git & GitHub', 'Playwright', 'Vitest', 'Claude API', 'RAG / Retrieval', 'Prompt Engineering', 'Generative AI'],
  },
  {
    title: 'Process & Tools',
    items: ['Agile / Scrum', 'SDLC', 'Defect Management', 'Root Cause Analysis', 'Trac', 'TortoiseSVN', 'SharePoint', 'Technical Writing'],
  },
]

// Marquee of tools that scrolls under the hero
export const marquee = [
  'Software QA',
  'SQL Server',
  'Oracle',
  'Functional Testing',
  'Database Testing',
  'Requirements Analysis',
  'Agile / Scrum',
  'Test Design',
  'Regression Testing',
  'Exploratory Testing',
  'AI-Assisted Testing',
  'Defect Management',
  'SQL Validation',
  'Traceability',
]

// ── Minimalist layout data ────────────────────────────────────

// Big editorial "what I do" lines (shown large in the Skills section)
export const skillHighlights = [
  'Functional & Regression Testing',
  'Database Validation',
  'Requirements Analysis',
  'AI-Assisted QA Tooling',
]

// Product tour — real screenshots of TestOps Hub (sample data only, no real
// records). Drop files at /public/shots/<file>.webp; see public/shots/README.md.
export const tour = {
  kicker: 'Product tour',
  title: 'Inside TestOps Hub',
  sub: 'Twenty-one modules, grouped the way the platform groups them — pick one to see it. From an AI knowledge engine and an app-aware copilot to a SQL workbench, delivery tracking and team governance. Every screen shows sample data only.',
}

// Interactive showcase — each module has a gallery of real screenshots
// (public/shots/<file>.webp). A missing file falls back to a feature card built
// from `highlights`, so a module never shows an empty frame.
// `icon` maps to lucide in src/components/moduleIcons.js. Order here drives the
// grouped list in both the overview grid and the tour.
export const tourModules = [
  // ── Overview ──
  {
    id: 'home', name: 'Command Center', category: 'Overview', icon: 'LayoutDashboard', route: '/home',
    tagline: 'The QA operation at a glance — KPIs, live activity, system health and next actions on one screen.',
    highlights: ['Every project’s health and next action on one screen', 'Ctrl + K reaches any tool, requirement, defect or document', 'A work-lifecycle view from intake to release'],
    shots: [
      { file: 'home-overview', label: 'Overview' },
      { file: 'home-work-lifecycle', label: 'Work lifecycle' },
    ],
  },
  {
    id: 'recent', name: 'Recent Work', category: 'Overview', icon: 'History', route: '/recent',
    tagline: 'Recent tools and projects, so work picks up where it stopped.',
    highlights: ['Recently used tools and projects, newest first', 'One click back into the exact screen you left', 'Lives in the top bar, always one tap away'],
    shots: [{ file: 'recent-work', label: 'Recent' }],
  },

  // ── AI ──
  {
    id: 'cortex', name: 'Cortex', category: 'AI', icon: 'Brain', route: '/cortex',
    tagline: 'A retrieval-augmented knowledge engine that answers QA questions with real, verifiable citations.',
    highlights: ['Answers grounded in your own documents, with citations', 'A shared team library, searched on the server', 'Coverage: every requirement a spec states, matched to its tests'],
    shots: [
      { file: 'cortex-overview', label: 'Overview' },
      { file: 'cortex-ask', label: 'Ask' },
      { file: 'cortex-answer', label: 'Answer' },
      { file: 'cortex-insights', label: 'Insights' },
      { file: 'cortex-knowledge-base', label: 'Knowledge base' },
    ],
  },
  {
    id: 'copilot', name: 'Copilot Chat', category: 'AI', icon: 'MessageSquareText', route: '/copilot/chat',
    tagline: 'An app-aware AI copilot that drafts cases, analyzes requirements and answers from your own data.',
    highlights: ['Knows every module, screen and project in the workspace', 'Answers project questions from Test Studio’s own numbers', 'Docked on every page — never a second window'],
    shots: [
      { file: 'copilot-ask', label: 'Ask' },
      { file: 'copilot-answer', label: 'Answer' },
      { file: 'copilot-assistant-profile', label: 'Assistant profile' },
    ],
  },
  {
    id: 'test-case-ai', name: 'Test Case AI', category: 'AI', icon: 'Wand2', route: '/copilot/test-case-generator',
    tagline: 'Generate structured test cases from a requirement, then AI-review them for coverage, clarity and weak assertions.',
    highlights: ['Generator drafts structured cases from a requirement', 'Reviewer scores coverage, clarity and weak assertions', 'Round-trips with Test Studio, not copy and paste'],
    shots: [
      { file: 'test-case-generator', label: 'Generator' },
      { file: 'test-case-reviewer', label: 'Reviewer' },
    ],
  },
  {
    id: 'roadmap', name: 'Roadmap', category: 'AI', icon: 'Map', route: '/copilot/roadmap',
    tagline: 'Guided QA learning paths with AI-generated study guides — including a hands-on Playwright tutorial.',
    highlights: ['Structured learning paths for the whole QA team', 'AI-generated study guides on demand', 'A Playwright-in-VS-Code tutorial (C#)'],
    shots: [{ file: 'roadmap', label: 'Learning paths' }],
  },

  // ── Test Design ──
  {
    id: 'studio', name: 'Test Studio', category: 'Test Design', icon: 'FlaskConical', route: '/test-design/intake',
    tagline: 'From requirement to reviewed scenarios to test runs — AI extraction you approve before anything becomes real, plus an in-context chat.',
    highlights: ['AI-extracted requirements, reviewed before they become real', 'Team sync — every device, no lost edits', 'Defect document, retest rounds and a live traceability matrix'],
    shots: [
      { file: 'test-studio-dashboard', label: 'Dashboard' },
      { file: 'test-studio-requirements-and-scenarios', label: 'Requirements & scenarios' },
      { file: 'test-studio-candidates', label: 'Candidates' },
      { file: 'test-studio-extraction', label: 'Extraction' },
      { file: 'test-studio-chat', label: 'Chat' },
    ],
  },
  {
    id: 'design-tools', name: 'Design Tools', category: 'Test Design', icon: 'Network', route: '/test-design/decision-table',
    tagline: 'Model coverage visually — decision tables, equivalence partitioning & boundary values, and state-transition machines — each generating test cases.',
    highlights: ['Decision tables with rule simulation', 'EP / BVA with visual partitions', 'State machines that generate transition cases'],
    shots: [
      { file: 'decision-table-setup', group: 'Decision Table', label: 'Setup' },
      { file: 'decision-table-simulate', group: 'Decision Table', label: 'Simulate' },
      { file: 'decision-table', group: 'Decision Table', label: 'Result' },
      { file: 'ep-bva-setup', group: 'EP / BVA', label: 'Setup' },
      { file: 'ep-bva-visualize', group: 'EP / BVA', label: 'Visualize' },
      { file: 'ep-bva-table', group: 'EP / BVA', label: 'Table' },
      { file: 'state-transition-model', group: 'State Transition', label: 'Model' },
      { file: 'state-transition-diagram', group: 'State Transition', label: 'Diagram' },
      { file: 'state-transition-table', group: 'State Transition', label: 'Table' },
    ],
  },

  // ── Toolbox ──
  {
    id: 'api', name: 'API Tester', category: 'Toolbox', icon: 'Webhook', route: '/api-workbench',
    tagline: 'Design → send → assert API tests as a workflow, with run history, reports and AI failure analysis.',
    highlights: ['Collections, environments and assertions', 'Postman import and side-by-side response compare', 'Secrets kept server-side, never in the browser'],
    shots: [{ file: 'api-tester', label: 'Workbench' }],
  },
  {
    id: 'db-workbench', name: 'DB Workbench', category: 'Toolbox', icon: 'Database', route: '/utility/database-workbench',
    tagline: 'Compose SQL, design schemas and export Oracle or MSSQL scripts — with a built-in naming guard.',
    highlights: ['Paste a CREATE TABLE — get the schema, test data and MERGE scripts', 'Exports for Oracle and Microsoft SQL Server', 'AI-written SQL checked before you run it'],
    shots: [{ file: 'db-workbench', label: 'Workbench' }],
  },
  {
    id: 'data-lab', name: 'Data Lab', category: 'Toolbox', icon: 'Beaker', route: '/utility/data-lab',
    tagline: 'Create, transform, compare and count QA test data — and pull text out of screenshots with OCR.',
    highlights: ['Realistic edge-case test data, shared as team datasets', 'Compare debug logs, queries and data across 2–6 sources', 'OCR that runs locally, into editable tables'],
    shots: [{ file: 'data-lab', label: 'Data Lab' }],
  },
  {
    id: 'script-builder', name: 'Script Builder', category: 'Toolbox', icon: 'ListChecks', route: '/utility/checklist-builder',
    tagline: 'Guided SQL script authoring — fill in sections, headers and questions, get a ready-to-run INSERT script for MSSQL or Oracle.',
    highlights: ['One of the four original tools, rebuilt', 'One form, a script for either database', 'Hierarchy preview before any SQL is written'],
    shots: [{ file: 'script-builder', label: 'Builder' }],
  },

  // ── Governance ──
  {
    id: 'qa-health', name: 'QA Health', category: 'Governance', icon: 'Activity', route: '/qa-health',
    tagline: 'A living quality score with severity bands and evidence-backed findings — each one traceable and actionable.',
    highlights: ['One deterministic rule engine for every score', 'Findings carry their evidence and a governed fix', 'Re-evaluates when the work it depends on changes'],
    shots: [{ file: 'qa-health', label: 'Health' }],
  },
  {
    id: 'admin', name: 'Admin Console', category: 'Governance', icon: 'ShieldCheck', route: '/admin-console',
    tagline: 'Role-based governance across the team — overview, users & access, AI pricing, audit trails and reports.',
    highlights: ['Seven roles, from QA Member to Administrator, with per-user tool access', 'Two-administrator approval for risky actions', 'Audit trails, a weekly digest and exact AI cost ledgers'],
    shots: [
      { file: 'admin-console-overview', label: 'Overview' },
      { file: 'admin-console-ai-pricing', label: 'AI pricing' },
    ],
  },
  {
    id: 'impact-watch', name: 'Impact Watch', category: 'Governance', icon: 'Radar', route: '/impact-watch',
    tagline: 'A cross-tool change feed — what changed, where, and everything it might affect downstream.',
    highlights: ['Every artifact change, in one feed', 'Downstream tools marked stale automatically', 'Jump straight to what needs a re-check'],
    shots: [{ file: 'impact-watch', label: 'Impact feed' }],
  },
  {
    id: 'trace', name: 'Trace Log', category: 'Governance', icon: 'Receipt', route: '/utility/trace-log',
    tagline: 'Every AI call recorded — model, provider, tokens, latency and cost in USD and PHP.',
    highlights: ['Model, tokens, latency and status per call', 'Exact cost in USD and PHP — local AI at $0', 'Claude, free models or a local model — chosen per feature'],
    shots: [{ file: 'trace-log', label: 'Analytics' }],
  },

  // ── Delivery ──
  {
    id: 'delivery', name: 'Delivery Board', category: 'Delivery', icon: 'KanbanSquare', route: '/delivery-board',
    tagline: 'A cross-project delivery command center — lanes, ownership, health scoring and stand-up metrics.',
    highlights: ['Lanes, ownership and drag and drop across every project', 'Health scoring and trends fed by real test results', 'Shared with the team in the cloud'],
    shots: [{ file: 'delivery-board', label: 'Board' }],
  },
  {
    id: 'resource-library', name: 'Resource Library', category: 'Delivery', icon: 'Library', route: '/resource-library',
    tagline: 'A versioned home for QA docs and references — linked to requirements, connections and Cortex.',
    highlights: ['Versioned documents and references', 'Linked to requirements and Cortex', 'Shows everything built from a document'],
    shots: [
      { file: 'resource-library', label: 'Library' },
    ],
  },

  // ── Team ──
  {
    id: 'workspace', name: 'My Workspace', category: 'Team', icon: 'Building2', route: '/workspace',
    tagline: 'Who you are working with, and whether your work has actually landed — membership, activity and sync state.',
    highlights: ['Invitations grant nothing until accepted', 'No silent last-write-wins — conflicts are shown', 'Offline changes queue and sync when you are back'],
    shots: [{ file: 'my-workspace', label: 'Workspace' }],
  },
  {
    id: 'exchange', name: 'Exchange', category: 'Team', icon: 'MessagesSquare', route: '/exchange',
    tagline: 'A team knowledge exchange — discussions, Q&A, guides, feature requests and a moderation queue.',
    highlights: ['A threaded feed with reactions and collapsible replies', '@mentions, unread markers and server-side filters', 'A moderation queue for admins'],
    shots: [{ file: 'exchange', label: 'Community' }],
  },
  {
    id: 'messaging', name: 'Messaging', category: 'Team', icon: 'Inbox', route: '/inbox',
    tagline: 'Team messaging and admin broadcasts — threaded conversations that keep everyone in sync.',
    highlights: ['Persistent, threaded conversations', 'Chat heads keep a conversation open on any page', 'Admin broadcasts that ask for an acknowledgement'],
    shots: [
      { file: 'messaging', label: 'Inbox' },
      { file: 'chat-bubbles', label: 'Chat heads' },
      { file: 'admin-messaging', label: 'Admin broadcast' },
    ],
  },
]
