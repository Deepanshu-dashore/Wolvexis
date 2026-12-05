import React from "react"
import { SITE_URL, SITE_NAME, SITE_SLOGAN } from "@/lib/seo/site-config"

export function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        legalName: SITE_NAME,
        alternateName: [
          "Wolvexis",
          "Wolvexis Tech",
          "Wolvexis Technology",
          "Wolvexis Technologies India",
          "Wolvexis Technologies Indore",
          "Wolvexis Software Company",
          "Walvexis",
          "Walvexis Technologies",
          "Wolvex",
          "Wolvixis",
          "Volvexis",
        ],
        disambiguatingDescription:
          "Wolvexis Technologies (short brand name Wolvexis; sometimes mistyped as Walvexis, Wolvex, or Wolvixis) is an independent software engineering and enterprise technology solutions company headquartered in Indore, Madhya Pradesh, India.",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#logo`,
          url: `${SITE_URL}/company-logo.png`,
          contentUrl: `${SITE_URL}/company-logo.png`,
          caption: "Wolvexis Technologies Official Logo",
          width: 512,
          height: 512,
        },
        image: {
          "@id": `${SITE_URL}/#logo`,
        },
        founder: [
          { "@type": "Person", name: "Raj Malhotra", jobTitle: "Founder" },
          { "@type": "Person", name: "Neha Malhotra", jobTitle: "Co-Founder" },
        ],
        employee: [
          { "@type": "Person", name: "Pradhyuman Patil", jobTitle: "CEO" },
          { "@type": "Person", name: "Deven Joshi", jobTitle: "CTO" },
          { "@type": "Person", name: "Rajesh Kukreja", jobTitle: "CFO" },
          { "@type": "Person", name: "Priyanshi Sharma", jobTitle: "Marketing Head" },
          { "@type": "Person", name: "Siddharth Roy", jobTitle: "Senior Mentor" },
          { "@type": "Person", name: "Abhishek Chohan", jobTitle: "Program Executive" },
          { "@type": "Person", name: "Adarsh Raut", jobTitle: "HR" },
        ],
        slogan: SITE_SLOGAN,
        description:
          "Wolvexis Technologies is an independent software engineering company delivering enterprise point-of-sale systems, cloud architectures, custom digital platforms, and structured software engineering internships.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Indore",
          addressRegion: "Madhya Pradesh",
          postalCode: "452001",
          addressCountry: "IN",
        },
        areaServed: ["IN", "US", "GB", "AE", "SG", "Worldwide"],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: "hello@wolvexistechnologies.cloud",
            url: `${SITE_URL}/contact`,
            availableLanguage: ["English", "Hindi"],
          },
          {
            "@type": "ContactPoint",
            contactType: "human resources",
            email: "internships@wolvexistechnologies.cloud",
            url: `${SITE_URL}/careers`,
            availableLanguage: ["English", "Hindi"],
          },
          {
            "@type": "ContactPoint",
            contactType: "technical support",
            email: "support@wolvexistechnologies.cloud",
            url: `${SITE_URL}/contact`,
            availableLanguage: ["English", "Hindi"],
          },
        ],
        knowsAbout: [
          "Enterprise Software Engineering",
          "Point of Sale Systems",
          "OmniRetail POS & Inventory Core",
          "AeroLib Facility Suite",
          "AgriDirect Commerce Platform",
          "HeritageConnect Digital Archive",
          "Next.js & React Web Platforms",
          "TypeScript & Node.js Microservices",
          "PostgreSQL & MongoDB Architecture",
          "Cloud Infrastructure & DevOps",
          "UI/UX Design Systems",
          "Software Engineering Internships",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: ["Wolvexis", "Wolvexis Technology", "Wolvexis Tech", "Walvexis"],
        description:
          "Official website and engineering portal of Wolvexis Technologies — Independent Software Engineering Company.",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: `${SITE_NAME} — Custom Software & Enterprise Engineering`,
        url: `${SITE_URL}/what-we-do`,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        areaServed: "Worldwide",
        serviceType: [
          "Enterprise Software Development",
          "Digital Product Engineering",
          "Web & Application Development",
          "Cloud & Backend Engineering",
          "Business Process Automation",
          "Technology Consulting",
        ],
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

export default JsonLd
