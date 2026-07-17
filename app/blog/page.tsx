import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import { NEW_GUIDES } from "@/lib/content/guides";
import { getCategory } from "@/lib/content/categories";
import JsonLd from "@/components/JsonLd";

interface DisplayPost {
  slug: string;
  path: string;
  title: string;
  description: string;
  readTime: string;
  publishedAt: string;
  categoryLabel: string;
}

/**
 * New guides (Phase 4, living at /guides/[slug]) are merged into this same
 * listing rather than getting a second index page — a 2-item duplicate hub
 * would be thinner than just extending this one. See architecture/routing-flow.md.
 */
const displayPosts: DisplayPost[] = [
  ...ALL_BLOG_POSTS.map((post) => ({
    slug: post.slug, path: post.path, title: post.title, description: post.description,
    readTime: post.readTime, publishedAt: post.publishedAt, categoryLabel: post.category,
  })),
  ...NEW_GUIDES.map((guide) => ({
    slug: guide.slug, path: guide.path, title: guide.title, description: guide.description,
    readTime: guide.readTime, publishedAt: guide.publishedAt ?? "", categoryLabel: getCategory(guide.category).title,
  })),
].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export const metadata = constructMetadata({
  title: "Guides: AI Costs, SaaS Metrics & Startup Economics",
  description: "In-depth, practical guides on AI token costs, context windows, MRR & ARR, LTV:CAC ratios, and burn rate — written for builders and operators who need the real formulas.",
  path: "/blog",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Utilitymania Guides",
  "url": `${BASE_URL}/blog`,
  "description": "In-depth guides on AI economics and SaaS metrics for builders and operators.",
  "hasPart": displayPosts.map((post) => ({
    "@type": "Article",
    "headline": post.title,
    "url": `${BASE_URL}${post.path}`,
    "datePublished": post.publishedAt || undefined,
  })),
};

const categoryStyles: Record<string, { dot: string; tag: string; text: string }> = {
  "AI Tools": { dot: "bg-indigo-500", tag: "bg-indigo-50 text-indigo-600", text: "text-indigo-600" },
  "SaaS Tools": { dot: "bg-emerald-500", tag: "bg-emerald-50 text-emerald-600", text: "text-emerald-600" },
  "Calculators": { dot: "bg-blue-500", tag: "bg-blue-50 text-blue-600", text: "text-blue-600" },
  "AI & Automation": { dot: "bg-indigo-500", tag: "bg-indigo-50 text-indigo-600", text: "text-indigo-600" },
};
const defaultCategoryStyle = { dot: "bg-slate-400", tag: "bg-slate-50 text-slate-600", text: "text-slate-600" };

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <main className="min-h-screen bg-white">
        <section className="mx-auto max-w-5xl px-4 pt-20 pb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 text-slate-500 text-xs font-semibold uppercase tracking-widest mb-8">
            <BookOpen className="w-3.5 h-3.5" />
            Guides &amp; Insights
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight mb-6 leading-[1.1]">
            Practical guides for<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-emerald-500">
              AI builders &amp; SaaS operators
            </span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            No fluff, no AI-generated filler — just the formulas, benchmarks, and reasoning behind the numbers our calculators produce.
          </p>
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-24">
          <div className="grid md:grid-cols-2 gap-5">
            {displayPosts.map((post) => {
              const c = categoryStyles[post.categoryLabel] ?? defaultCategoryStyle;
              return (
                <Link
                  key={post.slug}
                  href={post.path}
                  className="group relative flex flex-col gap-4 p-7 rounded-3xl border-2 border-slate-100 bg-white shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200"
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
                    <span className={`text-[11px] font-bold uppercase tracking-widest ${c.text}`}>{post.categoryLabel}</span>
                    <span className="text-[11px] text-slate-300">•</span>
                    <span className="text-[11px] font-semibold text-slate-400">{post.readTime}</span>
                  </div>
                  <div className="space-y-1.5">
                    <h2 className="text-lg font-bold text-slate-900 leading-snug">{post.title}</h2>
                    <p className="text-slate-500 text-sm leading-relaxed">{post.description}</p>
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-bold uppercase tracking-wider ${c.text} mt-auto pt-1`}>
                    Read guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </>
  );
}
