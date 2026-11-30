import React from "react"

export function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://wolvexistechnologies.com/#organization",
        "name": "Wolvexis Technologies",
        "legalName": "Wolvexis Technologies",
        "alternateName": [
          "Wolvexis",
          "Wolvexis Tech",
          "Wolvexis Technologies Indore",
          "Wolvexis Technologies India",
        ],
        "url": "https://wolvexistechnologies.com",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://wolvexistechnologies.com/#logo",
          "url": "https://wolvexistechnologies.com/Comapny%20logo/02_primary_horizontal_light_background.png",
          "contentUrl": "https://wolvexistechnologies.com/Comapny%20logo/02_primary_horizontal_light_background.png",
          "caption": "Wolvexis Technologies Logo",
          "width": 1024,
          "height": 317,
        },
        "image": {
          "@id": "https://wolvexistechnologies.com/#logo",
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
            "contactType": "technical inquiry and customer support",
            "email": "contact@wolvexis.com",
            "url": "https://wolvexistechnologies.com/contact",
            "availableLanguage": ["English", "Hindi"],
          },
          {
            "@type": "ContactPoint",
            "contactType": "careers and internship recruitment desk",
            "email": "careers@wolvexis.com",
            "url": "https://wolvexistechnologies.com/careers",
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
        "@id": "https://wolvexistechnologies.com/#website",
        "url": "https://wolvexistechnologies.com",
        "name": "Wolvexis Technologies",
        "description":
          "Official website and engineering portal of Wolvexis Technologies — Independent Software Engineering Company.",
        "publisher": {
          "@id": "https://wolvexistechnologies.com/#organization",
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
