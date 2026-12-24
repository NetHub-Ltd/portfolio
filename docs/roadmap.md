# Portfolio SEO, AI Discoverability & Skills-Evidence Roadmap

**Status:** Authoritative implementation handoff  
**Owner:** Davie Karanja  
**Primary site:** https://davie.nethub.co.ke  
**Company association:** NetHub — https://nethub.co.ke  
**Research reviewed:** 24 December 2026  
**Audience:** The next implementation agent, technical reviewers, and content contributors

---

## 1. Mission and definition of success

Turn the current personal portfolio into a credible, discoverable, evidence-led professional presence. It must help a recruiter, engineering lead, business owner, RPL assessor, search engine, or AI answer engine understand:

1. Who Davie Karanja is and how to identify him consistently across the web.
2. What types of technical and business problems he can solve.
3. What he personally designed, implemented, configured, tested, operated, and learned.
4. Which skills are demonstrated by real work, and which are still being developed.
5. Where a visitor can inspect supporting evidence or make professional contact.

This is not a keyword-stuffing exercise or a redesign brief. Preserve the existing visual identity and improve its usability. The three flagship projects remain **NetPay, the NetHub company website, and Tawala**. Break each down into an honest, detailed case study that demonstrates the work and the skills behind it.

### Success means

- The site has useful, crawlable, indexable pages for the person, the three projects, capabilities, and genuinely useful technical writing.
- Each capability claim links to at least one real project activity and inspectable evidence.
- Project pages explain the problem, decisions, implementation, challenges, testing, outcomes, and current status.
- Search engines and AI retrieval systems can fetch the public pages and understand their subject without depending on client-side interaction.
- Search performance can be measured using verified webmaster tools; AI visibility is monitored where data is available, not guessed.
- The existing cream, rust, brown, and charcoal visual palette is retained.
- Button labels are visibly readable in every interaction state, and the hero call-to-action is visible without scrolling at the agreed target viewports.
- Accessibility, responsive layout, performance, metadata, structured data, and the production server are covered by CI.
- No credentials, customer information, private architecture, unsupported qualifications, invented metrics, or unimplemented features are published.

**Do not promise a particular Google position or AI recommendation.** Technical eligibility and good content improve the opportunity to be discovered; no implementation guarantees crawling, indexing, ranking, citations, or recommendations.

---

## 2. Current repository and implementation baseline

The repository is `NetHub-Ltd/portfolio`. At the time of this handoff, the default branch is `master`, and the merged SEO/accessibility work is present there.

### Current stack

- Next.js App Router, TypeScript, React, Tailwind CSS v4.
- Manrope and DM Serif Display.
- Lucide React.
- Production Node.js server using `next start` (do not regress to static export).
- ESLint, TypeScript checks, Prettier.
- Playwright, Chromium, and axe-core accessibility smoke tests.

### Current SEO foundation already present

- Metadata in `src/app/layout.tsx`: title, description, canonical, Open Graph, Twitter, crawler directives.
- Person JSON-LD in the root layout.
- Generated Open Graph image at `src/app/opengraph-image.tsx`.
- `src/app/robots.ts` and `src/app/sitemap.ts`.
- Current sitemap contains only the homepage.
- Current Person schema links GitHub and NetHub and lists broad `knowsAbout` topics.
- Homepage currently contains project cards for NetPay, NetHub, and Tawala, capability summaries, an About section, and contact details.
- Project cards currently link to the NetHub GitHub organisation or NetHub website rather than to dedicated case-study pages.
- Existing CI checks lint, typecheck, production build, production HTTP/SEO routes, and axe accessibility on desktop and mobile navigation states.

### Current positioning in the visible site

The page describes Davie as a software engineer, ICT professional, and founder. The current metadata targets the name and broad subjects including software engineering, web applications, payment integrations, business systems, and digital platforms.

This is **targeting**, not a verified ranking report. There is no Search Console or Bing Webmaster Tools data in this repository. Do not state that the site currently ranks for these queries until verified account data is available.

### Known UX issues reported by Davie — treat as release blockers

1. Some button text is not visibly readable in the theme / visual states. The existing axe checks passing does not prove that every button label is visually legible or that the hero fits above the fold.
2. The hero call-to-action should be visible in the initial viewport without requiring a scroll.

The cause has not yet been established. Reproduce the issues in a real browser, inspect computed foreground/background styles and element geometry, identify the actual cause, and fix it without changing the brand palette or masking the issue with screenshots.

### Repository note

The root currently contains a one-byte placeholder file named `docs`, not a usable documentation directory. Replace that placeholder with a real `docs/` directory when adding this roadmap. Keep `davie-portfolio-research-blueprint.md` as the source of truth for positioning, audience, and the three flagship project descriptions. This roadmap extends it; it does not silently replace its constraints.

---

## 3. Positioning and search-intent strategy

### Primary professional identity

Use a consistent, factual identity across the portfolio and linked profiles:

**Davie Karanja — Software Engineer | ICT Professional | Founder of NetHub**

Supporting positioning:

> I build software, websites and technology systems that solve practical business problems. Through NetHub, I turn ideas and operational needs into working digital solutions.

Use Kenya as a truthful geographic context where useful (for example, “software engineer in Kenya”). Do not over-localise the whole portfolio or imply that all work is limited to one town. Do not add “senior”, “lead”, years of experience, client totals, qualifications, or professional licences unless independently verified and approved.

### Search-intent clusters to support

These are content-planning hypotheses, not guaranteed rankings. Use natural language and evidence, not repeated exact-match phrases.

| Cluster | Example intent / query themes | Best destination |
|---|---|---|
| Name and identity | Davie Karanja; Davie Karanja software engineer; Davie Karanja Kenya; Davie Karanja NetHub | Home and About |
| Professional role | software engineer in Kenya; web application developer; backend developer; full-stack developer | About and relevant capability pages |
| Web engineering | Next.js developer; TypeScript web applications; responsive website development; accessible websites | NetHub website case study and technical articles |
| Backend and APIs | Python FastAPI developer; REST API development; API integration; backend engineering | NetPay and Tawala case studies |
| Payments | M-Pesa Daraja integration; STK Push integration; payment API integration; transaction reconciliation | NetPay case study |
| Business systems | business management software; multi-tenant application; inventory/business workflows; role-based access control | Tawala case study |
| Data | PostgreSQL database design; relational data modelling; database migrations | Tawala and NetPay evidence |
| Infrastructure | Linux server administration; application deployment; Docker/Kubernetes operations; CI/CD | Relevant project evidence and technical writing |
| Professional proof | software engineering projects; engineering portfolio; technical case studies | Work index and project pages |

