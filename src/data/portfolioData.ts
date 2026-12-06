/**
 * ============================================================================
 * OSAMA OMAR ALSAYED — PORTFOLIO CONFIGURATION & EXTRACTED GITHUB DATA
 * ============================================================================
 * Real contact details, GitHub repositories extracted from github.com/osama1404,
 * and deep case studies for Servio & Ask MEU.
 *
 * HOW TO ADD SCREENSHOTS / ERDs / FLOWCHARTS:
 * 1. Drop image files (.png, .jpg, .svg, .webp) into: public/diagrams/
 * 2. Update `imageSrc` on any Case Study visual frame below (e.g. '/diagrams/servio-erd.png').
 * ============================================================================
 */

export interface ContactLinks {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  githubUsername: string;
}

export interface KineticRole {
  id: string;
  label: string;
  caption: string;
}

export type ProjectFilterTab = 'All' | 'Systems & Workflows' | 'GitHub Repos' | 'Web & UI';

export type InspectorTabKey = 'overview' | 'logic' | 'data' | 'outcome';

export interface CaseStudyTabContent {
  headline: string;
  summary: string;
  bullets: string[];
  artifactTag: string;
}

export interface DiagramSlot {
  id: string;
  title: string;
  type: string;
  filenameHint: string;
  caption: string;
  imageSrc: string | null;
  nodes: string[];
}

export interface CaseStudy {
  id: string;
  isPlaceholder: boolean;
  indexLabel: string;
  title: string;
  subtitle: string;
  role: string;
  summary: string;
  repoUrl?: string;
  repoName?: string;
  filterGroups: ProjectFilterTab[];
  stackTags: string[];
  metrics: { label: string; value: string }[];
  tabs: Record<InspectorTabKey, CaseStudyTabContent>;
  diagrams: DiagramSlot[];
}

export interface GitHubRepoItem {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  homepage: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  filterGroups: ProjectFilterTab[];
  highlightTag: string;
}

export type SimulatorStageKey = 'requirements' | 'schema' | 'validation';

export interface WorkflowScenario {
  id: string;
  label: string;
  systemTag: string;
  trigger: string;
  stages: Record<
    SimulatorStageKey,
    {
      title: string;
      badge: string;
      description: string;
      codeLabel: string;
      snippet: string[];
      outputs: string[];
    }
  >;
}

export type SkillCategory =
  | 'All'
  | 'Systems Analysis'
  | 'Workflows & Schemas'
  | 'Agile & QA'
  | 'Engineering Stack';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  summary: string;
  toolsOrMethods: string[];
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export const PROFILE = {
  fullName: 'Osama Omar Alsayed',
  monogram: 'OS',
  brandHandle: 'osama.dev',
  headline: 'Systems Analyst & Software Engineering Graduate',
  residencyStatus: 'UAE Resident · Valid UAE Residency · Immediately Available',
  valueProposition:
    'I bridge business strategy and software engineering—decomposing complex operational problems into unambiguous requirements, normalized relational schemas, and verifiable system workflows. Based in the UAE with a B.S. in Software Engineering from Middle East University, I specify and build reliable systems from discovery through QA sign-off.',
  targetRoles: [
    'Systems Analyst',
    'Business Analyst',
    'Junior Product Owner',
    'Technical / Software',
  ],
  education: {
    degree: 'B.S. in Software Engineering',
    university: 'Middle East University',
    highlights: 'Systems Analysis, Relational Databases, Software Architecture & QA',
  },
  location: {
    country: 'United Arab Emirates',
    residency: 'Valid UAE Residency',
    availability: 'Immediately Available for Full-Time Roles',
  },
};

export const CONTACT_LINKS: ContactLinks = {
  email: 'osama.omar.alsayed@gmail.com',
  phone: '+971555570868',
  linkedin: 'https://www.linkedin.com/in/osama-alsayed-517312212',
  github: 'https://github.com/osama1404',
  githubUsername: 'osama1404',
};

