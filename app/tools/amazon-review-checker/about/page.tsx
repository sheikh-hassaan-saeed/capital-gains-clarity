import AmazonLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "About Our AI-Powered Amazon Review Checker | Utilitymania",
  description: "Learn about the independent methodology and consumer protection mission behind our fake review detector.",
  path: "/tools/amazon-review-checker/about",
});

export default function AboutPage() {
  return (
    <AmazonLegalLayout title="About Independent Review Analyzer">
      <section>
        <h2>Our Mission</h2>
        <p>
          At UtilityMania, we believe consumers deserve transparency. In 2026, the marketplace is flooded with bot-generated noise and incentivized feedback. Our mission is to provide a lightweight, independent review analysis tool that helps you spot fake amazon reviews instantly.
        </p>
      </section>

      <section className="mt-12">
        <h2>How It Works</h2>
        <p>
          Our engine uses heuristic sentiment analysis and pattern recognition. We don't just look at the review text; we analyze "Review Velocity"—how fast reviews were posted—and "Language Patterns" to tell you if a product is truly worth your money.
        </p>
        <ul>
          <li><strong>Sentiment Analysis:</strong> Detecting unnatural sincerity and trigger phrases common in paid feedback.</li>
          <li><strong>Velocity Tracking:</strong> Identifying "review dumping" where hundreds of reviews appear in a short window.</li>
          <li><strong>Heuristic Grades:</strong> Providing an adjusted grade (A-F) based on data sincerity markers.</li>
        </ul>
      </section>

      <section className="mt-12 p-8 rounded-3xl bg-slate-50 border border-slate-200">
        <p className="text-sm italic text-slate-500 font-medium">
          <strong>Disclaimer:</strong> This tool is 100% independent. We are not affiliated with Amazon.com. We do not sell data or scrape Amazon's proprietary servers. We analyze publicly available text provided by users for consumer protection purposes.
        </p>
      </section>
    </AmazonLegalLayout>
  );
}
