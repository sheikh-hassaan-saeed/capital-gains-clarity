import { constructMetadata } from "@/lib/seo";
import LegalLayout from "../LegalLayout";

export const metadata = constructMetadata({
  title: "About Our AI Token & Pricing Lab",
  description: "Learn about the methodology and technical engine behind our precision AI API cost estimator.",
  path: "/tools/ai-token-calculator/about",
});

export default function About() {
  return (
    <LegalLayout title="About the Tool">
      <h2>Our Mission: Navigating the Token Economy</h2>
      <p>UtilityMania's AI Token Calculator was built to bring transparency to the increasingly complex world of AI API billing. In 2026, the shift from simple LLMs to multi-modal agents has fundamentally changed how we consume data. As models move toward massive context windows (up to 1.1M tokens), estimating costs has transitioned from a minor calculation to a critical business operation. We aim to empower developers, content creators, and businesses with the precise math needed to stay profitable in the token-driven economy.</p>

      <h2>The 2026 Engine: Precision in Every Prompt</h2>
      <p>Our tool is powered by a high-frequency estimation engine specifically calibrated for 2026's leading Large Language Models (LLMs). Unlike generic calculators, we don't just use a "flat rate" estimate. We track real-time pricing shifts and tokenizer updates across the industry giants—OpenAI, Anthropic, Google Vertex, and DeepSeek. This ensures that whether you are testing the latest GPT-5.2 Pro logic or the deep reasoning steps of Claude 4.6 Opus, our "Price Repository" provides the most accurate financial forecasting on the web.</p>

      <h2>The Science of Our Methodology</h2>
      <p>Accuracy isn't an accident; it's the result of rigorous benchmarking. Our technical approach involves several key pillars:</p>
      <ul>
        <li><strong>Dynamic Precision Multipliers:</strong> While 2024 standards used a 0.75 words-per-token rule, modern 2026 tokenizers are more efficient. We use a proprietary 1.35x-1.45x token-to-word ratio range, optimized for complex English prose, technical documentation, and common code snippets.</li>
        <li><strong>System Prompt Buffering:</strong> Many calculators forget the "hidden costs." Our engine accounts for the overhead of system instructions and conversation history formatting that typically adds 5-10% to your actual bill.</li>
        <li><strong>Radical Independence:</strong> We are 100% independent. We do not receive commissions or "kickbacks" from AI providers. This allows our comparison engine to remain objective, showing you the cheapest model for your specific workload without bias.</li>
        <li><strong>Privacy-First Architecture:</strong> We believe your prompts are your intellectual property. Our tool performs calculations locally or via secure transient sessions that never store or log your input text.</li>
      </ul>

      <h2>Who We Serve</h2>
      <p>This tool is designed to scale with your ambition. We serve a diverse range of AI pioneers, from independent developers managing high-speed GPT-5.2 Nano costs for mobile apps to enterprise architects planning million-token research workloads on the Claude 4.5 ecosystem. If you are trying to balance "Smarter" vs. "Cheaper," UtilityMania is your definitive guide to the math behind the machine.</p>
    </LegalLayout>
  );
}
