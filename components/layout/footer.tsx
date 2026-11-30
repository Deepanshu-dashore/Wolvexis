import Link from "next/link"
import { Logo } from "@/components/ui/logo"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#06080F] text-white border-t border-white/10 mt-auto font-sans">
      {/* Top subtle border & matrix texture hint */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="site-container pt-16 pb-12 lg:pt-20 lg:pb-16">
        {/* Brand Identity & Company Overview Header */}
        {/* <div className="pb-12 mb-12 border-b border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <Logo variant="white" height={36} />
            </div>
            <p className="text-sm text-[#A1A7B5] leading-relaxed font-light">
              Wolvexis Technologies is an independent corporate software engineering company delivering high-velocity point-of-sale systems, scalable cloud platforms, automated enterprise workflows, and disciplined software project mentorship.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-xs font-mono text-[#8C94A6]">
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-white">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Production Systems Operational</span>
            </div>
            <a
              href="mailto:hello@wolvexistechnologies.cloud"
              className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#93C5FD] hover:text-white hover:border-white/30 transition-colors"
            >
              hello@wolvexistechnologies.cloud
            </a>
          </div>
        </div> */}

        {/* Multi-Column Grid matching Dovetail clean hierarchy */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6 xl:gap-8">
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
                <Link href="/what-we-do#digital-product-engineering" className="hover:text-white transition-colors block">
                  Digital Products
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
                <Link href="/projects/omniretail-pos" className="hover:text-white transition-colors block">
                  OmniRetail™ POS Core
                </Link>
              </li>
              <li>
                <Link href="/projects/aerolib-facility-suite" className="hover:text-white transition-colors block">
                  AeroLib™ Facility Suite
                </Link>
              </li>
              <li>
                <Link href="/projects/agridirect-commerce" className="hover:text-white transition-colors block">
                  AgriDirect™ Commerce
                </Link>
              </li>
              <li>
                <Link href="/projects/heritageconnect-archive" className="hover:text-white transition-colors block">
                  HeritageConnect™ Archive
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-white font-medium hover:text-[#93C5FD] transition-colors block">
                  View All Projects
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
                  className="text-white font-medium hover:text-[#93C5FD] transition-colors block"
                >
                  Verify Certificate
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

        {/* Corporate Legal & Compliance Block matching Routable / Anchorage Digital architecture */}
        <div className="mt-16 pt-8 border-t border-white/10">
          {/* Brand & Copyright bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6">
            <div className="flex items-center gap-3">
              <Logo variant="white" height={30} />
              <span className="text-[11px] font-mono tracking-wider text-[#717886] uppercase hidden md:inline-block border-l border-white/10 pl-3">
                Independent Software &amp; Digital Engineering
              </span>
            </div>
            <div className="text-[12px] font-mono text-[#8C94A6]">
              Copyright &copy; Wolvexis Technologies {currentYear}
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-white/10 mb-6" />

          {/* Disclosures & Legal intro text matching Routable layout */}
          <div className="space-y-3.5 text-[11.5px] text-[#8C94A6] leading-relaxed max-w-6xl">
            <p>
              The Wolvexis family of trademarks, including Wolvexis Technologies™, OmniRetail™ POS &amp; Inventory Core, AeroLib™ Facility Suite, AgriDirect™ Commerce Platform, HeritageConnect™ Digital Archive, and associated brand logos are owned by Wolvexis Technologies. All other trademarks, brand identities, and registered product marks appearing on this website belong to their respective holders and are used solely for descriptive and identification purposes.
            </p>
            <p>
              By clicking on external links on our website (including external code repositories, technical documentation, third-party cloud infrastructure tools, or partner services), you will leave the Wolvexis Technologies platform and be directed to external websites. The operational terms, privacy practices, and security safeguards of third-party domains may differ from our policies. Please review the relevant third-party privacy notices and security indicators prior to sharing confidential information.
            </p>
            <p>
              We, and our authorized technology and cloud infrastructure partners, automatically collect certain technical diagnostic metrics, server traffic indicators, and anonymous usage telemetry when you navigate our website, submit technical inquiries, or interact with our system previews. We process this information via standard operational cookies, session identifiers, and performance metrics (collectively, &ldquo;technical diagnostics&rdquo;) strictly to protect application security, prevent malicious traffic, and optimize digital performance in full compliance with India&rsquo;s Digital Personal Data Protection (DPDP) Act.
            </p>
            <p>
              Wolvexis Technologies is an independent commercial software engineering company delivering enterprise point-of-sale systems, scalable cloud platforms, automated business pipelines, and disciplined software project mentorship tracks. Wolvexis Technologies is not a university, college, polytechnic, or government-recognized degree-granting educational institution, and does not confer academic degrees or diplomas. Practical engineering internships and student project programs represent verified hands-on participation in real-world software modules, providing verifiable digital completion certificates. For enterprise engagements, service level agreements, or data inquiries, reach our team at <a href="mailto:hello@wolvexistechnologies.cloud" className="text-white hover:underline">hello@wolvexistechnologies.cloud</a> or via our centralized legal desk.
            </p>
          </div>
        </div>

        {/* Bottom Minimalist Bar — STRICTLY NO SOCIAL LINKS */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col lg:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#636B7C] text-center lg:text-left">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6">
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
            <Link href="/admin" className="hover:text-white transition-colors opacity-60 hover:opacity-100">
              OPERATIONS CONSOLE
            </Link>
          </div>

          <div className="text-[10px] text-[#636B7C]/80">
            <span>REPUBLIC OF INDIA &bull; INDEPENDENT TECHNOLOGY ENTERPRISE</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
