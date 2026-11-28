export interface ServiceItem {
  id: string
  title: string
  tagline: string
  description: string
  longDescription: string
  businessImpact: string[]
  capabilities: string[]
  technologies: string[]
  image: string
  href: string
}

export interface MethodologyStage {
  step: string
  title: string
  subtitle: string
  description: string
  activities: string[]
  deliverables: string[]
}

export interface IndustryItem {
  id: string
  title: string
  summary: string
  challenges: string[]
  solutions: string[]
  outcomes: string[]
  image: string
  relatedProjectIds: string[]
}

export interface ProjectItem {
  id: string
  title: string
  category: string
  clientContext: string
  summary: string
  challenge: string
  solution: string
  features: string[]
  technologies: string[]
  verifiedOutcomes: string[]
  image: string
  href: string
  liveBadge?: string
  slugUrl?: string
  metrics?: { label: string; value: string; change?: string }[]
  architectureHighlights?: string[]
}

export interface InsightItem {
  id: string
  title: string
  category: string
  readTime: string
  publishedDate: string
  summary: string
  content: {
    intro: string
    sections: { heading: string; body: string }[]
    conclusion: string
  }
  author: {
    name: string
    role: string
  }
  image: string
  href: string
}

export const SERVICES: ServiceItem[] = [
  {
    id: "enterprise-software",
    title: "Enterprise Software Development",
    tagline: "Mission-critical architectures designed for operational resilience.",
    description: "Custom business applications, enterprise systems, and workflow automation.",
    longDescription:
      "We design and build bespoke software applications engineered to handle complex business logic, large data volumes, and high-concurrency enterprise workflows. Our focus is long-term stability, maintainable architecture, and tight integration with existing enterprise ecosystems.",
    businessImpact: [
      "Streamlined multi-department workflows and reduced human error",
      "Scalable infrastructure capable of supporting expanding enterprise operations",
      "High data integrity and comprehensive audit trails",
    ],
    capabilities: [
      "Custom ERP & CRM System Development",
      "Core Business Logic & Workflow Engines",
      "Legacy System Refactoring & Modernization",
      "Enterprise Service Bus & API Gateways",
    ],
    technologies: ["TypeScript", "Node.js", "Next.js", "Python", "PostgreSQL", "Docker", "Redis"],
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
    href: "/what-we-do#enterprise-software",
  },
  {
    id: "digital-product-engineering",
    title: "Digital Product Engineering",
    tagline: "Bridging product strategy, user intuition, and rigorous software engineering.",
    description: "Product strategy, architecture, design, development, and continuous improvement.",
    longDescription:
      "From initial discovery through iterative release cycles, we engineer digital products that balance user-centered design with rigorous architectural discipline. We construct platforms that adapt to evolving market conditions while maintaining exceptional code quality.",
    businessImpact: [
      "Accelerated time-to-market for validated feature sets",
      "Measurable improvements in daily user engagement and operational velocity",
      "Modular components that simplify future feature expansion",
    ],
    capabilities: [
      "Product Discovery & Technical Feasibility",
      "Domain-Driven System Architecture",
      "Interactive UI/UX & Design Systems",
      "Iterative Engineering & Continuous Delivery",
    ],
    technologies: ["React", "Next.js", "Tailwind CSS", "GraphQL", "REST APIs", "Jest", "Cypress"],
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    href: "/what-we-do#digital-product-engineering",
  },
  {
    id: "web-app-development",
    title: "Web & Application Development",
    tagline: "Responsive, accessible, and high-performance digital platforms.",
    description: "Scalable web platforms, modern applications, and customer-facing digital experiences.",
    longDescription:
      "We build robust web and multi-device applications optimized for speed, search visibility, accessibility, and intuitive interaction. Every platform is designed to provide seamless experiences across heterogeneous user devices and varying network conditions.",
    businessImpact: [
      "Sub-second load times and high Core Web Vitals performance",
      "Accessible digital interfaces adhering to WCAG standards",
      "Omnichannel consistency across desktop, tablet, and mobile environments",
    ],
    capabilities: [
      "Progressive Web Applications (PWA)",
      "High-Traffic Portal & Content Platforms",
      "Secure Customer Self-Service Portals",
      "Front-End Performance Optimization",
    ],
    technologies: ["TypeScript", "Next.js", "React", "Tailwind CSS", "WebSockets", "Vercel"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    href: "/what-we-do#web-app-development",
  },
  {
    id: "cloud-backend-engineering",
    title: "Cloud & Backend Engineering",
    tagline: "Resilient infrastructure, distributed databases, and high-throughput APIs.",
    description: "API architecture, database engineering, cloud infrastructure, and integrations.",
    longDescription:
      "Our backend engineering team develops distributed backends and serverless architectures engineered for 99.9% uptime, data consistency, and effortless horizontal scalability. We configure automated deployment pipelines that give engineering teams confidence.",
    businessImpact: [
      "Predictable infrastructure spend through optimized cloud resource allocation",
      "Fault-tolerant microservices that isolate points of failure",
      "Automated CI/CD workflows reducing deployment cycle overhead",
    ],
    capabilities: [
      "Microservices & Distributed Systems",
      "Relational & Document Database Schema Design",
      "Cloud Infrastructure as Code (IaC)",
      "Automated CI/CD Pipeline Implementation",
    ],
    technologies: ["PostgreSQL", "Node.js", "Go", "Docker", "AWS / GCP", "Terraform", "Redis"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    href: "/what-we-do#cloud-backend-engineering",
  },
  {
    id: "business-process-automation",
    title: "Business Process Automation",
    tagline: "Connecting disparate tools into unified, automated operational pipelines.",
    description: "Workflow optimization, system integration, and operational efficiency.",
    longDescription:
      "We replace manual spreadsheets, disconnected third-party tools, and repetitive administrative hurdles with intelligent automated workflows. By integrating core line-of-business software, we help organizations accelerate routine operations and lower operating costs.",
    businessImpact: [
      "Elimination of double data entry across administrative tools",
      "Real-time visibility into operational bottlenecks and order lifecycles",
      "Significant reduction in manual processing cycle times",
    ],
    capabilities: [
      "Third-Party API & SaaS Integration",
      "Automated Inventory & Invoicing Pipelines",
      "Data Synchronization & ETL Workflows",
      "Operational Dashboards & Audit Logging",
    ],
    technologies: ["Node.js", "Python", "REST/GraphQL", "PostgreSQL", "BullMQ", "Event Streams"],
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
    href: "/what-we-do#business-process-automation",
  },
  {
    id: "technology-consulting",
    title: "Technology Consulting",
    tagline: "Unbiased technical advisory for architecture, modernization, and strategic investments.",
    description: "Architecture planning, technical guidance, modernization, and engineering strategy.",
    longDescription:
      "We advise enterprise executives and technical stakeholders on technology investments, code audits, architecture assessments, and modernization roadmaps. We ensure technology strategies strictly serve core business goals rather than fleeting industry trends.",
    businessImpact: [
      "De-risked technology roadmaps with clear cost-benefit horizons",
      "Pragmatic cloud migration and legacy refactoring blueprints",
      "Independent technical audits identifying architectural vulnerabilities",
    ],
    capabilities: [
      "Technical Due Diligence & Architecture Audits",
      "Cloud Migration & Modernization Roadmaps",
      "Engineering Culture & Best Practice Setup",
      "Security & Data Compliance Planning",
    ],
    technologies: ["Enterprise Architecture", "Security Auditing", "Cloud Advisory", "System Modeling"],
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
    href: "/what-we-do#technology-consulting",
  },
]

export const METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    step: "01",
    title: "Discovery & Business Understanding",
    subtitle: "Grounding technical choices in commercial reality",
    description:
      "We begin every engagement by conducting focused stakeholder interviews, mapping operational workflows, and identifying underlying business bottlenecks before writing a single line of code.",
    activities: [
      "Stakeholder alignment and business objective definition",
      "User persona mapping and workflow discovery",
      "Existing technical debt and infrastructure review",
      "Project scope boundary definition",
    ],
    deliverables: ["Product Discovery Brief", "Technical Feasibility Matrix", "Core Milestone Roadmap"],
  },
  {
    step: "02",
    title: "Strategy & Technical Planning",
    subtitle: "Setting clear architectural parameters and milestones",
    description:
      "We formulate technical blueprints that evaluate trade-offs between build vs. buy, database schemas, latency requirements, and infrastructure costs.",
    activities: [
      "Non-functional requirement (NFR) specification",
      "Technology stack evaluation and selection",
      "Release planning and sprint cadence setup",
      "Risk assessment and mitigation planning",
    ],
    deliverables: ["Technical Architecture Specification", "Sprint Delivery Plan", "Risk Register"],
  },
  {
    step: "03",
    title: "Architecture & Systems Design",
    subtitle: "Engineering dependable, decoupled software models",
    description:
      "We model domain boundaries, database relationships, data flow diagrams, and API contracts to ensure system stability under scale.",
    activities: [
      "Domain entity modeling and database schema design",
      "API contract definition (OpenAPI / GraphQL schema)",
      "Security threat modeling and authentication architecture",
      "State management and caching design",
    ],
    deliverables: ["Entity Relationship Diagram (ERD)", "API Contract Specifications", "Security Architecture Protocol"],
  },
  {
    step: "04",
    title: "UI/UX & Product Design",
    subtitle: "Clear, task-focused interfaces built for productivity",
    description:
      "We craft intuitive user journeys, wireframes, and design systems that prioritize utility, clarity, and rapid task completion over unnecessary visual noise.",
    activities: [
      "Low-fidelity wireframing and user flow diagrams",
      "Component design system and typography tokens",
      "Interactive click-through prototyping",
      "Accessibility review against WCAG guidelines",
    ],
    deliverables: ["Figma Design System", "Component Library Specification", "Usability Audit Report"],
  },
  {
    step: "05",
    title: "Engineering & Agile Development",
    subtitle: "Clean, testable code with continuous peer review",
    description:
      "Our engineering team writes clean, modular TypeScript and modern backend code within disciplined Git workflows, short sprint cycles, and daily progress transparency.",
    activities: [
      "Strict typing and domain-driven component development",
      "Pull request reviews focusing on performance and security",
      "Weekly sprint demo reviews with client stakeholders",
      "Continuous integration pipeline enforcement",
    ],
    deliverables: ["Clean Git Repository", "Sprint Increment Releases", "Automated Test Suites"],
  },
  {
    step: "06",
    title: "Rigorous Testing & QA",
    subtitle: "Verifying stability across real-world operational scenarios",
    description:
      "We enforce multi-tier testing: unit tests for business logic, integration tests for API endpoints, end-to-end tests for critical user journeys, and load validation.",
    activities: [
      "Unit and integration test suite execution",
      "End-to-end browser regression testing",
      "Cross-browser and mobile device verification",
      "Data validation under edge conditions",
    ],
    deliverables: ["Test Coverage Reports", "Defect Resolution Log", "Performance Benchmark Report"],
  },
  {
    step: "07",
    title: "Production Deployment & Delivery",
    subtitle: "Zero-downtime rollouts and infrastructure provisioning",
    description:
      "We orchestrate production deployments using automated CI/CD pipelines, containerized environments, database migration scripts, and live monitoring dashboards.",
    activities: [
      "Staging environment rehearsal and dry-run migrations",
      "Automated zero-downtime production release",
      "DNS, SSL, and CDN configuration",
      "Live error tracking and telemetry setup",
    ],
    deliverables: ["Production Release Checklist", "Infrastructure Runbook", "Monitoring & Alerting Setup"],
  },
  {
    step: "08",
    title: "Continuous Improvement & Support",
    subtitle: "Proactive maintenance and evolutionary engineering",
    description:
      "Software must evolve as business operations scale. We provide ongoing support, monitoring, security patch management, and iterative feature development.",
    activities: [
      "Proactive error and performance telemetry review",
      "Security patches and dependency updates",
      "Database index tuning and query optimization",
      "Iterative roadmap feature planning",
    ],
    deliverables: ["Monthly SLA Uptime Reports", "Quarterly Architecture Health Reviews", "Continuous Backlog Delivery"],
  },
]

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "retail-commerce",
    title: "Retail & Commerce",
    summary: "High-speed point of sale, catalog management, and unified transaction platforms.",
    challenges: [
      "Fragmented inventory records across physical counters and digital channels",
      "Slow checkout speeds during peak hours causing operational bottlenecks",
      "Manual data consolidation between billing terminals and accounting books",
    ],
    solutions: [
      "Real-time point-of-sale software with offline-first billing capabilities",
      "Centralized inventory engines with automated low-stock notifications",
      "Direct accounting system synchronization and automated daily sales audits",
    ],
    outcomes: [
      "Accelerated customer checkout times at physical billing desks",
      "Elimination of stock-out discrepancies and billing anomalies",
    ],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    relatedProjectIds: ["billing-application", "raman-green"],
  },
  {
    id: "education-learning",
    title: "Education & Learning",
    summary: "Digital resource access, seat reservation systems, and institutional administration.",
    challenges: [
      "Manual register management and overcrowding in quiet study facilities",
      "Inefficient seat allocation and lack of visibility into student attendance",
      "Paper-based fee collection and delayed notification delivery to students",
    ],
    solutions: [
      "Cloud-based seat allocation and time-slot reservation software",
      "Automated SMS/WhatsApp attendance alerts and fee due reminders",
      "Institutional analytics tracking resource utilization across academic cycles",
    ],
    outcomes: [
      "Organized seat allocation eliminating daily facility disputes",
      "Transparent fee reconciliation with automated digital receipts",
    ],
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    relatedProjectIds: ["library-sms"],
  },
  {
    id: "agriculture-food",
    title: "Agriculture & Food Systems",
    summary: "Traceable supply chains, producer-to-consumer commerce, and inventory transparency.",
    challenges: [
      "Multiple intermediaries eroding margins for genuine organic producers",
      "Lack of product freshness transparency and origin traceability for consumers",
      "Perishable produce inventory waste due to uncoordinated dispatch schedules",
    ],
    solutions: [
      "Direct-to-consumer digital commerce platforms with harvest date visibility",
      "Automated order dispatch and logistics coordination for local farming hubs",
      "Transparent crop pricing and batch documentation modules",
    ],
    outcomes: [
      "Direct commercial channels connecting farming collectives with conscious consumers",
      "Reduced transit delays preserving natural shelf life",
    ],
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80",
    relatedProjectIds: ["raman-green"],
  },
  {
    id: "business-professional-services",
    title: "Business & Professional Services",
    summary: "Workflow management, client billing, documentation, and operational reporting.",
    challenges: [
      "Disorganized client communications scattered across multiple messaging apps",
      "Inconsistent invoicing workflows causing cash-flow friction",
      "Lack of real-time visibility into project delivery milestones",
    ],
    solutions: [
      "Unified client portal with role-based permissions and secure document sharing",
      "Automated time-tracking and recurring milestone invoice generation",
      "Executive reporting dashboards showing resource allocation and cash flow",
    ],
    outcomes: [
      "Shortened invoice payment cycles through automated payment links",
      "Consolidated audit records for regulatory and accounting requirements",
    ],
    image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80",
    relatedProjectIds: ["billing-application"],
  },
  {
    id: "community-public-platforms",
    title: "Community & Public Platforms",
    summary: "Regional cultural archives, public information access, and civic engagement.",
    challenges: [
      "Loss of regional cultural literature, dialect preservation, and historical records",
      "Scattered community announcements lacking a verified, authoritative source",
      "Low digital participation among regional audiences due to complex interfaces",
    ],
    solutions: [
      "Bilingual digital portals tailored for regional dialects and simple mobile browsing",
      "Curated digital archive for regional literature, folklore, and heritage landmarks",
      "Community event calendar and verified public announcement bulletins",
    ],
    outcomes: [
      "Accessible digital home celebrating regional heritage and grassroots community life",
      "Broad mobile adoption across both urban and rural community members",
    ],
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80",
    relatedProjectIds: ["mharo-nimar"],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: "billing-application",
    title: "OmniRetail™ POS & Inventory Core",
    category: "Enterprise Systems & Point of Sale",
    clientContext: "Multi-counter retail commercial store and wholesale enterprise",
    summary: "High-velocity retail billing, point-of-sale, and automated stock management system.",
    liveBadge: "Production Deployed",
    slugUrl: "pos.wolvexis.internal",
    metrics: [
      { label: "Checkout Latency", value: "< 250ms", change: "92% faster than legacy" },
      { label: "Inventory Sync", value: "Real-time", change: "Zero stock drift" },
      { label: "Billing Reliability", value: "99.99%", change: "Offline-first sync" },
    ],
    architectureHighlights: [
      "Offline-first SQLite local cache with automated PostgreSQL cloud reconciliation",
      "Thermal ESC/POS hardware driver integration and continuous barcode stream",
      "Statutory multi-tier GST/tax calculation engine with automated ledger journaling",
    ],
    challenge:
      "The business experienced severe billing delays at retail counters during rush hours, inventory stock discrepancies caused by manual ledger entries, and difficulties generating timely tax-compliant invoices across multiple counters.",
    solution:
      "We engineered a high-velocity desktop-and-web billing application featuring barcode scanner integration, rapid keyboard-only shortcuts, automated tax computation, and live stock deduction.",
    features: [
      "High-speed POS interface optimized for complete keyboard-driven checkout",
      "Barcode scanning integration and thermal receipt printer support",
      "Automated tax computation (GST/VAT compliant) with multi-rate support",
      "Real-time inventory deduction with low-stock alerts and purchase order generation",
      "Daily cashier reconciliation reports and audit logs for store managers",
    ],
    technologies: ["React 19", "TypeScript", "Node.js", "Electron", "PostgreSQL", "Tailwind CSS"],
    verifiedOutcomes: [
      "Reduced counter billing checkout time significantly through keyboard navigation",
      "Eliminated tax calculation discrepancies with automated compliant invoices",
      "Synchronized inventory updates in real time to prevent unauthorized stock variance",
    ],
    image: "https://images.unsplash.com/photo-1556742049-0a67e557224f?auto=format&fit=crop&w=1200&q=80",
    href: "/projects/billing-application",
  },
  {
    id: "library-sms",
    title: "AeroLib™ Facility Suite",
    category: "Education & Facilities Automation",
    clientContext: "High-capacity educational study center and reading hall facility",
    summary: "Digital facility management, interactive seat layout, and multi-shift allocation platform.",
    liveBadge: "Active Campus Service",
    slugUrl: "aerolib.wolvexis.internal",
    metrics: [
      { label: "Seat Dispute Rate", value: "0%", change: "Replaced paper registers" },
      { label: "Shift Efficiency", value: "3 Shifts/Day", change: "Tripled hall utilization" },
      { label: "Renewal Alerts", value: "Automated SMS", change: "40% drop in overdue fees" },
    ],
    architectureHighlights: [
      "Interactive SVG floor grid with WebSocket real-time occupancy synchronization",
      "Transactional SMS dispatch queue with dynamic template parsing and fallback",
      "Multi-tenant membership role authorization with fine-grained facility rules",
    ],
    challenge:
      "The study facility struggled with manual seat assignment registers, frequent double-booking during peak competitive exam seasons, paper-based fee tracking, and delayed communications regarding seat expirations and renewal reminders.",
    solution:
      "We engineered a specialized cloud-based facility management application that provides an interactive visual floor-map seat allocation interface, automated subscription renewal tracking, and instant SMS-based status notifications for members and administrators.",
    features: [
      "Interactive visual floor grid for real-time seat status (Vacant, Occupied, Reserved)",
      "Student registration and multi-month subscription plan management",
      "Automated SMS alerts for seat allocation, renewal dates, and payment receipts",
      "Daily shift scheduling (Morning, Afternoon, Full-day access management)",
      "Financial ledger summarizing daily collections, outstanding dues, and renewals",
    ],
    technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Tailwind CSS", "SMS Gateway"],
    verifiedOutcomes: [
      "Eliminated physical seat disputes through a transparent digital layout system",
      "Replaced paper registers with real-time digital member profiles",
      "Automated monthly renewal notifications reducing delayed membership payments",
    ],
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80",
    href: "/projects/library-sms",
  },
  {
    id: "raman-green",
    title: "AgriDirect™ Commerce Platform",
    category: "Organic Agriculture & Direct E-Commerce",
    clientContext: "Sustainable agriculture venture focused on natural produce and farm products",
    summary: "Organic agriculture supply chain and direct-to-consumer e-commerce platform.",
    liveBadge: "Direct Commerce Live",
    slugUrl: "agridirect.wolvexis.internal",
    metrics: [
      { label: "Direct-to-Consumer", value: "100%", change: "Zero marketplace middleman" },
      { label: "Mobile Checkout", value: "< 45s", change: "Streamlined UPI flow" },
      { label: "Stock Visibility", value: "Batch-Level", change: "Harvest-date traceability" },
    ],
    architectureHighlights: [
      "Next.js App Router with server-rendered product catalog and edge image caching",
      "Webhook-driven UPI and card payment reconciliation with automated dispatch queue",
      "Granular produce batch management with harvest origin stamps and organic audit data",
    ],
    challenge:
      "The agricultural producer needed an accessible digital store to connect natural farming yields directly with health-conscious urban households, requiring clear batch traceability, seasonal inventory controls, and simple order fulfillment.",
    solution:
      "We engineered a clean, modern digital commerce web platform emphasizing agricultural authenticity, clear ingredient sourcing, seasonal availability indicators, and an efficient checkout workflow.",
    features: [
      "Curated product catalog showcasing organic grains, cold-pressed oils, and farm staples",
      "Batch provenance transparency highlighting harvesting practices and origin",
      "Responsive cart and checkout flow optimized for mobile browsers",
      "Back-office admin panel for stock updates, seasonal listings, and order tracking",
      "Direct customer notification on order dispatch and estimated arrival",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "UPI / Gateway"],
    verifiedOutcomes: [
      "Established an independent direct sales channel reducing third-party marketplace commissions",
      "Delivered a lightweight mobile shopping experience with fast page transitions",
      "Provided an intuitive administrative tool for seasonal produce updates without engineering intervention",
    ],
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80",
    href: "/projects/raman-green",
  },
  {
    id: "mharo-nimar",
    title: "HeritageConnect™ Digital Archive",
    category: "Culture & Regional Publishing Platform",
    clientContext: "Regional cultural documentation initiative and community archive",
    summary: "Cultural and community-focused digital archive and publishing platform.",
    liveBadge: "Community Archive",
    slugUrl: "heritage.wolvexis.internal",
    metrics: [
      { label: "Page Load Speed", value: "< 600ms", change: "Optimized for 3G cellular" },
      { label: "Community Articles", value: "Curated", change: "Bilingual regional reach" },
      { label: "Lighthouse Score", value: "98/100", change: "High Core Web Vitals" },
    ],
    architectureHighlights: [
      "Static generation (SSG) with incremental cache invalidation for instant edge delivery",
      "Bilingual typography rendering system for regional scripts and Unicode fonts",
      "Structured schema markup for cultural landmarks, folklore, and regional events",
    ],
    challenge:
      "Regional heritage, dialect literature, historical monuments, and grassroots community happenings lacked a cohesive, modern digital archive accessible to both local residents and the global diaspora.",
    solution:
      "We designed and built an editorial community platform featuring bilingual typography, multimedia story archives, cultural guides, and community bulletin boards designed for low-bandwidth mobile devices.",
    features: [
      "Editorial publishing engine with categorized cultural articles, folklore, and travelogues",
      "Bilingual text support optimized for regional reading preferences",
      "Interactive directory of historical landmarks, local fairs, and cultural hubs",
      "Community contribution gateway for local writers and cultural researchers",
      "Optimized static page generation ensuring high performance on 3G/4G cellular connections",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Markdown Engine", "Vercel CDN"],
    verifiedOutcomes: [
      "Created an organized, searchable repository of regional heritage and community articles",
      "Achieved sub-second page loads across regional mobile networks",
      "Enabled community contributors to submit stories with editorial review safeguards",
    ],
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
    href: "/projects/mharo-nimar",
  },
]

