import { Metadata } from "next"
import { LegalPageLayout, LegalTocItem } from "@/components/layout/legal-page-layout"
import { AlertCircle, CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: "Internship Policy | Wolvexis Technologies",
  description:
    "Official policy governing practical engineering internships, student learning tracks, mentor supervision, evaluation criteria, and certificate eligibility at Wolvexis Technologies.",
}

const TOC: LegalTocItem[] = [
  { id: "purpose", title: "Purpose & Framework" },
  { id: "eligibility", title: "Eligibility & Selection Process" },
  { id: "nature-relationship", title: "Nature of the Relationship (Non-Employment)" },
  { id: "duration-modes", title: "Duration & Working Arrangements" },
  { id: "mentorship-expectations", title: "Mentorship & Intern Responsibilities" },
  { id: "stipend-policy", title: "Stipend Terms & Financial Clarity" },
  { id: "evaluation-certificate", title: "Evaluation Criteria & Certificate Eligibility" },
  { id: "ip-confidentiality", title: "Intellectual Property & Non-Disclosure" },
  { id: "code-of-conduct", title: "Professional Conduct & Discipline" },
  { id: "withdrawal-termination", title: "Withdrawal, Absence & Termination" },
  { id: "support-contact", title: "Internship Desk & Grievance Contact" },
]

