import ReviewIntelligenceLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Disclaimer — Review Intelligence Analyzer",
  description: "Important information regarding our independence and analysis methodology.",
  path: "/tools/review-intelligence/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <ReviewIntelligenceLegalLayout title="Review Intelligence Analyzer: Disclaimer">
      <section>
        <p>Effective Date: April 25, 2026</p>
        <p>The Review Intelligence Analyzer (the &quot;Tool&quot;) provided by UtilityMania is an independent consumer protection utility. By utilizing this Tool, you acknowledge and agree to the following methodological and legal limitations regarding generated analysis results.</p>

        <h2>1. Independent Consumer Protection Utility</h2>
        <p>The &quot;Authenticity Grades,&quot; &quot;Distribution Risk Scores,&quot; and &quot;Velocity Risk&quot; metrics provided by this Tool are heuristic estimates generated through pattern recognition, sentiment analysis, and statistical anomaly detection within user-provided data. These results are intended for consumer education and should be viewed as an analytical interpretation of data, not a definitive legal statement on a product&apos;s quality or a reviewer&apos;s intent.</p>
      </section>

      <section className="mt-12">
        <h2>2. Lack of Corporate Affiliation</h2>
        <p>This Tool is <strong>100% independent</strong> and is not affiliated with, endorsed by, or sponsored by any e-commerce platform, retailer, or review aggregator. All product names, brand logos, and registered trademarks referenced are the exclusive property of their respective owners. Our analysis is conducted without bias or influence from any retail platform.</p>
      </section>

      <section className="mt-12">
        <h2>3. Accuracy and Heuristic Limitations</h2>
        <p>While we use NLP pattern recognition to identify deceptive signals, we cannot guarantee that every analysis result is 100% correct. You acknowledge that:</p>
        <ul>
          <li><strong>Sophisticated Deception:</strong> Highly advanced or AI-generated fake reviews may occasionally bypass heuristic detection.</li>
          <li><strong>False Positives:</strong> Genuine positive reviews may occasionally trigger anomaly alerts based on specific formatting or language patterns.</li>
          <li><strong>Data Scope:</strong> Our analysis is limited to the text and data provided and may not reflect the entirety of a product&apos;s review history.</li>
        </ul>
        <p>Results should be used as one of many data points — including your own judgment and secondary research — in your final purchasing decision.</p>
      </section>

      <section className="mt-12">
        <h2>4. Fair Use and Methodology</h2>
        <p>UtilityMania does not engage in the unauthorized scraping of retail websites. We process text data voluntarily provided by users to offer a transformative analytical service aimed at improving digital transparency and consumer protection.</p>
      </section>

      <div className="p-8 rounded-2xl bg-indigo-600 text-white italic mt-12 shadow-xl">
        If you believe an analysis result is based on a technical error, please contact our team: <a href="mailto:sheikh@sheikhhassaan.com" className="text-white font-bold underline">Email Support</a>
      </div>
    </ReviewIntelligenceLegalLayout>
  );
}
