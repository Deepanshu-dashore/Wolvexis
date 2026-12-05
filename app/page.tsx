import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowUpRight,
  ShieldCheck,
  Cpu,
  Code2,
  Users2,
  Compass,
  Wrench,
  GraduationCap,
  Briefcase,
  Sparkles,
  Layers,
  Terminal,
} from "lucide-react"
import { SERVICES, PROJECTS, INSIGHTS, CORE_PRINCIPLES } from "@/lib/data/site-content"
import { CapabilitiesCarousel } from "@/components/sections/capabilities-carousel"
import { OurApproach } from "@/components/sections/our-approach"
import { ProjectCard } from "@/components/cards/project-card"
import { InsightCard } from "@/components/cards/insight-card"
import { CtaBanner } from "@/components/sections/cta-banner"
import { FadeReveal } from "@/components/animations/gsap-effects"
import { GradientWaves } from "@/components/ui/gradient-waves"
import { HeroLogoLoop } from "@/components/sections/hero-logo-loop"
import CardSwap from "@/components/ui/card-swap"
import { SectionBadge } from "@/components/ui/section-badge"
import { AccordionGallery } from "@/components/ui/accordion-gallery"
import { StrokeText } from "@/components/ui/stroke-text"
import { TypewriterText } from "@/components/ui/typing-text"
import { ScrollVelocity } from "@/components/ui/scroll-velocity"
import { StarBorder } from "@/components/ui/star-border"
import { SITE_URL, buildSocialMetadata } from "@/lib/seo/site-config"