Do not create one thin page per keyword. One substantial page can naturally answer several closely related searches. The priority is to make the three actual projects useful and understandable.

### Audience outcomes

- **Employers and recruiters:** quickly understand engineering scope, personal contribution, code quality, debugging, testing, and ability to explain trade-offs.
- **Engineering leads:** inspect architecture, API contracts, data modelling, security boundaries, deployment and operational decisions.
- **Businesses:** understand the practical problems addressed and the status of each product.
- **RPL assessors:** connect real activities to relevant competencies and inspect authentic evidence without treating the website as a substitute for formal assessment.
- **Search and AI systems:** find clear, original, current, attributable information with stable URLs and meaningful internal links.

---

## 4. Site architecture and page plan

Build a compact, coherent portfolio—not separate microsites for each audience.

### Required routes

| Route | Purpose | Content and SEO focus |
|---|---|---|
| `/` | Fast introduction and navigation | Name, professional identity, concise value proposition, three featured projects, capabilities, contact |
| `/about` | A substantive personal profile | Background, professional approach, NetHub founder association, verified education/development status, public profiles |
| `/work` | Project index | Three flagship projects, clear status labels, links to full case studies |
| `/work/netpay` | NetPay case study | Payment integration platform, M-Pesa workflows, API engineering, security, reconciliation |
| `/work/nethub` | NetHub website case study | Business website, information architecture, responsive frontend, UX, accessibility, SEO, deployment |
| `/work/tawala` | Tawala case study | Business management software, business workflows, backend/frontend, data, tenancy, access control |
| `/capabilities` | Skills explained through proof | Software engineering, web, APIs, databases, business systems, Linux/infrastructure |
| `/writing` | Index of technical articles | First-hand engineering explanations and lessons from real work |
| `/writing/[slug]` | Individual article | One useful, original article with author, dates, sources where appropriate |
| `/contact` | Contact and professional links | Professional email, verified public profiles, optional current CV |

Do not publish empty or “coming soon” routes as if they were useful resources. A route enters the sitemap only when it has meaningful, reviewed content and should be indexed.

### Page-level metadata

Every indexable route must have:
- A unique, descriptive title (not just the homepage title reused everywhere).
- A concise, accurate meta description.
- One canonical URL pointing to itself unless there is a documented canonicalisation reason.
- Relevant Open Graph and social metadata.
- A single clear H1 and meaningful H2/H3 hierarchy.
- Descriptive link text and internal links to related projects/capabilities.
- Textual content in the server-rendered HTML; do not hide important information in images, canvas, or client-only UI.
- Correct index/follow policy. No accidental `noindex`, canonical to the homepage, or blocked assets.

Use the exact public domain consistently: `https://davie.nethub.co.ke`. Confirm production domain redirects and canonical host before launch.

### Suggested internal-link graph

- Home → Work index → each of the three case studies.
- Each case study → relevant capability pages / capability anchors and related articles.
- About → all three projects and verified public profiles.
- Capabilities → at least one concrete case-study section for every claimed capability.
- Articles → relevant project evidence and About/author page.
- Footer/navigation → About, Work, Writing, Contact, GitHub, and other verified profiles.

Use ordinary crawlable `<a href>` links for navigation and internal discovery. Do not make important links depend solely on click handlers or client-side state.

---

## 5. The three flagship project case studies

The project pages are the core of the portfolio. They must demonstrate actual engineering, not merely describe product ambitions. The next agent must inspect the relevant repositories, README files, architecture docs, code, tests, PRs, and deployment configuration before drafting claims. The information below is a discovery guide and known context—not permission to claim every item is implemented.

For every feature, label it accurately as one of:
- **Implemented and verified**
- **Implemented but not independently verified**
- **In progress**
- **Designed / planned**
- **Not implemented**
- **Unknown — investigate**

Never turn a roadmap item into a past achievement. State Davie's personal contribution precisely; distinguish his work from team, vendor, or inherited components.

### 5.1 NetPay — payment integrations and backend engineering

**Working description:** NetPay is a NetHub payment integration platform being developed to let applications and businesses connect to payment services through a structured software interface. It is part of the NetHub/Tawala subscription and entitlement ecosystem, not to be marketed as a standalone generic payment processor unless the product's current commercial and technical reality changes.

**Problem to explain**
- Integrating payment providers can require each consuming application to implement provider-specific credentials, request/response handling, callbacks, transaction states, and reconciliation.
- The case study should explain the actual integration friction NetPay is intended to reduce, based on product requirements and implemented workflows—not a generic invented customer story.
- Explain why a central integration layer and clear consumer/application boundaries are useful.

**Known design context to verify in code**
- M-Pesa Daraja is the initial provider integration focus.
- Onboarding includes shortcode and consumer credentials.
- Relevant workflows under consideration or development include STK Push, C2B, transaction verification, reconciliation, and machine-to-machine integration.
- Integration-ID-based URL generation is part of the product direction.
- Product access is mediated through NetHub/Tawala and subscription entitlements.
- All frontend access must pass through the application's Backend-for-Frontend (BFF); browser clients must not call the gateway/provider integration directly.
- Future provider ambitions mentioned include Airtel Money, cards, and PayPal. These are future scope unless code and tests prove otherwise.

**Skills the case study should demonstrate**
- Requirements discovery and payment workflow analysis.
- API and backend service design.
- Provider integration and external API contract handling.
- Secure credential onboarding and storage boundaries.
- Authentication, authorisation, consumer identity, and entitlement checks.
- Transaction state modelling, idempotency, duplicate callback handling, and reconciliation—only where implemented.
- Input validation, error handling, retries/timeouts, logging and observability.
- Database schema and migration decisions.
- Unit/integration tests and provider sandbox strategy.
- Deployment, configuration, monitoring and operational troubleshooting.
- Clear separation between the browser, BFF, NetHub services, and external provider.

