import { Metadata } from "next";
import Index from "@/views/Index";

export const metadata: Metadata = {
  title: "Capital Gains Tax Calculator 2026 — Federal & State Tax Estimates",
  description: "Calculate your 2026 capital gains tax instantly. Professional tool for stocks, crypto, and real estate with federal and state tax breakdowns. Free and accurate.",
  alternates: {
    canonical: "https://www.utilitymania.com/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Capital Gains Tax Calculator 2026",
  "description": "Accurately calculate your 2026 capital gains tax. Covers all federal brackets and specific state rules for NJ, TX, MN, and VA.",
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
      <main className="bg-background">
        <div className="mx-auto max-w-5xl px-4 pt-16 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Capital Gains Tax Calculator 2026
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Estimate your 2026 tax liability for stocks, crypto, and real estate. 
            Get a live breakdown of federal rates, state taxes, and NIIT based on the 
            latest IRS tax brackets.
          </p>
        </div>
        <Index />
      </main>
    </>
  );
}

