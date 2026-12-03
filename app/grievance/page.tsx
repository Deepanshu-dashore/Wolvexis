import { Metadata } from "next"
import { LegalPageLayout, LegalTocItem } from "@/components/layout/legal-page-layout"
import { Mail, Clock, ShieldCheck, AlertCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Grievance Redressal & Contact Information | Wolvexis Technologies",
  description:
    "Official Grievance Redressal Mechanism, statutory compliance officers, escalation timelines, and contact channels for Wolvexis Technologies under Indian IT Rules.",
}

const TOC: LegalTocItem[] = [
  { id: "statutory-framework", title: "Statutory Redressal Framework" },
  { id: "grievance-officer", title: "Designated Grievance Officer" },
  { id: "complaint-process", title: "Filing a Complaint or Redressal Request" },
  { id: "resolution-timelines", title: "Investigation & Resolution Timelines" },
  { id: "escalation", title: "Appeals & Escalation Pathway" },
  { id: "corporate-contact", title: "Official Corporate & Support Contacts" },
]

export default function GrievancePage() {
  return (
    <LegalPageLayout
      title="Grievance Redressal Mechanism"
      subtitle="Structured dispute resolution, user grievance processing, and official statutory contact channels in accordance with the Information Technology Act and DPDP Act of India."
      effectiveDate="November 1, 2025"
      lastUpdated="November 28, 2026"
      activeSlug="grievance"
      toc={TOC}
    >
      <section id="statutory-framework" className="space-y-4">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          1. Statutory Redressal Framework
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          In compliance with the Information Technology Act, 2000, the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, and the Digital Personal Data Protection Act, 2023, <strong>Wolvexis Technologies</strong> maintains an official Grievance Redressal Mechanism to address user complaints, privacy concerns, intellectual property objections, and service disputes.
        </p>
      </section>

      <section id="grievance-officer" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          2. Designated Grievance Officer
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Users, clients, candidates, or third parties may direct grievances to our designated compliance desk:
        </p>
        <div className="p-5 bg-white border border-[#E2E6EB] rounded-xs space-y-3 text-xs text-[#0B1F44]">
          <div className="flex items-center gap-2 font-bold text-sm text-[#0B1F44] pb-2 border-b border-[#E2E6EB]">
            <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
            <span>Official Grievance Redressal Desk</span>
          </div>
          <div className="space-y-1.5 font-mono text-[12px]">
            <p><strong>Designation:</strong> Grievance Redressal &amp; Compliance Officer</p>
            <p><strong>Operating Entity:</strong> Wolvexis Technologies (Independent Technology Company)</p>
            <p><strong>Official Email:</strong> <a href="mailto:grievance@wolvexistechnologies.cloud" className="text-[#2563EB] underline">grievance@wolvexistechnologies.cloud</a></p>
            <p><strong>Alternate Legal Email:</strong> legal@wolvexistechnologies.cloud</p>
            <p><strong>Physical Address:</strong> [Registered Entity Address to be updated upon regulatory filing, India]</p>
            <p><strong>Operational Hours:</strong> Monday through Friday, 10:00 AM – 6:00 PM IST</p>
          </div>
        </div>
      </section>

      <section id="complaint-process" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          3. Filing a Complaint or Redressal Request
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          To ensure prompt, actionable review, your grievance email should contain:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#5A626A]">
          <li>Full legal name, contact telephone number, and official email address.</li>
          <li>Relationship with the company (e.g. Client, Inquiring Party, Intern, Job Candidate, Intellectual Property Owner).</li>
          <li>Clear, chronological description of the grievance, objection, or technical issue.</li>
          <li>Supporting documentation, screenshots, reference transaction IDs, or URLs where applicable.</li>
        </ul>
      </section>

      <section id="resolution-timelines" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          4. Investigation &amp; Resolution Timelines
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-white border border-[#E2E6EB] rounded-xs space-y-2">
            <div className="flex items-center gap-2 text-[#0B1F44] font-semibold text-sm">
              <Clock className="w-4 h-4 text-[#2563EB]" />
              <span>Step 1: Acknowledgment</span>
            </div>
            <p className="text-[#5A626A]">
              We issue a written electronic acknowledgment and unique Grievance Tracking Ticket code within <strong>48 business hours</strong> of receipt.
            </p>
          </div>

          <div className="p-4 bg-white border border-[#E2E6EB] rounded-xs space-y-2">
            <div className="flex items-center gap-2 text-[#0B1F44] font-semibold text-sm">
              <Clock className="w-4 h-4 text-emerald-600" />
              <span>Step 2: Formal Redressal</span>
            </div>
            <p className="text-[#5A626A]">
              The Grievance Officer will investigate the matter and deliver a formal resolution or corrective action plan within <strong>15 to 30 calendar days</strong>, as stipulated by Indian statutory guidelines.
            </p>
          </div>
        </div>
      </section>

      <section id="escalation" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          5. Appeals &amp; Escalation Pathway
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          If a complainant is not satisfied with the resolution provided by the Grievance Officer, they may request an executive escalation to the Leadership &amp; Legal Desk by replying to the Grievance Ticket with subject line &quot;ESCALATION: [Ticket ID]&quot;. The executive committee will conduct an independent review within 14 business days.
        </p>
      </section>

      <section id="corporate-contact" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          6. Official Corporate &amp; Support Contacts
        </h2>
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left border border-[#E2E6EB]">
            <thead className="bg-[#F5F7FA] text-[#0B1F44] font-mono">
              <tr>
                <th className="p-3 border-b border-[#E2E6EB]">Purpose</th>
                <th className="p-3 border-b border-[#E2E6EB]">Dedicated Email</th>
                <th className="p-3 border-b border-[#E2E6EB]">SLA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E6EB] text-[#5A626A]">
              <tr>
                <td className="p-3 font-semibold text-[#17191B]">General Inquiries &amp; Consultations</td>
                <td className="p-3 font-mono">contact@wolvexistechnologies.cloud</td>
                <td className="p-3">24 business hours</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#17191B]">Data Protection &amp; Privacy Rights</td>
                <td className="p-3 font-mono">privacy@wolvexistechnologies.cloud</td>
                <td className="p-3">48 business hours</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#17191B]">Certificate Verification Inquiries</td>
                <td className="p-3 font-mono">certificates@wolvexistechnologies.cloud</td>
                <td className="p-3">24 business hours</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#17191B]">Legal, Copyright &amp; IP Notices</td>
                <td className="p-3 font-mono">legal@wolvexistechnologies.cloud</td>
                <td className="p-3">48 business hours</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </LegalPageLayout>
  )
}
