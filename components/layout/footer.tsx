import Link from "next/link"
import { ShieldCheck, ArrowUpRight } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#06080F] text-white border-t border-white/10 mt-auto font-sans">
      {/* Top subtle border & matrix texture hint */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="site-container pt-16 pb-12 lg:pt-20 lg:pb-16">
        {/* Multi-Column Grid matching Dovetail clean hierarchy */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-10 xl:gap-12">
          {/* Column 1: PLATFORM & CAPABILITIES */}
          <div className="space-y-4">
            <span className="text-[11px] font-mono tracking-widest uppercase text-[#717886] font-semibold block">
              PLATFORM
            </span>
            <ul className="space-y-2.5 text-[13px] text-[#A1A7B5]">
              <li>
                <Link href="/what-we-do#enterprise-software" className="hover:text-white transition-colors block">
                  Enterprise Software
                </Link>
              </li>
              <li>
                <Link href="/what-we-do#digital-product-engineering" className="hover:text-white transition-colors inline-flex items-center gap-1.5">
                  <span>Digital Products</span>
                  <span className="text-[9px] font-mono px-1.5 py-0.2 bg-white/10 text-white rounded font-medium">LIVE</span>
                </Link>
              </li>
              <li>
                <Link href="/what-we-do#cloud-backend-engineering" className="hover:text-white transition-colors block">
                  Cloud &amp; Backend
                </Link>
              </li>
              <li>
                <Link href="/what-we-do#business-process-automation" className="hover:text-white transition-colors block">
                  Process Automation
                </Link>
              </li>
              <li>
                <Link href="/what-we-do#web-app-development" className="hover:text-white transition-colors block">
                  Web &amp; Applications
                </Link>
              </li>
              <li>
                <Link href="/what-we-do" className="hover:text-white transition-colors block">
                  Architecture Blueprints
                </Link>
              </li>
              <li>
                <Link href="/what-we-do" className="hover:text-white transition-colors block">
                  API &amp; Integrations
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: USE CASES & ROLES */}
          <div className="space-y-4">
            <span className="text-[11px] font-mono tracking-widest uppercase text-[#717886] font-semibold block">
              INDUSTRIES
            </span>
            <ul className="space-y-2.5 text-[13px] text-[#A1A7B5]">
              <li>
                <Link href="/industries#retail" className="hover:text-white transition-colors block">
                  Retail &amp; Commerce
                </Link>
              </li>
              <li>
                <Link href="/industries#education" className="hover:text-white transition-colors block">
                  Education &amp; Learning
                </Link>
              </li>
              <li>
                <Link href="/industries#agritech" className="hover:text-white transition-colors block">
                  Agritech &amp; Supply Chain
                </Link>
              </li>
              <li>
                <Link href="/industries#culture" className="hover:text-white transition-colors block">
                  Culture &amp; Publishing
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-white transition-colors block">
                  Enterprise POS Systems
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-white transition-colors block">
                  Resource Scheduling
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-white transition-colors block">
                  Inventory Automation
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: SELECTED WORK */}
          <div className="space-y-4">
            <span className="text-[11px] font-mono tracking-widest uppercase text-[#717886] font-semibold block">
              SELECTED WORK
            </span>
            <ul className="space-y-2.5 text-[13px] text-[#A1A7B5]">
              <li>
                <Link href="/projects/billing-application" className="hover:text-white transition-colors block">
                  OmniRetail™ POS Core
                </Link>
              </li>
              <li>
                <Link href="/projects/library-sms" className="hover:text-white transition-colors block">
                  AeroLib™ Facility Suite
                </Link>
              </li>
              <li>
                <Link href="/projects/raman-green" className="hover:text-white transition-colors block">
                  AgriDirect™ Commerce
                </Link>
              </li>
              <li>
                <Link href="/projects/mharo-nimar" className="hover:text-white transition-colors block">
                  HeritageConnect™ Archive
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-white hover:text-[#5227FF] transition-colors inline-flex items-center gap-1 font-medium pt-1">
                  <span>View All Projects</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: PROGRAMS & VERIFICATION */}
          <div className="space-y-4">
            <span className="text-[11px] font-mono tracking-widest uppercase text-[#717886] font-semibold block">
              VERIFICATION &amp; TRUST
            </span>
            <ul className="space-y-2.5 text-[13px] text-[#A1A7B5]">
              <li>
                <Link
                  href="/verify-certificate"
                  className="text-[#93C5FD] hover:text-white transition-colors inline-flex items-center gap-1.5 font-medium"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#5227FF]" />
                  <span>Verify Certificate</span>
                  <span className="text-[9px] font-mono px-1 py-0.2 bg-[#5227FF]/40 text-white rounded">PORTAL</span>
                </Link>
              </li>
              <li>
                <Link href="/careers#internships" className="hover:text-white transition-colors block">
                  Student Internships
                </Link>
              </li>
              <li>
                <Link href="/internship-policy" className="hover:text-white transition-colors block">
                  Internship Policy
                </Link>
              </li>
              <li>
                <Link href="/certificate-policy" className="hover:text-white transition-colors block">
                  Certificate Policy
                </Link>
              </li>
              <li>
                <Link href="/code-of-conduct" className="hover:text-white transition-colors block">
                  Code of Conduct
                </Link>
              </li>
              <li>
                <Link href="/grievance" className="hover:text-[#D4AF6A] transition-colors block font-medium">
                  Grievance Officer
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: RESOURCES & INSIGHTS */}
          <div className="space-y-4">
            <span className="text-[11px] font-mono tracking-widest uppercase text-[#717886] font-semibold block">
              RESOURCES
            </span>
            <ul className="space-y-2.5 text-[13px] text-[#A1A7B5]">
              <li>
                <Link href="/insights" className="hover:text-white transition-colors block">
                  Technical Insights
                </Link>
              </li>
              <li>
                <Link href="/insights/building-scalable-business-applications" className="hover:text-white transition-colors block">
                  Scalable Architecture
                </Link>
              </li>
              <li>
                <Link href="/how-we-work" className="hover:text-white transition-colors block">
                  Engineering Standards
                </Link>
              </li>
              <li>
                <Link href="/what-we-do" className="hover:text-white transition-colors block">
                  System Blueprints
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors block">
                  Architecture Principles
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 6: CONTACT & LEGAL */}
          <div className="space-y-4">
            <span className="text-[11px] font-mono tracking-widest uppercase text-[#717886] font-semibold block">
              CONTACT &amp; LEGAL
            </span>
            <ul className="space-y-2.5 text-[13px] text-[#A1A7B5]">
              <li>
                <Link href="/contact" className="hover:text-white transition-colors block font-medium text-white">
                  Request Consultation
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors block">
                  About Wolvexis
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors block">
                  Privacy Policy (DPDP)
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors block">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-white transition-colors block">
                  Company Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/copyright" className="hover:text-white transition-colors block">
                  Copyright &amp; IP
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-white transition-colors block">
                  Refund &amp; Cancellation
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Corporate Disclosure Banner */}
        <div className="mt-14 pt-8 border-t border-white/10 text-xs text-[#717886] leading-relaxed max-w-4xl">
          <p>
            Wolvexis Technologies is an independent technology company focused on building software solutions, developing digital products, creating practical project opportunities, and supporting professional growth. It is not an educational institution, university, or college, and awards no government-recognized academic degrees.
          </p>
        </div>

        {/* Bottom Minimalist Bar matching Dovetail — STRICTLY NO SOCIAL LINKS */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#636B7C]">
          <p>
            &copy; {currentYear} WOLVEXIS TECHNOLOGIES. ALL RIGHTS RESERVED.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link href="/cookie-policy" className="hover:text-white transition-colors">
              COOKIE PREFERENCES
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              LEGAL &amp; PRIVACY
            </Link>
            <Link href="/disclaimer" className="hover:text-white transition-colors">
              DISCLAIMER
            </Link>
            <Link href="/grievance" className="hover:text-white transition-colors">
              DPDP COMPLIANCE (INDIA)
            </Link>
          </div>

          <div className="text-[10px] text-[#636B7C]/80">
            <span>REPUBLIC OF INDIA • INDEPENDENT TECHNOLOGY ENTERPRISE</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
