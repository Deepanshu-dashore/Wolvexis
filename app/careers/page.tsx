import type { Metadata } from "next"
import Link from "next/link"
import {
  CheckCircle2,
  GraduationCap,
  Briefcase,
  Code2,
  Users,
  ArrowUpRight,
  Terminal,
  Sparkles,
  ShieldCheck,
  Palette,
  Layers,
  Globe,
  Database,
} from "lucide-react"
import { CtaBanner } from "@/components/sections/cta-banner"

export const metadata: Metadata = {
  title: "Careers & Internships — Wolvexis Technologies",
  description:
    "Explore engineering opportunities, student internships (UI/UX, Frontend, Next.js, MERN, Full-Stack), and project-based professional development at Wolvexis Technologies.",
}

export default function CareersPage() {
  const internships = [
    {
      title: "UI/UX Designer Intern",
      slug: "ui-ux-designer-intern",
      type: "Internship (Unpaid Mentorship Track)",
      stipendNote: "Unpaid • 3 Months • Mentor Guidance & Verified Certificate",
      icon: Palette,
      focus: "Figma, Design Systems, Wireframing, User Flow Architecture, Responsive Prototyping",
      description:
        "Design enterprise-grade, clean user interfaces and workflows for web platforms and software tools. Work directly with design tokens, component libraries, typography scale, and responsive UI specs. This is an unpaid educational and practical mentorship track with mentor guidance and verified certificate.",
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
      stipendNote: "Unpaid • 3-6 Months • Real Git Reviews & Verified Certificate",
      icon: Code2,
      focus: "React, Redux Toolkit, React Query (TanStack), HTML5, CSS3, JavaScript (ES6+), TypeScript",
      description:
        "Build dynamic, reactive user interfaces with robust server state caching and client state stores. Interns gain hands-on experience integrating REST APIs, writing strict TypeScript types, and implementing automated UI tests. This is an unpaid practical learning and mentorship internship track with a verified completion certificate.",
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
      stipendNote: "Unpaid • 3-6 Months • Production Codebase & Verified Certificate",
      icon: Globe,
      focus: "Next.js 15/16 App Router, React 19, Server Components (RSC), Server Actions, Tailwind CSS, TypeScript",
      description:
        "Deep dive into the latest Next.js App Router architecture, React Server Components, streaming SSR, edge middleware, and zero-bundle-size server actions. Interns ship real production web pages with high Core Web Vitals. This is an unpaid practical mentorship track with direct codebase reviews and verified certificate.",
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
      stipendNote: "Unpaid • 3 Months • Architecture Mentorship & Verified Certificate",
      icon: Database,
      focus: "MongoDB (Mongoose), Express.js, React, Node.js, JWT Authentication, REST APIs",
      description:
        "Build end-to-end full-stack web platforms using MongoDB document schemas, Express.js middleware, Node.js runtime, and React user interfaces. Learn secure JWT session authorization, CRUD APIs, and database indexing. This is an unpaid practical learning and mentorship track with a verified completion certificate.",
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
      stipendNote: "Unpaid • 3-6 Months • End-to-End System Mentorship & Verified Certificate",
      icon: Layers,
      focus: "TypeScript, React, Next.js, Node.js, PostgreSQL / MongoDB, Prisma / Drizzle, REST / GraphQL",
      description:
        "Bridge frontend interfaces with robust backend database layers. Interns implement transactional workflows, relational schema modeling, client-server validation, and third-party API integrations under senior engineer mentorship. This is an unpaid practical learning track with a verified completion certificate.",
      highlights: [
        "Develop end-to-end features spanning React frontend forms to database queries",
        "Model relational tables, foreign keys, and indexes in PostgreSQL / SQLite or MongoDB",
        "Implement server-side authentication, session security, and data validation",
      ],
    },
  ]

  const fullTimeRoles = [
    {
      title: "Full-Stack Software Engineer",
      slug: "full-stack-software-engineer",
      type: "Full-Time / Hybrid",
      focus: "TypeScript, React, Next.js, Node.js, PostgreSQL, Docker",
      description:
        "Engineers who take pride in writing modular, well-tested code, modeling clean relational schemas, and delivering intuitive user interfaces for enterprise systems.",
    },
    {
      title: "Backend & Systems Engineer",
      slug: "backend-systems-engineer",
      type: "Full-Time / Remote",
      focus: "Node.js, Go/Python, Docker, SQL optimization, Redis, Cloud",
      description:
        "Specialists focused on high-throughput API design, distributed architecture resilience, cloud deployment pipelines, and transactional database integrity.",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Editorial Hero */}
      <section className="bg-[#0B1F44] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="site-container relative z-10">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs uppercase font-mono tracking-widest text-[#D4AF6A]">
              People &amp; Growth
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight leading-tight">
              Grow your engineering journey.
            </h1>
            <p className="text-white/85 text-lg sm:text-xl font-light leading-relaxed">
              We believe strong engineering careers are built through disciplined software craftsmanship,
              direct codebase mentorship, and transparent learning.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="#internships"
                className="px-6 py-3 rounded-full bg-[#5227FF] hover:bg-[#4318FF] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
              >
                Explore Internships
              </Link>
              <Link
                href="/careers/apply"
                className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-wider transition-colors"
              >
                Apply for Internship / Job
              </Link>
              <Link
                href="/careers/status"
                className="px-5 py-3 rounded-full border border-white/25 hover:bg-white/10 text-[#D4AF6A] text-xs font-mono font-medium tracking-wide transition-colors"
              >
                Track Application Status &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Culture & Standards */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#E2E6EB]">
        <div className="site-container">
          <div className="max-w-2xl mb-16 space-y-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#5227FF]">
              Our Engineering Ethos
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#17191B]">
              No hype. Just disciplined software craftsmanship.
            </h2>
            <p className="text-[#5A626A] text-base font-light leading-relaxed">
              We do not measure productivity by hours seated or vanity lines of code. We value clarity of thought,
              reverence for maintainability, and empathy for the end user who relies on our software every day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#F5F7FA] border border-[#E2E6EB] p-8 space-y-4 rounded-2xl">
              <Terminal className="w-6 h-6 text-[#0B1F44]" />
              <h3 className="text-xl font-heading font-semibold text-[#17191B]">
                High Engineering Standards
              </h3>
              <p className="text-sm text-[#5A626A] leading-relaxed">
                Strict typing, automated testing, continuous integration, and disciplined peer reviews are
                standard baseline habits, not afterthought chores.
              </p>
            </div>

            <div className="bg-[#F5F7FA] border border-[#E2E6EB] p-8 space-y-4 rounded-2xl">
              <Users className="w-6 h-6 text-[#0B1F44]" />
              <h3 className="text-xl font-heading font-semibold text-[#17191B]">
                Open Collaboration
              </h3>
              <p className="text-sm text-[#5A626A] leading-relaxed">
                Flat communication where technical merit and logical arguments outweigh seniority titles.
                Every engineer has a voice in architectural decisions.
              </p>
            </div>

            <div className="bg-[#F5F7FA] border border-[#E2E6EB] p-8 space-y-4 rounded-2xl">
              <Code2 className="w-6 h-6 text-[#0B1F44]" />
              <h3 className="text-xl font-heading font-semibold text-[#17191B]">
                Continuous Mastery
              </h3>
              <p className="text-sm text-[#5A626A] leading-relaxed">
                We cultivate an environment of continuous technical reading, architecture teardowns, and
                hands-on experimentation with production-ready tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          STUDENT INTERNSHIPS (EXPLICIT UNPAID DISCLOSURE & DETAILS)
      ======================================================== */}
      <section id="internships" className="py-20 lg:py-28 bg-[#F8F9FA] border-b border-[#E2E6EB] scroll-mt-24">
        <div className="site-container">
          <div className="max-w-3xl mb-12 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5227FF]">
              <GraduationCap className="w-4 h-4 text-[#5227FF]" />
              <span>Student &amp; Early-Career Internship Programs</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#17191B]">
              Open Internship Tracks (Unpaid Learning &amp; Mentorship)
            </h2>
            <p className="text-[#5A626A] text-base leading-relaxed font-light">
              We practice radical transparency: our student internships are structured, unpaid learning &amp; mentorship tracks.
              We do not charge training fees, and we do not sell fake employment guarantees. Interns work alongside senior engineers,
              submit real Git pull requests, receive architecture code reviews, and earn an official company-issued completion certificate.
            </p>
          </div>

          <div className="space-y-6">
            {internships.map((intern) => {
              const Icon = intern.icon
              return (
                <div
                  key={intern.slug}
                  className="bg-white border border-[#E2E6EB] rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:border-[#5227FF] hover:shadow-md transition-all"
                >
                  <div className="space-y-3 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#5227FF]/10 text-[#5227FF] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#17191B]">
                        {intern.title}
                      </h3>
                      <span className="text-[11px] font-mono bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-0.5 rounded font-semibold">
                        Unpaid Mentorship Track
                      </span>
                    </div>

                    <p className="text-xs font-mono text-[#5227FF] font-semibold">{intern.focus}</p>

                    <p className="text-sm text-[#475569] leading-relaxed">
                      {intern.description}
                    </p>

                    <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#5A626A]">
                      {intern.highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 text-[11px] font-mono text-[#64748B]">
                      {intern.stipendNote}
                    </div>
                  </div>

                  <div className="shrink-0 self-start lg:self-center">
                    <Link
                      href={`/careers/apply?role=${encodeURIComponent(intern.title)}`}
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#5227FF] hover:bg-[#4318FF] text-white text-xs font-bold uppercase tracking-wider rounded-full whitespace-nowrap transition-all shadow-sm hover:shadow-lg"
                    >
                      <span>Apply for Track</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          FULL-TIME ENGINEERING ROLES
      ======================================================== */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#E2E6EB]">
        <div className="site-container">
          <div className="max-w-2xl mb-12 space-y-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#5227FF]">
              Experienced Engineering Roles
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#17191B]">
              Full-Time Positions
            </h2>
            <p className="text-[#5A626A] text-sm leading-relaxed">
              For engineers who care deeply about maintainability, deterministic architecture, and zero-downtime execution.
            </p>
          </div>

          <div className="space-y-6">
            {fullTimeRoles.map((role) => (
              <div
                key={role.slug}
                className="bg-[#F5F7FA] border border-[#E2E6EB] rounded-2xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-[#0B1F44] transition-colors"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-heading font-semibold text-[#17191B]">{role.title}</h3>
                    <span className="text-[11px] font-mono bg-white border border-[#E2E6EB] px-2.5 py-0.5 rounded text-[#0B1F44] font-semibold">
                      {role.type}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-[#5227FF]">{role.focus}</p>
                  <p className="text-sm text-[#5A626A] leading-relaxed pt-1">{role.description}</p>
                </div>

                <Link
                  href={`/careers/apply?role=${encodeURIComponent(role.title)}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0B1F44] hover:bg-[#132D5E] text-white text-xs font-bold uppercase tracking-wider rounded-full whitespace-nowrap self-start md:self-center transition-colors shadow-sm"
                >
                  <span>Apply for Role</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF6A]" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner
        headline="Ready to build meaningful software with us?"
        subline="Send us your GitHub, portfolio, or resume and tell us about a problem you loved solving."
        buttonText="Go to Application Portal"
        href="/careers/apply"
      />
    </div>
  )
}
