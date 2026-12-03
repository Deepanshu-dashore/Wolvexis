"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { ChevronDown, ShieldCheck, Mail, AlertTriangle, ArrowUpRight } from "lucide-react"

export interface LegalTocItem {
  id: string
  title: string
}

export interface LegalPageLayoutProps {
  title: string
  subtitle: string
  effectiveDate: string
  lastUpdated: string
  toc: LegalTocItem[]
  children: React.ReactNode
  activeSlug: string
}

const LEGAL_DOCS = [
  { slug: "privacy", title: "Privacy Policy", href: "/privacy" },
  { slug: "terms", title: "Terms and Conditions", href: "/terms" },
  { slug: "disclaimer", title: "Company & Educational Disclaimer", href: "/disclaimer" },
  { slug: "internship-policy", title: "Internship Policy", href: "/internship-policy" },
  { slug: "certificate-policy", title: "Certificate Issuance & Verification", href: "/certificate-policy" },
  { slug: "copyright", title: "Copyright & Intellectual Property", href: "/copyright" },
  { slug: "code-of-conduct", title: "Code of Conduct & Equal Opportunity", href: "/code-of-conduct" },
  { slug: "refund-policy", title: "Refund & Cancellation Policy", href: "/refund-policy" },
  { slug: "cookie-policy", title: "Cookie Policy", href: "/cookie-policy" },
  { slug: "grievance", title: "Grievance Redressal Mechanism", href: "/grievance" },
  { slug: "verify-certificate", title: "Credential Verification Portal", href: "/verify-certificate" },
]

export function LegalPageLayout({
  title,
  subtitle,
  effectiveDate,
  lastUpdated,
  toc,
  children,
  activeSlug,
}: LegalPageLayoutProps) {
  const [activeSection, setActiveSection] = useState<string>("")

  useEffect(() => {
    const handleScroll = () => {
      const headings = toc.map((item) => document.getElementById(item.id)).filter(Boolean)
      const scrollPosition = window.scrollY + 140

      for (let i = headings.length - 1; i >= 0; i--) {
        const heading = headings[i]
        if (heading && heading.offsetTop <= scrollPosition) {
          setActiveSection(heading.id)
          break
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [toc])

  return (
    <div className="bg-white text-[#0F172A] min-h-screen">
      {/* Editorial Header Section matching Dovetail Legal */}
      <section className="pt-12 sm:pt-16 pb-10 border-b border-[#E2E8F0]">
        <div className="site-container">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-[11px] font-mono tracking-widest uppercase text-[#64748B] mb-6">
            <Link href="/" className="hover:text-[#0F172A] transition-colors">
              HOME
            </Link>
            <span>/</span>
            <span className="text-[#0F172A] font-semibold">LEGAL &amp; COMPLIANCE</span>
          </div>

          {/* Giant Title matching reference */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-[#0F172A] tracking-tight leading-[1.1] mb-6 max-w-4xl">
            {title}
          </h1>

          <p className="text-base sm:text-lg text-[#475569] max-w-3xl leading-relaxed mb-6 font-normal">
            {subtitle}
          </p>

          {/* Metadata & Statutory Information */}
          <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs font-mono text-[#64748B] pt-4 border-t border-[#F1F5F9]">
            <div>
              Effective: <span className="text-[#0F172A] font-medium">{effectiveDate}</span>
            </div>
            <div>
              Last Updated: <span className="text-[#0F172A] font-medium">{lastUpdated}</span>
            </div>
            <div>
              Statutory Jurisdiction: <span className="text-[#0F172A] font-medium">Republic of India</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#2563EB]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>DPDP Act (India) Compliant</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mandatory Corporate Positioning Transparency Banner */}
      <div className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="site-container py-3.5 flex items-start sm:items-center gap-3 text-xs text-[#334155]">
          <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5 sm:mt-0" />
          <p className="leading-relaxed">
            <strong className="text-[#0F172A]">Mandatory Disclosure:</strong> Wolvexis Technologies is an independent technology company focused on building software solutions, developing digital products, creating practical project opportunities, and supporting professional growth. It is not an educational institution, university, or college, and holds no government academic affiliations.
          </p>
        </div>
      </div>

      {/* 3-Column Editorial Grid matching Dovetail Reference */}
      <div className="site-container py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
          {/* COLUMN 1: Left Sticky Navigation (Legal Directory) */}
          <aside className="lg:col-span-3 sticky top-24 hidden lg:block space-y-6">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0F172A] mb-3">
                <ChevronDown className="w-3.5 h-3.5 text-[#64748B]" />
                <span>Legal</span>
              </div>
              <nav className="space-y-1">
                {LEGAL_DOCS.map((doc) => {
                  const isActive = doc.slug === activeSlug
                  return (
                    <Link
                      key={doc.slug}
                      href={doc.href}
                      className={`block py-1.5 text-[13px] leading-snug transition-colors ${
                        isActive
                          ? "text-[#0F172A] font-semibold underline underline-offset-4 decoration-[#5227FF] decoration-2"
                          : "text-[#64748B] hover:text-[#0F172A]"
                      }`}
                    >
                      {doc.title}
                    </Link>
                  )
                })}
              </nav>
            </div>

            {/* Quick Compliance Card */}
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 text-xs">
              <span className="font-mono text-[10px] text-[#64748B] uppercase tracking-wider block font-semibold">
                Official Compliance Desk
              </span>
              <p className="text-[#475569] text-[12px] leading-relaxed">
                For DPDP rights, certificate queries, or legal notices, contact our compliance team.
              </p>
              <a
                href="mailto:legal@wolvexistechnologies.cloud"
                className="inline-flex items-center gap-1 text-[#2563EB] hover:text-[#1D4ED8] font-mono text-[11px] underline pt-1"
              >
                <Mail className="w-3 h-3" />
                <span>legal@wolvexistechnologies.cloud</span>
              </a>
            </div>
          </aside>

          {/* COLUMN 2: Middle Content (Document Body) */}
          <main className="lg:col-span-6 w-full max-w-none">
            <article className="prose prose-slate max-w-none text-[15px] leading-relaxed text-[#334155] space-y-8">
              {children}
            </article>
          </main>

          {/* COLUMN 3: Right Sticky Outline (On This Page Table of Contents) */}
          <aside className="lg:col-span-3 sticky top-24 hidden lg:block">
            {toc.length > 0 && (
              <div className="pl-4 border-l border-[#E2E8F0] space-y-3">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#94A3B8] font-semibold block">
                  On This Page
                </span>
                <nav className="space-y-2 text-[12.5px] max-h-[calc(100vh-140px)] overflow-y-auto no-scrollbar pr-2">
                  {toc.map((item, idx) => {
                    const isCurrent = activeSection === item.id
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={`block leading-snug transition-colors ${
                          isCurrent
                            ? "text-[#5227FF] font-semibold"
                            : "text-[#64748B] hover:text-[#0F172A]"
                        }`}
                      >
                        <span className="mr-1.5 text-[#94A3B8] font-mono">{idx + 1}.</span>
                        <span>{item.title}</span>
                      </a>
                    )
                  })}
                </nav>

                <div className="pt-4 border-t border-[#F1F5F9]">
                  <Link
                    href="/verify-certificate"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5227FF] hover:underline"
                  >
                    <span>Verify Credential Portal</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  )
}

export default LegalPageLayout
