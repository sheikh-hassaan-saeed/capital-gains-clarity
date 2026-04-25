import { constructMetadata } from "@/lib/seo";
import LegalLayout from "../LegalLayout";

export const metadata = constructMetadata({
  title: "Disclaimer - AI Token Calculator",
  description: "Read our technical disclaimer regarding AI model pricing accuracy and tokenizer variance.",
  path: "/tools/ai-token-calculator/disclaimer",
});

export default function Disclaimer() {
  return (
    <LegalLayout title="AI Token Calculator: Technical Disclaimer">
      <p>Effective Date: April 25, 2026</p>

      <h2>1. Not Professional or Financial Advice</h2>
      <p>The information, computational estimates, and pricing models provided by the AI Token & API Cost Estimator are intended for informational, planning, and educational purposes only. They do not constitute financial, legal, or technical advice from UtilityMania. Users are responsible for their own budgetary decisions and should consult with their respective AI provider's official documentation before committing to significant API expenditures.</p>

      <h2>2. "As Is" Basis and Estimative Scope</h2>
      <p>This Tool is provided on an "as is" and "as available" basis without any warranties, express or implied. While we strive for absolute precision in our 2026 Tokenization Audit, we do not warrant that the calculator will be entirely error-free or that the rates reflected will always match the exact, millisecond-based billing of providers like OpenAI (GPT-5.2), Anthropic (Claude 4.6), or Google (Gemini 3 Pro).</p>

      <h2>3. Third-Party Pricing Volatility</h2>
      <p>Model rates (e.g., $1.75/1M tokens for the GPT-5.2 standard) are retrieved from our 2026 Pricing Repository, which mirrors public documentation as of April 2026. However, AI providers operate in a highly volatile market and may adjust their "Inference Tax," tiered pricing models, or discount structures without prior notification. UtilityMania assumes no responsibility for financial discrepancies arising from unannounced third-party price changes.</p>

      <h2>4. Tokenizer Variance and Character Processing</h2>
      <p>Different AI models utilize distinct tokenization algorithms (such as Tiktoken for OpenAI or SentencePiece for Google). While our tool employs a standardized 1.35x word-to-token multiplier for most 2026 models, the exact token consumption for your specific input may vary slightly based on:</p>
      <ul>
        <li>Special character density and mathematical symbols</li>
        <li>Non-Latin scripts (CJK, Arabic, etc.)</li>
        <li>Technical code structures (Python, JSON, etc.)</li>
        <li>The inclusion of hidden system prompts or context-window headers</li>
      </ul>
      <p>For mission-critical applications, we recommend performing small-scale tests directly through your provider's playground or API console to verify exact token counts before scaling production.</p>
    </LegalLayout>
  );
}
