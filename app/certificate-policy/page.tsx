import { Metadata } from "next"
import Link from "next/link"
import { LegalPageLayout, LegalTocItem } from "@/components/layout/legal-page-layout"
import { ShieldCheck, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Certificate Issuance & Verification Policy | Wolvexis Technologies",
  description:
    "Official policy defining the standards, categories, evaluation criteria, issuance timelines, anti-fraud measures, and digital verification of Wolvexis Technologies completion certificates.",
}

const TOC: LegalTocItem[] = [
  { id: "philosophy", title: "Certificate Philosophy & Anti-Commercialization" },
  { id: "categories", title: "Official Certificate Categories" },
  { id: "eligibility-criteria", title: "Evaluation & Eligibility Criteria" },
  { id: "verification-procedure", title: "Online Verification Procedure" },
  { id: "issuance-timelines", title: "Issuance Timelines & Delivery" },
  { id: "corrections-reissue", title: "Corrections & Reissue Process" },
  { id: "fraud-misrepresentation", title: "Fraud, Misrepresentation & Revocation" },
  { id: "contact", title: "Certificate Verification Support Desk" },
]

export default function CertificatePolicyPage() {
  return (
    <LegalPageLayout
      title="Certificate Policy"
      subtitle="Comprehensive standards governing the issuance, validation, digital verification, and integrity of certificates awarded by Wolvexis Technologies."
      effectiveDate="November 1, 2025"
      lastUpdated="November 28, 2026"
      activeSlug="certificate-policy"
      toc={TOC}
    >
      <section id="philosophy" className="space-y-4">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          1. Certificate Philosophy &amp; Anti-Commercialization
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          At Wolvexis Technologies, we believe technical credentials should represent verified engineering competence and genuine practical effort. A certificate is a reflection of actual work completed—not a commercial commodity.
        </p>
        <div className="p-4 bg-red-50/70 border border-red-200 rounded-xs text-xs text-red-900 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm text-red-800">
            <AlertTriangle className="w-4 h-4 text-red-700" />
            <span>Strict Anti-Commercialization Clause:</span>
          </div>
          <p>
            Wolvexis Technologies <strong>never sells, markets, or trades completion certificates independently of actual project work or training participation</strong>. Any third party offering to &quot;purchase&quot; a Wolvexis certificate without rigorous technical evaluation is fraudulent and operating without company authorization.
          </p>
        </div>
      </section>

      <section id="categories" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          2. Official Certificate Categories
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          We clearly distinguish three official categories of company-issued credentials:
        </p>
        <div className="space-y-4 text-xs">
          <div className="p-4 bg-white border border-[#E2E6EB] rounded-xs space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-[#0B1F44]">A. Internship Completion Certificate</span>
              <span className="px-2 py-0.5 rounded-xs bg-[#2563EB]/10 text-[#2563EB] font-mono font-semibold">Category: INT</span>
            </div>
            <p className="text-[#5A626A]">
              Awarded to candidates who successfully complete a designated multi-week engineering internship track, contributing verified pull requests, attending engineering standups, and passing mentor evaluation.
            </p>
          </div>

          <div className="p-4 bg-white border border-[#E2E6EB] rounded-xs space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-[#0B1F44]">B. Project Completion Certificate</span>
              <span className="px-2 py-0.5 rounded-xs bg-[#2563EB]/10 text-[#2563EB] font-mono font-semibold">Category: PRJ</span>
            </div>
            <p className="text-[#5A626A]">
              Awarded upon successful architectural delivery and automated test passage for a designated software project sprint (e.g. database schema implementation, REST/GraphQL API service, or frontend module).
            </p>
          </div>

          <div className="p-4 bg-white border border-[#E2E6EB] rounded-xs space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-[#0B1F44]">C. Training Completion Certificate</span>
              <span className="px-2 py-0.5 rounded-xs bg-[#2563EB]/10 text-[#2563EB] font-mono font-semibold">Category: TRN</span>
            </div>
            <p className="text-[#5A626A]">
              Awarded for active participation and practical milestone submission in developer workshops, technology bootcamps, or architecture masterclasses conducted by our engineering leads.
            </p>
          </div>
        </div>
      </section>

      <section id="eligibility-criteria" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          3. Evaluation &amp; Eligibility Criteria
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          To qualify for any company certificate, a participant must fulfill:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li><strong>Minimum Attendance &amp; Check-ins:</strong> Minimum 85% attendance across scheduled technical review calls or sprint milestones.</li>
          <li><strong>Original Work &amp; Code Quality:</strong> All submitted code must be original, properly documented, and pass linting, static type checks, and unit tests.</li>
          <li><strong>Supervising Sign-Off:</strong> The assigned senior technical mentor must submit an evaluation approval confirming competency.</li>
        </ul>
      </section>

      <section id="verification-procedure" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          4. Online Verification Procedure
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Every authentic certificate issued by Wolvexis Technologies includes a unique, cryptographically generated Certificate Identification Code (e.g., <span className="font-mono text-xs text-[#0B1F44]">WVX-2026-INT-XXXXX</span>) and an official QR code linked to our central verification registry.
        </p>
        <div className="p-4 bg-[#F5F7FA] border border-[#E2E6EB] rounded-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#0B1F44]">Direct Verification Tool:</p>
            <p className="text-xs text-[#5A626A]">Employers, universities, or recruiters can verify credential authenticity instantly.</p>
          </div>
          <Link
            href="/verify-certificate"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B1F44] text-white text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-[#132D5E] transition-colors"
          >
            <span>Verify Certificate</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      <section id="issuance-timelines" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          5. Issuance Timelines &amp; Delivery
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Following final project review and mentor approval, certificates are generated digitally and delivered via email to the participant&apos;s registered email within <strong>7 to 10 business days</strong>. Hard copies, where requested for institutional records, are issued under separate dispatch arrangements.
        </p>
      </section>

      <section id="corrections-reissue" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          6. Corrections &amp; Reissue Process
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          If a certificate contains typographical errors (such as misspelled recipient name), the holder must submit a correction request within 30 days of issuance to <a href="mailto:certificates@wolvexistechnologies.cloud" className="text-[#2563EB] underline">certificates@wolvexistechnologies.cloud</a> along with supporting photo identification. Corrections are processed and re-issued within 5 business days free of charge.
        </p>
      </section>

      <section id="fraud-misrepresentation" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          7. Fraud, Misrepresentation &amp; Revocation
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Wolvexis Technologies maintains zero tolerance for credential forgery:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li>Any certificate found to be forged, altered, obtained through plagiarized submissions, or issued through unauthorized means will be <strong>permanently revoked and blacklisted</strong> in our verification registry.</li>
          <li>We reserve the right to report deliberate credential fraud to relevant educational authorities or take legal recourse under applicable provisions of the Information Technology Act, 2000 and the Indian Penal Code.</li>
        </ul>
      </section>

      <section id="contact" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          8. Certificate Verification Support Desk
        </h2>
        <div className="p-5 bg-[#F5F7FA] border border-[#E2E6EB] text-xs space-y-2 font-mono text-[#0B1F44]">
          <p><strong>Desk:</strong> Credential Integrity &amp; Verification Desk</p>
          <p><strong>Email:</strong> certificates@wolvexistechnologies.cloud</p>
          <p><strong>Lookup Portal:</strong> www.wolvexistechnologies.cloud/verify-certificate</p>
          <p><strong>Verification Response SLA:</strong> Instant online lookup / 24h manual audit response</p>
        </div>
      </section>
    </LegalPageLayout>
  )
}
