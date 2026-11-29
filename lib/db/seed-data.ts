export interface SeedJob {
  title: string
  slug: string
  type: "Full-Time" | "Internship" | "Part-Time" | "Contract"
  track: string
  department: string
  location: string
  stipendOrSalary: string
  duration?: string
  focus: string
  description: string
  responsibilities: string[]
  requirements: string[]
  status: "active" | "closed"
  featured: boolean
}

export const INITIAL_JOBS: SeedJob[] = [
  // ==========================================
  // 1. UI/UX Designer Intern (Unpaid Mentorship)
  // ==========================================
  {
    title: "UI/UX Designer Intern",
    slug: "ui-ux-designer-intern",
    type: "Internship",
    track: "Track A: Design Systems & Product Experience",
    department: "Product Design",
    location: "Remote",
    stipendOrSalary: "Unpaid (Structured Learning, Mentorship & Verified Internship Certificate)",
    duration: "3 Months",
    focus: "Figma, Design Systems, Wireframing, User Flow Architecture, Responsive Prototyping",
    description:
      "Design enterprise-grade, clean user interfaces and workflows for web platforms and software tools. Selected interns work with design tokens, component libraries, typography scale, and responsive UI specs. This is an unpaid educational & practical mentorship internship track with mentor guidance and verified certificate.",
    responsibilities: [
      "Craft high-fidelity wireframes, interactive component prototypes, and user flows in Figma",
      "Develop and maintain cohesive design systems following modern typographic and spatial rules",
      "Collaborate closely with frontend engineers to ensure pixel-perfect CSS/Tailwind implementation",
      "Conduct usability teardowns and improve user onboarding navigation across products",
    ],
    requirements: [
      "Proficiency in Figma (auto-layout, components, variants, design tokens)",
      "Understanding of visual hierarchy, contrast accessibility (WCAG), and responsive layouts",
      "A portfolio or case study showcasing web or mobile UI design thinking",
      "Curiosity to learn real-world design-to-code engineering handoff",
    ],
    status: "active",
    featured: true,
  },

  // ==========================================
  // 2. Frontend Developer Intern (Unpaid Mentorship)
  // ==========================================
  {
    title: "Frontend Developer Intern",
    slug: "frontend-developer-intern",
    type: "Internship",
    track: "Track A: Client Architecture & State Management",
    department: "Frontend Engineering",
    location: "Remote",
    stipendOrSalary: "Unpaid (Hands-on Codebase Mentorship & Verified Internship Certificate)",
    duration: "3 to 6 Months",
    focus: "React, Redux Toolkit, React Query (TanStack), HTML5, CSS3, JavaScript (ES6+), TypeScript",
    description:
      "Build dynamic, reactive user interfaces with robust server state caching and client state stores. Interns gain hands-on experience integrating REST APIs, writing strict TypeScript types, and implementing automated UI tests. This is an unpaid practical learning and mentorship internship track with a verified completion certificate.",
    responsibilities: [
      "Build modular React components with TypeScript and atomic CSS (Tailwind)",
      "Manage server-cache synchronization using React Query (TanStack Query) and optimistic UI updates",
      "Structure global client state using Redux Toolkit with slice selectors and thunk middleware",
      "Submit clean Git pull requests and incorporate senior engineer code review suggestions",
    ],
    requirements: [
      "Strong foundational skills in HTML5, CSS3, JavaScript (async/await, closures, DOM) and TypeScript",
      "Hands-on practice building React applications and managing state with Redux or Context",
      "Familiarity with consuming REST APIs using fetch / Axios and React Query",
      "Basic understanding of Git workflows (branching, PRs, resolving merge conflicts)",
    ],
    status: "active",
    featured: true,
  },

  // ==========================================
  // 3. Next.js Developer Intern (Unpaid Mentorship)
  // ==========================================
  {
    title: "Next.js Developer Intern",
    slug: "nextjs-developer-intern",
    type: "Internship",
    track: "Track A: Modern Server-Driven Web Platforms",
    department: "Web Platform Engineering",
    location: "Remote",
    stipendOrSalary: "Unpaid (Production Mentorship Track & Verified Internship Certificate)",
    duration: "3 to 6 Months",
    focus: "Next.js 15/16 App Router, React 19, Server Components (RSC), Server Actions, Tailwind CSS, TypeScript",
    description:
      "Deep dive into the latest Next.js App Router architecture, React Server Components, streaming SSR, edge middleware, and zero-bundle-size server actions. Interns ship real production web pages with high Core Web Vitals. This is an unpaid practical mentorship track with direct codebase reviews and verified certificate.",
    responsibilities: [
      "Develop performant server-rendered pages and interactive client boundaries using Next.js App Router",
      "Implement server actions, form state mutations, and route interceptors with strict typing",
      "Optimize images, font loading, metadata schemas, and Core Web Vitals (LCP, CLS, INP)",
      "Deploy and manage preview branch builds with CI/CD automation",
    ],
    requirements: [
      "Good comprehension of modern React (hooks, component lifecycle, JSX)",
      "Familiarity with Next.js concepts (App Router, page/layout/loading hierarchy, API routes)",
      "Knowledge of TypeScript and Tailwind CSS utility styling",
      "Enthusiasm for performance optimization and modern web standards",
    ],
    status: "active",
    featured: true,
  },

  // ==========================================
  // 4. MERN Stack Developer Intern (Unpaid Mentorship)
  // ==========================================
  {
    title: "MERN Stack Developer Intern",
    slug: "mern-stack-developer-intern",
    type: "Internship",
    track: "Track B: Practical System Construction",
    department: "Full-Stack Engineering",
    location: "Remote",
    stipendOrSalary: "Unpaid (Structured Practical Track & Verified Internship Certificate)",
    duration: "3 Months",
    focus: "MongoDB (Mongoose), Express.js, React, Node.js, JWT Authentication, REST APIs",
    description:
      "Build end-to-end full-stack web platforms using MongoDB document schemas, Express.js middleware, Node.js runtime, and React user interfaces. Learn secure JWT session authorization, CRUD APIs, and database indexing. This is an unpaid practical learning and mentorship track with a verified completion certificate.",
    responsibilities: [
      "Design NoSQL document schemas, validation rules, and aggregation pipelines using Mongoose",
      "Build secure RESTful endpoints in Express with JWT authentication and role-based access control",
      "Connect React client applications to Node/Express backends with error handling and toast alerts",
      "Deploy Node.js services and MongoDB Atlas clusters in production-ready environments",
    ],
    requirements: [
      "Foundational understanding of JavaScript across frontend and Node.js environments",
      "Basic experience modeling data in MongoDB with Mongoose and writing Express routes",
      "Familiarity with React components, props, state, and HTTP client integration",
      "Commitment to disciplined engineering standards, code hygiene, and timely sprint check-ins",
    ],
    status: "active",
    featured: true,
  },

  // ==========================================
  // 5. Full-Stack Developer Intern (Unpaid Mentorship)
  // ==========================================
  {
    title: "Full-Stack Developer Intern",
    slug: "full-stack-developer-intern",
    type: "Internship",
    track: "Track B: End-to-End Enterprise Engineering",
    department: "Software Engineering",
    location: "Remote",
    stipendOrSalary: "Unpaid (Direct Mentorship Track & Verified Internship Certificate)",
    duration: "3 to 6 Months",
    focus: "TypeScript, React, Next.js, Node.js, PostgreSQL / MongoDB, Prisma / Drizzle, REST / GraphQL",
    description:
      "Bridge frontend interfaces with robust backend database layers. Interns implement transactional workflows, relational schema modeling, client-server validation, and third-party API integrations under senior engineer mentorship. This is an unpaid practical learning track with a verified completion certificate.",
    responsibilities: [
      "Develop end-to-end features spanning React frontend forms to database queries",
      "Model relational tables, foreign keys, and indexes in PostgreSQL / SQLite or MongoDB",
      "Implement server-side authentication, session security, and data validation (Zod)",
      "Participate in technical sprint planning and system architecture design discussions",
    ],
    requirements: [
      "Hands-on experience building projects with React and Node.js",
      "Familiarity with SQL or NoSQL database concepts and REST API architecture",
      "Working knowledge of TypeScript or strong desire to adopt strict typing",
      "Problem-solving orientation and eager attitude to learn production craftsmanship",
    ],
    status: "active",
    featured: true,
  },

  // ==========================================
  // 6. Full-Stack Software Engineer (Full-Time)
  // ==========================================
  {
    title: "Full-Stack Software Engineer",
    slug: "full-stack-software-engineer",
    type: "Full-Time",
    track: "Core Engineering",
    department: "Software Engineering",
    location: "Indore / Hybrid / Remote",
    stipendOrSalary: "Competitive Engineering Package",
    duration: "Permanent",
    focus: "TypeScript, Next.js, React, Node.js, PostgreSQL, Docker",
    description:
      "Engineers who take pride in writing modular, well-tested code, modeling clean relational schemas, and delivering intuitive, high-velocity user interfaces for enterprise systems.",
    responsibilities: [
      "Lead feature architecture from technical requirement gathering to production deployment",
      "Build resilient offline-first desktop and web applications with seamless cloud sync",
      "Mentor junior engineers and interns through constructive code reviews",
      "Collaborate directly with client stakeholders on milestone deliverables",
    ],
    requirements: [
      "2+ years of production experience building software with TypeScript, React, and Node.js",
      "Proven track record with SQL database design, query optimization, and transaction isolation",
      "Deep understanding of web performance, Core Web Vitals, and accessibility",
    ],
    status: "active",
    featured: true,
  },

  // ==========================================
  // 7. Backend & Systems Engineer (Full-Time)
  // ==========================================
  {
    title: "Backend & Systems Engineer",
    slug: "backend-systems-engineer",
    type: "Full-Time",
    track: "Infrastructure & Platform",
    department: "Systems Engineering",
    location: "Remote / Hybrid",
    stipendOrSalary: "Competitive Engineering Package",
    duration: "Permanent",
    focus: "Node.js, Go/Python, Docker, SQL optimization, Redis, AWS/GCP",
    description:
      "Specialists focused on high-throughput API design, distributed architecture resilience, cloud deployment pipelines, and transactional database integrity.",
    responsibilities: [
      "Design high-throughput, low-latency microservices and modular monolith backends",
      "Implement multi-tenant database isolation, caching layers (Redis), and event streaming",
      "Manage containerized deployments using Docker, Kubernetes, and automated CI/CD",
      "Ensure 99.99% system availability, disaster recovery, and automated failover protocols",
    ],
    requirements: [
      "Solid experience with Node.js, Python, or Go in production environments",
      "Deep understanding of distributed systems, ACID transactions, and consensus",
      "Experience with Docker, Linux system administration, and cloud infrastructure",
    ],
    status: "active",
    featured: false,
  },
]
