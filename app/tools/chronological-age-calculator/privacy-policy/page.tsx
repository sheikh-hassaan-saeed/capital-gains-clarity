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
            Privacy Policy
          </h1>
        </div>

        <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed font-medium space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Data Privacy & Calculation Security</h2>
            <p>
              At Utilitymania, we value your privacy. The Chronological Age Calculator is designed as a client-side tool. This means that the Date of Birth and Target Date you enter into the calculator are processed locally on your device. We do not store, collect, or transmit any personally identifiable information (PII) entered into our calculation forms to our servers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Cookies and Analytics</h2>
            <p>
              We use third-party analytics services (such as Google Analytics) to understand how users interact with our tool. these services may use cookies to collect anonymous data such as browser type, time spent on the page, and general geographic location. This data is used solely to improve our tool's performance and user experience.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Third-Party Links</h2>
            <p>
              Our tool may contain links to external sites (e.g., in our blog hubs). We are not responsible for the privacy practices or content of these third-party websites. We encourage you to review their privacy policies before providing any information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Changes to This Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.
            </p>
            <p className="text-sm italic mt-4">Last Updated: April 19, 2026</p>
          </section>
        </div>
      </div>
    </main>
  );
}
