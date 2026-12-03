import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { INSIGHTS } from "@/lib/data/site-content"
import { InsightCard } from "@/components/cards/insight-card"
import { CtaBanner } from "@/components/sections/cta-banner"
import { PageHero } from "@/components/layout/page-hero"
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo/site-config"

export const metadata: Metadata = {
  title: "Insights & Perspectives — Software Engineering Strategy",
  description:
    "Pragmatic articles on enterprise software architecture, legacy system modernization, Next.js optimization, and scalable software design by the Wolvexis Technologies engineering team.",
  alternates: {
    canonical: `${SITE_URL}/insights`,
  },
  openGraph: {
    title: "Engineering Insights & Perspectives | Wolvexis Technologies",
    description:
      "Architecture essays, digital transformation notes, and practical engineering perspectives from Wolvexis Technologies.",
    url: `${SITE_URL}/insights`,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Wolvexis Technologies Engineering Insights" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Insights — Wolvexis Technologies",
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function InsightsPage() {
  const featured = INSIGHTS[0]

  return (
    <div className="flex flex-col">
      <PageHero
        badge="Engineering Perspectives"
        title="Perspectives on technology and engineering."
        description="Thoughtful, experience-driven analyses on building dependable systems, making architectural trade-offs, and modernizing critical business operations."
      />

      {/* Featured Insight Article */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E2E6EB]">
        <div className="site-container">
          <span className="text-xs font-bold tracking-wider uppercase text-[#2563EB] block mb-8">
            Featured Perspective
          </span>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#F5F7FA] border border-[#E2E6EB] p-8 lg:p-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3 text-xs text-[#5A626A]">
                <span className="bg-[#0B1F44] text-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                  {featured.category}
                </span>
                <span>{featured.publishedDate}</span>
                <span>•</span>
                <span>{featured.readTime}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-[#17191B] leading-tight">
                {featured.title}
              </h2>

              <p className="text-sm sm:text-base text-[#5A626A] leading-relaxed font-light">
                {featured.summary}
              </p>

              <div className="pt-2">
                <Link
                  href={featured.href}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#0B1F44] hover:text-[#2563EB] transition-colors"
                >
                  <span>Read Full Article</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D4AF6A]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-16/10 w-full overflow-hidden bg-white border border-[#E2E6EB]">
                <Image
                  src={featured.image}
                  alt={`${featured.title} — featured engineering article by Wolvexis Technologies`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Articles Grid */}
      <section className="py-20 lg:py-32 bg-[#F5F7FA]">
        <div className="site-container">
          <div className="max-w-2xl mb-12 space-y-3">
            <h3 className="text-2xl sm:text-3xl font-heading font-semibold text-[#17191B]">
              All Engineering Perspectives
            </h3>
            <p className="text-sm text-[#5A626A]">
              Carefully written technical essays grounded in day-to-day software engineering reality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INSIGHTS.map((insight) => (
              <InsightCard key={insight.id} insight={insight} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner
        headline="Have questions about software architecture or technology choice?"
        subline="Connect directly with our engineering team for an unvarnished technical assessment."
        buttonText="Discuss Your Architecture"
      />
    </div>
  )
}