**Evidence to collect**
1. A high-level context/container diagram with secret values, internal hostnames, account IDs, and sensitive topology removed.
2. One redacted sequence diagram for a verified payment flow (for example, STK initiation through callback and transaction status update). Do not diagram a planned flow as implemented.
3. Redacted API contract snippets or OpenAPI screenshots showing the actual endpoint shape and validation.
4. Data model/ERD excerpt for payment requests, transactions, provider references, consumers, or reconciliation records only where those entities exist in code.
5. Test examples and results for success, invalid input, provider failure, timeout, duplicate notification, and reconciliation where those cases are implemented.
6. A small, reviewed code excerpt demonstrating a meaningful engineering decision (never publish secrets or a large proprietary source dump).
7. Deployment/health/CI evidence and a troubleshooting example with sensitive operational details removed.
8. A clear implementation-status matrix for STK Push, C2B, verification, reconciliation, M2M, and any other claimed workflow.
9. A short explanation of one real challenge encountered, how it was diagnosed, the options considered, the chosen fix, and what was learned.

**Questions the author must answer from repository evidence**
- What does the current system actually expose to consumers?
- Where are credentials stored and how are they protected?
- How does a consuming application prove its identity?
- How does subscription entitlement affect access?
- What happens if a provider callback is repeated, delayed, malformed, or missing?
- How are transaction states represented and reconciled?
- Which paths are covered by automated tests?
- What is deliberately not implemented yet?

**Do not publish**
- Consumer keys/secrets, passkeys, access tokens, live shortcode credentials, callback secrets, signed URLs, production transaction identifiers, customer data, or internal-only endpoints.
- Claims that Airtel, card, or PayPal integrations work unless verified.
- Financial volume, success rate, customer count, uptime, or revenue without an approved measurement source.

### 5.2 NetHub company website — web engineering, UX, SEO and conversion

**Working description:** The NetHub website is the public digital presence of the technology company founded by Davie. NetHub's preferred message is that it provides software and infrastructure that help businesses grow. It should communicate the company's problem-solving approach, services, credibility, and ways to start a conversation.

Keep the distinction clear:
- **NetHub company website:** the flagship project at `https://nethub.co.ke`.
- **Davie's personal portfolio:** this repository and `https://davie.nethub.co.ke`.
The personal portfolio's own engineering improvements can be supporting evidence, but do not conflate the two websites.

**Problem to explain**
- A technology company needs a clear public explanation of what it does, who it helps, and why a business should make contact.
- The case study should show how information architecture, messaging, interface design, responsiveness, accessibility, SEO, and conversion paths work together.
- Do not claim a lift in leads, sales, rankings, or conversion without analytics evidence.

**Skills to demonstrate**
- Requirements gathering and audience understanding.
- Information architecture and content hierarchy.
- Visual design decisions and consistent design system.
- Responsive frontend implementation and reusable components.
- TypeScript/React/Next.js engineering, where confirmed by the actual NetHub website repository.
- Semantic HTML, keyboard interaction, accessible navigation, contrast, focus and reduced motion.
- Technical SEO: crawlability, metadata, canonicalisation, sitemap, robots, structured data where appropriate.
- Performance optimisation and Core Web Vitals measurement.
- Domain, DNS, HTTPS, hosting, deployment and environment configuration.
- Conversion-focused CTA design and clear contact paths.
- Cross-browser/device testing and maintenance.

**Evidence to collect**
1. Live public URL and verified deployment status.
2. Screenshots at mobile, tablet and desktop widths, with captions explaining the design choices.
3. A simple sitemap or information-architecture diagram.
4. Before/after examples for a meaningful UX or accessibility improvement.
5. Lighthouse/PageSpeed or field Core Web Vitals results only when actually measured; record device, date, URL, and whether the result is lab or field data.
6. Accessibility test report plus a manual keyboard/screen-reader review summary.
7. SEO evidence: rendered HTML, metadata, canonical, robots, sitemap, structured-data validation, and Search Console/Bing data if available.
8. A deployment/domain diagram or sanitized checklist showing domain, DNS, TLS and hosting responsibilities without exposing private configuration.
9. One real challenge (for example, layout, font loading, CTA visibility, contrast, crawling, deployment, or performance) with diagnosis and resolution evidence.

**Content and brand constraints**
- Use NetHub's established business positioning and tone; avoid unsupported claims and generic buzzwords.
- Preserve the approved brand identity and logo unless a separate design brief explicitly changes it.
- Keep public claims focused on the work actually delivered.
- Treat analytics and conversion improvements as measured outcomes, not design assumptions.

### 5.3 Tawala — business management software and system design

**Working description:** Tawala is a NetHub business management platform in development, intended to help businesses organise operations and manage business information through software. It is aimed at practical business workflows across relevant SME sectors; the case study must describe only modules and flows that are implemented and demonstrable.

**Problem to explain**
- Businesses need reliable records and workflows rather than disconnected manual processes and scattered information.
- Explain the real workflow being modelled in the selected evidence (for example, inventory, sales, purchasing, reporting, or branch operations) and why its data and access rules matter.
- Avoid implying every intended industry/module is complete.

**Known architecture context to verify against current repositories**
- Backend engineering uses FastAPI, Python 3.13, SQLModel, PostgreSQL/asyncpg, Alembic, pytest, and Loguru in the relevant core codebase.
- The broader application architecture includes a Next.js frontend.
- The core is intended to provide reusable multi-industry and multi-tenancy primitives; business modules are not automatically part of the core.
- Tenant isolation, RBAC, and PostgreSQL row-level security (RLS) are important architectural concepts where implemented.
- Identity is delegated to an external IdP (Zitadel is the current direction); NetHubKe acts as a resource/API layer. Do not describe Tawala core as owning user passwords or being the identity provider.
- The core should not be described as storing users, passwords, or identity-provider tokens if that is outside its documented boundary.
- Verify every one of these statements against the actual branch and code before publishing.

**Skills the case study should demonstrate**
- Business requirements analysis and workflow modelling.
- Domain modelling and separation of core primitives from business modules.
- Backend API design and typed request/response contracts.
- Relational database design, constraints, indexes and migrations.
- Tenant context propagation and tenant isolation.
- RBAC and permission enforcement at the appropriate service/data boundaries.
- PostgreSQL RLS policy design and testing, where implemented.
- Authentication integration and resource-server authorisation boundaries.
- Frontend/backend integration and BFF responsibilities.
- Validation, error handling, logging, test strategy and maintainability.
- Deployment, health checks, backups and operational readiness where evidence exists.

