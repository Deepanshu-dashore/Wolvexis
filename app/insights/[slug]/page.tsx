import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Clock, Calendar, User, ArrowUpRight } from "lucide-react"
import { INSIGHTS } from "@/lib/data/site-content"
import { CtaBanner } from "@/components/sections/cta-banner"
import { PageHero } from "@/components/layout/page-hero"
import { SITE_URL, buildSocialMetadata } from "@/lib/seo/site-config"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return INSIGHTS.map((insight) => ({
    slug: insight.id,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const insight = INSIGHTS.find((i) => i.id === slug)

  if (!insight) {
    return {
      title: "Article Not Found",
    }
  }

  const url = `${SITE_URL}/insights/${insight.id}`
  const rawImageUrl = insight.image
    ? insight.image.startsWith("http")
      ? insight.image
      : `${SITE_URL}${insight.image}`
    : undefined
  const imageUrl =
    rawImageUrl && rawImageUrl.includes("images.unsplash.com") && !rawImageUrl.includes("&h=")
      ? `${rawImageUrl}&h=630`
      : rawImageUrl

  return {
    title: `${insight.title} — Insights`,
    description: insight.summary,
    alternates: { canonical: url },
    ...buildSocialMetadata({
      title: `${insight.title} | Wolvexis Technologies`,
      description: insight.summary,
      path: `/insights/${insight.id}`,
      type: "article",
      authors: [insight.author.name],
      ...(imageUrl
        ? {
            imageUrl,
            imageWidth: 1200,
            imageHeight: 630,
            imageType: imageUrl.endsWith(".png") ? "image/png" : "image/jpeg",
          }
        : {}),
      imageAlt: insight.title,
      twitterTitle: insight.title,
    }),
  }
}

export default async function InsightDetailPage({ params }: Props) {
  const { slug } = await params
  const insight = INSIGHTS.find((i) => i.id === slug)

  if (!insight) {
    notFound()
  }

  const relatedInsights = INSIGHTS.filter((i) => i.id !== insight.id)

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: insight.title,
    description: insight.summary,
    image: insight.image.startsWith("http") ? insight.image : `${SITE_URL}${insight.image}`,
    datePublished: insight.publishedDate,
    author: {
      "@type": "Person",
      name: insight.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: "Wolvexis Technologies",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/company-logo.png`,
      },
    },
    mainEntityOfPage: `${SITE_URL}/insights/${insight.id}`,
  }

  return (
    <article className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {/* Editorial Article Header */}
      <PageHero
        badge={
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#D4AF6A] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Insights</span>
            </Link>
            <span className="text-white/40">•</span>
            <span className="bg-white/10 text-[11px] uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-full text-white">
              {insight.category}
            </span>
          </div>
        }
        title={insight.title}
        description=""
      >
        <div className="flex flex-wrap items-center gap-6 text-xs text-white/80 pt-2 border-t border-white/20">
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-[#D4AF6A]" />
            <span>{insight.publishedDate}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#D4AF6A]" />
            <span>{insight.readTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <User className="w-3.5 h-3.5 text-[#D4AF6A]" />
            <span>{insight.author.name}</span>
          </div>
        </div>
      </PageHero>

      {/* Article Body */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Main Article Content */}
            <div className="lg:col-span-8 space-y-12">
              {/* Featured Image */}
              <div className="relative aspect-16/9 w-full bg-[#F5F7FA] border border-[#E2E6EB] overflow-hidden shadow-xs">
                <Image
                  src={insight.image}
                  alt={`${insight.title} — ${insight.category} article visual by Wolvexis Technologies`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-cover"
                />
              </div>

              {/* Introduction Callout */}
              <div className="border-l-4 border-[#2563EB] pl-6 py-2 bg-[#F5F7FA] text-base sm:text-lg text-[#17191B] font-light leading-relaxed italic">
                {insight.content.intro}
              </div>

              {/* Article Sections */}
              <div className="space-y-10">
                {insight.content.sections.map((sec) => (
                  <div key={sec.heading} className="space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-[#17191B]">
                      {sec.heading}
                    </h2>
                    <p className="text-base text-[#5A626A] leading-relaxed font-light">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Conclusion */}
              <div className="bg-[#0B1F44] text-white p-8 sm:p-10 space-y-3">
                <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF6A] font-semibold">
                  Key Takeaway
                </span>
                <p className="text-lg font-heading text-white leading-relaxed">
                  {insight.content.conclusion}
                </p>
              </div>

              {/* Author Bio Box */}
              <div className="border-t border-[#E2E6EB] pt-8 flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono text-[#5A626A] uppercase block">Written By</span>
                  <span className="text-sm font-bold text-[#17191B]">{insight.author.name}</span>
                  <span className="text-xs text-[#5A626A] block">{insight.author.role}</span>
                </div>
                <Link
                  href="/contact"
                  className="text-xs font-bold uppercase tracking-wider text-[#0B1F44] hover:text-[#2563EB] transition-colors"
                >
                  Discuss This Topic →
                </Link>
              </div>
            </div>

            {/* Sidebar: Related Articles */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-[#F5F7FA] border border-[#E2E6EB] p-6 space-y-6">
                <h3 className="text-xs font-bold tracking-wider uppercase text-[#17191B]">
                  More Perspectives
                </h3>
                <div className="space-y-4">
                  {relatedInsights.map((rel) => (
                    <Link
                      key={rel.id}
                      href={rel.href}
                      className="group block bg-white border border-[#E2E6EB] p-4 transition-all hover:border-[#0B1F44]"
                    >
                      <span className="text-[10px] font-mono uppercase text-[#2563EB] block mb-1 font-semibold">
                        {rel.category}
                      </span>
                      <h4 className="text-sm font-heading font-semibold text-[#17191B] group-hover:text-[#0B1F44] leading-snug">
                        {rel.title}
                      </h4>
                      <div className="mt-2 flex items-center justify-between text-[11px] text-[#5A626A]">
                        <span>{rel.readTime}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF6A]" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner
        headline="Have an engineering initiative to evaluate?"
        subline="Our technical team is ready to discuss architecture, roadmaps, and delivery execution."
        buttonText="Start a Conversation"
      />
    </article>
  )
}
