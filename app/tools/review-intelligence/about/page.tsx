import ReviewIntelligenceLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "About the Review Intelligence Analyzer",
  description: "Learn about the independent methodology and consumer protection mission behind our review analysis tool.",
  path: "/tools/review-intelligence/about",
});

export default function AboutPage() {
  return (
    <ReviewIntelligenceLegalLayout title="About Review Intelligence Analyzer">
      <section>
        <h2>Our Mission: Restoring Trust in E-Commerce</h2>
        <p className="text-lg text-slate-600 leading-relaxed font-medium">
          At UtilityMania, we believe that every consumer deserves radical transparency. In the digital marketplace, the traditional star-rating system has become increasingly compromised. E-commerce platforms are flooded with AI-generated content, incentivized feedback programs, and sophisticated review farm operations that distort product quality. Our mission is to provide a lightweight, 100% independent review analysis tool that empowers you to detect review manipulation and make informed purchasing decisions with confidence.
        </p>
      </section>

      <section className="mt-12">
        <h2>How It Works</h2>
        <p className="text-slate-600 leading-relaxed font-medium">
          Our analysis engine uses heuristic signal detection and cross-dimensional pattern recognition. We evaluate multiple data vectors to provide a holistic view of a product&apos;s review health.
        </p>
        <ul className="space-y-6 mt-8">
          <li className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
            <strong className="text-slate-900 block mb-2 text-lg">Linguistic Authenticity Analysis</strong>
            Detecting unnatural emotional extremes, repetitive phrasing, and specific trigger keywords that are statistically over-represented in paid or incentivized feedback loops.
          </li>
          <li className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
            <strong className="text-slate-900 block mb-2 text-lg">Review Velocity Tracking</strong>
            Identifying coordinated review surges — a common tactic where large numbers of five-star reviews appear in a suspiciously short timeframe to manipulate rankings.
          </li>
          <li className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
            <strong className="text-slate-900 block mb-2 text-lg">Distribution Anomaly Detection</strong>
            Synthesizing rating distribution data into a clear risk signal. A J-curve with near-zero 1★ reviews for a large product is statistically improbable and flags for investigation.
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2>Consumer-First Data Philosophy</h2>
        <p className="text-slate-600 leading-relaxed font-medium">
          UtilityMania remains independent. We do not participate in affiliate programs with brands we analyze, ensuring that our grading engine remains objective. All tools are free and run entirely in-browser.
        </p>
      </section>

      <section className="mt-16 p-10 rounded-[2.5rem] bg-indigo-50 border-2 border-indigo-100">
        <p className="text-sm italic text-indigo-900 font-bold leading-relaxed mb-0">
          <strong>Independent Disclosure:</strong> This tool is 100% independent. We are not affiliated with, endorsed by, or partnered with any e-commerce platform. We do not scrape any retail website or sell user data. Our engine analyzes text provided by users for the sole purpose of non-commercial consumer protection and education.
        </p>
      </section>
    </ReviewIntelligenceLegalLayout>
  );
}
