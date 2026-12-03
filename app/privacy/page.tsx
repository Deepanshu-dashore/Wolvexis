import { Metadata } from "next"
import { LegalPageLayout, LegalTocItem } from "@/components/layout/legal-page-layout"

export const metadata: Metadata = {
  title: "Privacy Policy | Wolvexis Technologies",
  description:
    "Official Privacy Policy of Wolvexis Technologies detailing personal data collection, processing purposes, user rights under India's DPDP Act, and data protection measures.",
}

const TOC: LegalTocItem[] = [
  { id: "overview", title: "Corporate Identity & Scope" },
  { id: "data-collection", title: "Information We Collect" },
  { id: "purposes", title: "Purposes & Legal Bases of Processing" },
  { id: "internship-data", title: "Internship & Job Applicant Data" },
  { id: "third-parties", title: "Third-Party Processors & Service Providers" },
  { id: "retention", title: "Data Retention & Erasure" },
  { id: "security", title: "Technical & Organizational Security Measures" },
  { id: "user-rights", title: "User Rights Under Indian Law (DPDP Act)" },
  { id: "consent-withdrawal", title: "Consent Management & Withdrawal" },
  { id: "contact", title: "Data Protection & Privacy Contact" },
]

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="How Wolvexis Technologies collects, uses, protects, and handles personal data across our digital solutions, client engagements, and application processes."
      effectiveDate="November 1, 2025"
      lastUpdated="November 28, 2026"
      activeSlug="privacy"
      toc={TOC}
    >
      <section id="overview" className="space-y-4">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          1. Corporate Identity &amp; Scope
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          <strong>Wolvexis Technologies</strong> (&quot;Company&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is an independent technology company focused on building software solutions, developing digital products, creating practical project opportunities, and supporting professional growth.
        </p>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          This Privacy Policy describes our practices concerning the collection, storage, use, disclosure, and protection of personal data collected through our website (<span className="font-mono text-xs text-[#0B1F44]">www.wolvexistechnologies.cloud</span>), project inquiry forms, customer communications, internship applications, and related digital touchpoints.
        </p>
        <div className="p-4 bg-[#F5F7FA] border-l-4 border-[#0B1F44] text-xs text-[#5A626A] space-y-1">
          <p className="font-semibold text-[#0B1F44]">Legal Entity Status Notice:</p>
          <p>
            Wolvexis Technologies operates from India. Verified statutory registration details [CIN / LLPIN / GSTIN / Physical Registered Office Address] will be updated in this document following final regulatory filings. We explicitly do not claim any government affiliation, UGC/AICTE recognition, or university status.
          </p>
        </div>
      </section>

      <section id="data-collection" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          2. Information We Collect
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          We collect only personal information that is necessary, proportionate, and directly relevant to the specific interaction you have with us:
        </p>
        <div className="space-y-3 text-sm text-[#5A626A]">
          <div className="p-4 bg-white border border-[#E2E6EB] rounded-xs space-y-1">
            <h3 className="font-semibold text-[#0B1F44] text-sm">A. Inquiries &amp; Consultations</h3>
            <p className="text-xs">
              When you submit a contact or service inquiry form, we collect your full name, work email address, company or organization name, project scope, budget range (optional), and message descriptions.
            </p>
          </div>

          <div className="p-4 bg-white border border-[#E2E6EB] rounded-xs space-y-1">
            <h3 className="font-semibold text-[#0B1F44] text-sm">B. Technical &amp; Operational Metadata</h3>
            <p className="text-xs">
              To guarantee website security, prevent distributed denial-of-service (DDoS) attacks, and maintain server reliability, our hosting infrastructure automatically logs standard network requests, including IP address, browser user-agent, operating system, and request timestamps.
            </p>
          </div>

          <div className="p-4 bg-white border border-[#E2E6EB] rounded-xs space-y-1">
            <h3 className="font-semibold text-[#0B1F44] text-sm">C. No Unnecessary Sensitive Data Collection</h3>
            <p className="text-xs">
              We never solicit or collect government identification numbers (such as Aadhaar, PAN, voter cards), biometric data, or financial credit card numbers through our public website.
            </p>
          </div>
        </div>
      </section>

      <section id="purposes" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          3. Purposes &amp; Legal Bases of Processing
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Under the Digital Personal Data Protection Act, 2023 (DPDP Act) and applicable Indian information technology regulations, we process personal data under lawful grounds:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li><strong>Contractual Pre-Execution &amp; Service Delivery:</strong> Reviewing project inquiries, formulating technical proposals, scheduling architecture consultations, and fulfilling service agreements.</li>
          <li><strong>Legitimate Uses:</strong> Protecting our infrastructure, preventing fraud, managing security incident responses, and maintaining audit logs.</li>
          <li><strong>Consent:</strong> Where you voluntarily submit your contact details to receive a response, explore internship opportunities, or subscribe to announcements. You may withdraw consent at any time.</li>
        </ul>
      </section>

      <section id="internship-data" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          4. Internship &amp; Job Applicant Data
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          For candidates applying for practical project opportunities, technical internships, or genuinely available professional roles:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li>We collect contact details, resumes, portfolios, GitHub/code profile links, and self-reported technical competencies.</li>
          <li>Applicant information is stored in restricted-access directories accessible strictly to technical practice leads and mentors evaluating applications.</li>
          <li>Applicant information is never published publicly, sold to recruitment brokers, or used for commercial advertising.</li>
          <li>Submitting an application does not guarantee an internship offer, stipend, or employment.</li>
        </ul>
      </section>

      <section id="third-parties" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          5. Third-Party Processors &amp; Service Providers
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          We maintain absolute transparency regarding data handling. We do not claim that data is never shared when external infrastructure is utilized. We engage verified cloud service providers to operate our platform:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-[#E2E6EB]">
            <thead className="bg-[#F5F7FA] text-[#0B1F44] font-mono">
              <tr>
                <th className="p-3 border-b border-[#E2E6EB]">Provider Category</th>
                <th className="p-3 border-b border-[#E2E6EB]">Purpose</th>
                <th className="p-3 border-b border-[#E2E6EB]">Data Shared</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E6EB] text-[#5A626A]">
              <tr>
                <td className="p-3 font-semibold text-[#17191B]">Cloud Hosting &amp; CDN</td>
                <td className="p-3">Global website delivery, SSL encryption, and edge caching</td>
                <td className="p-3 font-mono">IP Address, browser metadata</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#17191B]">Transactional Email API</td>
                <td className="p-3">Delivering inquiry receipts and confirmation codes</td>
                <td className="p-3 font-mono">Work email, name, message body</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#17191B]">Database Infrastructure</td>
                <td className="p-3">Encrypted storage of inquiries and reference records</td>
                <td className="p-3 font-mono">Submitted form inputs</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="retention" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          6. Data Retention &amp; Erasure
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          We retain personal data only for as long as necessary to fulfill the original purpose of collection or comply with statutory retention requirements:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li><strong>Client &amp; Technical Inquiries:</strong> Retained for up to 24 months to support ongoing engineering discussions, unless deletion is requested earlier.</li>
          <li><strong>Internship Applications:</strong> Retained for 12 months following application review, after which unsuccessful applications are securely erased.</li>
          <li><strong>Server Access Logs:</strong> Automatically rotated and purged within 90 days.</li>
        </ul>
      </section>

      <section id="security" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          7. Technical &amp; Organizational Security Measures
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          As a software engineering company, we incorporate security directly into our application architecture:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li><strong>Transport Layer Security (TLS/HTTPS):</strong> All web traffic is encrypted in transit using industry-standard TLS 1.3 cryptographic suites.</li>
          <li><strong>Strict Server Validation:</strong> All form inputs undergo rigorous server-side sanitization, preventing XSS, SQL injection, and automated payload injection.</li>
          <li><strong>Least-Privilege Access:</strong> Database credentials and API tokens are restricted via environment variables with zero public repository exposure.</li>
          <li><strong>Data Breach Protocol:</strong> In the unlikely event of an unauthorized data incident affecting personal data, we will notify affected individuals and statutory authorities within the timeframes stipulated by Indian law.</li>
        </ul>
      </section>

      <section id="user-rights" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          8. User Rights Under Indian Law (DPDP Act)
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          In alignment with the Digital Personal Data Protection Act, 2023, data principals residing in India are entitled to:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li><strong>Right to Access:</strong> Request a summary of personal data held and processing activities performed.</li>
          <li><strong>Right to Correction &amp; Erasure:</strong> Request correction of inaccurate information or deletion of personal data no longer required for processing.</li>
          <li><strong>Right of Grievance Redressal:</strong> Submit a complaint to our designated grievance officer regarding any data protection concern.</li>
          <li><strong>Right to Nominate:</strong> Nominate an individual to exercise rights on your behalf in the event of incapacity.</li>
        </ul>
      </section>

      <section id="consent-withdrawal" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          9. Consent Management &amp; Withdrawal
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Where processing is grounded in your consent, you have the unconditional right to withdraw your consent at any time. To withdraw consent or request complete erasure of your submitted records, email <a href="mailto:privacy@wolvexistechnologies.cloud" className="text-[#2563EB] underline font-medium">privacy@wolvexistechnologies.cloud</a>. We will process your verified request within 30 days.
        </p>
      </section>

      <section id="contact" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          10. Data Protection &amp; Privacy Contact
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          For all privacy-related questions, data access requests, or regulatory communications:
        </p>
        <div className="p-5 bg-[#F5F7FA] border border-[#E2E6EB] text-xs space-y-2 font-mono text-[#0B1F44]">
          <p><strong>Entity:</strong> Wolvexis Technologies (Independent Technology Company)</p>
          <p><strong>Compliance Desk:</strong> Privacy &amp; Data Protection</p>
          <p><strong>Email:</strong> privacy@wolvexistechnologies.cloud / legal@wolvexistechnologies.cloud</p>
          <p><strong>Response SLA:</strong> Official response within 48 to 72 business hours</p>
          <p><strong>Jurisdiction:</strong> Republic of India</p>
        </div>
      </section>
    </LegalPageLayout>
  )
}
