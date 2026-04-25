import AmazonLegalLayout from "../LegalLayout";
import Link from "next/link";
import { ChevronRight, BookOpen, ShieldAlert, Pill, MessageSquare, AlertTriangle, Star, Layers } from "lucide-react";

import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Amazon Security Lab: Safety Guides & Methodology | UtilityMania",
  description: "Learn how to spot fake reviews, avoid scams, and protect your money while shopping on Amazon with our expert guides.",
  path: "/tools/amazon-review-checker/guides",
});

const GUIDES = [
  {
    title: "The Review Hijacking Trick",
    desc: "Learn how sellers steal old 5-star reviews to launch low-quality products.",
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
    <AmazonLegalLayout title="Safety Guides & Methodology">
      <p className="lead text-xl text-slate-600 font-medium mb-12">
        Our Security Lab constantly monitors Amazon listing patterns to identify new fraud tactics. Use these guides to stay one step ahead of bot campaigns.
      </p>

      <div className="grid gap-6">
        {GUIDES.map((guide) => (
          <Link 
            key={guide.path} 
            href={guide.path}
            className="group p-8 rounded-[2rem] border-2 border-slate-100 bg-white hover:border-sky-500/30 hover:shadow-xl hover:shadow-slate-200/50 transition-all flex items-center gap-8"
          >
            <div className={`w-14 h-14 rounded-2xl ${guide.bg} flex items-center justify-center shrink-0`}>
              <guide.icon className={`w-7 h-7 ${guide.color}`} />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-medium text-slate-900 mb-2 flex items-center gap-2">
                {guide.title}
                <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-sky-500" />
              </h3>
              <p className="text-slate-500 leading-relaxed font-medium">
                {guide.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-20 p-10 rounded-[2.5rem] bg-slate-900 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl font-medium mb-4 !text-white">Need an Instant Analysis?</h2>
          <p className="text-slate-400 mb-8 max-w-lg">
            Don't waste hours researching. Paste the URL or review text into our analyzer for a real-time sincerity grade.
          </p>
          <Link 
            href="/tools/amazon-review-checker" 
            className="inline-flex px-8 py-4 bg-sky-600 !text-white font-medium rounded-2xl hover:bg-sky-500 transition-colors"
          >
            Go to Review Analyzer
          </Link>
        </div>
      </div>
    </AmazonLegalLayout>
  );
}