**Evidence to collect**
1. System context and container diagram identifying frontend, backend, database, IdP, resource/API layer and external integrations only where they exist.
2. ERD showing selected core entities and relationships. Remove internal identifiers and any real customer data.
3. One end-to-end business workflow diagram tied to a working feature.
4. A tenancy and authorisation diagram showing how a request is associated with a tenant and checked against permissions.
5. Sanitized API examples, typed response contracts, and validation rules.
6. Alembic migration examples and the reason for a schema change.
7. Automated test examples, especially cross-tenant access denial and permission boundary tests if implemented.
8. A real debugging story: symptom, reproduction, root cause, fix, regression test, and lesson.
9. A clear boundary between core platform capability, product modules, and planned functionality.
10. Deployment and operational evidence only where safe and confirmed.

**Questions the author must answer from repository evidence**
- Which business workflow is working end to end today?
- Which models are core and which belong to product modules?
- How is tenant context established, propagated, and enforced?
- Where are permissions checked? Can the data layer provide a second boundary?
- How does the application obtain identity and validate authorisation?
- How are migrations, tests, logging and error responses handled?
- What has been tested for cross-tenant data leakage?
- Which modules or features are planned rather than implemented?

**Do not publish**
- Real tenant/customer records, production database dumps, tokens, IdP secrets, private endpoints, internal infrastructure diagrams, or security-sensitive RLS details that could facilitate bypass.
- Claims that multi-tenancy/RLS/RBAC is complete without inspecting the implementation and tests.
- Planned modules as released features.

---

## 6. Reusable case-study authoring template

Use this structure for all three projects. Write for a technically literate reader and a non-technical hiring manager at the same time. Explain jargon on first use.

1. **At a glance:** name, purpose, intended users, status, dates if verified, public URL/repository if safe.
2. **Problem:** the specific operational or technical problem; who experiences it; what the previous friction was.
3. **Constraints:** business, technical, security, cost, deployment, compatibility, or time constraints that influenced the work.
4. **My role:** first-person, specific contribution. Identify what Davie personally owned versus external services, collaborators, or inherited work.
5. **Solution overview:** what was built and how it addresses the problem.
6. **Architecture:** diagram and a plain-language walkthrough of the major components and trust boundaries.
7. **Important workflows:** numbered sequence of one or two real, verified end-to-end flows.
8. **Technical decisions:** stack and why it was selected; meaningful alternatives and trade-offs; avoid a technology shopping list.
9. **Skills demonstrated:** map each skill to an action and an evidence item, not a self-rating.
10. **Challenges encountered:** real issue, impact, reproduction, root cause, options, chosen fix, validation and lesson. If no evidence is available, leave it out rather than inventing a story.
11. **Testing and quality:** test types, coverage of important risks, accessibility/security/performance checks where relevant, and actual results.
12. **Outcome:** verified result, current status, known limitations. Quantify only from reliable data.
13. **What remains:** next work, explicitly marked planned/in progress.
14. **Evidence gallery:** captioned diagrams, redacted screenshots, test reports and carefully selected code excerpts.
15. **Related work:** internal links to capabilities, other relevant projects, and articles.

Every case study should have a short summary near the top, then deeper technical sections below. Use diagrams and screenshots to clarify—not replace—textual explanations. Images require meaningful alt text and captions.

### Evidence item record

For each item, maintain a private evidence register with:

| Field | Description |
|---|---|
| Evidence ID | Stable identifier such as `NETPAY-API-001` |
| Project | NetPay / NetHub website / Tawala |
| Skill or competency | The capability the item supports |
| Activity | What Davie actually did |
| Artifact | Diagram, test, screenshot, report, code excerpt, demo |
| Source | Repository path, commit/PR, test run, or original record |
| Date | When the work/evidence was created |
| Status | Documented / Practised / Demonstrated / Ready for assessment / Assessed / Further practice needed |
| Public-safe | Yes / redaction required / private only |
| Verification | Who/what checked it and when |
| Limitations | What the evidence does not prove |

Evidence labels must remain honest:
- **Documented:** an explanation or supporting record exists.
- **Practised:** Davie performed the activity; evidence may need strengthening.
- **Demonstrated:** inspectable practical evidence exists.
- **Ready for assessment:** evidence has been reviewed and organised.
- **Assessed:** formally assessed by an authorised assessor.
- **Further practice needed:** more work is required.

“Demonstrated” is not the same as “assessed”. The portfolio does not replace an RPL assessor's judgement or the official ICT Technician Level 6 curriculum. Obtain the current official module and learning-outcome documents before building any formal competency mapping. Do not invent module names or map skills to units from memory.

---

## 7. Skills and competency evidence matrix

Use this as an initial cross-project discovery matrix. The next agent must refine it from repository inspection and the official ICT Technician Level 6 curriculum. A skill is not “demonstrated” just because a technology appears in package files.

| Skill area | Evidence to show | Likely project source |
|---|---|---|
| Requirements analysis | Problem statement, user/workflow requirements, acceptance criteria | All three |
| System analysis and design | Context diagram, component boundaries, data flow, trade-offs | NetPay, Tawala |
| Frontend engineering | Responsive components, state handling, form validation, accessibility | NetHub website, Tawala |
| Backend engineering | API routes, validation, service boundaries, error handling | NetPay, Tawala |
| API integration | Request/response contracts, authentication, callbacks, failure handling | NetPay |
| Payment workflows | Verified STK/C2B/verification/reconciliation flow evidence | NetPay, only where implemented |
| Database design | ERD, constraints, indexes, migrations, query rationale | NetPay, Tawala |
| Identity and access | Auth flow, roles, permissions, entitlement checks, trust boundaries | NetPay, Tawala |
| Multi-tenancy | Tenant context, isolation policy, negative tests | Tawala, only where implemented |
| Testing and QA | Unit/integration/e2e tests, test cases, CI results, regression tests | All three |
| Security | Threat/abuse considerations, secret handling, access boundaries, redaction | NetPay, Tawala, NetHub website |
| Linux and deployment | Sanitized deployment flow, service configuration, health checks, troubleshooting | NetHub website and backend projects where verified |
| CI/CD | Workflow definition, build/test/deploy evidence, failed-run diagnosis | All relevant repos |
| UX and accessibility | Responsive screenshots, keyboard flow, contrast checks, axe/manual review | NetHub website |
| SEO and discoverability | Page architecture, metadata, sitemap, robots, structured data, webmaster reports | NetHub website and this portfolio |
| Documentation | Architecture docs, API docs, operational runbooks, decision records | All three |
| Problem-solving | A real issue from symptom to verified fix and regression prevention | All three |

