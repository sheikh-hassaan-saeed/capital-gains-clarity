import AmazonLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Independent Disclaimer - Amazon Review Checker",
  description: "Important information regarding our independence from Amazon.com and our analysis methodology.",
  path: "/tools/amazon-review-checker/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <AmazonLegalLayout title="Amazon Review Checker: Independent Disclaimer">
      <section>
        <p>Effective Date: April 25, 2026</p>
        <p>The Amazon Review Checker (the "Tool") provided by UtilityMania is a sophisticated, independent consumer protection utility. By utilizing this Tool, you acknowledge and agree to the following methodological and legal limitations regarding generated sincerity grades and adjusted ratings.</p>
        
        <h2>1. Independent Consumer Protection Utility</h2>
        <p>The "Adjusted Ratings," "Sincerity Grades," and "Security Pro" metrics provided by this Tool are heuristic estimates generated through advanced pattern recognition, sentiment analysis, and statistical anomaly detection within user-provided text. These results are intended for consumer education and should be viewed as an analytical interpretation of data, not a definitive legal statement on a product's quality or a reviewer's intent.</p>
      </section>

      <section className="mt-12">
        <h2>2. Lack of Corporate Affiliation</h2>
        <p>This Tool is <strong>100% independent</strong> and operates outside the corporate infrastructure of major retailers. We are not affiliated with, endorsed by, or sponsored by Amazon.com, Inc., or any of its global subsidiaries. All product names, brand logos, and registered trademarks displayed or referenced are the exclusive property of their respective owners. Our analysis is conducted without bias or influence from any retail platform.</p>
      </section>

      <section className="mt-12">
        <h2>3. Accuracy and Heuristic Limitations</h2>
        <p>While we utilize state-of-the-art 2026 NLP (Natural Language Processing) models to identify deceptive patterns, we cannot guarantee that every analysis result is 100% correct. You acknowledge that:</p>
        <ul>
          <li><strong>Sophisticated Deception:</strong> Highly advanced or AI-generated fake reviews may occasionally bypass heuristic detection.</li>
          <li><strong>False Positives:</strong> Genuine positive reviews may occasionally trigger anomaly alerts based on specific formatting or language patterns.</li>
          <li><strong>Data Scope:</strong> Our analysis is limited to the text provided and may not reflect the entirety of a product's review history.</li>
        </ul>
        <p>The results provided should be used as one of many data points—including your own judgment and secondary research—in your final purchasing decision.</p>
      </section>

      <section className="mt-12">
        <h2>4. Fair Use and Transformative Methodology</h2>
        <p>This Tool operates under the established principles of "Fair Use." UtilityMania does not engage in the unauthorized scraping of retail websites. Instead, we process text data voluntarily provided by users to offer a transformative analytical service aimed at improving digital transparency and consumer protection in the 2026 marketplace.</p>
      </section>

      <div className="p-8 rounded-2xl bg-indigo-600 text-white italic mt-12 shadow-xl">
        If you are a brand owner and believe your sincerity grade is based on a technical error, please contact our Review Standards Lab: <a href="mailto:sheikhhassaansaeed@gmail.com" className="text-white font-bold underline">Email Standards Support</a>
      </div>
    </AmazonLegalLayout>
  );
}
