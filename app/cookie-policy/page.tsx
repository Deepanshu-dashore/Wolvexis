import { Metadata } from "next"
import { LegalPageLayout, LegalTocItem } from "@/components/layout/legal-page-layout"

export const metadata: Metadata = {
  title: "Cookie Policy | Wolvexis Technologies",
  description:
    "Explanation of cookie technologies, local storage tokens, session security, and user controls utilized on the Wolvexis Technologies website.",
}

const TOC: LegalTocItem[] = [
  { id: "what-are-cookies", title: "What Are Cookies & Web Storage" },
  { id: "cookies-we-use", title: "Technologies Actually Used on This Website" },
  { id: "third-party", title: "Third-Party Edge Infrastructure" },
  { id: "user-controls", title: "Managing Cookie Preferences & Browser Controls" },
  { id: "updates", title: "Policy Updates" },
  { id: "contact", title: "Privacy & Technical Inquiries" },
]

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      title="Cookie Policy"
      subtitle="Transparent breakdown of HTTP cookies, local storage mechanisms, and technical session storage implemented across Wolvexis Technologies web platforms."
      effectiveDate="November 1, 2025"
      lastUpdated="November 28, 2026"
      activeSlug="cookie-policy"
      toc={TOC}
    >
      <section id="what-are-cookies" className="space-y-4">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          1. What Are Cookies &amp; Web Storage
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Cookies are small text data files placed on your browser or device when you navigate a website. Along with browser Web Storage (such as <code className="font-mono text-xs bg-neutral-100 px-1 py-0.5 rounded">localStorage</code>), cookies enable web platforms to remember operational preferences, maintain secure session state, and safeguard against cross-site request forgery.
        </p>
      </section>

      <section id="cookies-we-use" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          2. Technologies Actually Used on This Website
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          We practice technical minimalism and only utilize cookies and storage items strictly necessary for functionality and user experience:
        </p>

        <div className="space-y-3 text-xs">
          <div className="p-4 bg-white border border-[#E2E6EB] rounded-xs space-y-1.5">
            <div className="flex items-center justify-between">
              <strong className="text-sm text-[#0B1F44]">A. Essential Technical State (Local Storage)</strong>
              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-mono font-semibold rounded-xs">Strictly Functional</span>
            </div>
            <p className="text-[#5A626A]">
              We use lightweight <code className="font-mono bg-neutral-100 px-1 py-0.5 rounded">localStorage</code> keys to prevent repetitive modal displays:
            </p>
            <ul className="list-disc pl-4 text-neutral-600 space-y-1 font-mono text-[11px]">
              <li><span className="font-semibold text-[#0B1F44]">wolvexis_intro_seen</span>: Remembers that you experienced the initial entrance animation so it does not repeat during page navigation.</li>
              <li><span className="font-semibold text-[#0B1F44]">wolvexis_service_modal_seen</span>: Records that you viewed or dismissed the capabilities announcement modal so you are not interrupted on subsequent visits.</li>
            </ul>
          </div>

          <div className="p-4 bg-white border border-[#E2E6EB] rounded-xs space-y-1.5">
            <div className="flex items-center justify-between">
              <strong className="text-sm text-[#0B1F44]">B. Security &amp; Bot Defense</strong>
              <span className="px-2 py-0.5 bg-blue-50 text-blue-700 font-mono font-semibold rounded-xs">Security</span>
            </div>
            <p className="text-[#5A626A]">
              Our hosting and edge distribution network may set temporary security cookies to distinguish legitimate humans from automated malicious scrapers and DDoS botnets.
            </p>
          </div>

          <div className="p-4 bg-white border border-[#E2E6EB] rounded-xs space-y-1.5">
            <div className="flex items-center justify-between">
              <strong className="text-sm text-[#0B1F44]">C. No Invasive Third-Party Advertising Trackers</strong>
              <span className="px-2 py-0.5 bg-neutral-100 text-neutral-700 font-mono font-semibold rounded-xs">Zero Ad Trackers</span>
            </div>
            <p className="text-[#5A626A]">
              We do <strong>not deploy third-party advertising pixels</strong> (such as Meta Pixel, TikTok tracking, or commercial remarketing cookies) that follow your browsing across unrelated websites.
            </p>
          </div>
        </div>
      </section>

      <section id="third-party" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          3. Third-Party Edge Infrastructure
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Our website relies on high-speed global delivery networks (such as Vercel) to deliver static assets with sub-second latency. These edge nodes may monitor aggregate network metrics (such as response time and bandwidth) without profiling your personal identity.
        </p>
      </section>

      <section id="user-controls" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          4. Managing Cookie Preferences &amp; Browser Controls
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          You maintain full control over web storage and cookies directly through your web browser:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#5A626A]">
          <li><strong>Chrome / Edge / Brave:</strong> Settings &rarr; Privacy and security &rarr; Cookies and other site data &rarr; Clear or block cookies.</li>
          <li><strong>Safari:</strong> Preferences &rarr; Privacy &rarr; Manage Website Data &rarr; Remove All.</li>
          <li><strong>Firefox:</strong> Settings &rarr; Privacy &amp; Security &rarr; Cookies and Site Data &rarr; Clear Data.</li>
        </ul>
        <p className="text-xs text-[#5A626A]">
          Note: Disabling technical storage may cause the visual intro or service announcements to replay upon page refresh.
        </p>
      </section>

      <section id="updates" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          5. Policy Updates
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          We may update this Cookie Policy periodically to reflect enhancements to our engineering platform or compliance with evolving Indian data protection regulations. The &quot;Last Updated&quot; date at the top of this document indicates the effective revision.
        </p>
      </section>

      <section id="contact" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          6. Privacy &amp; Technical Inquiries
        </h2>
        <div className="p-5 bg-[#F5F7FA] border border-[#E2E6EB] text-xs space-y-2 font-mono text-[#0B1F44]">
          <p><strong>Desk:</strong> Data Protection &amp; Technical Privacy</p>
          <p><strong>Email:</strong> privacy@wolvexistechnologies.cloud</p>
          <p><strong>Corporate Portal:</strong> www.wolvexistechnologies.cloud</p>
        </div>
      </section>
    </LegalPageLayout>
  )
}