### Evidence quality hierarchy

Prefer:
1. Working demonstration with a reproducible path.
2. Automated test plus source/test location.
3. Architecture or data diagram linked to actual implementation.
4. Redacted screenshot with context and date.
5. Technical explanation tied to a commit, PR, or documented decision.
6. Self-description without evidence (weakest; use sparingly).

For every public claim, the agent should be able to answer: **“What can a reviewer inspect that proves this?”**

---

## 8. Technical SEO and indexing roadmap

### 8.1 Crawlability and indexability

- Confirm the canonical production host and HTTPS behaviour.
- Ensure important pages return HTTP 200 and render meaningful content in server HTML.
- Ensure internal links are crawlable anchors and all indexable pages are reachable from navigation or another relevant page.
- Ensure there are no accidental `noindex` tags, blocked routes, authentication walls, or CDN/WAF rules blocking legitimate crawlers.
- Keep `robots.txt` focused on crawl control; it is not a mechanism for removing a URL from the index.
- Generate an XML sitemap containing only canonical, indexable, useful pages. Add pages as they are published. Use accurate `lastModified` values only when the content actually changes; do not regenerate dates on every build merely to appear fresh.
- Validate sitemap URLs, canonical consistency, redirects, status codes, and sitemap submission.
- Keep the Open Graph image and social preview metadata correct for each important shareable page.
- Check mobile rendering and page experience.

### 8.2 Metadata and page semantics

- Unique title and description for each page.
- One descriptive H1 per page; headings describe the content that follows.
- Semantic landmarks and descriptive section labels.
- Meaningful link text; avoid repeated “click here” and generic link labels where context is unclear.
- Descriptive image filenames and alt text. Decorative images should have empty alt text.
- Use text for important facts; do not put project details only inside diagrams or screenshots.
- Use breadcrumbs only if they genuinely improve navigation; if added, implement accessible navigation and matching structured data only where appropriate.

### 8.3 Structured data and entity understanding

Use JSON-LD only when it accurately describes visible page content. Validate it. Do not add schema just to chase rankings.

Recommended approach:
- A consistent `Person` entity for Davie with verified name, URL, job title/description, image if available, and verified `sameAs` profile links.
- A separate `/about` page can use `ProfilePage` with the Person as `mainEntity` if the page's primary focus is genuinely Davie.
- Represent NetHub as an `Organization` only where the visible content supports it; describe the founder relationship accurately. Do not imply employment, ownership percentages, or formal roles beyond verified facts.
- Link entities consistently using stable `@id` values where a graph is used.
- Article pages may use `Article` or `BlogPosting` with a real author, headline, dates, and image where applicable.
- Project pages may use a suitable schema type only when it fits the actual content. Do not force every project into `SoftwareApplication` or add unsupported ratings/reviews.
- Ensure structured data and visible page text agree. No hidden or misleading claims.
- Test with Schema Markup Validator and Google's Rich Results Test where the type is supported; not every Schema.org type creates a Google rich result.

### 8.4 Search-intent coverage

- Build the homepage around identity and a concise value proposition.
- Give each flagship project a dedicated, substantive URL.
- Give each capability a project-backed explanation.
- Publish technical articles only when Davie has first-hand experience or original analysis to share.
- Use descriptive titles/headings and natural synonyms; do not create duplicate pages for near-identical keyword variants.
- Link to credible primary documentation when an article explains a third-party standard or technology.
- Keep project status, technical details, and dates current.

### 8.5 External corroboration and professional identity

Discover and verify public profiles before adding them:
- GitHub profile and relevant public repositories.
- LinkedIn profile, if the user has a public profile to link.
- NetHub company website and relevant project pages.
- Other professional profiles only if authentic, current, and controlled by Davie.

Use consistent name, professional title, company association, project naming, and links. Add `sameAs` only for profiles that have been verified as belonging to Davie. Do not buy links, fabricate mentions, create fake profiles, or use low-quality directory submissions. Seek genuine references through real project documentation, professional communities, talks, contributions, and useful articles.

---

## 9. AI search and modern discoverability

### Core principle

Optimise for useful, accurate, crawlable information—not a separate set of “AI hacks”. Google's current guidance says its generative Search experiences rely on core Search systems and indexed content; original, helpful, well-structured content and sound technical SEO remain central. Bing's guidance similarly connects crawlability, indexing, URL clarity, sitemaps, and content quality to Copilot grounding and citations.

### OpenAI crawler handling

OpenAI distinguishes:
- **OAI-SearchBot:** used to surface sites in ChatGPT Search.
- **GPTBot:** used to crawl content that may be used to improve/train OpenAI foundation models.
- **ChatGPT-User:** user-initiated fetching; it is not the crawler used to decide automatic ChatGPT Search inclusion.

These controls are independent. The current wildcard allow rule in `robots.ts` permits crawlers unless another layer blocks them. Do not accidentally block OAI-SearchBot in robots, CDN, WAF, hosting rules, or rate limiting.

**Do not make a decision about GPTBot training access on Davie's behalf.** If a future explicit policy decision is made to disallow GPTBot while allowing ChatGPT Search, configure the two user agents independently and document the choice. Verify against OpenAI's current crawler documentation before changing rules. Do not treat ChatGPT-User as a substitute for OAI-SearchBot.

### Other search and AI systems

- **Google:** maintain Googlebot access and index eligibility. Google's AI Search features use the existing Search foundation; there is no special schema or mandatory `llms.txt` file required for Google AI visibility.
- **Bing / Copilot:** ensure Bingbot can crawl the site, verify the site in Bing Webmaster Tools, submit the sitemap, monitor indexing, and consider IndexNow for new, updated, or deleted URLs. IndexNow is a notification mechanism for participating search engines; it does not replace Google Search Console or guarantee indexing.
- **Other answer engines:** focus on publicly accessible source pages, clear authorship, accurate facts, consistent entity information, and useful references. Verify their current crawler documentation before adding rules.

### What not to waste time on

