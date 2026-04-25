import { constructMetadata } from "@/lib/seo";
import LegalLayout from "../LegalLayout";

export const metadata = constructMetadata({
  title: "Privacy Policy - AI Token Calculator",
  description: "Learn about our zero-retention policy and how we protect your prompt IP while calculating AI costs.",
  path: "/tools/ai-token-calculator/privacy-policy",
});

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy">
      <p>Last Updated: April 25, 2026</p>
      
      <h2>1. Introduction</h2>
      <p>Welcome to the UtilityMania AI Token Calculator. Your privacy is paramount to us. This policy outlines how we handle data when you use our cost estimation services.</p>

      <h2>2. Data Collection (Zero Retention)</h2>
      <p>Unlike other AI tools, we operate on a <strong>Zero Retention Policy</strong>. When you paste text into our estimator:</p>
      <ul>
        <li>Analysis is performed locally in your browser.</li>
        <li>Your text is never uploaded to our servers.</li>
        <li>We do not store your prompts, document content, or calculation results.</li>
      </ul>

      <h2>3. Third-Party API Rates</h2>
      <p>Our calculator uses static price snapshots for GPT-5, Claude 4, and Gemini 3. We do not connect to your personal OpenAI or Anthropic accounts, nor do we require your API keys.</p>

      <h2>4. Analytics</h2>
      <p>We use lightweight, privacy-focused analytics to monitor tool performance (e.g., how many users select 'GPT-5.2 Standard'). No personally identifiable information (PII) is collected.</p>

      <h2>5. Contact</h2>
      <p>For questions regarding your privacy, please visit our <a href="/tools/ai-token-calculator/contact">Contact Page</a>.</p>
    </LegalLayout>
  );
}
