import { Metadata } from "next"
import { LegalPageLayout, LegalTocItem } from "@/components/layout/legal-page-layout"
import { CreditCard, CheckCircle2, Clock, AlertTriangle } from "lucide-react"

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | Wolvexis Technologies",
  description:
    "Transparent cancellation, milestone billing, and refund policy for commercial consulting engagements, architecture workshops, and paid technical programs at Wolvexis Technologies.",
}

const TOC: LegalTocItem[] = [
  { id: "scope", title: "Scope & Commercial Overview" },
  { id: "client-engagements", title: "Enterprise Consulting & Software Projects" },
  { id: "workshop-cancellations", title: "Technical Workshops & Paid Skill Tracks" },
  { id: "refund-eligibility", title: "Refund Eligibility & Cooling-Off Period" },
  { id: "deductions", title: "Lawful Deductions & Non-Refundable Items" },
  { id: "processing-timelines", title: "Refund Processing & Method" },
  { id: "request-process", title: "How to Submit a Refund or Cancellation Request" },
  { id: "contact", title: "Accounts & Billing Desk" },
]

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout
      title="Refund &amp; Cancellation Policy"
      subtitle="Clear, fair, and legally compliant standards governing payments, cancellation windows, milestone reconciliations, and refund disbursements at Wolvexis Technologies."
      effectiveDate="November 1, 2025"
      lastUpdated="November 28, 2026"
      activeSlug="refund-policy"
      toc={TOC}
    >
      <section id="scope" className="space-y-4">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          1. Scope &amp; Commercial Overview
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          At Wolvexis Technologies, we believe in fair, transparent commercial agreements without deceptive fine print. We do not implement blanket &quot;no refunds under any circumstances&quot; clauses. Instead, our refund and cancellation terms are anchored in actual work performed, milestone sign-offs, and mutual good faith.
        </p>
      </section>

      <section id="client-engagements" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          2. Enterprise Consulting &amp; Software Projects
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Commercial software engineering contracts are structured around transparent milestone-based deliverables:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li><strong>Pre-Discovery Cancellation:</strong> If a client terminates an engagement prior to the commencement of technical discovery or code sprint execution, any advance deposit is refundable, minus verified administrative expenses.</li>
          <li><strong>Mid-Project Termination:</strong> If an engagement is discontinued mid-lifecycle, billing is reconciled strictly against verified completed milestones or logged sprint hours up to the formal date of written termination notice. Any unutilized funds held in escrow or advance will be promptly refunded.</li>
        </ul>
      </section>

      <section id="workshop-cancellations" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          3. Technical Workshops &amp; Paid Skill Tracks
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Where paid masterclasses, architectural bootcamps, or specialized developer workshops are offered:
        </p>
        <div className="space-y-3 text-xs text-[#5A626A]">
          <div className="p-3 bg-white border border-[#E2E6EB] rounded-xs space-y-1">
            <strong className="text-[#0B1F44] block font-semibold">Cancellation More than 7 Days Prior to Start:</strong>
            <p>100% full refund of the registration fee, minus payment gateway transaction surcharges.</p>
          </div>
          <div className="p-3 bg-white border border-[#E2E6EB] rounded-xs space-y-1">
            <strong className="text-[#0B1F44] block font-semibold">Cancellation Within 3 to 7 Days Prior to Start:</strong>
            <p>75% refund of the registration fee, or 100% transfer credit to a subsequent scheduled cohort.</p>
          </div>
          <div className="p-3 bg-white border border-[#E2E6EB] rounded-xs space-y-1">
            <strong className="text-[#0B1F44] block font-semibold">Cancellation Less than 72 Hours Prior or After Session Commencement:</strong>
            <p>Non-refundable due to pre-allocated cloud resources, mentor commitments, and restricted seat caps.</p>
          </div>
        </div>
      </section>

      <section id="refund-eligibility" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          4. Refund Eligibility &amp; Cooling-Off Period
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Participants in paid individual learning tracks are entitled to a <strong>48-hour cooling-off window</strong> following registration or introductory session completion. If the curriculum does not align with your technical expectations, you may request a refund during this window.
        </p>
      </section>

      <section id="deductions" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          5. Lawful Deductions &amp; Non-Refundable Items
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          The following deductions may apply to approved refund disbursements:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#5A626A]">
          <li>Actual third-party payment gateway transaction fees (typically 1.8% to 2.5% plus applicable GST).</li>
          <li>Provisioned dedicated cloud hosting, private domain registrations, or third-party API token credits incurred specifically on the client&apos;s or participant&apos;s behalf.</li>
          <li>Already-delivered technical audit documentation or custom code artifacts received and accepted.</li>
        </ul>
      </section>

      <section id="processing-timelines" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          6. Refund Processing &amp; Method
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Approved refunds are processed within <strong>5 to 7 business days</strong> of approval. Funds are credited directly back to the original source payment instrument (bank account, UPI, or debit card) in compliance with Reserve Bank of India (RBI) payment settlement guidelines.
        </p>
      </section>

      <section id="request-process" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          7. How to Submit a Refund or Cancellation Request
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          To initiate a cancellation or refund request, submit an email to <a href="mailto:billing@wolvexistechnologies.cloud" className="text-[#2563EB] underline font-medium">billing@wolvexistechnologies.cloud</a> containing:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-xs text-[#5A626A]">
          <li>Full name and registered contact email.</li>
          <li>Invoice or Transaction Reference ID.</li>
          <li>Reason for cancellation and specific refund request details.</li>
        </ul>
      </section>

      <section id="contact" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          8. Accounts &amp; Billing Desk
        </h2>
        <div className="p-5 bg-[#F5F7FA] border border-[#E2E6EB] text-xs space-y-2 font-mono text-[#0B1F44]">
          <p><strong>Desk:</strong> Accounts &amp; Commercial Settlements</p>
          <p><strong>Email:</strong> billing@wolvexistechnologies.cloud / contact@wolvexistechnologies.cloud</p>
          <p><strong>Acknowledgment SLA:</strong> Written acknowledgment within 24 business hours</p>
        </div>
      </section>
    </LegalPageLayout>
  )
}
