import AmazonLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Independent Disclaimer - Amazon Review Checker | Utilitymania",
  description: "Important information regarding our independence from Amazon.com and our analysis methodology.",
  path: "/tools/amazon-review-checker/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <AmazonLegalLayout title="Legal Disclaimer">
      <section>
        <h2>Consumer Protection Utility</h2>
        <p>
          The Amazon Review Checker (the "Tool") provided by UtilityMania is an independent consumer protection utility. The "Adjusted Ratings" and "Grades" provided by this tool are heuristic estimates based on pattern recognition, sentiment analysis, and statistical anomalies within user-provided text.
        </p>
      </section>

      <section className="mt-12">
        <h2>No Affiliation</h2>
        <p>
          This tool is <strong>100% independent</strong>. We are not affiliated with, endorsed by, or sponsored by Amazon.com, Inc. or any of its subsidiaries. All product names, trademarks, and registered trademarks are the property of their respective owners.
        </p>
      </section>

      <section className="mt-12">
        <h2>Accuracy of Data</h2>
        <p>
          While we strive for high accuracy in our NLP models, we cannot guarantee that every analysis result is 100% correct. Sophisticated fake reviews may bypass heuristic detection, and genuine positive reviews may occasionally trigger false positives. The results should be used as one of many data points in your purchasing decision.
        </p>
      </section>

      <section className="mt-12">
        <h2>Fair Use</h2>
        <p>
          This tool operates under the principles of "Fair Use." We do not scrape Amazon's website. We process text data provided by users to offer a transformative service aimed at consumer education and protection.
        </p>
      </section>
    </AmazonLegalLayout>
  );
}
