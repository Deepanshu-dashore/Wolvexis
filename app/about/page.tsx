import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Compass, ShieldCheck, HeartHandshake, Code2 } from "lucide-react"
import { CtaBanner } from "@/components/sections/cta-banner"
import { PageHero } from "@/components/layout/page-hero"
import { TeamMembersSection } from "@/components/sections/team-members"
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo/site-config"

export const metadata: Metadata = {
  title: "About Us — Engineering Tomorrow. Together.",
  description:
    "Learn about Wolvexis Technologies: an independent technology company delivering enterprise software solutions, scalable systems, and engineering leadership led by Co-Founders Dipanshu Dashore and Naitik Gour.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: "About Wolvexis Technologies — Engineering Tomorrow. Together.",
    description:
      "Independent software engineering studio in Indore, India building dependable digital platforms, enterprise systems, and mentorship programs.",
    url: `${SITE_URL}/about`,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "About Wolvexis Technologies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Wolvexis Technologies — Engineering Tomorrow. Together.",
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="About Wolvexis Technologies"
        title="Engineering tomorrow. Together."
        description="We are an independent technology company delivering innovative software solutions, scalable systems, and professional development programs."
      />

      {/* Founding Philosophy */}
      <section className="py-20 lg:py-32 bg-white border-b border-[#E2E6EB]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-semibold tracking-widest uppercase text-[#2563EB]">
                Our Purpose &amp; Positioning
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#17191B] leading-tight">
                &ldquo;Engineering tomorrow through dependable software systems.&rdquo;
              </h2>
              <div className="space-y-4 text-base text-[#5A626A] leading-relaxed font-light">
                <p>
                  <strong>Wolvexis Technologies</strong> was founded with a clear mission: delivering innovative software
                  solutions that combine architectural precision, dependable operational performance, and real business agility.
                </p>
                <p>
                  We prioritize clean architecture, strict data integrity, modular engineering, and intuitive workflows.
                  When software is engineered thoughtfully from day one, it becomes an organizational catalyst that moves
                  businesses forward instead of introducing operational friction.
                </p>
              </div>

              <div className="pt-4">
                <Link
                  href="/what-we-do"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#0B1F44] hover:text-[#2563EB] transition-colors"
                >
                  <span>Explore Our Capabilities</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#2563EB]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-4/3 w-full bg-[#F5F7FA] border border-[#E2E6EB] overflow-hidden shadow-sm">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                  alt="Software engineers reviewing system designs"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 lg:py-28 bg-[#F5F7FA] border-b border-[#E2E6EB]">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white border border-[#E2E6EB] p-8 sm:p-12 space-y-4">
              <span className="text-xs font-mono text-[#D4AF6A] tracking-widest uppercase font-semibold">Our Mission</span>
              <h3 className="text-2xl sm:text-3xl font-heading font-semibold text-[#17191B]">
                Delivering Innovative Software &amp; Scalable Systems
              </h3>
              <p className="text-sm text-[#5A626A] leading-relaxed font-light">
                To engineer bespoke software platforms, modernize mission-critical systems, and empower the next
                generation of engineers through practical, high-standard professional development programs.
              </p>
            </div>

            <div className="bg-white border border-[#E2E6EB] p-8 sm:p-12 space-y-4">
              <span className="text-xs font-mono text-[#D4AF6A] tracking-widest uppercase font-semibold">Our Vision</span>
              <h3 className="text-2xl sm:text-3xl font-heading font-semibold text-[#17191B]">
                Innovation. Engineering. Growth.
              </h3>
              <p className="text-sm text-[#5A626A] leading-relaxed font-light">
                To be the technology partner of choice known for engineering excellence, intellectual honesty,
                and sustainable digital architectures that drive long-term business progress.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Team Members */}
      <TeamMembersSection />

      {/* Engineering Philosophy & Core Values */}
      <section className="py-20 lg:py-32 bg-[#F5F7FA] border-b border-[#E2E6EB]">
        <div className="site-container">
          <div className="max-w-2xl mb-16 space-y-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#2563EB]">
              Guiding Tenets
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#17191B]">
              Core Engineering Values
            </h2>
            <p className="text-[#5A626A] text-base font-light">
              Principles that govern our architecture decisions and client partnerships every day.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border border-[#E2E6EB] p-6 space-y-3 bg-white">
              <Compass className="w-5 h-5 text-[#0B1F44]" />
              <h4 className="text-lg font-heading font-semibold text-[#17191B]">
                Innovation with Purpose
              </h4>
              <p className="text-xs text-[#5A626A] leading-relaxed">
                Choose technologies that provide tangible leverage and resilience, avoiding fleeting fads.
              </p>
            </div>

            <div className="border border-[#E2E6EB] p-6 space-y-3 bg-white">
              <ShieldCheck className="w-5 h-5 text-[#0B1F44]" />
              <h4 className="text-lg font-heading font-semibold text-[#17191B]">
                Verifiable Quality
              </h4>
              <p className="text-xs text-[#5A626A] leading-relaxed">
                No system is production-ready until it is strictly typed, tested, documented, and verified under load.
              </p>
            </div>

            <div className="border border-[#E2E6EB] p-6 space-y-3 bg-white">
              <HeartHandshake className="w-5 h-5 text-[#0B1F44]" />
              <h4 className="text-lg font-heading font-semibold text-[#17191B]">
                Intellectual Honesty
              </h4>
              <p className="text-xs text-[#5A626A] leading-relaxed">
                We give candid technical assessments, guiding clients toward what will truly serve their operational goals.
              </p>
            </div>

            <div className="border border-[#E2E6EB] p-6 space-y-3 bg-white">
              <Code2 className="w-5 h-5 text-[#0B1F44]" />
              <h4 className="text-lg font-heading font-semibold text-[#17191B]">
                Sustainable Growth
              </h4>
              <p className="text-xs text-[#5A626A] leading-relaxed">
                We construct systems and mentor engineers for enduring success, building capabilities that compound.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner
        headline="Looking for an engineering partner you can depend on?"
        subline="Let's discuss how Wolvexis Technologies can engineer your next critical digital system."
        buttonText="Start a Conversation"
      />
    </div>
  )
}
