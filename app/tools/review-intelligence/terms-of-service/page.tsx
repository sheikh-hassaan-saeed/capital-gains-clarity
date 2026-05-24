import ReviewIntelligenceLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Terms of Service — Review Intelligence Analyzer",
  description: "Review the usage terms for our independent review analysis tool.",
  path: "/tools/review-intelligence/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <ReviewIntelligenceLegalLayout title="Terms of Service">
      <section>
        <p>Last Updated: April 25, 2026</p>
        <p>By accessing and utilizing the Review Intelligence Analyzer (the &quot;Tool&quot;) provided by UtilityMania, you agree to be bound by these Terms of Service. These terms govern your use of our independent analysis tool.</p>

        <h2>1. Acceptance of Terms</h2>
        <p>The Tool is intended for consumer education and the identification of potentially deceptive online marketing practices. By using the Tool, you agree to utilize the generated analysis results as a supplemental reference point rather than the sole basis for high-stakes purchasing decisions.</p>
      </section>

      <section className="mt-12">
        <h2>2. Permitted Use</h2>
        <p>UtilityMania grants you a limited, non-exclusive license to utilize the Tool for personal, non-commercial analysis. Under this license, you agree to:</p>
        <ul>
          <li><strong>Non-Commercial Scope:</strong> You may not use our analysis results to build a competing commercial product or data resale service.</li>
          <li><strong>No Automated Extraction:</strong> Systematic or high-volume automated use of our Tool is strictly prohibited.</li>
          <li><strong>System Integrity:</strong> You shall not attempt to reverse-engineer the underlying detection logic or exploit the tool in ways inconsistent with its stated purpose.</li>
        </ul>
      </section>

      <section className="mt-12">
        <h2>3. Intellectual Property</h2>
        <p>All analysis algorithms, visual interfaces, and branding are the exclusive intellectual property of UtilityMania. You are encouraged to share your analysis results for educational purposes, provided that clear attribution is given to Utilitymania.com.</p>
      </section>

      <section className="mt-12">
        <h2>4. Limitation of Liability</h2>
        <p>UtilityMania and its developers shall not be held liable for any financial losses or consumer disputes arising from reliance on the Tool&apos;s analysis results. The Tool provides estimates based on linguistic and statistical patterns and does not constitute a legal guarantee of a review&apos;s authenticity. We reserve the right to update these terms at any time.</p>
      </section>

      <div className="p-8 rounded-2xl bg-slate-900 text-white italic mt-12">
        For technical partnership inquiries, please contact us: <a href="mailto:sheikh@sheikhhassaan.com" className="text-white font-bold underline">Email Legal Support</a>
      </div>
    </ReviewIntelligenceLegalLayout>
  );
}
