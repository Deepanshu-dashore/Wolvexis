import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react"
import { INDUSTRIES, PROJECTS } from "@/lib/data/site-content"
import { CtaBanner } from "@/components/sections/cta-banner"
import { PageHero } from "@/components/layout/page-hero"
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo/site-config"

export const metadata: Metadata = {
  title: "Industries Served — Pragmatic Sector Solutions",
  description:
    "Explore how Wolvexis Technologies addresses real-world operational challenges across Retail & Commerce, Education, Agriculture, Business Services, and Community & Public Platforms.",
  alternates: {
    canonical: `${SITE_URL}/industries`,
  },
  openGraph: {
    title: "Industries Served | Wolvexis Technologies",
    description:
      "Domain-focused software platforms for retail, education, agritech, professional services, and community publishing.",
    url: `${SITE_URL}/industries`,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Industries Served by Wolvexis Technologies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Industries Served — Wolvexis Technologies",
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function IndustriesPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="Industry Focus"
        title="Sector challenges addressed with pragmatic engineering."
        description="We apply proven software engineering disciplines to solve concrete domain bottlenecks. Our experience spans commercial retail, educational facilities, sustainable agriculture, and community archives."
      />

      {/* Industries List */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="site-container space-y-24">
          {INDUSTRIES.map((industry, index) => {
            const isReversed = index % 2 === 1
            const relatedProjects = PROJECTS.filter((p) =>
              industry.relatedProjectIds.includes(p.id)
            )

            return (
              <div
                key={industry.id}
                id={industry.id}
                className="scroll-mt-32 pt-12 border-t border-[#E2E6EB] first:border-0 first:pt-0"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                  {/* Left Column: Context & Challenges */}
                  <div className={`lg:col-span-7 space-y-8 ${isReversed ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="space-y-3">
                      <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF6A] font-semibold">
                        Sector 0{index + 1}
                      </span>
                      <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#17191B]">
                        {industry.title}
                      </h2>
                      <p className="text-base text-[#0B1F44] font-medium leading-relaxed">
                        {industry.summary}
                      </p>
                    </div>

                    {/* Operational Challenges */}
                    <div className="bg-[#FDF1F4] border border-[#EF476F]/20 p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EF476F]">
                        <AlertCircle className="w-4 h-4 text-[#EF476F]" />
                        <span>Core Operational Challenges</span>
                      </div>
                      <ul className="space-y-2">
                        {industry.challenges.map((ch) => (
                          <li key={ch} className="text-xs text-[#17191B]/85 leading-relaxed pl-2 border-l-2 border-[#EF476F]">
                            {ch}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technological Solutions */}
                    <div className="bg-[#F5F7FA] border border-[#E2E6EB] p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1F44]">
                        <CheckCircle2 className="w-4 h-4 text-[#0B1F44]" />
                        <span>Engineered Solutions</span>
                      </div>
                      <ul className="space-y-2">
                        {industry.solutions.map((sol) => (
                          <li key={sol} className="text-xs text-[#5A626A] leading-relaxed flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0B1F44] mt-1.5 shrink-0" />
                            <span>{sol}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Related Projects */}
                    {relatedProjects.length > 0 && (
                      <div className="space-y-3 pt-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#5A626A]">
                          Applicable Case Studies
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {relatedProjects.map((p) => (
                            <Link
                              key={p.id}
                              href={p.href}
                              className="group block bg-white border border-[#E2E6EB] p-4 transition-all hover:border-[#0B1F44] hover:shadow-xs"
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-bold text-[#0B1F44] group-hover:text-[#2563EB] transition-colors">
                                  {p.title}
                                </span>
                                <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF6A]" />
                              </div>
                              <p className="text-[11px] text-[#5A626A] line-clamp-2">
                                {p.summary}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Visual */}
                  <div className={`lg:col-span-5 ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="relative aspect-4/3 w-full bg-[#F5F7FA] border border-[#E2E6EB] overflow-hidden shadow-sm">
                      <Image
                        src={industry.image}
                        alt={`${industry.title} — industry software solutions by Wolvexis Technologies`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA */}
      <CtaBanner
        headline="Have sector-specific operational bottlenecks?"
        subline="Discuss your workflows and industry requirements with our software engineers."
        buttonText="Discuss Your Industry Challenge"
      />
    </div>
  )
}
