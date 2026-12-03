import { Metadata } from "next"
import { LegalPageLayout, LegalTocItem } from "@/components/layout/legal-page-layout"
import { HeartHandshake, ShieldCheck, AlertCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Code of Conduct & Equal Opportunity Policy | Wolvexis Technologies",
  description:
    "Standards of professional ethics, mutual respect, anti-harassment, non-discrimination, and responsible engineering conduct at Wolvexis Technologies.",
}

const TOC: LegalTocItem[] = [
  { id: "principles", title: "Core Ethical Principles" },
  { id: "equal-opportunity", title: "Equal Opportunity & Non-Discrimination" },
  { id: "anti-harassment", title: "Anti-Harassment & Safe Work Environment" },
  { id: "professional-communication", title: "Respectful Collaboration & Communication" },
  { id: "integrity-plagiarism", title: "Technical Integrity & Anti-Plagiarism" },
  { id: "resource-usage", title: "Responsible Use of Digital Resources & APIs" },
  { id: "reporting-procedure", title: "Reporting Misconduct & Whistleblower Protection" },
  { id: "contact", title: "Ethics Committee & Compliance Contact" },
]

export default function CodeOfConductPage() {
  return (
    <LegalPageLayout
      title="Code of Conduct &amp; Equal Opportunity"
      subtitle="Guiding standards of professional discipline, ethical engineering, respectful interaction, and zero-tolerance policies for harassment across all Wolvexis Technologies environments."
      effectiveDate="November 1, 2025"
      lastUpdated="November 28, 2026"
      activeSlug="code-of-conduct"
      toc={TOC}
    >
      <section id="principles" className="space-y-4">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          1. Core Ethical Principles
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          At Wolvexis Technologies, our engineering culture is built upon mutual accountability, transparent problem solving, and uncompromised professional integrity. Whether collaborating on client architectures, participating in developer sprints, or mentoring student interns, all members and contributors are expected to uphold the highest ethical standards.
        </p>
      </section>

      <section id="equal-opportunity" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          2. Equal Opportunity &amp; Non-Discrimination
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Wolvexis Technologies is an equal-opportunity technology organization. We evaluate individuals strictly on their technical competence, problem-solving ability, professional attitude, and genuine project output:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li>We prohibit any discrimination in recruitment, internship selection, compensation, performance evaluation, or collaboration based on race, caste, religion, creed, gender identity, sexual orientation, disability, age, or regional background.</li>
          <li>We actively promote diverse technical perspectives and equitable mentorship opportunities for all aspiring software engineers.</li>
        </ul>
      </section>

      <section id="anti-harassment" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          3. Anti-Harassment &amp; Safe Work Environment
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          We maintain zero tolerance for any form of harassment, intimidation, or hostility across physical offices, remote communication channels, voice/video calls, and pull request review discussions:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li><strong>Prohibited Behaviors:</strong> Unwelcome sexual advances, offensive jokes, disparaging comments, stalking, bullying, personal insults, or deliberate disruption of meetings.</li>
          <li><strong>Sexual Harassment Prevention (POSH):</strong> In compliance with the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013, we uphold strict investigation and redressal mechanisms to guarantee a safe, dignified work environment.</li>
        </ul>
      </section>

      <section id="professional-communication" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          4. Respectful Collaboration &amp; Communication
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Code reviews, architectural debates, and sprint retrospectives must remain constructive, evidence-based, and courteous. Critique should focus strictly on the technical merits, performance impact, and maintainability of the code—never on the person.
        </p>
      </section>

      <section id="integrity-plagiarism" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          5. Technical Integrity &amp; Anti-Plagiarism
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Engineers and interns must practice honest software engineering:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li>Never copy or submit proprietary code from external employers without written authorization.</li>
          <li>Respect third-party open-source license terms (e.g. GPL, MIT, Apache) and include appropriate attribution.</li>
          <li>Never fabricate automated test results, benchmark metrics, or deployment statuses.</li>
        </ul>
      </section>

      <section id="resource-usage" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          6. Responsible Use of Digital Resources &amp; APIs
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Company servers, cloud compute credits, private repositories, and client API keys must be utilized strictly for designated company projects. Misappropriating company resources for personal cryptocurrency mining, unauthorized automated scanning, or commercial side projects is grounds for immediate termination.
        </p>
      </section>

      <section id="reporting-procedure" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          7. Reporting Misconduct &amp; Whistleblower Protection
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Any employee, client, or intern who witnesses or experiences a violation of this Code is urged to report it immediately. Reports will be investigated promptly and confidentially. Wolvexis Technologies strictly prohibits any retaliation against anyone who files a good-faith report.
        </p>
      </section>

      <section id="contact" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          8. Ethics Committee &amp; Compliance Contact
        </h2>
        <div className="p-5 bg-[#F5F7FA] border border-[#E2E6EB] text-xs space-y-2 font-mono text-[#0B1F44]">
          <p><strong>Desk:</strong> Ethics &amp; Professional Conduct Committee</p>
          <p><strong>Email:</strong> ethics@wolvexistechnologies.cloud / legal@wolvexistechnologies.cloud</p>
          <p><strong>Investigation SLA:</strong> Initial review within 48 hours; formal report within 14 days</p>
        </div>
      </section>
    </LegalPageLayout>
  )
}