export const metadata: Metadata = {
  title: "Wolvexis Technologies — Enterprise Software Engineering & Digital Solutions",
  description:
    "Wolvexis Technologies designs, builds, and modernizes enterprise software systems, scalable web platforms, cloud-native architectures, and intelligent automation worldwide.",
  alternates: {
    canonical: SITE_URL,
  },
  ...buildSocialMetadata({
    title: "Wolvexis Technologies — Engineering Tomorrow. Together.",
    description:
      "Enterprise software development, digital product engineering, cloud-native backend systems, and technology consulting.",
    twitterDescription:
      "Enterprise software development, scalable web platforms, cloud architecture, and business automation.",
  }),
}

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
          SECTION 1 — CINEMATIC HERO (DYNAMIC GRADIENT WAVES ON WHITE)
      ======================================================== */}
      <section className="relative min-h-[92dvh] flex items-center justify-center bg-white text-[#17191B] overflow-hidden -mt-[76px] sm:-mt-[82px] pt-[76px] sm:pt-[82px]">
        {/* Dynamic WebGL GradientWaves Canvas on Light Background */}
        <div className="absolute inset-0 z-0 bg-white -bottom-10
        
        ">
          <GradientWaves
            horizonColor="#5227FF"
            waveColor="#FF9FFC"
            crestColor="#FFFFFF"
            speed={0.35}
            amplitude={2.2}
            waveScale={0.55}
            lightAngle={135}
            mouseInteraction={true}
            swellOnClick={true}
            className="w-full h-full"
          />

          {/* Soft White Bottom Vignette for seamless transition to tech logo loop */}
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-white via-white/70 to-transparent pointer-events-none" />
        </div>

        {/* Centered Content Container with High-Contrast Typography */}
        <div className="site-container relative z-10 py-20 lg:py-28 w-full flex flex-col items-center text-center">
          <div className="max-w-4xl mx-auto space-y-8 flex flex-col items-center">
            <FadeReveal delay={0.1}>
              <SectionBadge
                icon="sparkles"
                label="Wolvexis Technologies"
                tag="Engineering Tomorrow. Together."
                variant="violet"
                size="md"
              />
            </FadeReveal>

            <FadeReveal delay={0.2}>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold font-heading tracking-tight text-[#0A0D14] leading-[1.18] max-w-4xl mx-auto">
                Technology built around{" "}
                <span className="relative inline-block px-2.5 sm:px-5 py-1 mx-0.5 sm:mx-1 align-baseline whitespace-normal sm:whitespace-nowrap max-w-full break-words">
                  <span
                    className="absolute inset-0 bg-[#FF9FFC]/35 border border-[#5227FF]/25 rounded-md -rotate-0.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <span className="relative z-10 text-[#1a2338] font-extrabold inline-block align-baseline">
                    <TypewriterText
                      words={[
                        "your business.",
                        "enterprise CRMs.",
                        "cloud architectures.",
                        "digital products.",
                        "workflow engines.",
                        "intelligent POS cores.",
                        "scalable platforms.",
                      ]}
                    />
                  </span>
                </span>
              </h1>
            </FadeReveal>

            <FadeReveal delay={0.3}>
              <p className="text-base sm:text-xl lg:text-2xl font-semibold text-white/90 leading-snug max-w-2xl mx-auto px-2">
                Engineering solutions that create lasting operational impact.
              </p>
            </FadeReveal>

            <FadeReveal delay={0.4}>
              <p className="text-sm sm:text-base lg:text-lg text-[#d3beeb] font-normal leading-relaxed max-w-2xl mx-auto px-2">
                We are an independent technology company delivering innovative software solutions, scalable systems,
                and professional development programs for forward-thinking organizations.
              </p>
            </FadeReveal>

            <FadeReveal delay={0.5}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4 w-full sm:w-auto">
                <StarBorder
                  href="/what-we-do"
                  color="#5227FF"
                  trailColor="#EF476F"
                  duration={3.5}
                  stars={2}
                  thickness={1.5}
                  radius={9999}
                  glow={0.7}
                  sparkle
                  backgroundColor="#5227FF"
                  textColor="#ffffff"
                  borderColor="rgba(255, 255, 255, 0.25)"
                  className="w-full sm:w-auto text-xs font-bold tracking-wider uppercase shadow-md hover:shadow-lg rounded-full"
                >
                  <span>Explore Our Capabilities</span>
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </StarBorder>
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 bg-white/90 hover:bg-white text-[#17191B] border border-[#D1D5DB] text-xs font-bold tracking-wider uppercase transition-all shadow-xs rounded-full hover:border-[#17191B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17191B]"
                >
                  <span>Talk to Our Team</span>
                </Link>
              </div>
            </FadeReveal>
          </div>
        </div>

        {/* Functional Click-to-Scroll Indicator */}
        <a
          href="#tech-ecosystem"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[#150f35] hover:text-[#17191B] transition-colors group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5227FF]"
          aria-label="Scroll down to engineering ecosystem"
        >
          <span className="text-[11px] font-semibold tracking-widest uppercase">Scroll</span>
          {/* Iconify coolicons:caret-down-fill */}
          <svg
            className="w-8 h-8 animate-bounce text-[#5227FF] group-hover:translate-y-1 transition-transform"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16 9a1.002 1.002 0 0 1 .707 1.707l-4 4a1 1 0 0 1-1.414 0l-4-4A1 1 0 0 1 8 9Z" />
          </svg>
        </a>
      </section>

      {/* Hero Logo Loop: Enterprise Tech Stack & Standards */}
      <div id="tech-ecosystem">
        <HeroLogoLoop />
      </div>

      {/* Dynamic Velocity Marquee Ribbon */}
      {/* <div className="py-6 sm:py-8 bg-[#09152C] border-y border-white/10 overflow-hidden text-white select-none">
        <ScrollVelocity
          texts={[
            'SYSTEM ARCHITECTURE • DISTRIBUTED SYSTEMS • SECURE CLOUD • NEXT-GEN AI •',
            'ENTERPRISE SOFTWARE • HIGH PERFORMANCE • MISSION CRITICAL • MODERN DESIGN •',
          ]}
          velocity={50}
          skewWithVelocity={6}
          scaleWithVelocity={0.05}
          pauseOnHover
          fadeEdges
          fontSize="clamp(1.75rem, 3.5vw, 2.75rem)"
          fontWeight={800}
          className="font-heading tracking-wider uppercase text-white/90 hover:text-white transition-colors"
        />
      </div> */}

      {/* ========================================================
          SECTION 2 — COMPANY INTRODUCTION
      ======================================================== */}
      <section id="company-intro" className="py-20 lg:py-32 bg-white border-b border-[#E2E6EB] scroll-mt-12">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <SectionBadge icon="compass" label="Who We Are" variant="blue" size="sm" />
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
            <SectionBadge icon="layers" label="Core Disciplines" tag="Capabilities" variant="violet" size="sm" />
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
          SECTION 3B — ENTERPRISE SYSTEMS ARCHITECTURE (CARDSWAP)
      ======================================================== */}
      <section className="py-20 lg:py-28 bg-[#0B1F44] text-white border-b border-[#132D5E] overflow-hidden">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionBadge icon="cpu" label="System Engineering In Practice" variant="dark" size="sm" />
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white leading-tight">
                Architected for high concurrency and mission-critical uptime.
              </h2>
              <div className="space-y-4 text-white/80 text-base leading-relaxed font-light">
                <p>
                  Every system we construct is engineered to withstand real operational strain.
                  From enterprise resource platforms to resilient cloud data meshes, our architectures
                  prioritize zero-loss transactional integrity and horizontal autoscaling.
                </p>
                <p>
                  Cycle through our featured reference platforms to inspect production archetypes.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
                <Link
                  href="/what-we-do"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#EF476F] hover:bg-[#E3355F] text-white text-xs font-bold tracking-wider uppercase rounded-full shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <span>Explore Architecture Blueprints</span>
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </Link>
                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-xs font-bold tracking-wider uppercase rounded-full transition-all duration-200"
                >
                  <span>Discuss Your System</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center items-center py-4 sm:py-6 w-full overflow-hidden min-h-[360px] sm:min-h-[460px]">
              <div className="w-full max-w-[460px] flex items-center justify-center">
                <CardSwap
                  width={400}
                  height={290}
                  cardDistance={45}
                  verticalDistance={55}
                  depth={75}
                  delay={4200}
                  autoplay={true}
                  theme="dark"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 4 — OUR APPROACH
      ======================================================== */}
      {/* <OurApproach /> */}

      {/* ========================================================
          SECTION 5 — SELECTED WORK (ACCORDION GALLERY)
      ======================================================== */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#E2E6EB]">
        <div className="site-container space-y-10 lg:space-y-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">

              <SectionBadge icon="code" label="Selected Work" tag="Case Studies" variant="violet" size="sm" />
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#17191B] leading-tight">
                Engineering ideas into useful digital experiences.
              </h2>
              <p className="text-[#5A626A] text-base sm:text-lg font-light leading-relaxed">
                Explore production systems engineered for operational dependability, scale, and lasting impact.
              </p>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B132B] hover:bg-[#5227FF] text-white text-xs font-mono uppercase tracking-wider font-semibold transition-all shadow-sm hover:shadow-md shrink-0"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive Accordion Gallery */}
          <AccordionGallery items={PROJECTS} />

          {/* Concise 2-3 Line Overview Paragraph & Clean Project Pills Bar */}
          <div className="pt-4 border-t border-[#F0F2F5] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <p className="text-[#4B5563] text-sm sm:text-base font-normal leading-relaxed max-w-2xl">
              We engineer dependable digital platforms designed for practical operational challenges. From high-concurrency retail billing engines and educational facility systems to direct farm-to-table commerce, our architectures prioritize zero-loss data integrity, high availability, and long-term maintainability.
            </p>

            {/* Clean Project & Company Pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              {PROJECTS.map((p) => (
                <Link
                  key={p.id}
                  href={p.href}
                  className="px-3 py-1.5 rounded-lg bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#334155] hover:text-[#5227FF] transition-colors"
                >
                  <span className="font-semibold">{p.title.split("™")[0]}™</span>
                  <span className="text-[#94A3B8] ml-1.5 hidden sm:inline">• {p.clientContext.split(" ")[0]}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 6 — WHY WORK WITH US
      ======================================================== */}
      <section className="py-20 lg:py-32 bg-[#F8F9FA] border-b border-[#E2E6EB]">
        <div className="site-container">
          <div className="max-w-2xl mb-16 space-y-4">
            <SectionBadge icon="shield" label="Our Foundation" tag="Core Principles" variant="gold" size="sm" />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#17191B] leading-tight">
              Good engineering starts with understanding the problem.
            </h2>
            <p className="text-[#5A626A] text-base sm:text-lg font-light leading-relaxed">
              We operate under core engineering principles that prioritize long-term utility over short-lived shortcuts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {CORE_PRINCIPLES.map((principle, index) => {
              const Icon = principleIcons[index] || ShieldCheck
              return (
                <div
                  key={principle.title}
                  className="bg-white border border-[#E2E6EB] p-6 sm:p-8 space-y-4 transition-all duration-200 hover:shadow-xs"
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
              <SectionBadge icon="terminal" label="Knowledge & Strategy" variant="blue" size="sm" />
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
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
              <SectionBadge icon="users" label="People & Growth" tag="Careers & Mentorship" variant="violet" size="sm" />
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
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#0B1F44] hover:bg-[#132D5E] text-white text-xs font-bold tracking-wider uppercase rounded-full shadow-sm hover:shadow-md transition-all duration-200"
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
          SECTION 8B — BRAND & ENGINEERING FAQ (SEO + AEO)
      ======================================================== */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#E2E6EB]">
        <div className="site-container">
          <div className="max-w-3xl mb-12 space-y-3">
            <SectionBadge icon="shield" label="Brand & Answers" tag="Frequently Asked Questions" variant="blue" size="sm" />
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#17191B] leading-tight">
              About Wolvexis Technologies &amp; our work.
            </h2>
            <p className="text-[#5A626A] text-base font-light">
              Clear answers about our company identity, software engineering capabilities, and credential verification.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                q: "Is Wolvexis the same as Wolvexis Technologies?",
                a: "Yes. Wolvexis is the brand name of Wolvexis Technologies (often searched as Wolvexis Technology or Wolvexis Tech, or occasionally mistyped as Walvexis or Wolvex), an independent software development company headquartered in Indore, Madhya Pradesh, India at wolvexistechnologies.cloud.",
              },
              {
                q: "What software services does Wolvexis Technologies provide?",
                a: "We deliver custom enterprise software development, Next.js and React web platforms, cloud-native backend engineering, business process automation, point-of-sale systems (such as OmniRetail™), and technology consulting worldwide.",
              },
              {
                q: "Where is Wolvexis Technologies located and who do you work with?",
                a: "Our engineering office is based in Indore, India (PIN 452001), serving startups, SMBs, and enterprise clients across retail, education, agritech, professional services, and community platforms globally.",
              },
              {
                q: "How can I verify a Wolvexis Technologies internship certificate?",
                a: "Every completion certificate issued by Wolvexis Technologies carries a unique Credential ID that can be verified instantaneously through our official Certificate Verification Portal at /verify-certificate.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="bg-[#F8FAFC] border border-[#E2E6EB] p-6 sm:p-7 space-y-2.5"
              >
                <h3 className="text-base sm:text-lg font-heading font-semibold text-[#17191B]">
                  {item.q}
                </h3>
                <p className="text-sm text-[#5A626A] leading-relaxed font-light">
                  {item.a}
                </p>
              </div>
            ))}
          </div>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: [
                  {
                    "@type": "Question",
                    name: "Is Wolvexis the same as Wolvexis Technologies?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Yes. Wolvexis is the brand name of Wolvexis Technologies (often searched as Wolvexis Technology or Wolvexis Tech, or occasionally mistyped as Walvexis or Wolvex), an independent software development company headquartered in Indore, Madhya Pradesh, India at https://www.wolvexistechnologies.cloud.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "What software services does Wolvexis Technologies provide?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Wolvexis Technologies delivers custom enterprise software development, Next.js and React web platforms, cloud-native backend engineering, business process automation, point-of-sale systems, and technology consulting.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "Where is Wolvexis Technologies located and who do you work with?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Our engineering headquarters is in Indore, Madhya Pradesh, India (PIN 452001), delivering software platforms for businesses globally.",
                    },
                  },
                  {
                    "@type": "Question",
                    name: "How can I verify a Wolvexis Technologies internship certificate?",
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: "Every completion certificate issued by Wolvexis Technologies carries a unique Credential ID verifiable through https://www.wolvexistechnologies.cloud/verify-certificate.",
                    },
                  },
                ],
              }),
            }}
          />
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
