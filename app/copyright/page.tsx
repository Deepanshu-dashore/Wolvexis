import { Metadata } from "next"
import { LegalPageLayout, LegalTocItem } from "@/components/layout/legal-page-layout"

export const metadata: Metadata = {
  title: "Copyright & Intellectual Property Policy | Wolvexis Technologies",
  description:
    "Intellectual Property, trademark, open-source attribution, and copyright policies of Wolvexis Technologies, including notice and takedown reporting procedures.",
}

const TOC: LegalTocItem[] = [
  { id: "ownership", title: "Ownership of Proprietary Assets" },
  { id: "reproduction-rules", title: "Rules for Use & Content Reproduction" },
  { id: "third-party-ip", title: "Third-Party Trademarks & Open Source Software" },
  { id: "client-work", title: "Client Project Deliverables & Source Code" },
  { id: "intern-submissions", title: "Internship Submissions & Practical Modules" },
  { id: "infringement-reporting", title: "Notice & Procedure for Reporting Infringement" },
  { id: "contact", title: "Copyright Contact Information" },
]

export default function CopyrightPolicyPage() {
  return (
    <LegalPageLayout
      title="Copyright &amp; IP Policy"
      subtitle="Legal boundaries governing the ownership, protection, licensing, and reporting of intellectual property and digital assets at Wolvexis Technologies."
      effectiveDate="November 1, 2025"
      lastUpdated="November 28, 2026"
      activeSlug="copyright"
      toc={TOC}
    >
      <section id="ownership" className="space-y-4">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          1. Ownership of Proprietary Assets
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Unless explicitly indicated otherwise, all content on <span className="font-mono text-xs text-[#0B1F44]">www.wolvexistechnologies.cloud</span>—including the corporate trade name &quot;Wolvexis Technologies&quot;, the &quot;W&quot; corporate monogram symbol, website UI layouts, editorial text, technical diagrams, software architecture documentation, and original graphics—is the intellectual property of Wolvexis Technologies, protected under the Indian Copyright Act, 1957, Trade Marks Act, 1999, and applicable international copyright treaties.
        </p>
      </section>

      <section id="reproduction-rules" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          2. Rules for Use &amp; Content Reproduction
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          You may view, cache, and print pages from this website solely for personal, non-commercial, or evaluation purposes, subject to:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li>Retaining all copyright and proprietary notices on all copies.</li>
          <li>Not modifying, adapting, decompiling, or creating derivative works of our software code or design assets.</li>
          <li>Not systematically scraping, archiving, or replicating website content to create a competing product, service, or directory without express written permission.</li>
        </ul>
      </section>

      <section id="third-party-ip" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          3. Third-Party Trademarks &amp; Open Source Software
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Wolvexis Technologies explicitly respects third-party intellectual property:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#5A626A]">
          <li><strong>No Ownership of Third-Party Marks:</strong> Trademarks, logos, and service marks displayed on this website representing third-party technologies (e.g. Next.js, React, TypeScript, Python, PostgreSQL, AWS, Docker, Kubernetes) are the registered property of their respective owners. Their display represents technical compatibility, tool adoption, or stack proficiency, and implies no endorsement or corporate partnership.</li>
          <li><strong>Open Source Compliance:</strong> Open-source software libraries integrated into our web platform are licensed under their respective open-source licenses (such as MIT, Apache 2.0, or BSD). We make no proprietary ownership claims over third-party open-source libraries.</li>
        </ul>
      </section>

      <section id="client-work" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          4. Client Project Deliverables &amp; Source Code
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Ownership of custom software applications, backend services, database schemas, and digital platforms engineered for enterprise clients is governed strictly by the individual Master Services Agreement (MSA) and Statement of Work (SOW) executed between Wolvexis Technologies and the respective client. Upon final payment and project sign-off, full bespoke code ownership and intellectual property rights are assigned to the client as stipulated in the contract.
        </p>
      </section>

      <section id="intern-submissions" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          5. Internship Submissions &amp; Practical Modules
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          Code developed by interns for internal company software or client repositories remains the exclusive property of Wolvexis Technologies under the executed internship agreement. Interns are permitted to showcase their conceptual problem-solving and architectural learnings in personal portfolios, provided no proprietary business logic, client credentials, or private API keys are exposed.
        </p>
      </section>

      <section id="infringement-reporting" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          6. Notice &amp; Procedure for Reporting Infringement
        </h2>
        <p className="text-sm text-[#5A626A] leading-relaxed">
          If you believe that any material on this website infringes your copyright or intellectual property rights, please send an official notice containing:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#5A626A]">
          <li>Physical or electronic signature of the copyright owner or authorized representative.</li>
          <li>Identification of the copyrighted work claimed to have been infringed.</li>
          <li>Specific URL and description of the infringing material on our website.</li>
          <li>Your contact information (name, address, telephone number, and official email).</li>
          <li>A statement made in good faith that the disputed use is not authorized by the copyright owner, its agent, or the law.</li>
        </ul>
      </section>

      <section id="contact" className="space-y-4 pt-6 border-t border-[#E2E6EB]">
        <h2 className="text-2xl font-heading font-bold text-[#0B1F44]">
          7. Copyright Contact Information
        </h2>
        <div className="p-5 bg-[#F5F7FA] border border-[#E2E6EB] text-xs space-y-2 font-mono text-[#0B1F44]">
          <p><strong>Desk:</strong> Intellectual Property &amp; Copyright Compliance</p>
          <p><strong>Email:</strong> legal@wolvexistechnologies.cloud / copyright@wolvexistechnologies.cloud</p>
          <p><strong>Takedown SLA:</strong> Initial review and acknowledgment within 48 business hours</p>
        </div>
      </section>
    </LegalPageLayout>
  )
}
