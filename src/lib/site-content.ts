export const site = {
  url: "https://davie.nethub.co.ke",
  name: "Davie Karanja",
  title: "Davie Karanja | Software Engineer & ICT Professional",
  description:
    "Davie Karanja is a software engineer and ICT professional building web applications, payment integrations, business systems and digital platforms through NetHub.",
  github: "https://github.com/daviekaranja",
  nethub: "https://nethub.co.ke",
  netHubRepos: "https://github.com/NetHub-Ltd",
} as const;

export const contact = {
  phoneDisplay: "0783202527",
  phoneHref: "tel:+254783202527",
  phoneE164: "+254783202527",
  whatsappNumber: "254783202527",
  whatsappMessage: "Hello Davie, I would like to start a conversation.",
  whatsappHref: `https://wa.me/254783202527?text=${encodeURIComponent(
    "Hello Davie, I would like to start a conversation.",
  )}`,
  email: "hello@nethub.co.ke",
  emailHref: "mailto:hello@nethub.co.ke",
} as const;

export type ProjectSlug = "netpay" | "nethub" | "tawala";

export interface Project {
  slug: ProjectSlug;
  number: string;
  name: string;
  category: string;
  summary: string;
  status: string;
  externalUrl: string;
  externalLabel: string;
  problem: string[];
  constraints: string[];
  role: string[];
  solution: string[];
  workflows: { title: string; status: string; detail: string }[];
  skills: { skill: string; evidence: string }[];
  testing: string[];
  outcome: string[];
  remains: string[];
  relatedCapabilities: string[];
}

