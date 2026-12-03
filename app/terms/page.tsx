import { Metadata } from "next"
import { LegalPageLayout, LegalTocItem } from "@/components/layout/legal-page-layout"

export const metadata: Metadata = {
  title: "Terms and Conditions | Wolvexis Technologies",
  description:
    "Terms and Conditions governing the use of Wolvexis Technologies website, services, project submissions, and technology consulting interactions.",
}

const TOC: LegalTocItem[] = [
  { id: "acceptance", title: "Acceptance of Terms" },
  { id: "eligibility", title: "Eligibility & User Responsibilities" },
  { id: "services-scope", title: "Technology Services & Commercial Engagements" },
  { id: "internship-rules", title: "Internship & Learning Program Rules" },
  { id: "ip-rights", title: "Intellectual Property Rights" },
  { id: "prohibited", title: "Prohibited Conduct & Misuse" },
  { id: "disclaimers-liability", title: "Warranties & Limitation of Liability" },
  { id: "termination", title: "Suspension & Termination" },
  { id: "governing-law", title: "Governing Law & Dispute Resolution" },
  { id: "contact", title: "Contact Information" },
]

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms and Conditions"
      subtitle="Standard operational rules, contractual boundaries, and terms governing your access to and interaction with Wolvexis Technologies."
      effectiveDate="November 1, 2025"
      lastUpdated="November 28, 2026"
      activeSlug="terms"
      toc={TOC}
    >
      <section id="acceptance" className="space-y-4">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          1. Acceptance of Terms
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          These Terms and Conditions (&quot;Terms&quot;) constitute a legally binding agreement between you (&quot;User&quot;, &quot;Client&quot;, or &quot;Applicant&quot;) and <strong>Wolvexis Technologies</strong> (&quot;Company&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;).
        </p>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          By accessing or using our website, submitting project inquiries, applying for internships, or engaging with our advisory services, you acknowledge that you have read, understood, and agree to be bound by these Terms and our Privacy Policy.
        </p>
      </section>

      <section id="eligibility" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          2. Eligibility &amp; User Responsibilities
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          To use this website and submit inquiries or applications, you represent and warrant that:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li>You are at least 18 years of age or possess legal capacity under the Indian Contract Act, 1872.</li>
          <li>All information you provide through contact, application, or inquiry forms is truthful, current, and accurate.</li>
          <li>You will not misrepresent your identity, affiliation, or professional credentials.</li>
        </ul>
      </section>

      <section id="services-scope" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          3. Technology Services &amp; Commercial Engagements
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Website descriptions of services (including Enterprise Software Development, Digital Product Engineering, Cloud Architecture, and Consulting) are informational and do not constitute an automatic binding offer.
        </p>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          All client engagements, architecture discovery sprints, and deliverables require a separately executed Master Services Agreement (MSA), Statement of Work (SOW), or Non-Disclosure Agreement (NDA) defining detailed scope, acceptance criteria, milestone payments, and IP assignment.
        </p>
      </section>

      <section id="internship-rules" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          4. Internship &amp; Learning Program Rules
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Wolvexis Technologies provides practical engineering opportunities and mentorship. We explicitly state:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li>We are an independent technology company, not an accredited college or university.</li>
          <li>Internship participation is voluntary and does not constitute permanent employment or guarantee placement.</li>
          <li>Certificates issued reflect company project or training completion only and are not government or university degrees.</li>
        </ul>
      </section>

      <section id="ip-rights" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          5. Intellectual Property Rights
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          All original materials on this website—including text, graphics, logos, brand marks, diagrams, and software code—are the exclusive intellectual property of Wolvexis Technologies or used under lawful license. You may not copy, scrape, reproduce, or redistribute our proprietary assets without prior written consent.
        </p>
      </section>

      <section id="prohibited" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          6. Prohibited Conduct &amp; Misuse
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Users agree not to:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li>Engage in automated scraping, vulnerability scanning, or denial-of-service attempts against our endpoints.</li>
          <li>Submit fraudulent inquiries, spam, or malicious payloads through inquiry forms.</li>
          <li>Forge or misrepresent completion certificates issued by Wolvexis Technologies.</li>
        </ul>
      </section>

      <section id="disclaimers-liability" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          7. Warranties &amp; Limitation of Liability
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          This website and its informational content are provided &quot;as is&quot; without warranties of any kind. To the maximum extent permitted by Indian law, Wolvexis Technologies shall not be liable for any indirect, incidental, or consequential damages arising from your access to or inability to use this website.
        </p>
      </section>

      <section id="termination" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          8. Suspension &amp; Termination
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          We reserve the right to suspend or terminate access to our digital portals, application channels, or client environments immediately if a user violates these Terms, breaches confidentiality, or engages in unlawful activities.
        </p>
      </section>

      <section id="governing-law" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          9. Governing Law &amp; Dispute Resolution
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          These Terms are governed by and construed in accordance with the laws of the Republic of India. Any disputes arising out of or relating to these Terms shall be subject to the exclusive jurisdiction of the competent courts in India.
        </p>
      </section>

      <section id="contact" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          10. Contact Information
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          For formal legal inquiries, contractual questions, or terms clarifications:
        </p>
        <div className="p-5 bg-[#F5F7FA] border border-[#E2E6EB] text-xs space-y-2 font-mono text-[#0B1F44]">
          <p><strong>Entity:</strong> Wolvexis Technologies</p>
          <p><strong>Legal Desk:</strong> Terms &amp; Commercial Compliance</p>
          <p><strong>Email:</strong> legal@wolvexistechnologies.cloud / contact@wolvexistechnologies.cloud</p>
          <p><strong>Jurisdiction:</strong> Republic of India</p>
        </div>
      </section>
    </LegalPageLayout>
  )
}
