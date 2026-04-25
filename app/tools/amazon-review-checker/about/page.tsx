import AmazonLegalLayout from "../LegalLayout";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "About Our AI-Powered Amazon Review Checker",
  description: "Learn about the independent methodology and consumer protection mission behind our fake review detector.",
  path: "/tools/amazon-review-checker/about",
});

export default function AboutPage() {
  return (
    <AmazonLegalLayout title="About Independent Review Analyzer">
      <section>
        <h2>Our Mission: Restoring Trust in E-Commerce</h2>
        <p className="text-lg text-slate-600 leading-relaxed font-medium">
          At UtilityMania, we believe that every consumer deserves radical transparency. In the complex digital marketplace of 2026, the traditional star-rating system has become increasingly compromised. E-commerce platforms are currently flooded with AI-generated bot noise, incentivized feedback programs, and sophisticated "review farm" operations that distort product quality. Our mission is to provide a lightweight, 100% independent review analysis tool that empowers you to spot fake Amazon reviews and make informed purchasing decisions with confidence.
        </p>
      </section>

      <section className="mt-12">
        <h2>The Science of Sincerity: How It Works</h2>
        <p className="text-slate-600 leading-relaxed font-medium">
          Our proprietary analysis engine utilizes advanced heuristic sentiment processing and cross-dimensional pattern recognition. We don't just scan the review text; we look for the "fingerprints" of manipulation that human eyes often miss. By evaluating multiple data vectors, we provide a holistic view of a product's reputation.
        </p>
        <ul className="space-y-6 mt-8">
          <li className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
            <strong className="text-slate-900 block mb-2 text-lg">Linguistic Sincerity Analysis</strong> 
            Detecting unnatural emotional extremes, repetitive phrasing, and specific trigger keywords that are statistically over-represented in paid or incentivized feedback loops.
          </li>
          <li className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
            <strong className="text-slate-900 block mb-2 text-lg">Review Velocity Tracking</strong> 
            Identifying "review dumping"—a common tactic where hundreds of five-star reviews are flooded onto a listing in a suspiciously short timeframe to manipulate search rankings.
          </li>
          <li className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
            <strong className="text-slate-900 block mb-2 text-lg">Heuristic Grading Engine</strong> 
            Synthesizing thousands of data points into a clear, actionable Adjusted Grade (A-F). This grade reflects the "Sincerity Score" of the feedback, helping you ignore the noise and focus on authentic user experiences.
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2>Consumer-First Data Philosophy</h2>
        <p className="text-slate-600 leading-relaxed font-medium">
          In an era where "review meta-search" tools are often bought out by the very retailers they analyze, UtilityMania remains a lighthouse of independence. We do not participate in affiliate programs with the brands we analyze, ensuring that our grading engine remains objective and ruthless in its pursuit of the truth. We believe that by providing these tools for free, we can help shift the e-commerce landscape back toward meritocracy and away from deceptive marketing.
        </p>
      </section>

      <section className="mt-16 p-10 rounded-[2.5rem] bg-indigo-50 border-2 border-indigo-100">
        <p className="text-sm italic text-indigo-900 font-bold leading-relaxed mb-0">
          <strong>Independent Disclosure:</strong> This tool is 100% independent and community-supported. We are not affiliated with, endorsed by, or partnered with Amazon.com, Inc. or any of its subsidiaries. We do not scrape Amazon's proprietary servers or sell user data. Our engine analyzes publicly available text provided by users for the sole purpose of non-commercial consumer protection and education.
        </p>
      </section>
    </AmazonLegalLayout>
  );
}