export const projects: Project[] = [
  {
    slug: "netpay",
    number: "01",
    name: "NetPay",
    category: "Payment integrations",
    summary:
      "A payment integration platform in development, designed to help applications connect to payment services through a structured interface.",
    status: "In development",
    externalUrl: site.netHubRepos,
    externalLabel: "NetHub on GitHub",
    problem: [
      "Integrating payment providers can require each consuming application to implement provider-specific credentials, request and response handling, callbacks, transaction states and reconciliation.",
      "NetPay is intended to reduce that duplication by offering one structured integration layer between consuming applications and payment providers.",
    ],
    constraints: [
      "The platform is part of the NetHub/Tawala subscription and entitlement ecosystem, not a standalone generic payment processor.",
      "Browser clients must pass through the application's Backend-for-Frontend (BFF); they do not call the gateway or payment provider directly.",
      "Provider credentials, consumer keys, secrets and callback secrets stay behind server boundaries and out of public documentation.",
    ],
    role: [
      "Davie is designing and developing NetPay through NetHub, covering requirements discovery, backend service and API design, provider integration boundaries and entitlement-aware access.",
    ],
    solution: [
      "A central integration layer that mediates provider credentials, request and response handling, callbacks and transaction state for consuming applications.",
      "M-Pesa Daraja is the initial provider focus; onboarding includes shortcode and consumer credentials.",
      "Integration-ID-based URL generation is part of the product direction, and access is mediated through NetHub/Tawala subscription entitlements.",
    ],
    workflows: [
      {
        title: "STK Push initiation and status updates",
        status: "In progress / designed direction",
        detail:
          "A consuming application initiates a payment request through the BFF; the integration layer handles provider communication, callback processing and transaction status updates.",
      },
      {
        title: "C2B, verification and reconciliation",
        status: "In progress / designed direction",
        detail:
          "Provider notifications and transaction verification feed into reconciliation so payment records can be checked against provider states.",
      },
    ],
    skills: [
      {
        skill: "Requirements discovery and payment workflow analysis",
        evidence: "Mapping provider-specific credential, callback, state and reconciliation friction before designing the integration boundary.",
      },
      {
        skill: "API and backend service design",
        evidence: "Structuring the integration layer and the BFF boundary that consuming applications use.",
      },
      {
        skill: "Secure credential and trust boundaries",
        evidence: "Keeping provider secrets on the server side and separating browser, BFF, NetHub services and external provider responsibilities.",
      },
      {
        skill: "Authentication, authorisation and entitlements",
        evidence: "Mediating consumer access through NetHub/Tawala subscription entitlements.",
      },
      {
        skill: "Transaction state modelling, idempotency and reconciliation",
        evidence: "Active design and implementation area for duplicate callbacks, delayed notifications and transaction state consistency.",
      },
    ],
    testing: [
      "Engineering work targets provider sandbox validation and automated tests for success, invalid input, provider failure, timeout, duplicate notification and reconciliation as each workflow is implemented.",
      "Detailed test results and redacted contract evidence will be published only for workflows that have been verified.",
    ],
    outcome: [
      "In development as part of the NetHub/Tawala ecosystem.",
      "No financial volume, success rate, customer count, uptime or revenue figures are published without an approved measurement source.",
    ],
    remains: [
      "STK Push, C2B, verification, reconciliation and machine-to-machine integration are being developed incrementally.",
      "Airtel Money, cards and PayPal are future provider ambitions, not implemented integrations.",
    ],
    relatedCapabilities: ["Backend services and APIs", "Data and business systems"],
  },
  {
    slug: "nethub",
    number: "02",
    name: "NetHub website",
    category: "Web & digital platforms",
    summary:
      "The public digital presence of the technology company founded by Davie, communicating its services, capabilities and value to businesses.",
    status: "Company platform",
    externalUrl: site.nethub,
    externalLabel: "Visit nethub.co.ke",
    problem: [
      "A technology company needs a clear public explanation of what it does, who it helps and why a business should start a conversation.",
      "Visitors need a coherent path from understanding the offer to making contact without unnecessary friction.",
    ],
    constraints: [
      "NetHub's preferred message is that it provides software and infrastructure that help businesses grow.",
      "The NetHub company website is distinct from Davie's personal portfolio at davie.nethub.co.ke.",
      "Approved brand identity is preserved; no lead, sales, ranking or conversion lift is claimed without analytics evidence.",
    ],
    role: [
      "Davie founded NetHub and worked on the company's public digital presence, from information architecture and messaging to responsive presentation, accessibility, SEO fundamentals and deployment considerations.",
    ],
    solution: [
      "A public website presenting NetHub's services, capabilities and practical approach to problem solving, with clear contact paths for businesses.",
      "Content hierarchy and navigation are organised around what a business visitor needs to understand and do next.",
    ],
    workflows: [
      {
        title: "Information architecture and messaging",
        status: "Delivered as part of the company platform",
        detail:
          "Explaining what NetHub does, who it helps and how to begin a professional conversation in plain language.",
      },
      {
        title: "Responsive, accessible and crawlable delivery",
        status: "Ongoing quality focus",
        detail:
          "Responsive layouts, semantic structure, accessible interaction, metadata and crawlability considered together so the site works for people and search systems.",
      },
    ],
    skills: [
      {
        skill: "Requirements gathering and audience understanding",
        evidence: "Framing the company's message around what business visitors need to evaluate and act on.",
      },
      {
        skill: "Information architecture and content hierarchy",
        evidence: "Organising services, capabilities and contact routes into a coherent public structure.",
      },
      {
        skill: "Responsive frontend and reusable components",
        evidence: "Presenting content clearly across desktop and mobile widths with consistent interface patterns.",
      },
      {
        skill: "Accessibility and technical SEO fundamentals",
        evidence: "Semantic HTML, keyboard interaction, contrast and focus, metadata, canonical URLs, sitemap and robots considerations.",
      },
      {
        skill: "Domain, HTTPS and deployment configuration",
        evidence: "Publishing the company platform at https://nethub.co.ke without exposing private configuration.",
      },
    ],
    testing: [
      "Reviewed for responsive layout, accessibility, crawlability and deployment readiness.",
      "Lab performance or accessibility scores and field metrics are not published unless actually measured and dated.",
    ],
    outcome: [
      "Live company platform at https://nethub.co.ke.",
      "No invented traffic, lead, sales or ranking improvements are claimed.",
    ],
    remains: [
      "Continued maintenance and measured improvements based on real evidence.",
    ],
    relatedCapabilities: ["Websites & digital platforms", "Infrastructure & systems"],
  },
  {
    slug: "tawala",
    number: "03",
    name: "Tawala",
    category: "Business management",
    summary:
      "A business management platform in development, bringing practical business workflows and information into one system.",
    status: "In development",
    externalUrl: site.netHubRepos,
    externalLabel: "NetHub on GitHub",
    problem: [
      "Businesses need reliable records and workflows rather than disconnected manual processes and scattered information.",
      "As workflows grow, data rules and access boundaries matter as much as the screens people use.",
    ],
    constraints: [
      "The core is intended to provide reusable multi-industry and multi-tenancy primitives; business modules are not automatically part of the core.",
      "Tenant isolation, role-based access control (RBAC) and PostgreSQL row-level security (RLS) are important architectural concepts where implemented.",
      "Identity is planned to be delegated to an external identity provider (Zitadel is the current direction), with NetHubKe acting as a resource/API layer. Tawala core is not the identity provider.",
    ],
    role: [
      "Davie is developing Tawala through NetHub, working on business workflow modelling, domain separation between core primitives and modules, API and data design, and access-control boundaries.",
    ],
    solution: [
      "A platform that models real business workflows and their information in one organised system, separating reusable core primitives from product-specific modules.",
      "Backend engineering direction includes typed API contracts, relational data constraints and migrations, with tenant context and permission checks enforced at appropriate service and data boundaries.",
    ],
    workflows: [
      {
        title: "Business workflow modelling",
        status: "Design approach / in development",
        detail:
          "Selecting a concrete workflow such as inventory, sales, purchasing, reporting or branch operations, then defining its records, rules and access requirements.",
      },
      {
        title: "Tenant context and permission checks",
        status: "Design direction / in progress",
        detail:
          "Associating each request with a tenant and checking permissions at service and data boundaries before exposing or changing business records.",
      },
    ],
    skills: [
      {
        skill: "Business requirements analysis and workflow modelling",
        evidence: "Translating practical business processes into explicit records, rules and user tasks.",
      },
      {
        skill: "Domain modelling and core/module separation",
        evidence: "Keeping reusable multi-tenancy primitives distinct from industry-specific business modules.",
      },
      {
        skill: "API contracts, database design and migrations",
        evidence: "Typed request/response boundaries, relational constraints, indexes and schema evolution.",
      },
      {
        skill: "Tenant isolation and RBAC",
        evidence: "Designing tenant context propagation and permission enforcement across service and data boundaries.",
      },
      {
        skill: "External identity integration boundaries",
        evidence: "Separating the resource/API layer (NetHubKe) from the planned external identity provider (Zitadel direction).",
      },
    ],
    testing: [
      "Cross-tenant access denial and permission boundary tests are a priority as multi-tenancy work progresses.",
      "Architecture statements in this case study describe design direction where implementation and tests are still in progress; verified evidence will be added as workflows are completed.",
    ],
    outcome: [
      "In development. Core platform primitives and product modules are being built incrementally.",
      "No production tenant data, customer records or security-sensitive configuration is published.",
    ],
    remains: [
      "Concrete business modules, completed RLS policy verification and deployment/operational evidence are not yet published.",
    ],
    relatedCapabilities: ["Software development", "Data & business systems"],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export interface Capability {
  number: string;
  title: string;
  description: string;
  projects: { label: string; href: string }[];
}

export const capabilities: Capability[] = [
  {
    number: "01",
    title: "Software development",
    description:
      "Building web applications, backend services and APIs around real requirements, with clear boundaries between browser, backend and external systems.",
    projects: [
      { label: "NetPay case study", href: "/work/netpay/" },
      { label: "Tawala case study", href: "/work/tawala/" },
    ],
  },
  {
    number: "02",
    title: "Websites & digital platforms",
    description:
      "Creating responsive digital experiences with clear structure, accessibility, search visibility and purpose.",
    projects: [{ label: "NetHub website case study", href: "/work/nethub/" }],
  },
  {
    number: "03",
    title: "Data & business systems",
    description:
      "Designing databases, workflows and the foundations behind useful business software, including access rules and reliable records.",
    projects: [
      { label: "Tawala case study", href: "/work/tawala/" },
      { label: "NetPay case study", href: "/work/netpay/" },
    ],
  },
  {
    number: "04",
    title: "Infrastructure & systems",
    description:
      "Working with Linux, servers, deployment and the systems that keep applications running, without exposing private configuration.",
    projects: [{ label: "NetHub website case study", href: "/work/nethub/" }],
  },
];

export const sitemapRoutes = [
  { path: "/", lastModified: "2026-12-24", changeFrequency: "monthly" as const, priority: 1 },
  { path: "/work/", lastModified: "2026-12-24", changeFrequency: "monthly" as const, priority: 0.9 },
  { path: "/work/netpay/", lastModified: "2026-12-24", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/work/nethub/", lastModified: "2026-12-24", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/work/tawala/", lastModified: "2026-12-24", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/capabilities/", lastModified: "2026-12-24", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/about/", lastModified: "2026-12-24", changeFrequency: "monthly" as const, priority: 0.7 },
  { path: "/contact/", lastModified: "2026-12-24", changeFrequency: "monthly" as const, priority: 0.7 },
];