export default function InternshipPolicyPage() {
  return (
    <LegalPageLayout
      title="Internship Policy"
      subtitle="Operational framework, standards of conduct, mentorship expectations, and completion guidelines for practical software internships at Wolvexis Technologies."
      effectiveDate="November 1, 2025"
      lastUpdated="November 28, 2026"
      activeSlug="internship-policy"
      toc={TOC}
    >
      <section id="purpose" className="space-y-4">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          1. Purpose &amp; Framework
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Wolvexis Technologies provides structured engineering internship opportunities designed to give participants practical, hands-on experience on real-world software modules, cloud architectures, and disciplined development workflows (including Git hygiene, strict typing, CI/CD, and code reviews).
        </p>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          This Internship Policy establishes clear standards for eligibility, evaluation, mentor supervision, code ownership, and certificate issuance to maintain integrity, mutual transparency, and professional accountability.
        </p>
      </section>

      <section id="eligibility" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          2. Eligibility &amp; Selection Process
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Internship candidates are evaluated purely on technical interest, problem-solving mindset, and practical aptitude:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li><strong>Academic Standing:</strong> Open to students currently enrolled in or recently graduated from undergraduate/postgraduate computing, engineering, or related technical disciplines.</li>
          <li><strong>Application Submission:</strong> Candidates must submit genuine portfolios, GitHub profiles, or summaries of prior practical coursework.</li>
          <li><strong>Technical Review:</strong> Selection may involve a practical code assessment or exploratory discussion with a senior engineer.</li>
          <li><strong>No Arbitrary Fees for Selection:</strong> Applying for an internship at Wolvexis Technologies is completely free. We never charge application or interview processing fees.</li>
        </ul>
      </section>

      <section id="nature-relationship" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          3. Nature of the Relationship (Non-Employment)
        </h2>
        <div className="p-4 bg-blue-50/60 border-l-4 border-[#2563EB] text-xs text-[#0B1F44] space-y-2">
          <p className="font-semibold text-sm">Legal Nature of Internship:</p>
          <p className="leading-relaxed">
            Participation in an internship at Wolvexis Technologies constitutes a temporary learning and skill development engagement. It <strong>does not create an employer-employee relationship</strong>, permanent appointment, or guarantee of employment upon completion.
          </p>
        </div>
      </section>

      <section id="duration-modes" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          4. Duration &amp; Working Arrangements
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li><strong>Duration:</strong> Internships typically range from 4 weeks to 16 weeks, agreed upon in writing prior to onboarding.</li>
          <li><strong>Delivery Mode:</strong> Depending on the designated project pod, internships are conducted either remotely via digital collaboration platforms or hybrid/on-site where engineering facility access is scheduled.</li>
          <li><strong>Working Hours:</strong> Interns are expected to maintain balanced, mutually agreed time commitments without compromising ongoing academic schedules.</li>
        </ul>
      </section>

      <section id="mentorship-expectations" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          5. Mentorship &amp; Intern Responsibilities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#5A626A]">
          <div className="p-4 bg-white border border-[#E2E6EB] rounded-xs space-y-2">
            <h3 className="font-semibold text-[#0B1F44] text-sm">Mentor Commitments</h3>
            <ul className="list-disc pl-4 space-y-1">
              <li>Define clear project user stories and technical requirements.</li>
              <li>Conduct periodic pull request (PR) reviews and provide constructive feedback.</li>
              <li>Offer architectural guidance on software patterns and test automation.</li>
            </ul>
          </div>

          <div className="p-4 bg-white border border-[#E2E6EB] rounded-xs space-y-2">
            <h3 className="font-semibold text-[#0B1F44] text-sm">Intern Responsibilities</h3>
            <ul className="list-disc pl-4 space-y-1">
              <li>Commit code regularly with clear, descriptive Git commit messages.</li>
              <li>Attend scheduled project standups and communicate blockers promptly.</li>
              <li>Respect confidential client repositories, internal documentation, and APIs.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="stipend-policy" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          6. Stipend Terms &amp; Financial Clarity
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Stipend eligibility depends on the specific project track, candidate contribution level, and engagement scope:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li>Any stipend entitlement will be explicitly documented in the formal written Internship Offer Letter prior to the start date.</li>
          <li>For academic exploratory tracks or self-paced project learning, stipends may not apply, and this is clearly communicated beforehand.</li>
          <li>We <strong>never promise or advertise inflated, guaranteed stipends</strong> to attract applications.</li>
        </ul>
      </section>

      <section id="evaluation-certificate" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          7. Evaluation Criteria &amp; Certificate Eligibility
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          A company-issued <strong>Internship Completion Certificate</strong> is earned through genuine effort, verified code contributions, and mentor sign-off:
        </p>
        <div className="p-4 bg-white border border-[#E2E6EB] rounded-xs space-y-3 text-xs text-[#5A626A]">
          <div className="flex items-center gap-2 text-[#0B1F44] font-semibold text-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Completion Requirements:</span>
          </div>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Satisfactory completion of at least 80% of assigned sprint deliverables or modules.</li>
            <li>Adherence to clean code conventions, automated tests, and review resolutions.</li>
            <li>Submission of a concise final project summary or architectural walkthrough.</li>
            <li>Formal evaluation and approval from the supervising engineering lead.</li>
          </ul>
        </div>
      </section>

      <section id="ip-confidentiality" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          8. Intellectual Property &amp; Non-Disclosure
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          All proprietary source code, software tools, client datasets, architecture schematics, and internal documentation accessed or developed during the internship remain the sole intellectual property of Wolvexis Technologies or its clients. Interns must execute a Non-Disclosure Agreement (NDA) and must not distribute internal repositories externally.
        </p>
      </section>

      <section id="withdrawal-termination" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          9. Withdrawal, Absence &amp; Termination
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          An intern may withdraw from the program by providing 7 days written notice to their assigned mentor. Wolvexis Technologies reserves the right to terminate an internship immediately in cases of plagiarism, unauthorized sharing of proprietary code, persistent unexcused absence, or breach of the Code of Conduct. In cases of early termination for misconduct, no completion certificate will be issued.
        </p>
      </section>

      <section id="support-contact" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          10. Internship Desk &amp; Grievance Contact
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          For internship applications, queries, or mentor feedback:
        </p>
        <div className="p-5 bg-[#F5F7FA] border border-[#E2E6EB] text-xs space-y-2 font-mono text-[#0B1F44]">
          <p><strong>Desk:</strong> Engineering Internship &amp; Talent Development</p>
          <p><strong>Email:</strong> internships@wolvexistechnologies.cloud / careers@wolvexistechnologies.cloud</p>
          <p><strong>Certificate Verification:</strong> www.wolvexistechnologies.cloud/verify-certificate</p>
        </div>
      </section>
    </LegalPageLayout>
  )
}
