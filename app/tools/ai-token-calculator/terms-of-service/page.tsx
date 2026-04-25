import { constructMetadata } from "@/lib/seo";
import LegalLayout from "../LegalLayout";

export const metadata = constructMetadata({
  title: "Terms of Service - AI Token Calculator",
  description: "Review the usage terms and licensing for our AI token estimation and API pricing tool.",
  path: "/tools/ai-token-calculator/terms-of-service",
});

export default function TermsOfService() {
  return (
    <LegalLayout title="Terms of Service">
      <p>Last Updated: April 25, 2026</p>

      <h2>1. Acceptance of Terms</h2>
      <p>By accessing the AI Token & API Cost Estimator, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>

      <h2>2. Use License</h2>
      <p>Permission is granted to use this tool for personal or professional cost estimation. This is the grant of a license, not a transfer of title, and under this license you may not:</p>
      <ul>
        <li>Attempt to decompile or reverse engineer the estimation logic.</li>
        <li>Use the tool for any automated high-volume scraping.</li>
        <li>Resell the calculation results as a paid service without attribution.</li>
      </ul>

      <h2>3. Accuracy of Estimates</h2>
      <p>While our 2026 Price Repository is updated regularly, AI model providers frequently change their pricing structures. Estimates provided by this tool are for planning purposes only and do not constitute a guarantee of actual API billing.</p>

      <h2>4. Limitation of Liability</h2>
      <p>UtilityMania shall not be held liable for any financial discrepancies between our estimates and your actual AI provider invoices.</p>

      <h2>5. Governing Law</h2>
      <p>These terms are governed by and construed in accordance with the laws of the jurisdiction in which UtilityMania operates.</p>
    </LegalLayout>
  );
}
