import { Metadata } from "next"
import { LegalPageLayout, LegalTocItem } from "@/components/layout/legal-page-layout"
import { AlertTriangle, ShieldCheck, CheckCircle2, XCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Company & Educational Disclaimer | Wolvexis Technologies",
  description:
    "Official disclosure affirming Wolvexis Technologies is an independent software technology enterprise, not an academic institution, and does not award degrees or guarantee employment.",
}

const TOC: LegalTocItem[] = [
  { id: "corporate-status", title: "Independent Technology Company Status" },
  { id: "non-academic", title: "Non-Academic & Non-University Declaration" },
  { id: "government-affiliation", title: "No Government Approval or Affiliation Claims" },
  { id: "certificate-nature", title: "Nature of Company-Issued Certificates" },
  { id: "no-job-guarantees", title: "No Guaranteed Jobs, Placements, or Stipends" },
  { id: "client-advisory", title: "Professional Services & Technical Advice Disclaimer" },
  { id: "contact", title: "Questions & Compliance Contact" },
]

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      title="Company &amp; Educational Disclaimer"
      subtitle="Fundamental disclosures regarding our corporate identity, our status as an independent software enterprise, and clear boundaries regarding academic qualifications."
      effectiveDate="November 1, 2025"
      lastUpdated="November 28, 2026"
      activeSlug="disclaimer"
      toc={TOC}
    >
      <section id="corporate-status" className="space-y-4">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          1. Independent Technology Company Status
        </h2>
        <div className="p-4 bg-[#F0F4FA] border-l-4 border-[#2563EB] text-sm text-[#0B1F44] space-y-2">
          <p className="font-semibold text-base">Mandatory Corporate Positioning:</p>
          <p className="italic leading-relaxed">
            &quot;Wolvexis Technologies is an independent technology company focused on building software solutions, developing digital products, creating practical project opportunities, and supporting professional growth.&quot;
          </p>
        </div>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Wolvexis Technologies operates exclusively as a commercial technology enterprise specializing in software engineering, cloud architecture, system modernization, and technical advisory. All programs conducted by the company are practical, industry-oriented professional activities.
        </p>
      </section>

      <section id="non-academic" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          2. Non-Academic &amp; Non-University Declaration
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          To eliminate any potential misunderstanding, Wolvexis Technologies hereby declares:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-red-50/60 border border-red-200 rounded-xs flex items-start gap-2.5 text-red-900">
            <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <div>
              <strong className="block font-semibold">Not an Academic Institution</strong>
              <span>We are not a university, college, school, polytechnic, or formal educational academy.</span>
            </div>
          </div>
          <div className="p-3 bg-red-50/60 border border-red-200 rounded-xs flex items-start gap-2.5 text-red-900">
            <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <div>
              <strong className="block font-semibold">No Academic Degrees Awarded</strong>
              <span>We do not award degrees, diplomas, academic credits, or university-recognized qualifications.</span>
            </div>
          </div>
        </div>
      </section>

      <section id="government-affiliation" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          3. No Government Approval or Affiliation Claims
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Wolvexis Technologies does not claim, advertise, or imply any of the following:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li>No recognition, approval, or accreditation by the <strong>University Grants Commission (UGC)</strong>.</li>
          <li>No affiliation with or approval from the <strong>All India Council for Technical Education (AICTE)</strong>.</li>
          <li>No formal partnership with the <strong>Ministry of Education</strong> or any State Higher Education Department, unless a genuine, verified agreement has been separately published.</li>
        </ul>
      </section>

      <section id="certificate-nature" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          4. Nature of Company-Issued Certificates
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Any certificate issued by Wolvexis Technologies represents exclusively the following:
        </p>
        <div className="space-y-2.5 text-xs text-[#5A626A]">
          <div className="p-3 bg-white border border-[#E2E6EB] rounded-xs flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#0B1F44] block font-semibold">Company-Issued Internship Completion Certificate:</strong>
              <span>Affirms that the participant completed a practical industry internship with designated engineering tasks under mentor supervision.</span>
            </div>
          </div>
          <div className="p-3 bg-white border border-[#E2E6EB] rounded-xs flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#0B1F44] block font-semibold">Company-Issued Project Completion Certificate:</strong>
              <span>Affirms the delivery and code evaluation of a designated practical software engineering project module.</span>
            </div>
          </div>
          <div className="p-3 bg-white border border-[#E2E6EB] rounded-xs flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#0B1F44] block font-semibold">Company-Issued Training Completion Certificate:</strong>
              <span>Affirms attendance and participation in a practical developer skill development workshop or track.</span>
            </div>
          </div>
        </div>
      </section>

      <section id="no-job-guarantees" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          5. No Guaranteed Jobs, Placements, or Stipends
        </h2>
        <div className="p-4 bg-amber-50/70 border border-amber-300 rounded-xs text-xs text-amber-950 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm text-amber-900">
            <AlertTriangle className="w-4 h-4 text-amber-700" />
            <span>Strict Employment &amp; Placement Policy</span>
          </div>
          <p>
            Wolvexis Technologies <strong>never promises or guarantees employment, placement, recruitment offers, or stipends</strong>. Any career opportunity is subject to genuine operational hiring requirements, independent interview evaluation, and written employment agreements.
          </p>
        </div>
      </section>

      <section id="client-advisory" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          6. Professional Services &amp; Technical Advice Disclaimer
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Case studies, architectural articles, insights, and project overviews published on this website represent technical analysis and engineering experience. They do not constitute formal legal, accounting, financial, or certified security auditing advice. Technical decisions should be evaluated against your specific system requirements under a signed engagement agreement.
        </p>
      </section>

      <section id="contact" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          7. Questions &amp; Compliance Contact
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          If you have any questions regarding these disclosures:
        </p>
        <div className="p-5 bg-[#F5F7FA] border border-[#E2E6EB] text-xs space-y-2 font-mono text-[#0B1F44]">
          <p><strong>Entity:</strong> Wolvexis Technologies</p>
          <p><strong>Desk:</strong> Corporate Compliance &amp; Disclosure</p>
          <p><strong>Email:</strong> compliance@wolvexistechnologies.cloud / legal@wolvexistechnologies.cloud</p>
        </div>
      </section>
    </LegalPageLayout>
  )
}
