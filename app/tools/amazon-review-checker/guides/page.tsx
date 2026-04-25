import AmazonLegalLayout from "../LegalLayout";
import Link from "next/link";
import { ChevronRight, BookOpen, ShieldAlert, Pill, MessageSquare, AlertTriangle, Star, Layers } from "lucide-react";

import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Amazon Security Lab: Safety Guides",
  description: "Learn how to spot fake reviews, avoid scams, and protect your money while shopping on Amazon with our expert guides.",
  path: "/tools/amazon-review-checker/guides",
});

const GUIDES = [
  {
    title: "The Review Hijacking Trick",
    desc: "Learn how sellers steal old 5-star reviews to launch low-quality products in 2026.",
    path: "/tools/amazon-review-checker/guides/review-hijacking-explained",
    icon: Layers,
    color: "text-indigo-500",
    bg: "bg-indigo-50"
  },
  {
    title: "The Truth About Star Ratings",
    desc: "Why you can't trust the 5-star badge. Learn how the Adjusted Rating actually works.",
    path: "/tools/amazon-review-checker/guides/amazon-star-rating-wrong",
    icon: Star,
    color: "text-sky-500",
    bg: "bg-sky-50"
  },
  {
    title: "5 Signs a Product is a Scam",
    desc: "Learn the major red flags that prove a product isn't as good as it looks.",
    path: "/tools/amazon-review-checker/guides/5-signs-product-is-scam",
    icon: ShieldAlert,
    color: "text-red-500",
    bg: "bg-red-50"
  },
  {
    title: "High Risk Amazon Categories",
    desc: "Avoid these 4 product types that are magnets for review manipulation.",
    path: "/tools/amazon-review-checker/guides/product-types-fake-reviews",
    icon: Pill,
    color: "text-amber-500",
    bg: "bg-amber-50"
  },
];

export default function GuidesIndexPage() {
  return (
    <AmazonLegalLayout title="Amazon Security Lab">
      <div className="mb-12">
        <p className="lead text-2xl text-slate-700 font-medium mb-8 leading-relaxed">
          Welcome to the Amazon Security Lab. Our mission is to dismantle the deceptive listing practices that have become endemic to modern e-commerce.
        </p>
        
        <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
          <p>
            In 2026, the rise of "Hyper-Local Botnets" and AI-generated text has made it nearly impossible for the average consumer to distinguish between a legitimate customer testimonial and a manufactured promotional script. Our lab constantly monitors Amazon listing patterns to identify new fraud tactics, from traditional review-hijacking to sophisticated "Listing Merge" scams.
          </p>
          <p>
            These guides are designed to be your technical defensive line. We don't just tell you that a product is suspicious; we teach you the underlying mechanics of <em>how</em> the deception was constructed.
          </p>
        </div>
      </div>

      <div className="grid gap-8 mb-16">
        {GUIDES.map((guide) => (
          <Link 
            key={guide.path} 
            href={guide.path}
            className="group p-10 rounded-[2.5rem] border-2 border-slate-100 bg-white hover:border-sky-500/30 hover:shadow-2xl hover:shadow-slate-200/50 transition-all flex flex-col md:flex-row items-start md:items-center gap-8"
          >
            <div className={`w-16 h-16 rounded-2xl ${guide.bg} flex items-center justify-center shrink-0`}>
              <guide.icon className={`w-8 h-8 ${guide.color}`} />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                {guide.title}
                <ChevronRight className="w-6 h-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-sky-500" />
              </h3>
              <p className="text-slate-600 leading-relaxed font-medium">
                {guide.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <section className="mt-20 border-t border-slate-100 pt-16 mb-20">
        <h2 className="text-3xl font-bold text-slate-900 mb-8">What is Sincerity Scoring?</h2>
        <div className="grid md:grid-cols-2 gap-10 text-slate-600 leading-relaxed text-base">
          <p>
            Traditional "fake review" detectors often rely on simple keyword matching. Our proprietary <strong>Sincerity Grade</strong> algorithm goes deeper. We analyze the <em>velocity</em> of review acquisition, the <em>historical consistency</em> of reviewers, and the <em>semantic diversity</em> of the review text. 
          </p>
          <p>
            When a product suddenly acquires fifty 5-star reviews over a 48-hour period with identical sentence structures, our system flags it. We aim to return the power of choice to the buyer by providing a "clean" star rating, stripped of the bot-driven noise.
          </p>
        </div>
      </section>

      <div className="p-12 rounded-[3rem] bg-slate-900 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500 rounded-full -mr-32 -mt-32 blur-[100px] opacity-20" />
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-6 !text-white">Need an Instant Analysis?</h2>
          <p className="text-slate-300 mb-10 max-w-xl text-lg leading-relaxed">
            Don't waste hours manually investigating listing history. Paste the Amazon product URL into our analyzer for a real-time sincerity grade and adjusted star rating.
          </p>
          <Link 
            href="/tools/amazon-review-checker" 
            className="inline-flex px-12 py-5 bg-sky-600 !text-white font-bold text-xl rounded-2xl hover:bg-sky-500 transition-all shadow-xl shadow-sky-600/20"
          >
            Launch Review Analyzer
          </Link>
        </div>
      </div>
    </AmazonLegalLayout>
  );
}