export const INSIGHTS: InsightItem[] = [
  {
    id: "building-scalable-business-applications",
    title: "Building Scalable Business Applications: Principles Beyond the Hype",
    category: "Architecture & Systems",
    readTime: "6 min read",
    publishedDate: "October 2026",
    summary:
      "Practical engineering considerations for designing enterprise software that scales cleanly with business growth without accumulating debilitating technical debt.",
    content: {
      intro:
        "In enterprise software development, scalability is often mistakenly treated as a purely infrastructure problem: add more cloud compute, spin up container replicas, and enable autoscaling. However, in practice, the most destructive scaling bottlenecks originate within application architecture, data modeling, and coupling assumptions made during the early stages of engineering.",
      sections: [
        {
          heading: "1. Domain Clarity Precedes Code Scalability",
          body:
            "Before choosing message queues or microservice patterns, engineering teams must deeply model domain boundaries. When software boundaries reflect organizational realities rather than hypothetical futures, modules can evolve independently. Tight coupling at the database schema level is often the single greatest impediment to scaling a growing business application.",
        },
        {
          heading: "2. The Cost of Premature Distributed Complexity",
          body:
            "A well-structured modular monolith running against a properly indexed relational database frequently outperforms an over-engineered microservice mesh for mid-size enterprise workloads. Distributed systems introduce network latency, distributed transaction overhead, and complex telemetry requirements that can drain engineering velocity.",
        },
        {
          heading: "3. Pragmatic Data Architecture and Indexing",
          body:
            "Most database performance degradations stem from inefficient query patterns, lack of composite indices, or unconstrained N+1 queries. Regular query profiling, read/write splitting where appropriate, and selective caching allow business systems to comfortably support millions of transactions on modest compute footprints.",
        },
      ],
      conclusion:
        "True software resilience is not measured by the novelty of its tech stack, but by how reliably it enables the business to operate under stress without continuous architectural emergencies.",
    },
    author: {
      name: "Engineering Architecture Team",
      role: "Wolvexis Technologies",
    },
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    href: "/insights/building-scalable-business-applications",
  },
  {
    id: "why-software-architecture-matters",
    title: "Why Software Architecture Matters in Growing Organizations",
    category: "Engineering Strategy",
    readTime: "5 min read",
    publishedDate: "September 2026",
    summary:
      "How deliberate architectural choices directly influence operational agility, maintenance overhead, and long-term technology expenditure.",
    content: {
      intro:
        "Every software system possesses an architecture — whether it was deliberately designed or accidentally accrued. In early-stage development, speed often takes precedence over architectural hygiene. But as an organization grows, the cost of architectural shortcuts compounds rapidly in the form of delayed product releases, brittle bug fixes, and developer burnout.",
      sections: [
        {
          heading: "1. Architecture as an Enabler of Organizational Speed",
          body:
            "When boundaries between system components are distinct and well-documented, multiple engineering teams can build, test, and deploy features concurrently without stepping on each other's code. Architecture is not an academic exercise; it is an organizational coordination mechanism.",
        },
        {
          heading: "2. Mitigating the Compounding Interest of Technical Debt",
          body:
            "Technical debt is a valid tool when taken deliberately with a defined repayment strategy. However, unmonitored architectural drift leads to codebases where small business logic changes produce unintended side effects across unrelated modules. Consistent interface design and automated integration tests act as insurance against degradation.",
        },
        {
          heading: "3. Designing for Maintainability and Auditing",
          body:
            "Enterprise systems must account for operational auditing, security compliance, and disaster recovery from day one. Structuring event logs, user permission matrices, and transactional boundaries intentionally ensures that when regulations or scale demand scrutiny, the foundation is already rock-solid.",
        },
      ],
      conclusion:
        "Investing in deliberate software architecture is ultimately a financial decision: it protects the organization's development speed from grinding to a halt as the business expands.",
    },
    author: {
      name: "Technology Advisory Practice",
      role: "Wolvexis Technologies",
    },
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    href: "/insights/why-software-architecture-matters",
  },
  {
    id: "modernizing-business-operations",
    title: "Modernizing Business Operations Through Technology: A Pragmatic Blueprint",
    category: "Digital Transformation",
    readTime: "7 min read",
    publishedDate: "August 2026",
    summary:
      "A measured, incremental approach to replacing legacy bottlenecks with modern digital systems without disrupting ongoing enterprise operations.",
    content: {
      intro:
        "The phrase 'digital transformation' has been diluted by enterprise buzzwords, but the core business requirement remains urgent: traditional businesses must modernize their operational workflows to remain competitive, accurate, and responsive to customer expectations.",
      sections: [
        {
          heading: "1. Avoid the 'Big Bang' Rewrite Trap",
          body:
            "Attempting to replace entire legacy core systems in a single monolithic launch carries immense failure rates. The most successful modernizations employ incremental migration patterns (such as the Strangler Fig pattern), peeling off discrete workflows, replacing them with modern services, and validating value at each phase.",
        },
        {
          heading: "2. Automate What Drains Human Energy",
          body:
            "Modernization should start where human fatigue creates errors: manual spreadsheet reconciliation, paper-based approval chains, and duplicate data entry between disconnected software. Automating these high-friction points produces immediate return on investment and wins stakeholder confidence.",
        },
        {
          heading: "3. Ground Change in User Adoption",
          body:
            "Even the most sophisticated software system fails if frontline staff cannot or will not use it. Effective digital engineering prioritizes clean, intuitive user interfaces, fast feedback loops, and comprehensive training so adoption is smooth and organic.",
        },
      ],
      conclusion:
        "Modernization is not an end in itself; it is the systematic removal of operational friction through purposeful, dependable software engineering.",
    },
    author: {
      name: "Enterprise Solutions Practice",
      role: "Wolvexis Technologies",
    },
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
    href: "/insights/modernizing-business-operations",
  },
]

export const CORE_PRINCIPLES = [
  {
    title: "Business-First Thinking",
    description:
      "We begin with commercial reality, operational workflows, and real user constraints before making technical selections.",
  },
  {
    title: "Reliable Engineering Practices",
    description:
      "Strict typing, automated testing, peer reviews, and clean modular codebases ensure systems remain stable for years.",
  },
  {
    title: "Scalable Architecture",
    description:
      "Systems designed to grow gracefully with increasing transactions, users, and organizational complexity without emergency rewrites.",
  },
  {
    title: "Transparent Collaboration",
    description:
      "Direct communication with engineers, transparent sprint backlogs, clear progress demos, and zero corporate posturing.",
  },
  {
    title: "Practical Problem Solving",
    description:
      "We choose proven, maintainable technologies over transient hype cycles, prioritizing durable business value.",
  },
  {
    title: "Long-Term Technical Support",
    description:
      "We stand behind the software we build, providing proactive monitoring, security updates, and continuous evolution.",
  },
]
