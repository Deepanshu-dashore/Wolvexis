import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Briefcase,
  GraduationCap,
  Clock,
  Sparkles,
  ShieldCheck,
  ChevronRight,
} from "lucide-react"
import { CAREER_ROLES, getRoleBySlug } from "@/lib/data/careers-content"
import { PageHero } from "@/components/layout/page-hero"
import { CtaBanner } from "@/components/sections/cta-banner"
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo/site-config"

interface JobPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return CAREER_ROLES.map((role) => ({
    slug: role.slug,
  }))
}

export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
  const { slug } = await params
  const role = getRoleBySlug(slug)
  if (!role) return { title: "Role Not Found" }

  const url = `${SITE_URL}/careers/${role.slug}`

  return {
    title: `${role.title} — Careers & Internships`,
    description: role.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${role.title} | Wolvexis Technologies Careers`,
      description: role.description,
      url,
      type: "website",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: `${role.title} at Wolvexis Technologies` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${role.title} — Wolvexis Technologies`,
      description: role.description,
      images: [DEFAULT_OG_IMAGE],
    },
  }
}

export default async function JobDetailPage({ params }: JobPageProps) {
  const { slug } = await params
  const role = getRoleBySlug(slug)

  if (!role) {
    notFound()
  }

  const isInternship = role.category === "internship"

  const jobJsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: role.title,
    description: role.description,
    employmentType: isInternship ? "INTERN" : "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: "Wolvexis Technologies",
      sameAs: SITE_URL,
      logo: `${SITE_URL}/company-logo.png`,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Indore",
        addressRegion: "Madhya Pradesh",
        addressCountry: "IN",
      },
    },
    url: `${SITE_URL}/careers/${role.slug}`,
  }

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobJsonLd) }}
      />
      {/* Editorial Hero with Interactive GhostFibers Canvas Background */}
      <PageHero
        badge={
          <div className="flex items-center gap-2">
            <Link
              href="/careers"
              className="inline-flex items-center gap-1.5 text-xs uppercase font-mono tracking-widest text-white/70 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Careers</span>
            </Link>
            <span className="text-white/40">•</span>
            <span className="text-xs uppercase font-mono tracking-widest text-[#D4AF6A]">
              {isInternship ? "Student Internship" : "Experienced Role"}
            </span>
          </div>
        }
        title={role.title}
        description={role.description}
      >
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <Link
            href={`/careers/apply?role=${encodeURIComponent(role.title)}`}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#5227FF] hover:bg-[#4318FF] text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md hover:shadow-lg transition-all"
          >
            <span>Apply for this Position</span>
            <ArrowUpRight className="w-4 h-4 text-white" />
          </Link>
          <span className="text-xs font-mono text-white/75 bg-white/10 px-3.5 py-2 rounded-full border border-white/15">
            {role.type}
          </span>
        </div>
      </PageHero>

      {/* Overview & Quick Info Strip */}
      <section className="bg-white border-b border-[#E2E6EB] py-12">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#F8F9FA] p-6 rounded-2xl border border-[#E2E6EB]/80 space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#5A626A] font-semibold">
                Technology Focus
              </span>
              <p className="text-sm font-semibold text-[#17191B] font-mono leading-relaxed">
                {role.focus}
              </p>
            </div>

            <div className="bg-[#F8F9FA] p-6 rounded-2xl border border-[#E2E6EB]/80 space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#5A626A] font-semibold">
                Engagement Model
              </span>
              <p className="text-sm font-semibold text-[#17191B] leading-relaxed">
                {role.stipendNote || "Full-Time / Continuous Employment"}
              </p>
            </div>

            <div className="bg-[#F8F9FA] p-6 rounded-2xl border border-[#E2E6EB]/80 space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#5A626A] font-semibold">
                Verification &amp; Credential
              </span>
              <p className="text-sm font-semibold text-[#17191B] leading-relaxed">
                {isInternship ? "Official Verifiable Certificate & Recommendation" : "Senior Engineering Mentorship & Autonomy"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Role Specifications */}
      <section className="py-16 lg:py-24 bg-[#F5F7FA] border-b border-[#E2E6EB]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Content Column */}
            <div className="lg:col-span-8 space-y-12">
              {/* Detailed Overview */}
              <div className="bg-white border border-[#E2E6EB] rounded-2xl p-8 space-y-4">
                <h2 className="text-2xl font-bold font-heading text-[#17191B]">
                  Role Overview
                </h2>
                <p className="text-base text-[#475569] leading-relaxed font-light">
                  {role.overview}
                </p>
              </div>

              {/* Responsibilities */}
              <div className="bg-white border border-[#E2E6EB] rounded-2xl p-8 space-y-6">
                <h2 className="text-2xl font-bold font-heading text-[#17191B]">
                  What You Will Own &amp; Deliver
                </h2>
                <div className="space-y-3.5">
                  {role.responsibilities.map((resp, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#5227FF] shrink-0 mt-0.5" />
                      <p className="text-sm text-[#334155] leading-relaxed">
                        {resp}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Requirements & Expectations */}
              <div className="bg-white border border-[#E2E6EB] rounded-2xl p-8 space-y-6">
                <h2 className="text-2xl font-bold font-heading text-[#17191B]">
                  Candidate Requirements
                </h2>
                <div className="space-y-3.5">
                  {role.requirements.map((req, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <p className="text-sm text-[#334155] leading-relaxed">
                        {req}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* What We Offer */}
              <div className="bg-white border border-[#E2E6EB] rounded-2xl p-8 space-y-6">
                <h2 className="text-2xl font-bold font-heading text-[#17191B]">
                  What We Offer &amp; Growth Guarantees
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {role.whatWeOffer.map((offer, i) => (
                    <div key={i} className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E2E6EB] space-y-1.5">
                      <Sparkles className="w-4 h-4 text-[#D4AF6A]" />
                      <p className="text-xs font-semibold text-[#17191B]">{offer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sticky Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-[#E2E6EB] rounded-2xl p-6 sm:p-8 space-y-6 sticky top-24">
                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#5227FF] font-semibold">
                    Application Process
                  </span>
                  <h3 className="text-xl font-bold font-heading text-[#17191B]">
                    Ready to Apply?
                  </h3>
                  <p className="text-xs text-[#5A626A] leading-relaxed">
                    Submit your details, portfolio or GitHub profile, and a brief description of past projects.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <Link
                    href={`/careers/apply?role=${encodeURIComponent(role.title)}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#5227FF] hover:bg-[#4318FF] text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md hover:shadow-lg transition-all"
                  >
                    <span>Submit Application</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/careers/status"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#F5F7FA] hover:bg-[#EAEFF5] text-[#17191B] text-xs font-semibold rounded-full border border-[#E2E6EB] transition-colors"
                  >
                    <span>Track Existing Application</span>
                  </Link>
                </div>

                <div className="pt-4 border-t border-[#E2E6EB] space-y-3">
                  <div className="flex items-center gap-2.5 text-xs text-[#5A626A]">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>No hidden fees or placement charges</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-[#5A626A]">
                    <Clock className="w-4 h-4 text-[#5227FF] shrink-0" />
                    <span>Application review within 3-5 business days</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <CtaBanner
        headline="Have questions before applying?"
        subline="Reach out to our engineering mentorship coordination team for curriculum specifics or scheduling questions."
        buttonText="Contact Engineering Team"
        href="/contact"
      />
    </div>
  )
}
