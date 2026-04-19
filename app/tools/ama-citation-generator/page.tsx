import { AMACitationGenerator } from "../../../src/components/ama-citation-generator/AMACitationGenerator";
import { AMACitationGeneratorSEO } from "../../../src/components/ama-citation-generator/AMACitationGeneratorSEO";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AMA Citation Generator: Free 11th Edition Reference Maker",
  description: "Stop struggling with manual AMA formatting. Our free AMA citation maker is the best tool for medical students and researchers. Fast, accurate, and ad-free.",
  keywords: "ama citation generator, ama 11th edition generator, ama citation machine, ama format, ama citation maker, ama works cited, free ama citation generator, ama website citation, ama reference style",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/ama-citation-generator/",
  },
  icons: {
    icon: "/ama-citation-favicon.png",
  },
};

export default function AMAGeneratorPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "AMA Citation Generator",
    "operatingSystem": "All",
    "applicationCategory": "EducationalApplication",
    "description": "Free AMA 11th Edition citation generator for journal articles, websites, and books.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "featureList": [
      "AMA 11th Edition formatting",
      "Journal DOI support",
      "Website URL auto-formatting",
      "AI/Preprint citations"
    ]
  };

  return (
    <main className="min-h-screen bg-[#F9FAFB]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="container mx-auto px-4 py-10 md:py-16">
        <header className="text-center mb-10 md:mb-14 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E3A8A]/10 text-[#1E3A8A] text-[10px] md:text-xs uppercase tracking-wider mb-5 border border-[#1E3A8A]/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1E3A8A] animate-pulse" />
            AMA 11th Edition Standard
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-medium text-[#1E3A8A] font-sans flex flex-col items-center gap-1">
            <span className="leading-tight">AMA Citation</span>
            <span className="text-[#475569] leading-tight">Generator.</span>
          </h1>
          <p className="mt-5 text-base md:text-lg text-[#475569] max-w-xl mx-auto font-medium">
            Create professional-grade citations instantly for your medical and scientific research.
          </p>
        </header>

        <AMACitationGenerator />
        <AMACitationGeneratorSEO />
      </div>
    </main>
  );
}
