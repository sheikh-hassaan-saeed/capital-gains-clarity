import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Privacy Policy - Chronological Age Tool",
  description: "Learn how we protect your birth date data with our client-side calculation security.",
  path: "/tools/chronological-age-calculator/privacy-policy",
});

import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export default function PrivacyPolicy() {
  const toolBase = "/tools/chronological-age-calculator";
  
  return (
    <main className="min-h-screen pb-20 pt-16 md:pt-24 text-left">
      <div className="container max-w-4xl px-4">
        <Link 
          href={toolBase} 
          className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all mb-8"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Tool
        </Link>
        
        <div className="flex items-center gap-4 mb-10">
          <div className="p-3 rounded-2xl bg-primary/10 text-primary">
            <Shield className="h-8 w-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">
            Age Calculator: Privacy Policy
          </h1>
        </div>

        <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed font-medium space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Data Privacy & Calculation Security</h2>
            <p>
              At UtilityMania, we value your privacy as much as your precision. The Chronological Age Calculator is designed as a client-side utility, meaning that the sensitive birth date data you enter never leaves your device. We do not store, collect, or transmit any personally identifiable information (PII) to our servers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Cookies and 2026 Analytics Standards</h2>
            <p>
              To ensure the Tool remains highly available and performant, we utilize minimal technical cookies and privacy-first analytics (such as Google Analytics). These services help us understand aggregated traffic patterns, such as browser types and regional load times, without identifying individual users. We are fully compliant with 2026 data protection standards regarding user consent and transparency.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">3. External Links & Professional Resources</h2>
            <p>
              Our platform may contain links to external professional resources or clinical hubs. UtilityMania is not responsible for the privacy practices or content of these third-party websites. We encourage all users to review the privacy protocols of any clinical or educational sites they visit through our platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Policy Evolution</h2>
            <p>
              As 2026 data privacy regulations evolve, we may update this policy to reflect new security benchmarks. Any changes will be documented on this page with an updated revision date.
            </p>
            <p className="text-sm italic mt-4">Last Updated: April 25, 2026</p>
          </section>
        </div>
      </div>
    </main>
  );
}