- Do not claim that `llms.txt` is a Google ranking requirement. Google currently says it does not use it for Search visibility.
- Do not invent a “GEO schema”, special AI meta tag, keyword-density target, or guaranteed AI-ranking formula.
- Do not mass-generate thin articles or near-duplicate pages.
- Do not manufacture online mentions or backlinks.
- Do not add FAQ markup or other structured data when the page content and supported search feature do not justify it.
- Do not assume a bot's user-agent alone proves it is a legitimate crawler; when operationally verifying traffic, consult the provider's published IP guidance and logs.

### AI visibility monitoring

Create a repeatable manual baseline after the site is public and indexed:
- Test a fixed set of natural-language prompts in ChatGPT Search, Google AI features where available, and Bing/Copilot.
- Include identity prompts and specific skill/project prompts, not only broad “best developer” queries.
- Record date, product, exact prompt, whether Davie or a project is mentioned, whether the site is cited, cited URL, and other sources cited.
- Repeat monthly or after meaningful content releases.
- Treat results as observational samples, not rankings or guarantees; AI responses vary by location, session, model, and query.
- Where available, use Search Console's generative-AI/Insights reporting and normal analytics/server logs to identify referral traffic. Do not invent AI traffic when referrer attribution is absent.

---

## 10. Search measurement and baseline

### Webmaster setup (requires account-owner action)

1. Verify `davie.nethub.co.ke` in Google Search Console using a supported ownership method.
2. Submit `https://davie.nethub.co.ke/sitemap.xml`.
3. Inspect the homepage and each case-study URL with URL Inspection after deployment.
4. Review Page Indexing, sitemap processing, HTTPS, manual actions, security issues, and Core Web Vitals reports.
5. Verify the site in Bing Webmaster Tools.
6. Submit the sitemap and review crawl/indexing diagnostics.
7. Consider IndexNow after confirming its current setup and key-file requirements.
8. Keep a dated record of verification and submission status. Do not store account credentials or verification secrets in the repository.

### Baseline table

Fill this only from verified Search Console/Bing/analytics data. If no access or no data exists, write “Not yet available”, not zero.

| Metric | Baseline | Date range | Source |
|---|---|---|---|
| Indexed canonical URLs | Not yet available | First verified report | Google Search Console |
| Submitted sitemap URLs / processed URLs | Not yet available | First verified report | Search Console / Bing |
| Search impressions | Not yet available | First 28 days after verification | Search Console |
| Search clicks | Not yet available | First 28 days after verification | Search Console |
| Queries and average positions | Not yet available | First 28 days after verification | Search Console |
| Top pages by impressions/clicks | Not yet available | First 28 days after verification | Search Console |
| Country/device split | Not yet available | First 28 days after verification | Search Console |
| Core Web Vitals field status | Not yet available | When field data exists | Search Console |
| Lab performance | Not yet available | Per tested release | Lighthouse / PageSpeed |
| AI citations/referrals | Not yet available | Monthly observation | Manual prompt log / analytics / logs |

### Review cadence

- After every substantial release: check canonical, sitemap, robots, page status, and URL Inspection for changed pages.
- Monthly: review query/page impressions, clicks, CTR, indexing changes, and Core Web Vitals.
- Quarterly: review whether the content still accurately represents projects and skills; remove stale or unsupported claims.
- Do not react to a single volatile query or one AI answer. Look for sustained patterns and useful visitor outcomes.

---

## 11. UX, accessibility, and visual-quality requirements

Preserve the current palette values unless Davie explicitly approves a separate brand change:
- Canvas: `#f4f1eb`
- Surface: `#fbfaf7`
- Ink: `#25231f`
- Muted: `#716d65`
- Line: `#ded9cf`
- Accent: `#a34e35`
- Accent dark: `#793923`
- Night: `#262b2b`

Keep the typography direction (Manrope body, DM Serif Display editorial headings) unless browser evidence shows a specific loading or legibility problem. Do not replace the visual identity to hide implementation bugs.

### 11.1 Button and CTA label visibility — P0

Reproduce the reported issue before changing code.

Audit every button-like element, including anchors styled as buttons:
- Primary and secondary hero CTAs.
- Header “Get in touch”.
- Mobile navigation trigger and links.
- Project links.
- Contact links.
- Any new form submit, download, or interactive controls.

For each control, inspect and test:
- Default, hover, focus-visible, active/pressed, disabled, and visited states where applicable.
- Actual computed text colour, background, opacity, visibility, clipping, stacking, and text decoration.
- Text/background contrast and non-text control boundaries.
- Whether transitions temporarily or permanently make the label disappear.
- Whether the control remains readable under keyboard focus and high-contrast/forced-colours settings.

Use WCAG 2.2 AA as the target:
- Normal text contrast at least 4.5:1.
- Large text contrast at least 3:1.
- Relevant UI component boundaries and visual state indicators should meet applicable non-text contrast requirements (normally 3:1).
- Do not rely on colour alone to communicate state.
- Focus indicators must be visible and not obscured.

Do not assume axe catches all visual failures. Add browser-based contrast/visibility assertions for the actual controls and perform manual review. Preserve the palette by choosing a legible foreground/background pairing from the existing tokens and fixing state-specific CSS.

### 11.2 Hero CTA above the fold — P0

The primary hero CTA must be visible without scrolling on initial load at these representative viewports:
- Desktop/laptop: 1366 × 768 and 1440 × 900.
- Mobile: 390 × 844 and 360 × 740.

Prefer both hero actions (“Explore selected work” and “Start a conversation”) visible when practical. At minimum, the primary action must be fully visible and usable at every target viewport. It must not be clipped by the viewport, header, overflow container, or sticky element.

Adjust the hero's spacing, responsive type scale, layout, and min-height intentionally. The current `py-20` / `lg:py-28` and `min-h-[calc(88svh-4.5rem)]` are investigation points, not a prescribed fix. Do not simply shrink the headline to an unreadable size, remove useful content, or force a fixed height that clips text. Check short viewport heights and browser zoom.

Automated acceptance:
- Use Playwright to load the homepage at each target viewport without scrolling.
- Assert the CTA's bounding rectangle is within the visible viewport and has non-zero dimensions.
- Assert it is visible, enabled, and its accessible name is correct.
- Capture screenshots for visual review.
- Verify the header does not overlap the CTA and no horizontal overflow is introduced.

