import React from 'react';

interface JsonLdProps {
  data: any;
}

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function constructSoftwareSchema(name: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": name,
    "description": description,
    "url": url,
    "applicationCategory": "FinancialApplication",
    "operatingSystem": "Any",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "author": {
      "@type": "Person",
      "name": "Sheikh Hassaan",
      "url": "https://www.sheikhhassaan.com"
    }
  };
}

export function constructOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Utilitymania",
    "url": "https://www.utilitymania.com",
    "logo": "https://www.utilitymania.com/favicon.png",
    "description": "Free paycheck and work-time calculators for US workers.",
    "sameAs": [
      "https://github.com/shhassaan",
      "https://www.linkedin.com/in/sheikh-hassaan"
    ]
  };
}

export function constructPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Sheikh Hassaan",
    "jobTitle": "Lead Developer & Financial Utility Strategist",
    "url": "https://www.sheikhhassaan.com",
    "sameAs": [
      "https://github.com/shhassaan",
      "https://www.linkedin.com/in/sheikh-hassaan"
    ]
  };
}

