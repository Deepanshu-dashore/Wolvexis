import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, ArrowDown, ShieldCheck, Cpu, Code2, Users2, Compass, Wrench, GraduationCap, Briefcase } from "lucide-react"
import { SERVICES, PROJECTS, INSIGHTS, CORE_PRINCIPLES } from "@/lib/data/site-content"
import { CapabilitiesCarousel } from "@/components/sections/capabilities-carousel"
import { OurApproach } from "@/components/sections/our-approach"
import { ProjectCard } from "@/components/cards/project-card"
import { InsightCard } from "@/components/cards/insight-card"
import { CtaBanner } from "@/components/sections/cta-banner"
import { FadeReveal } from "@/components/animations/gsap-effects"

export default function HomePage() {
  const principleIcons = [
    Compass,       // Business-first thinking
    ShieldCheck,   // Reliable engineering practices
    Cpu,           // Scalable architecture
    Users2,        // Transparent collaboration
    Code2,         // Practical problem solving
    Wrench,        // Long-term technical support
  ]

  return (
    <div className="flex flex-col">
      {/* ========================================================
          SECTION 1 — CINEMATIC HERO
      ======================================================== */}
      <section className="relative min-h-[90vh] flex items-center bg-[#0B1F44] text-white overflow-hidden">
        {/* Background Engineering Photography with High-contrast Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=85"
            alt="Software engineers collaborating in a modern enterprise workspace"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-[0.34] contrast-[1.1]"
          />
          {/* Subtle navy gradient wash */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F44]/95 via-[#0B1F44]/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F44] via-transparent to-transparent opacity-80" />
        </div>

        {/* Content Container */}
        <div className="site-container relative z-10 py-24 lg:py-36 w-full">
          <div className="max-w-3xl space-y-8">
            <FadeReveal delay={0.1}>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-white/10 backdrop-blur-xs border border-white/15 text-xs uppercase tracking-[0.16em] font-semibold text-white">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF6A]" />
                <span>Wolvexis Technologies</span>
                <span className="text-white/40">•</span>
                <span className="text-[#D4AF6A]">Engineering Tomorrow. Together.</span>
              </div>
            </FadeReveal>

            <FadeReveal delay={0.2}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight text-white leading-[1.12]">
                Technology built around your business.
              </h1>
            </FadeReveal>

            <FadeReveal delay={0.3}>
              <p className="text-lg sm:text-xl lg:text-2xl font-medium text-[#D4AF6A] leading-snug">
                Engineering solutions that create lasting impact.
              </p>
            </FadeReveal>

            <FadeReveal delay={0.4}>
              <p className="text-base sm:text-lg text-white/85 font-light leading-relaxed max-w-2xl">
                We are an independent technology company delivering innovative software solutions, scalable systems,
                and professional development programs for forward-thinking organizations.
              </p>
            </FadeReveal>

            <FadeReveal delay={0.5}>
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  href="/what-we-do"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#EF476F] hover:bg-[#E3355F] text-white text-xs font-bold tracking-wider uppercase transition-colors rounded-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
                >
                  <span>Explore Our Capabilities</span>
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-transparent hover:bg-white/10 text-white border border-white/30 text-xs font-bold tracking-wider uppercase transition-colors rounded-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Talk to Our Team</span>
                </Link>
              </div>
            </FadeReveal>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-white/60 text-[11px] tracking-widest uppercase">
          <span>Scroll</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#D4AF6A]" />
        </div>
      </section>

      {/* ========================================================
          SECTION 2 — COMPANY INTRODUCTION
      ======================================================== */}
      <section className="py-20 lg:py-32 bg-white border-b border-[#E2E6EB]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#2563EB]">
                Who We Are
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#17191B] leading-tight">
                Technology is more than code. It&apos;s how businesses move forward.
              </h2>
              <div className="space-y-4 text-base text-[#5A626A] leading-relaxed font-light">
                <p>
                  From modern digital products to complex enterprise systems, we bring engineering expertise
                  and business understanding together to solve meaningful challenges.
                </p>
                <p>
                  At <strong>Wolvexis Technologies</strong>, we reject generic software templates and transient hype.
                  We construct durable architectures designed around actual operational workflows, ensuring your technology
                  investment yields enduring stability and measurable efficiency.
                </p>
              </div>

              <div className="pt-4 flex items-center gap-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#0B1F44] hover:text-[#2563EB] transition-colors"
                >
                  <span>Our Engineering Philosophy</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#2563EB]" />
                </Link>
                <span className="text-[#E2E6EB]">|</span>
                <Link
                  href="/how-we-work"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#0B1F44] hover:text-[#2563EB] transition-colors"
                >
                  <span>How We Work</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#2563EB]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-4/3 w-full bg-[#F5F7FA] border border-[#E2E6EB] overflow-hidden shadow-sm">
                <Image
                  src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80"
                  alt="Engineering team analyzing system architecture and workflow requirements"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 3 — WHAT WE DO (HORIZONTAL CAPABILITIES)
      ======================================================== */}
      <section className="py-20 lg:py-32 bg-[#F5F7FA] border-b border-[#E2E6EB]">
        <div className="site-container">
          <div className="max-w-2xl mb-12 space-y-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#2563EB]">
              Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#17191B] leading-tight">
              Technology capabilities designed for real-world challenges.
            </h2>
            <p className="text-[#5A626A] text-base sm:text-lg font-light leading-relaxed">
              We deliver end-to-end software engineering and advisory across critical enterprise disciplines.
            </p>
          </div>

          <CapabilitiesCarousel />
        </div>
      </section>

      {/* ========================================================
          SECTION 4 — OUR APPROACH
      ======================================================== */}
      <OurApproach />

      {/* ========================================================
          SECTION 5 — FEATURED WORK
      ======================================================== */}
      <section className="py-20 lg:py-32 bg-white border-b border-[#E2E6EB]">
        <div className="site-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#2563EB]">
                Selected Work
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#17191B] leading-tight">
                Engineering ideas into useful digital experiences.
              </h2>
              <p className="text-[#5A626A] text-base font-light">
                Real software platforms engineered for practical operational problems.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#0B1F44] hover:text-[#2563EB] transition-colors"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="w-4 h-4 text-[#2563EB]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 6 — WHY WORK WITH US
      ======================================================== */}
      <section className="py-20 lg:py-32 bg-[#F8F9FA] border-b border-[#E2E6EB]">
        <div className="site-container">
          <div className="max-w-2xl mb-16 space-y-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#2563EB]">
              Our Foundation
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#17191B] leading-tight">
              Good engineering starts with understanding the problem.
            </h2>
            <p className="text-[#5A626A] text-base sm:text-lg font-light leading-relaxed">
              We operate under core engineering principles that prioritize long-term utility over short-lived shortcuts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CORE_PRINCIPLES.map((principle, index) => {
              const Icon = principleIcons[index] || ShieldCheck
              return (
                <div
                  key={principle.title}
                  className="bg-white border border-[#E2E6EB] p-8 space-y-4 transition-all duration-200 hover:shadow-xs"
                >
                  <div className="w-10 h-10 bg-[#F5F7FA] border border-[#E2E6EB] flex items-center justify-center text-[#0B1F44]">
                    <Icon className="w-5 h-5 text-[#0B1F44]" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-[#17191B]">
                    {principle.title}
                  </h3>
                  <p className="text-sm text-[#5A626A] leading-relaxed font-light">
                    {principle.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 7 — INSIGHTS / PERSPECTIVES
      ======================================================== */}
      <section className="py-20 lg:py-32 bg-white border-b border-[#E2E6EB]">
        <div className="site-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#2563EB]">
                Knowledge &amp; Strategy
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#17191B] leading-tight">
                Perspectives on technology and engineering.
              </h2>
              <p className="text-[#5A626A] text-base font-light">
                Pragmatic thinking on software architecture, modernization, and enterprise scaling.
              </p>
            </div>
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#0B1F44] hover:text-[#2563EB] transition-colors"
            >
              <span>Explore All Insights</span>
              <ArrowUpRight className="w-4 h-4 text-[#2563EB]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {INSIGHTS.map((insight) => (
              <InsightCard key={insight.id} insight={insight} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 8 — CAREERS & PROFESSIONAL DEVELOPMENT
      ======================================================== */}
      <section className="py-20 lg:py-32 bg-[#F5F7FA] border-b border-[#E2E6EB]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#2563EB]">
                People &amp; Growth
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#17191B] leading-tight">
                Grow your engineering journey.
              </h2>
              <p className="text-[#5A626A] text-base sm:text-lg leading-relaxed font-light">
                We believe strong engineering communities are built through practical learning,
                collaboration, and meaningful project experience.
              </p>
              <p className="text-[#5A626A] text-sm leading-relaxed">
                Whether you are an experienced software engineer looking to solve complex enterprise problems
                or an aspiring developer seeking hands-on mentorship, we maintain transparent and grounded
                growth programs without marketing gimmicks.
              </p>

              <div className="pt-2">
                <Link
                  href="/careers"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#0B1F44] hover:bg-[#132D5E] text-white text-xs font-bold tracking-wider uppercase transition-colors"
                >
                  <span>Explore Opportunities</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D4AF6A]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-[#E2E6EB] p-6 space-y-3">
                <Briefcase className="w-5 h-5 text-[#0B1F44]" />
                <h3 className="text-lg font-heading font-semibold text-[#17191B]">
                  Career Opportunities
                </h3>
                <p className="text-xs text-[#5A626A] leading-relaxed">
                  Roles for engineers who value clean architecture, automated testing, and thoughtful system design.
                </p>
              </div>

              <div className="bg-white border border-[#E2E6EB] p-6 space-y-3">
                <GraduationCap className="w-5 h-5 text-[#0B1F44]" />
                <h3 className="text-lg font-heading font-semibold text-[#17191B]">
                  Internship Programs
                </h3>
                <p className="text-xs text-[#5A626A] leading-relaxed">
                  Structured learning tracks with senior engineer mentorship and direct codebase exposure.
                </p>
              </div>

              <div className="bg-white border border-[#E2E6EB] p-6 space-y-3">
                <Code2 className="w-5 h-5 text-[#0B1F44]" />
                <h3 className="text-lg font-heading font-semibold text-[#17191B]">
                  Project-Based Learning
                </h3>
                <p className="text-xs text-[#5A626A] leading-relaxed">
                  Build working software against production standards rather than abstract mock tutorials.
                </p>
              </div>

              <div className="bg-white border border-[#E2E6EB] p-6 space-y-3">
                <ShieldCheck className="w-5 h-5 text-[#0B1F44]" />
                <h3 className="text-lg font-heading font-semibold text-[#17191B]">
                  Technical Standards
                </h3>
                <p className="text-xs text-[#5A626A] leading-relaxed">
                  Cultivate disciplined habits: strict typing, Git hygiene, PR reviews, and CI/CD pipelines.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 9 — FINAL CTA (Navy with Coral Button)
      ======================================================== */}
      <CtaBanner
        headline="Have a challenge worth solving?"
        subline="Let's discuss how thoughtful engineering, scalable systems, and practical technology can move your business forward."
        buttonText="Start a Conversation"
        href="/contact"
      />
    </div>
  )
}
