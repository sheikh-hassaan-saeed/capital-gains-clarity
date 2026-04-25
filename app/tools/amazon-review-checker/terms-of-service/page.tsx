import AmazonLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Terms of Service - Amazon Review Checker",
  description: "Review the usage terms for our independent AI-powered Amazon review analysis tool.",
  path: "/tools/amazon-review-checker/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <AmazonLegalLayout title="Amazon Review Checker: Terms of Service">
      <section>
        <p>Last Updated: April 25, 2026</p>
        <p>By accessing and utilizing the Amazon Review Sincerity Lab (the "Tool") provided by UtilityMania, you signify your irrevocable agreement to be bound by these Terms of Service. These terms govern the professional and personal use of our independent AI-powered analysis engines and 2026 consumer protection frameworks.</p>
        
        <h2>1. Acceptance of Analytical Standards</h2>
        <p>The Tool is intended for consumer education and the identification of potentially deceptive online marketing practices. By using the Tool, you agree to utilize the generated sincerity grades as a supplemental reference point rather than the sole basis for high-stakes purchasing decisions. If you do not agree with these terms, you are prohibited from using the tool for product research.</p>
      </section>

      <section className="mt-12">
        <h2>2. Permitted Use and Algorithmic Integrity</h2>
        <p>UtilityMania grants you a limited, non-exclusive license to utilize the Tool for personal, non-commercial analysis of publicly available product reviews. Under this license, you agree to maintain the technical integrity of our platform by adhering to the following restrictions:</p>
        <ul>
          <li><strong>Non-Commercial Scope:</strong> You may not utilize our analysis results to build a competing commercial product or data resale service.</li>
          <li><strong>Automated Extraction:</strong> Systematic or high-volume scraping of our sincerity grades, "Security Pro" benchmarks, or detection logic is strictly prohibited.</li>
          <li><strong>System Integrity:</strong> You shall not attempt to bypass our rate-limiting protocols or reverse-engineer the underlying linguistic patterns used by our detection algorithms.</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2>3. Intellectual Property and Attribution</h2>
        <p>All analysis algorithms, visual interfaces, and the "Sincerity Grade" branding are the exclusive intellectual property of UtilityMania. You are encouraged to share your analysis results (such as sincerity grade screenshots) for educational purposes on social media or consumer forums, provided that clear attribution is given to UtilityMania.com.</p>
      </section>

      <section className="mt-12">
        <h2>4. Limitation of Liability and 2026 Standards</h2>
        <p>UtilityMania and its developers shall not be held liable for any financial losses, defective product purchases, or consumer disputes arising from reliance on the Tool's sincerity grades. The Tool provides an estimate based on 2026 linguistic patterns and does not constitute a legal guarantee of a review's authenticity. We reserve the right to update these terms at any time to reflect evolving standards in AI detection and consumer protection.</p>
      </section>

      <div className="p-8 rounded-2xl bg-slate-900 text-white italic mt-12">
        For technical partnership inquiries or commercial licensing of our 2026 detection API, please contact our Legal Lab: <a href="mailto:sheikhhassaansaeed@gmail.com" className="text-white font-bold underline">Email Legal Support</a>
      </div>
    </AmazonLegalLayout>
  );
}