export const KINETIC_ROLES: KineticRole[] = [
  {
    id: 'systems-arch',
    label: 'Systems Architecture',
    caption: 'Multi-tenant ERPs, service state machines, and resilient full-stack boundaries.',
  },
  {
    id: 'workflow-req',
    label: 'Workflow & Requirements Logic',
    caption: 'Unambiguous BRDs, user stories, edge-case rules, and testable acceptance criteria.',
  },
  {
    id: 'sql-data',
    label: 'SQL & Data Modeling',
    caption: 'PostgreSQL/Supabase relational schemas, custody ledgers, and MongoDB modeling.',
  },
  {
    id: 'product-qa',
    label: 'Product & QA Precision',
    caption: 'ClickUp/Jira sprint governance paired with Playwright TypeScript E2E automation.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'servio',
    isPlaceholder: false,
    indexLabel: 'CASE-01',
    title: 'Servio',
    subtitle: 'Intelligent Vehicle Tracking & Workshop Telematics Platform',
    role: 'Systems Analyst · ClickUp Sprint Lead · Full-Stack & QA Logic',
    summary:
      'End-to-end requirements specification, ClickUp sprint tracking, digital job-card state machine, distance/telematics routing logic, and automated test-suite validation workflows.',
    repoUrl: 'https://github.com/osama1404/servio-workshop-platform',
    repoName: 'osama1404/servio-workshop-platform',
    filterGroups: ['All', 'Systems & Workflows', 'Web & UI'],
    stackTags: ['TypeScript', 'React', 'Node.js', 'MongoDB', 'Docker', 'ClickUp QA'],
    metrics: [
      { label: 'GitHub Repo', value: 'servio-workshop-platform' },
      { label: 'Architecture', value: 'State Machine & Telematics' },
      { label: 'Delivery', value: 'ClickUp Sprints + QA Suite' },
    ],
    tabs: {
      overview: {
        headline: 'Unifying Vehicle Tracking, Service Bays & Dispatch Visibility',
        summary:
          'Operators and service coordinators lacked deterministic rules for vehicle tracking states, service bay scheduling, and trip/job-card transitions—creating manual handoff friction and untested edge cases.',
        bullets: [
          'Elicited operational requirements covering driver/customer telematics, bay scheduling, and administrator oversight.',
          'Documented Functional & Non-Functional Specs including state constraints and telemetry latency rules.',
          'Defined explicit acceptance criteria for every user story prior to sprint implementation.',
        ],
        artifactTag: 'Artifact: Scope & Requirements Spec',
      },
      logic: {
        headline: 'Digital Job-Card State Machine & Distance / Telematics Routing',
        summary:
          'Modeled explicit state transitions and coordinate/distance logic so vehicle status, route progress, and workshop bay allocation stay synchronized without conflicting updates.',
        bullets: [
          'Structured state machine transitions across vehicle tracking and digital job-card lifecycle stages.',
          'Specified distance calculation and telematics filtering rules to avoid false state triggers.',
          'Tracked epics, dependencies, and sprint velocity through structured ClickUp pipelines.',
        ],
        artifactTag: 'Artifact: State Machine & Routing Flow',
      },
      data: {
        headline: 'Data Entities, API Contracts & Automated QA Validation',
        summary:
          'Designed clear document/relational entity boundaries alongside automated validation test workflows to verify routing, scheduling, and state sync before release.',
        bullets: [
          'Modeled core entities for Vehicles, Customers, Service Bays, Digital Job Cards, and Telematics Events.',
          'Built containerized workflows with Docker, Node.js, TypeScript, and React.',
          'Paired ClickUp tickets with repeatable automated QA validation checklists for regression safety.',
        ],
        artifactTag: 'Artifact: Schema & QA Validation Matrix',
      },
      outcome: {
        headline: 'Traceable Engineering Pipeline Ready for Fleet & Workshop Scale',
        summary:
          'Delivered a cohesive full-stack telematics & dispatch architecture where business rules, sprint tasks, and QA checks stay linked end to end.',
        bullets: [
          'Reduced requirement ambiguity prior to coding via visual workflows and state specifications.',
          'Enabled transparent sprint sign-off gates inside ClickUp.',
          'Published source architecture on GitHub under osama1404/servio-workshop-platform.',
        ],
        artifactTag: 'Repo: servio-workshop-platform',
      },
    },
    // TODO: Drop PNG/SVG files in public/diagrams/ and set imageSrc: '/diagrams/your-file.png'
    diagrams: [
      {
        id: 'servio-arch',
        title: 'System Architecture & Telematics Pipeline',
        type: 'Architecture Flow',
        filenameHint: '/diagrams/servio-architecture.png',
        caption: 'Drop your Servio telematics, bay scheduling, and API architecture diagram here.',
        imageSrc: null,
        nodes: ['Telematics / GPS', 'State Machine', 'Distance & Bay Logic', 'MongoDB', 'React UI'],
      },
      {
        id: 'servio-erd',
        title: 'Entity Model / Digital Job Card Schema',
        type: 'Data Schema',
        filenameHint: '/diagrams/servio-erd.png',
        caption: 'Drop your Servio ER / data schema diagram here.',
        imageSrc: null,
        nodes: ['VEHICLES', 'SERVICE_BAYS', 'JOB_CARDS', 'TELEMATICS_LOGS'],
      },
      {
        id: 'servio-qa',
        title: 'ClickUp Sprint & Automated QA Workflow',
        type: 'ClickUp / QA',
        filenameHint: '/diagrams/servio-qa-workflow.png',
        caption: 'Drop a screenshot of your ClickUp board or QA test suite results here.',
        imageSrc: null,
        nodes: ['User Story', 'Acceptance Criteria', 'Automated Suite', 'QA Sign-Off'],
      },
    ],
  },
  {
    id: 'ask-meu',
    isPlaceholder: false,
    indexLabel: 'CASE-02',
    title: 'Ask MEU',
    subtitle: 'AI-Powered Academic Assistant',
    role: 'Business & Systems Analyst · TypeScript UI & Flow Designer',
    summary:
      'Designed student interaction journeys, query-handling and response logic flows, modular TypeScript system structure, and mobile usability workflows for Middle East University.',
    repoUrl: 'https://github.com/osama1404/Ask_MEU',
    repoName: 'osama1404/Ask_MEU',
    filterGroups: ['All', 'Systems & Workflows', 'Web & UI'],
    stackTags: ['TypeScript', 'User Journeys', 'Query Logic Flow', 'Figma', 'Usability QA'],
    metrics: [
      { label: 'GitHub Repo', value: 'Ask_MEU' },
      { label: 'Primary Users', value: 'MEU Students' },
      { label: 'Core Focus', value: 'Query Routing & UX Flow' },
    ],
    tabs: {
      overview: {
        headline: 'Streamlining Academic Policy & Campus Information Discovery',
        summary:
          'Students needed faster, reliable answers to academic regulations, enrollment deadlines, and university procedures without digging across fragmented portals.',
        bullets: [
          'Mapped key student personas and highest-frequency academic inquiry categories.',
          'Identified failure points where generic answers could mislead students on official university rules.',
          'Established mobile-first scannability and clarity criteria for conversational UI.',
        ],
        artifactTag: 'Artifact: Student Journey Map',
      },
      logic: {
        headline: 'Deterministic Query-Handling, Grounding & Escalation Flow',
        summary:
          'Specified an end-to-end query-response decision flow validating student input, matching verified university context, and routing uncertain queries to safe fallbacks.',
        bullets: [
          'Mapped conversational flowcharts covering greeting, policy lookup, clarification, and fallback paths.',
          'Designed explicit source-reference cues and advisor escalation prompts for low-confidence cases.',
          'Eliminated dead-end interaction states through clear error and retry behaviors.',
        ],
        artifactTag: 'Artifact: Query Sequence Flowchart',
      },
      data: {
        headline: 'Modular TypeScript Structure & Usability Verification',
        summary:
          'Separated presentation components from query orchestration and academic context stores so content updates remain decoupled from UI logic.',
        bullets: [
          'Built with TypeScript for strict request/response payload contracts across UI and handler layers.',
          'Structured feedback and unresolved-topic logging to guide continuous knowledge updates.',
          'Validated multi-turn interactions and edge-case prompts across desktop and mobile viewports.',
        ],
        artifactTag: 'Artifact: Component & Payload Spec',
      },
      outcome: {
        headline: 'Intuitive Student Assistant Blueprint with Clear Guardrails',
        summary:
          'Delivered a focused academic assistant system combining structured UX journeys with dependable query-response logic.',
        bullets: [
          'Compressed multi-step policy lookups into a single guided student interaction flow.',
          'Protected answer trustworthiness with structured fallback handling.',
          'Published source repository on GitHub at osama1404/Ask_MEU.',
        ],
        artifactTag: 'Repo: Ask_MEU',
      },
    },
    // TODO: Drop PNG/SVG files in public/diagrams/ and set imageSrc: '/diagrams/your-file.png'
    diagrams: [
      {
        id: 'askmeu-flow',
        title: 'Student Query-Handling & Response Flow',
        type: 'Sequence / Flow',
        filenameHint: '/diagrams/ask-meu-flow.png',
        caption: 'Drop your Draw.io / Lucidchart query-response flowchart here.',
        imageSrc: null,
        nodes: ['Student Query', 'Intent Validation', 'Policy Context', 'Grounded Response'],
      },
      {
        id: 'askmeu-ui',
        title: 'Ask MEU System Structure & UI Mockup',
        type: 'UI / Architecture',
        filenameHint: '/diagrams/ask-meu-architecture.png',
        caption: 'Drop your Ask MEU interface screenshot or Figma wireframe here.',
        imageSrc: null,
        nodes: ['TypeScript UI', 'Query Router', 'MEU Knowledge', 'Fallback Escalation'],
      },
    ],
  },
];

