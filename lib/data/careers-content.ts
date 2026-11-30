import {
  Palette,
  Code2,
  Globe,
  Database,
  Layers,
  Terminal,
  Cpu,
  type LucideIcon,
} from "lucide-react"

export interface CareerRole {
  title: string
  slug: string
  type: string
  category: "internship" | "fulltime"
  stipendNote?: string
  iconName?: string
  focus: string
  description: string
  overview: string
  responsibilities: string[]
  requirements: string[]
  whatWeOffer: string[]
  highlights?: string[]
}

export const CAREER_ROLES: CareerRole[] = [
  // --- Student Internships ---
  {
    title: "UI/UX Designer Intern",
    slug: "ui-ux-designer-intern",
    type: "Internship (Unpaid Mentorship Track)",
    category: "internship",
    stipendNote: "Unpaid • 3 Months • Mentor Guidance & Verified Certificate",
    iconName: "Palette",
    focus: "Figma, Design Systems, Wireframing, User Flow Architecture, Responsive Prototyping",
    description:
      "Design enterprise-grade, clean user interfaces and workflows for web platforms and software tools. Work directly with design tokens, component libraries, typography scale, and responsive UI specs.",
    overview:
      "As a UI/UX Designer Intern at Wolvexis Technologies, you will craft practical, high-utility product interfaces alongside senior product architects. You will transition from conceptual sketch wireframes to production-grade component kits with design tokens and accessibility guidelines.",
    responsibilities: [
      "Create high-fidelity wireframes, interactive user flows, and click-through prototypes in Figma",
      "Develop and document design systems, component variants, and tokenized styling standards",
      "Conduct user workflow audits to identify layout bottlenecks and cognitive friction points",
      "Collaborate directly with frontend developers to ensure 100% pixel-perfect implementation",
    ],
    requirements: [
      "Demonstrated proficiency in Figma, auto-layout, component variants, and prototyping",
      "Basic understanding of modern web standards, CSS flexbox/grid layout, and responsive breakpoints",
      "Curiosity for design systems, information hierarchy, and clean typography",
      "A portfolio or set of case studies demonstrating wireframes or UI projects",
    ],
    whatWeOffer: [
      "1-on-1 weekly mentorship from senior product and system designers",
      "Experience working on real, production-bound client platforms",
      "Official company-issued, verifiable certificate of internship completion",
      "Letter of recommendation based on performance and code/design deliveries",
    ],
    highlights: [
      "Create responsive Figma wireframes, component prototypes, and user flows",
      "Maintain design tokens and design systems following strict WCAG contrast",
      "Collaborate with frontend engineers for pixel-perfect Tailwind implementation",
    ],
  },
  {
    title: "Frontend Developer Intern",
    slug: "frontend-developer-intern",
    type: "Internship (Unpaid Mentorship Track)",
    category: "internship",
    stipendNote: "Unpaid • 3-6 Months • Real Git Reviews & Verified Certificate",
    iconName: "Code2",
    focus: "React, Redux Toolkit, React Query (TanStack), HTML5, CSS3, JavaScript (ES6+), TypeScript",
    description:
      "Build dynamic, reactive user interfaces with robust server state caching and client state stores. Interns gain hands-on experience integrating REST APIs, writing strict TypeScript types, and implementing automated UI tests.",
    overview:
      "In this track, interns bridge architectural design tokens into clean, performant React web interfaces. You will work on real codebases with zero-tolerance for loose 'any' typing, mastering state caching, component memoization, and modular architecture.",
    responsibilities: [
      "Build modular React components with TypeScript and atomic CSS (Tailwind)",
      "Manage server-cache synchronization and query invalidation using TanStack Query",
      "Structure global client state using Redux Toolkit with slice selectors and typed actions",
      "Participate in regular Git pull request reviews, automated CI checks, and linting pipelines",
    ],
    requirements: [
      "Strong fundamentals in modern JavaScript (ES6+), DOM APIs, and CSS layout",
      "Working knowledge of React hooks, component lifecycles, and state management",
      "Familiarity with TypeScript syntax and Git version control commands",
      "Passion for building responsive, cross-browser compatible layouts",
    ],
    whatWeOffer: [
      "Direct code reviews on GitHub with line-by-line feedback from lead engineers",
      "Exposure to enterprise frontend architecture patterns and clean code standards",
      "Official company-issued completion certificate with unique verification hash",
      "Flexible remote schedule with weekly demonstration checkpoints",
    ],
    highlights: [
      "Build modular React components with TypeScript and atomic CSS (Tailwind)",
      "Manage server-cache synchronization using React Query (TanStack Query)",
      "Structure global client state using Redux Toolkit with slice selectors",
    ],
  },
  {
    title: "Next.js Developer Intern",
    slug: "nextjs-developer-intern",
    type: "Internship (Unpaid Mentorship Track)",
    category: "internship",
    stipendNote: "Unpaid • 3-6 Months • Production Codebase & Verified Certificate",
    iconName: "Globe",
    focus: "Next.js 15/16 App Router, React 19, Server Components (RSC), Server Actions, Tailwind CSS, TypeScript",
    description:
      "Deep dive into the latest Next.js App Router architecture, React Server Components, streaming SSR, edge middleware, and zero-bundle-size server actions. Interns ship real production web pages with high Core Web Vitals.",
    overview:
      "This program immerses interns in next-generation React frameworks. You will understand the subtle boundary between Server Components and Client Components, optimize hydration speeds, implement Server Actions, and configure streaming Suspense boundaries.",
    responsibilities: [
      "Develop server-rendered routes and interactive client boundaries using the App Router",
      "Implement server actions, form state mutations, and route interceptors with strict typing",
      "Optimize images, metadata schemas, font loading, and Core Web Vitals (LCP, CLS, INP)",
      "Structure parallel routes, modal intercepts, and dynamic nested segment layouts",
    ],
    requirements: [
      "Demonstrated familiarity with React and modern Next.js concepts",
      "Understanding of server-side rendering vs client-side rendering fundamentals",
      "Experience with TypeScript and Tailwind CSS utility classes",
      "Eagerness to explore modern React 19 features and streaming architectural patterns",
    ],
    whatWeOffer: [
      "Production deployment experience with Vercel, Node, or cloud containers",
      "Direct guidance on performance auditing, SEO metadata, and Lighthouse 100 scores",
      "Official certificate of completion with digital verification",
      "Peer review sessions on software engineering discipline",
    ],
    highlights: [
      "Develop server-rendered pages and interactive client boundaries using Next.js App Router",
      "Implement server actions, form state mutations, and route interceptors with strict typing",
      "Optimize images, metadata schemas, and Core Web Vitals (LCP, CLS, INP)",
    ],
  },
  {
    title: "MERN Stack Developer Intern",
    slug: "mern-stack-developer-intern",
    type: "Internship (Unpaid Mentorship Track)",
    category: "internship",
    stipendNote: "Unpaid • 3 Months • Architecture Mentorship & Verified Certificate",
    iconName: "Database",
    focus: "MongoDB (Mongoose), Express.js, React, Node.js, JWT Authentication, REST APIs",
    description:
      "Build end-to-end full-stack web platforms using MongoDB document schemas, Express.js middleware, Node.js runtime, and React user interfaces. Learn secure JWT session authorization, CRUD APIs, and database indexing.",
    overview:
      "As a MERN Stack Developer Intern, you will connect client applications to RESTful backend services. You will design MongoDB schemas with validation hooks, protect routes using JSON Web Tokens, and handle real-world asynchronous exceptions.",
    responsibilities: [
      "Design NoSQL document schemas, validation rules, and aggregation pipelines in Mongoose",
      "Build secure RESTful endpoints in Express with JWT authentication and role-based access control",
      "Connect React client applications to Node/Express backends with consistent error handling",
      "Write unit tests and verify payload structures using tools like Postman / ThunderClient",
    ],
    requirements: [
      "Solid knowledge of JavaScript on both browser and Node.js runtime environments",
      "Basic understanding of MongoDB CRUD operations and Express routing middleware",
      "Experience building small full-stack prototypes or academic applications",
      "Commitment to clean architecture and secure coding principles",
    ],
    whatWeOffer: [
      "Hands-on architectural guidance on data modeling and security sanitization",
      "Real-world experience deploying and integrating distributed Node microservices",
      "Verified certificate of completion with official verification credential",
      "Code review sessions highlighting enterprise software design patterns",
    ],
    highlights: [
      "Design NoSQL document schemas, validation rules, and aggregation pipelines",
      "Build secure RESTful endpoints in Express with JWT authentication and RBAC",
      "Connect React client applications to Node/Express backends with error handling",
    ],
  },
  {
    title: "Full-Stack Developer Intern",
    slug: "full-stack-developer-intern",
    type: "Internship (Unpaid Mentorship Track)",
    category: "internship",
    stipendNote: "Unpaid • 3-6 Months • End-to-End System Mentorship & Verified Certificate",
    iconName: "Layers",
    focus: "TypeScript, React, Next.js, Node.js, PostgreSQL / MongoDB, Prisma / Drizzle, REST / GraphQL",
    description:
      "Bridge frontend interfaces with robust backend database layers. Interns implement transactional workflows, relational schema modeling, client-server validation, and third-party API integrations under senior engineer mentorship.",
    overview:
      "This comprehensive track exposes interns to the entire web lifecycle: database schema design, migrations, API routing, server state synchronization, and reactive UI presentation. You will collaborate on multidisciplinary teams solving tangible business problems.",
    responsibilities: [
      "Develop end-to-end features spanning React frontend forms to database queries",
      "Model relational tables, foreign keys, and indexes in PostgreSQL or document collections in MongoDB",
      "Implement server-side authentication, session security, and data validation layers",
      "Maintain strict TypeScript types shared between client and server boundaries",
    ],
    requirements: [
      "Strong foundation in TypeScript, React, and server-side runtime concepts",
      "Familiarity with SQL or NoSQL database queries and ORM tools (Prisma, Mongoose, Drizzle)",
      "Understanding of HTTP lifecycle, status codes, and API security headers",
      "Clear, proactive communication and eagerness to learn from senior engineers",
    ],
    whatWeOffer: [
      "Cross-functional mentorship covering databases, backend APIs, and frontend state",
      "Experience contributing to Git monorepos and enterprise deployment workflows",
      "Official verified completion certificate",
      "Direct recommendation for outstanding interns upon completion",
    ],
    highlights: [
      "Develop end-to-end features spanning React frontend forms to database queries",
      "Model relational tables, foreign keys, and indexes in PostgreSQL / SQLite or MongoDB",
      "Implement server-side authentication, session security, and data validation",
    ],
  },

  // --- Experienced Full-Time Positions ---
  {
    title: "Full-Stack Software Engineer",
    slug: "full-stack-software-engineer",
    type: "Full-Time / Hybrid",
    category: "fulltime",
    iconName: "Terminal",
    focus: "TypeScript, React, Next.js, Node.js, PostgreSQL, Docker",
    description:
      "Engineers who take pride in writing modular, well-tested code, modeling clean relational schemas, and delivering intuitive user interfaces for enterprise systems.",
    overview:
      "As a Full-Stack Software Engineer at Wolvexis Technologies, you will own the end-to-end delivery of client software solutions, from architectural planning to production rollouts. You will design scalable schemas, build secure APIs, and write modular React frontend applications.",
    responsibilities: [
      "Architect and ship production-grade enterprise web applications with high availability",
      "Design normalized relational database schemas and optimize SQL query execution plans",
      "Build modular frontend components adhering to strict design token specifications",
      "Mentor junior engineers and interns through constructive code reviews and architectural discussions",
    ],
    requirements: [
      "2+ years of professional full-stack software development experience",
      "Deep expertise in TypeScript, React, Next.js, Node.js, and relational databases (PostgreSQL)",
      "Strong grasp of software design patterns, ACID transactions, and API security",
      "Demonstrated track record of shipping clean, maintainable production software",
    ],
    whatWeOffer: [
      "Competitive compensation package with growth opportunities",
      "Modern engineering culture: strict typing, automated testing, and minimal meetings",
      "Equipment allowance and flexible hybrid / remote working arrangements",
      "Continuous learning budget for conferences, certifications, and technical books",
    ],
  },
  {
    title: "Backend & Systems Engineer",
    slug: "backend-systems-engineer",
    type: "Full-Time / Remote",
    category: "fulltime",
    iconName: "Cpu",
    focus: "Node.js, Go/Python, Docker, SQL optimization, Redis, Cloud",
    description:
      "Specialists focused on high-throughput API design, distributed architecture resilience, cloud deployment pipelines, and transactional database integrity.",
    overview:
      "As a Backend & Systems Engineer, you are responsible for the speed, security, and uptime of our distributed services. You will design fault-tolerant data pipelines, orchestrate containerized deployments, and ensure zero-downtime database migrations.",
    responsibilities: [
      "Build high-throughput REST and gRPC microservices with strict latency guarantees",
      "Optimize PostgreSQL and Redis caching layers for mission-critical enterprise workloads",
      "Configure CI/CD pipelines, Docker container orchestration, and cloud infrastructure",
      "Design automated disaster recovery, health-checking, and distributed telemetry logging",
    ],
    requirements: [
      "2+ years experience building backend services in Node.js, Go, or Python",
      "Solid command of relational database performance, indexing, and connection pooling",
      "Hands-on experience with Docker, cloud providers (AWS, GCP), and Linux environments",
      "Deep appreciation for system observability, error budgets, and deterministic architecture",
    ],
    whatWeOffer: [
      "Competitive salary with performance bonuses",
      "100% remote working flexibility with asynchronous communication",
      "High degree of architectural autonomy on greenfield and client projects",
      "Supportive team culture dedicated to rigorous engineering craftsmanship",
    ],
  },
]

export const INTERNSHIP_ROLES = CAREER_ROLES.filter((r) => r.category === "internship")
export const FULLTIME_ROLES = CAREER_ROLES.filter((r) => r.category === "fulltime")

export function getRoleBySlug(slug: string): CareerRole | undefined {
  return CAREER_ROLES.find((r) => r.slug === slug)
}