### 11.3 Accessibility baseline

Target WCAG 2.2 AA. Keep and extend the existing axe checks. Test:
- Keyboard-only navigation and logical focus order.
- Visible focus indicators and no focus obscured by sticky header or overlays.
- Semantic landmarks, heading order, accessible names, labels and link purpose.
- Mobile menu open/close behaviour, Escape handling if applicable, focus management, and keyboard access.
- Text zoom to 200% without content or functionality loss.
- Reduced-motion preferences.
- Contrast for text, buttons, controls, icons that convey meaning, and focus states.
- Images with meaningful alt text; decorative images hidden from assistive technology.
- Form errors and status messages if forms are introduced.
- Responsive reflow and no unintended horizontal scrolling.

Automated axe results are necessary but not sufficient. Record manual checks and any known limitations.

### 11.4 Visual design and conversion

- Retain the current warm neutral and rust/brown palette.
- Keep typography expressive but readable.
- Ensure CTA text has strong contrast and sufficient size.
- Give the hero a clear visual hierarchy: identity, value proposition, short supporting proof, action.
- Make project cards lead to detailed case studies rather than generic organisation links.
- Maintain consistent spacing, focus, hover and active states.
- Avoid decorative UI that competes with the projects.
- Ensure contact is easy to find without forcing users to scroll through the whole page.

---

## 12. Performance and technical quality

Measure rather than guess. Use Lighthouse/PageSpeed for lab diagnostics and Search Console field data when sufficient real-user data exists.

Google's Core Web Vitals good thresholds:
- LCP: 2.5 seconds or less.
- INP: less than 200 milliseconds.
- CLS: less than 0.1.

Also inspect:
- Font loading and layout shifts.
- Image formats, dimensions, responsive sources, and lazy loading below the fold.
- Unnecessary client components and JavaScript.
- Third-party scripts and their impact.
- Cache headers and compression where hosting permits.
- Server response, redirects, and production errors.
- Mobile network behaviour.

Do not add analytics, tracking, or paid services without a clear purpose and privacy review. Do not add backend infrastructure solely to support a portfolio that can remain static/server-rendered with the existing Next.js application.

---

## 13. CI, test plan, and acceptance criteria

The existing CI already validates lint, typecheck, production build, HTTP serving through the real production command, basic SEO endpoints, and axe accessibility. Extend it; do not replace the production-server smoke test with a static export or development server.

### Required automated checks

1. `npm run lint`
2. `npm run typecheck`
3. `npm run build`
4. Start the built app with `npm run start` and verify HTTP 200 for every intended indexable route.
5. Verify unique title, description, canonical, Open Graph metadata and correct robots directives per route.
6. Verify JSON-LD parses as JSON and matches visible page facts; validate expected entity identifiers and URLs.
7. Verify `/robots.txt`, `/sitemap.xml`, Open Graph image and any implemented IndexNow key endpoint/file.
8. Verify every sitemap URL returns the expected status and canonicalises to itself.
9. Run axe on desktop and mobile states for all major routes, not just the homepage.
10. Add Playwright visual/interaction checks for button labels in default/hover/focus/active states.
11. Add contrast assertions for key text/control combinations and ensure no invisible/transparent CTA text.
12. Add first-viewport CTA visibility tests at 1366×768, 1440×900, 390×844, and 360×740.
13. Add mobile navigation, keyboard, and reduced-motion checks.
14. Capture screenshots or Playwright traces when a visual/interaction test fails.
15. Run `npm run format:check` if it is part of the repository's agreed quality gate; keep README and CI aligned.

### Release acceptance criteria

- [ ] Existing palette preserved.
- [ ] Button labels visibly readable in all tested states.
- [ ] Hero primary CTA is visible without scrolling at every target viewport.
- [ ] No layout overflow or sticky-header overlap at target sizes.
- [ ] All pages have unique and accurate metadata.
- [ ] All public case-study pages contain substantive, evidence-backed content.
- [ ] All page content is present in server-rendered HTML.
- [ ] Sitemap lists only canonical, indexable routes.
- [ ] Robots policy is verified for Googlebot, Bingbot, and OAI-SearchBot; GPTBot policy remains unchanged unless explicitly decided.
- [ ] Structured data validates and matches visible content.
- [ ] Internal links connect the homepage, work index, projects, capabilities, articles, and About page.
- [ ] axe and manual accessibility review completed.
- [ ] Production server and all intended routes pass CI smoke tests.
- [ ] No credentials, private customer information, or sensitive architecture published.
- [ ] All claims and project statuses have source evidence and human review.
- [ ] CI is green before the PR is presented as ready for review.

### Testing principle

A green axe run is not proof that button labels are visually readable. A metadata smoke test is not proof of search ranking. A page returning HTTP 200 is not proof that it is indexed. Keep these outcomes distinct in reports.

---

## 14. Execution phases and PR boundaries

Work in focused, reviewable PRs. Keep each PR on a topic branch and target the repository's integration branch `dev`. The repository currently has only `master` after the previous integration branch was deleted on merge; recreate `dev` from current `master` before creating the next topic branch. Do not commit directly to `master`. Do not merge PRs; Davie performs the final merge.

### Phase 0 — reproduce and fix current UX blockers (P0)

**Scope**
- Reproduce button text visibility issue.
- Inspect all button-like controls and interaction states.
- Fix foreground/background/opacity/hover/focus issues using the existing palette.
- Make hero CTA visible above the fold at the target desktop and mobile viewports.
- Add Playwright regression tests and screenshot evidence.
- Keep existing axe checks and add visual assertions.

**Done when:** all P0 UX acceptance criteria pass in CI and the visual result is manually reviewed.

### Phase 1 — research, evidence inventory, and content model

**Scope**
- Inspect the NetPay, NetHub website, and Tawala source repositories and current public sites.
- Inventory real implemented functionality, in-progress work, planned features, tests, architecture docs, PRs, and deployment status.
- Build the private evidence register and redact unsafe artifacts.
- Draft the three case studies using the template in Section 6.
- Map skills to evidence, and identify gaps.
- Confirm the exact ICT Technician Level 6 modules/outcomes from official current course documents before any formal competency mapping.
- Identify verified public profile links and project URLs.

**Done when:** every proposed public claim has a source; unknowns and gaps are explicit; no unsupported achievements are written.

