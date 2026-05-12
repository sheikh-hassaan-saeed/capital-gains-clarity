import { AMACitationGenerator } from "../../../src/components/ama-citation-generator/AMACitationGenerator";
import { AMACitationGeneratorSEO } from "../../../src/components/ama-citation-generator/AMACitationGeneratorSEO";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "AMA Citation Generator: Free 11th Edition",
  description: "Stop struggling with manual AMA formatting. Our free AMA citation maker is the best tool for medical students and researchers. Fast, accurate, and ad-free.",
  path: "/tools/ama-citation-generator",
  icon: "/ama-citation-favicon.png",
});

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
    <main className="min-h-screen bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      
      {/* Premium Hero Section */}
      <section className="relative overflow-hidden bg-[#0a192f] py-20 md:py-28 text-center text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,#1e3a8a_0%,transparent_80%)]" />
        <div className="container relative z-10 mx-auto px-4 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold mb-8 border border-blue-500/20 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            AMA 11th Edition Clinical Standard
          </div>
          <h1 className="text-4xl md:text-7xl font-black tracking-tight mb-8 leading-[1.1]">
            AMA Citation <span className="text-blue-400">Generator</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium">
            The fastest, most accurate citation engine for medical researchers and students. Built to 2026 publishing standards.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 -mt-10 relative z-20">

        <AMACitationGenerator />
        <AMACitationGeneratorSEO />
      </div>
    </main>
  );
}
