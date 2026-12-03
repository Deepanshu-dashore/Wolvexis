import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, CheckCircle2, Layers, Cpu, Code2, Cloud, Workflow, Sparkles } from "lucide-react"
import { SERVICES, PROJECTS } from "@/lib/data/site-content"
import { CtaBanner } from "@/components/sections/cta-banner"
import { PageHero } from "@/components/layout/page-hero"
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo/site-config"

export const metadata: Metadata = {
  title: "What We Do — Enterprise Engineering Capabilities",
  description:
    "Explore Wolvexis Technologies' capabilities: Enterprise Software Development, Digital Product Engineering, Web & App Development, Cloud Architecture, Business Process Automation, and Technology Consulting.",
  alternates: {
    canonical: `${SITE_URL}/what-we-do`,
  },
  openGraph: {
    title: "What We Do — Enterprise Engineering Capabilities | Wolvexis Technologies",
    description:
      "Custom software platforms, SaaS product engineering, Next.js web applications, cloud-native backend systems, and automated workflows.",
    url: `${SITE_URL}/what-we-do`,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Wolvexis Technologies Capabilities & Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "What We Do — Wolvexis Technologies",
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function WhatWeDoPage() {
  const serviceIcons = [Layers, Sparkles, Code2, Cloud, Workflow, Cpu]

  return (
    <div className="flex flex-col">
      <PageHero
        badge="Capabilities & Services"
        title="Technology capabilities designed for real-world challenges."
        description="We design, build, and modernize software systems that power operations, streamline workflows, and adapt to organizational scale."
      />

      {/* Capability Quick Navigation Strip */}
      <section className="bg-[#F5F7FA] border-b border-[#E2E6EB] py-6 sticky top-[60px] z-30 hidden md:block">
        <div className="site-container flex items-center gap-6 overflow-x-auto no-scrollbar text-xs font-semibold uppercase tracking-wider text-[#5A626A]">
          <span className="text-[#0B1F44]">Quick Jump:</span>
          {SERVICES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="hover:text-[#2563EB] whitespace-nowrap transition-colors"
            >
              {s.title}
            </a>
          ))}
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="py-20 lg:py-28 bg-white space-y-24">
        <div className="site-container space-y-24">
          {SERVICES.map((service, index) => {
            const Icon = serviceIcons[index] || Layers
            const isReversed = index % 2 === 1
            const relatedProject = PROJECTS.find((p) =>
              p.technologies.some((t) => service.technologies.includes(t))
            )

            return (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-32 pt-8 border-t border-[#E2E6EB] first:border-0 first:pt-0"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
                    isReversed ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Text Description */}
                  <div className={`lg:col-span-7 space-y-6 ${isReversed ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#F5F7FA] border border-[#E2E6EB] flex items-center justify-center text-[#0B1F44]">
                        <Icon className="w-5 h-5 text-[#0B1F44]" />
                      </div>
                      <span className="text-xs font-mono text-[#D4AF6A] tracking-widest uppercase font-semibold">
                        Service 0{index + 1}
                      </span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#17191B] leading-tight">
                      {service.title}
                    </h2>

                    <p className="text-base text-[#0B1F44] font-medium leading-relaxed">
                      {service.tagline}
                    </p>

                    <p className="text-sm text-[#5A626A] leading-relaxed">
                      {service.longDescription}
                    </p>

                    {/* Business Impact */}
                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#17191B]">
                        Business Impact &amp; Value
                      </h4>
                      <ul className="space-y-2">
                        {service.businessImpact.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-xs text-[#5A626A]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Capabilities bullets */}
                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#17191B]">
                        Key Deliverables
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.capabilities.map((cap) => (
                          <div
                            key={cap}
                            className="bg-[#F5F7FA] border border-[#E2E6EB] p-2.5 text-xs text-[#17191B]"
                          >
                            {cap}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technology Stack Matrix */}
                    <div className="pt-2">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#5A626A] block mb-2">
                        Verified Technologies
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {service.technologies.map((t) => (
                          <span
                            key={t}
                            className="text-[11px] font-mono bg-white border border-[#E2E6EB] text-[#0B1F44] px-2.5 py-1"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Related Project Link */}
                    {relatedProject && (
                      <div className="pt-4 border-t border-[#E2E6EB] flex items-center justify-between">
                        <span className="text-xs text-[#5A626A]">
                          Applied In: <strong className="text-[#17191B]">{relatedProject.title}</strong>
                        </span>
                        <Link
                          href={relatedProject.href}
                          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-bold text-[#0B1F44] hover:text-[#2563EB] transition-colors"
                        >
                          <span>View Case Study</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF6A]" />
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* Imagery */}
                  <div className={`lg:col-span-5 ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="relative aspect-4/3 w-full bg-[#F5F7FA] border border-[#E2E6EB] overflow-hidden shadow-sm group">
                      <Image
                        src={service.image}
                        alt={`${service.title} — enterprise software engineering by Wolvexis Technologies`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA Banner */}
      <CtaBanner
        headline="Ready to strengthen your enterprise technology?"
        subline="Talk with our technical leads to assess your current systems, architecture, and modernization goals."
        buttonText="Discuss Your Needs"
      />
    </div>
  )
}
