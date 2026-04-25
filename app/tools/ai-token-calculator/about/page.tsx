import LegalLayout from "../LegalLayout";

export default function About() {
  return (
    <LegalLayout title="About the Tool">
      <h2>Mission</h2>
      <p>UtilityMania's AI Token Calculator was built to bring transparency to the increasingly complex world of AI API billing. As models move toward multi-modal capabilities and massive context windows (up to 1.1M tokens), estimating costs has become a critical task for developers and businesses alike.</p>

      <h2>The 2026 Engine</h2>
      <p>Our tool is powered by a real-time estimation engine calibrated for 2026's leading LLMs. We track pricing trends across OpenAI, Anthropic, Google, and DeepSeek to ensure our "Price Repository" is the most accurate on the web.</p>

      <h2>Our Methodology</h2>
      <ul>
        <li><strong>Precision Multipliers:</strong> We use a 1.35x token-to-word ratio, optimized for English-language prompts in 2026 tokenizers.</li>
        <li><strong>Independence:</strong> We are 100% independent. We do not receive commissions from AI providers, ensuring our cost comparisons remain unbiased.</li>
        <li><strong>Privacy:</strong> We believe your prompts are your IP. That's why our tool performs all calculations without ever storing your text.</li>
      </ul>

      <h2>Who is this for?</h2>
      <p>From independent developers managing GPT-5.2 Nano costs to enterprise architects planning million-token Claude 4.6 Opus workloads, this tool is designed for anyone who needs to master their AI budget.</p>
    </LegalLayout>
  );
}
