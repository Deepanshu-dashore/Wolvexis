import React from "react"

export function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://wolvexistechnologies.cloud/#organization",
        "name": "Wolvexis Technologies",
        "legalName": "Wolvexis Technologies",
        "alternateName": [
          "Wolvexis",
          "Wolvexis Tech",
          "Wolvexis Technologies Indore",
          "Wolvexis Technologies India",
        ],
        "url": "https://wolvexistechnologies.cloud",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://wolvexistechnologies.cloud/#logo",
          "url": "https://wolvexistechnologies.cloud/Comapny%20logo/02_primary_horizontal_light_background.png",
          "contentUrl": "https://wolvexistechnologies.cloud/Comapny%20logo/02_primary_horizontal_light_background.png",
          "caption": "Wolvexis Technologies Logo",
          "width": 1024,
          "height": 317,
        },
        "image": {
          "@id": "https://wolvexistechnologies.cloud/#logo",
        },
        "slogan": "Engineering Tomorrow. Together.",
        "description":
          "Wolvexis Technologies is an independent software engineering company focused on building enterprise point-of-sale systems, cloud architectures, custom digital platforms, and structured student internship programs.",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Indore",
          "addressRegion": "Madhya Pradesh",
          "postalCode": "452001",
          "addressCountry": "IN",
        },
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "contactType": "general business inquiries and client relations",
            "email": "hello@wolvexistechnologies.cloud",
            "url": "https://wolvexistechnologies.cloud/contact",
            "availableLanguage": ["English", "Hindi"],
          },
          {
            "@type": "ContactPoint",
            "contactType": "careers and internship recruitment desk",
            "email": "internships@wolvexistechnologies.cloud",
            "url": "https://wolvexistechnologies.cloud/careers",
            "availableLanguage": ["English", "Hindi"],
          },
          {
            "@type": "ContactPoint",
            "contactType": "technical support and customer desk",
            "email": "support@wolvexistechnologies.cloud",
            "url": "https://wolvexistechnologies.cloud/contact",
            "availableLanguage": ["English", "Hindi"],
          },
        ],
        "knowsAbout": [
          "Software Engineering",
          "Enterprise Point of Sale Systems",
          "OmniRetail POS & Inventory Core",
          "AeroLib Facility Suite",
          "AgriDirect Commerce Platform",
          "HeritageConnect Digital Archive",
          "Next.js 16 & React 19 Development",
          "TypeScript Architecture",
          "PostgreSQL & Database Optimization",
          "Docker & Kubernetes Cloud Infrastructure",
          "Software Engineering Internships",
          "UI/UX Design Systems",
          "MERN Stack Development",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://wolvexistechnologies.cloud/#website",
        "url": "https://wolvexistechnologies.cloud",
        "name": "Wolvexis Technologies",
        "description":
          "Official website and engineering portal of Wolvexis Technologies — Independent Software Engineering Company.",
        "publisher": {
          "@id": "https://wolvexistechnologies.cloud/#organization",
        },
        "inLanguage": "en-US",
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
