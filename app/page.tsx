import { Metadata } from "next";
import Index from "@/views/Index";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.utilitymania.com/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "NJ Capital Gains Tax Calculator 2026",
  "description": "Accurately calculate your New Jersey capital gains tax for 2026. A free professional tool by Utilitymania.",
  "applicationCategory": "FinanceApplication",
  "operatingSystem": "All",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "author": {
    "@type": "Person",
    "name": "Sheikh Hassaan"
  }
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Index />
    </>
  );
}