// Extracted directly from https://api.github.com/users/osama1404/repos
export const GITHUB_REPOS_SNAPSHOT: GitHubRepoItem[] = [
  {
    name: 'servio-workshop-platform',
    description:
      'Full-stack automotive workshop dispatch platform: service bay scheduling, digital job cards state machine, and customer telematics.',
    language: 'TypeScript',
    html_url: 'https://github.com/osama1404/servio-workshop-platform',
    homepage: null,
    topics: ['automotive', 'docker', 'mongodb', 'nodejs', 'react', 'state-machine', 'typescript'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-11-24T11:58:15Z',
    filterGroups: ['All', 'GitHub Repos', 'Systems & Workflows', 'Web & UI'],
    highlightTag: 'Flagship Telematics & Dispatch',
  },
  {
    name: 'fmcg-erp-core-architecture',
    description:
      'Multi-tenant wholesale FMCG ERP backend: FEFO inventory batch allocation, driver cash/stock custody ledger, and credit lock engine.',
    language: 'TypeScript',
    html_url: 'https://github.com/osama1404/fmcg-erp-core-architecture',
    homepage: null,
    topics: ['erp', 'fmcg', 'multi-tenant', 'postgresql', 'supabase', 'supply-chain', 'typescript'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-11-24T11:50:00Z',
    filterGroups: ['All', 'GitHub Repos', 'Systems & Workflows'],
    highlightTag: 'Multi-Tenant ERP & PostgreSQL',
  },
  {
    name: 'playwright-e2e-audit-kit',
    description:
      'Production-grade automated E2E QA & regression test framework for multi-role web applications using Playwright, TypeScript, and POM.',
    language: 'TypeScript',
    html_url: 'https://github.com/osama1404/playwright-e2e-audit-kit',
    homepage: null,
    topics: ['ci-cd', 'e2e-testing', 'page-object-model', 'playwright', 'qa-automation', 'rbac', 'typescript'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-11-24T12:06:19Z',
    filterGroups: ['All', 'GitHub Repos', 'Systems & Workflows', 'Web & UI'],
    highlightTag: 'QA Automation & RBAC Audit',
  },
  {
    name: 'Ask_MEU',
    description:
      'AI-powered academic assistant for Middle East University focused on structured student query workflows and usable academic lookup.',
    language: 'TypeScript',
    html_url: 'https://github.com/osama1404/Ask_MEU',
    homepage: null,
    topics: ['academic-assistant', 'typescript', 'user-journeys', 'workflow-design'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2025-05-29T08:18:02Z',
    filterGroups: ['All', 'GitHub Repos', 'Systems & Workflows', 'Web & UI'],
    highlightTag: 'Academic Assistant Case Study',
  },
  {
    name: 'task',
    description: 'JavaScript task management repository from github.com/osama1404/task.',
    language: 'JavaScript',
    html_url: 'https://github.com/osama1404/task',
    homepage: null,
    topics: ['javascript', 'web'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-06-01T16:05:55Z',
    filterGroups: ['All', 'GitHub Repos', 'Web & UI'],
    highlightTag: 'JavaScript Module',
  },
  {
    name: 'secure',
    description: 'JavaScript security & web utility repository from github.com/osama1404/secure.',
    language: 'JavaScript',
    html_url: 'https://github.com/osama1404/secure',
    homepage: null,
    topics: ['javascript', 'web'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-06-01T15:42:09Z',
    filterGroups: ['All', 'GitHub Repos', 'Web & UI'],
    highlightTag: 'JavaScript Module',
  },
];

export const WORKFLOW_SCENARIOS: WorkflowScenario[] = [
  {
    id: 'servio-trip',
    label: 'Servio · Telemetry & Job-Card State',
    systemTag: 'FLEET STATE & TELEMATICS TRACE',
    trigger: 'Trigger: Vehicle arrives at bay & telemetry confirms ignition OFF',
    stages: {
      requirements: {
        title: '01. Business Rule & Functional Spec',
        badge: 'BRD-04 // Job Card Transition',
        description:
          'Define deterministic transition rules so workshop bays, digital job cards, and customer telematics stay aligned without manual reconciliation.',
        codeLabel: 'spec/job_card_transition.rule',
        snippet: [
          'RULE JC-204: Advance Bay Job Card',
          '  WHEN vehicle.telematics_status == "ARRIVED_AT_BAY"',
          '  AND  bay.assigned_capacity > 0',
          '  AND  inspector.checklist_signed == TRUE',
          '  THEN transition(job_card.state -> "IN_DIAGNOSTICS")',
        ],
        outputs: [
          'Eliminates double-booked service bays',
          'Keeps customer status timeline accurate in real time',
        ],
      },
      schema: {
        title: '02. Data Schema & State Contract',
        badge: 'MODEL // State Machine',
        description:
          'Model strict TypeScript & database state enums so invalid transitions are rejected before persisting.',
        codeLabel: 'schema/servio_job_card.ts',
        snippet: [
          'type JobCardState =',
          '  | "SCHEDULED" | "ARRIVED_AT_BAY" | "IN_DIAGNOSTICS"',
          '  | "AWAITING_APPROVAL" | "IN_SERVICE" | "QA_VERIFIED";',
          '',
          'const ALLOWED_NEXT: Record<JobCardState, JobCardState[]> = {',
          '  ARRIVED_AT_BAY: ["IN_DIAGNOSTICS"],',
          '  IN_DIAGNOSTICS: ["AWAITING_APPROVAL", "IN_SERVICE"],',
          '};',
        ],
        outputs: [
          'Type-safe transition table shared across API and React UI',
          'Every state change writes an immutable audit timestamp',
        ],
      },
      validation: {
        title: '03. Playwright E2E & QA Gate',
        badge: 'QA-E2E // POM Assertion',
        description:
          'Verify RBAC permissions and job-card transitions automatically using Page Object Model E2E specs.',
        codeLabel: 'tests/job_card_rbac.spec.ts',
        snippet: [
          'test("Technician cannot skip QA verification gate", async ({ page }) => {',
          '  await jobCardPage.open("JC-204");',
          '  await expect(jobCardPage.completeButton).toBeDisabled();',
          '  await expect(jobCardPage.qaGateBadge).toHaveText("QA_PENDING");',
          '});',
        ],
        outputs: [
          'PASS: Unauthorized state skip blocked across all roles',
          'Verified in CI/CD before ClickUp release sign-off',
        ],
      },
    },
  },
  {
    id: 'fmcg-erp',
    label: 'FMCG ERP · FEFO & Credit Lock Engine',
    systemTag: 'MULTI-TENANT POSTGRESQL TRACE',
    trigger: 'Trigger: Wholesale order submitted ($14,200) exceeding customer credit limit',
    stages: {
      requirements: {
        title: '01. Credit Lock & FEFO Allocation Policy',
        badge: 'ERP-11 // Risk & Inventory Rule',
        description:
          'Protect wholesale cash custody and perishable inventory by enforcing First-Expired-First-Out (FEFO) batch selection alongside hard credit locks.',
        codeLabel: 'spec/credit_and_fefo.rule',
        snippet: [
          'RULE ERP-11: Credit Lock + FEFO Batch Guard',
          '  WHEN (customer.open_balance + order.total) > customer.credit_limit',
          '  THEN hold_order(status = "CREDIT_LOCKED")',
          '  ELSE allocate_batches(ORDER BY expiry_date ASC)',
        ],
        outputs: [
          'Zero unapproved credit exposure on wholesale dispatch',
          'Minimizes expired warehouse stock via strict FEFO ordering',
        ],
      },
      schema: {
        title: '02. Multi-Tenant PostgreSQL Custody Ledger',
        badge: 'SQL // Tenant Isolation',
        description:
          'Isolate tenant ledgers in PostgreSQL / Supabase with atomic stock & cash custody movements.',
        codeLabel: 'sql/fefo_batch_allocation.sql',
        snippet: [
          'SELECT batch_id, qty_available, expiry_date',
          'FROM inventory_batches',
          'WHERE tenant_id = $1 AND sku_id = $2 AND qty_available > 0',
          'ORDER BY expiry_date ASC',
          'FOR UPDATE SKIP LOCKED;',
        ],
        outputs: [
          'Row-level locks prevent concurrent double-allocation',
          'Tenant ID enforced on every ledger query',
        ],
      },
      validation: {
        title: '03. Custody & Concurrency Test Gate',
        badge: 'QA // Ledger Invariant',
        description:
          'Validate that driver cash/stock custody balances always reconcile to zero discrepancy under concurrent orders.',
        codeLabel: 'qa/custody_invariant.spec.ts',
        snippet: [
          'ASSERT SUM(driver_custody_ledger.stock_delta) == dispatched_qty',
          'AND    order.status === "CREDIT_LOCKED" WHEN balance > limit;',
        ],
        outputs: [
          'PASS: 0 negative batch quantities under parallel dispatch',
          'Audit ledger traceable per driver & tenant',
        ],
      },
    },
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Uncover & Scope',
    description:
      'Clarify stakeholder goals, surface hidden operational bottlenecks, and document business rules and edge cases before estimation begins.',
    deliverable: 'BRD / SRS · Stakeholder Scope · Risk Matrix',
  },
  {
    step: '02',
    title: 'Model & Architect',
    description:
      'Translate requirements into state machines, sequence flows, normalized PostgreSQL/MongoDB schemas, and INVEST user stories in ClickUp or Jira.',
    deliverable: 'ERDs · State Flows · Figma & ClickUp Specs',
  },
  {
    step: '03',
    title: 'Validate & Deliver',
    description:
      'Partner with developers and QA—backing acceptance criteria with Playwright E2E test suites, RBAC checks, and clean Git releases.',
    deliverable: 'Playwright E2E · SQL Checks · Verified Release',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Systems Analysis',
  'Workflows & Schemas',
  'Agile & QA',
  'Engineering Stack',
];

export const SKILL_ITEMS: SkillItem[] = [
  {
    id: 'req-brd',
    name: 'Requirements Gathering & BRD / SRS',
    category: 'Systems Analysis',
    summary: 'Stakeholder discovery, functional & non-functional specifications, and scope governance.',
    toolsOrMethods: ['BRD / SRS', 'Gap Analysis', 'Business Rules'],
  },
  {
    id: 'stories-ac',
    name: 'User Stories & Acceptance Criteria',
    category: 'Systems Analysis',
    summary: 'Clear INVEST stories with Given / When / Then acceptance criteria for engineering & QA.',
    toolsOrMethods: ['INVEST', 'Given/When/Then', 'Edge Cases'],
  },
  {
    id: 'uml-state',
    name: 'System Workflows & State Machines',
    category: 'Workflows & Schemas',
    summary: 'End-to-end process maps, digital job-card state machines, and sequence flowcharts.',
    toolsOrMethods: ['Draw.io', 'Lucidchart', 'State Machines', 'UML'],
  },
  {
    id: 'sql-erd',
    name: 'SQL, PostgreSQL & ER Modeling',
    category: 'Workflows & Schemas',
    summary: 'Multi-tenant relational database design, 3NF normalization, custody ledgers, and MongoDB.',
    toolsOrMethods: ['PostgreSQL', 'Supabase', 'SQL', 'MongoDB'],
  },
  {
    id: 'agile-pm',
    name: 'Agile Delivery & Sprint Governance',
    category: 'Agile & QA',
    summary: 'Sprint planning, backlog prioritization, dependency mapping, and release sign-off.',
    toolsOrMethods: ['ClickUp', 'Jira', 'Scrum', 'Kanban'],
  },
  {
    id: 'qa-playwright',
    name: 'QA Automation & Validation Logic',
    category: 'Agile & QA',
    summary: 'Multi-role E2E regression frameworks, Page Object Model, RBAC checks, and CI/CD test gates.',
    toolsOrMethods: ['Playwright', 'POM', 'RBAC Testing', 'CI/CD'],
  },
  {
    id: 'ts-react',
    name: 'TypeScript, React & JavaScript',
    category: 'Engineering Stack',
    summary: 'Type-safe frontend & backend application development extracted across GitHub repositories.',
    toolsOrMethods: ['TypeScript', 'React', 'JavaScript', 'Node.js'],
  },
  {
    id: 'figma-git',
    name: 'UI Prototyping, Docker & Git',
    category: 'Engineering Stack',
    summary: 'Wireframing user journeys in Figma, containerizing services with Docker, and Git collaboration.',
    toolsOrMethods: ['Figma', 'Docker', 'Git', 'GitHub'],
  },
];