### Phase 2 — site structure and substantive case studies

**Scope**
- Add About, Work index, and the three project routes.
- Add Capabilities page and connect each capability to proof.
- Add meaningful internal navigation and breadcrumbs only where helpful.
- Implement page-specific metadata and canonical URLs.
- Add project-specific Open Graph metadata/images only if they add value.
- Add appropriate JSON-LD matching visible page content.
- Expand sitemap to the approved indexable pages.
- Update robots only when crawler policy is verified.
- Keep all key content server-rendered.

**Done when:** every route is complete, unique, linked, accurate, and passes SEO/metadata/structured-data checks.

### Phase 3 — technical writing and entity corroboration

**Scope**
- Publish a small number of original, first-hand technical articles derived from actual engineering work.
- Add author attribution and appropriate Article/BlogPosting data.
- Verify and connect public professional profiles.
- Improve cross-linking between projects, skills, articles, NetHub, and GitHub.
- Add references to primary technical documentation where an article relies on external standards or APIs.

**Done when:** each article offers original value, is fact-checked, and has a clear connection to a project or demonstrated skill. Do not create filler to meet a page or article count.

### Phase 4 — indexing, AI crawler validation, and measurement

**Scope**
- Confirm Google Search Console ownership and sitemap submission with the account owner.
- Confirm Bing Webmaster Tools ownership and sitemap submission.
- Verify robots/crawler access and CDN/WAF behaviour.
- Consider IndexNow for participating search engines.
- Request recrawl of important new pages where appropriate.
- Establish the search and AI visibility baseline.
- Record the fixed prompt set for monthly AI search observation.
- Review logs/analytics for actual search and AI referral traffic where identifiable.

**Done when:** webmaster tools are verified, submitted URLs and reports are documented, crawler access is checked, and the measurement baseline is recorded as data or explicitly “not yet available”.

### Phase 5 — ongoing quality and iteration

**Scope**
- Monthly search performance review.
- Quarterly project/content accuracy review.
- Performance and accessibility regression checks.
- Update case studies when meaningful functionality or evidence changes.
- Remove stale pages or consolidate duplicates when justified.

**Done when:** the process is documented and changes are based on evidence rather than speculative SEO tactics.

---

## 15. Implementation-agent working rules

1. Read this roadmap and `davie-portfolio-research-blueprint.md` before implementation.
2. Inspect the current repository and relevant project repositories before writing claims or changing architecture.
3. Do not ask Davie to repeat facts already documented in the repository or prior project context. If a truly blocking fact cannot be verified, record it as an explicit unknown and proceed with safe work around it.
4. Do not silently invent product features, dates, metrics, customer stories, qualifications, project outcomes, or profile URLs.
5. Keep the current brand palette and design direction.
6. Fix the reported button text and hero CTA issues before adding new content pages.
7. Keep code typed, maintainable, accessible, and aligned with the current Next.js stack.
8. Preserve the production Node.js server deployment model and current CI checks.
9. Keep PRs scoped. Do not bundle all phases into one oversized change.
10. Wait for all required CI checks to finish and confirm green before presenting a PR as ready.
11. Do not merge; Davie reviews and merges.
12. Update README/docs when implementation changes the documented architecture, scripts, routes, or deployment process.
13. Provide a concise PR summary with changed routes/files, evidence added, tests run, CI links, and any remaining unknowns.

### Final handoff report expected from the agent

At completion, report:
- Routes created and their target search intents.
- The three case studies and evidence items published.
- Skills mapped to specific inspectable evidence.
- UX fixes and viewport screenshots/tests for button text and hero CTA.
- SEO/crawler/structured-data changes.
- Search Console/Bing setup status and what requires Davie's account-owner action.
- Test results and CI run URL/status.
- Claims intentionally left unpublished because evidence was missing.
- Remaining work and the next recommended phase.

---

## 16. Research references

Official documentation reviewed on 24 December 2026. Re-check current guidance before implementation because crawler behaviour and search products can change.

### Google Search

- [Google: Optimizing your website for generative AI features on Google Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) — foundational SEO still applies; prioritise useful original content and crawlable/indexable pages; no requirement for `llms.txt` or special AI schema; explains available Search Console AI visibility reporting.
- [Google: Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) — first-hand expertise, originality, accuracy, authorship, and avoiding search-engine-first scaled content.
- [Google: SEO guide for developers](https://developers.google.com/search/docs/fundamentals/get-started-developers) — crawlable links, text content, page titles, semantic HTML, JavaScript SEO, robots and sitemap.
- [Google: Search Console getting started](https://developers.google.com/search/docs/monitor-debug/search-console-start) — verify ownership, inspect indexing, submit sitemap, review queries, pages, impressions and clicks.
- [Google: ProfilePage structured data](https://developers.google.com/search/docs/appearance/structured-data/profile-page) — when a page genuinely focuses on one person or organisation; validation and content guidelines.
- [Google: Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article) — author and article metadata guidance.
- [Google: Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals) — LCP, INP and CLS thresholds and reporting.
- [Google: Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) — sitemap URLs, canonical URLs, format and limits.
- [Google: Ask Google to recrawl URLs](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) — recrawl requests do not guarantee indexing.

### OpenAI and AI search

- [OpenAI: Overview of OpenAI Crawlers](https://developers.openai.com/api/docs/bots) — independent OAI-SearchBot, GPTBot and ChatGPT-User purposes and robots controls.

### Bing and URL notification

- [Bing Webmaster Guidelines](https://www2.bing.com/webmasters/help/Webmaster-Guidelines-30fba23a) — crawling, indexing, content clarity, sitemaps, IndexNow and Copilot grounding.
- [Bing: URL submission](https://www.bing.com/webmasters/help/url-submission-62f2860b) — IndexNow recommendation and submission options.
- [IndexNow documentation](https://www.indexnow.org/documentation) — submitting added, updated and deleted URLs to participating search engines.

### Accessibility

- [W3C: Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — accessibility success criteria including contrast, focus, reflow, target size and keyboard access. Use Level AA as the portfolio target.

---

## 17. Final principle

The portfolio must not merely say Davie can build software. It must let someone inspect how he approached a real problem, what he personally built, which decisions he made, what failed, how he corrected it, how he tested the result, and what he learned.

**Evidence first. Clear explanation second. Search and AI discoverability built around both.**
