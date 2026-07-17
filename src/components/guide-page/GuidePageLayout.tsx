import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Article } from "@/lib/content/types";
import { getCategory } from "@/lib/content/categories";
import { ACCENT_STYLES } from "@/lib/content/accent-colors";

interface GuidePageLayoutProps {
  guide: Article;
  children: React.ReactNode;
}

/**
 * Same visual language as `BlogArticleLayout` (the legacy `/blog/[slug]`
 * layout), but typed against the new `Article` shape and driven by the
 * `Category` registry instead of a hardcoded 3-entry style map — so it
 * works for any category, not just the 3 the legacy blog ever used.
 * `/blog/[slug]` and its 19 existing posts are untouched; this is only for
 * new guides at `/guides/[slug]`. See architecture/routing-flow.md.
 */
export default function GuidePageLayout({ guide, children }: GuidePageLayoutProps) {
  const category = getCategory(guide.category);
  const styles = ACCENT_STYLES[category.color];
  const formattedDate = guide.publishedAt
    ? new Date(guide.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
    : null;

  return (
    <main className="min-h-screen bg-white">
      <article className="mx-auto max-w-3xl px-4 pt-14 pb-24 text-left">
        {/* Points at /blog, not a separate /guides index — see architecture/routing-flow.md on why new guides share one discovery hub with the legacy blog posts instead of fragmenting into two. */}
        <Link href="/blog" className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-slate-600 transition-colors mb-8">
          <ArrowLeft className="w-3.5 h-3.5" /> All guides
        </Link>

        <header className="mb-12 space-y-5">
          <div className="flex items-center gap-2.5">
            <span className={`w-1.5 h-1.5 rounded-full ${styles.bullet}`} />
            <span className={`text-[11px] font-bold uppercase tracking-widest ${styles.badgeText}`}>{category.title}</span>
            {formattedDate && (
              <>
                <span className="text-[11px] text-slate-300">•</span>
                <span className="text-[11px] font-semibold text-slate-400">{formattedDate}</span>
              </>
            )}
            {guide.readTime && (
              <>
                <span className="text-[11px] text-slate-300">•</span>
                <span className="text-[11px] font-semibold text-slate-400">{guide.readTime}</span>
              </>
            )}
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1]">{guide.title}</h1>
          <p className="text-lg text-slate-500 leading-relaxed">{guide.description}</p>
        </header>

        <div className="space-y-6 text-[17px] leading-[1.75] text-slate-600
          [&_h2]:text-2xl [&_h2]:md:text-3xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h2]:tracking-tight [&_h2]:!mt-14 [&_h2]:!mb-2
          [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-slate-900 [&_h3]:!mt-10 [&_h3]:!mb-1
          [&_strong]:text-slate-800 [&_strong]:font-semibold
          [&_a]:text-indigo-600 [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-2 [&_a]:decoration-indigo-200 hover:[&_a]:decoration-indigo-400
          [&_ul]:list-disc [&_ul]:list-outside [&_ul]:pl-5 [&_ul]:space-y-2
          [&_ol]:list-decimal [&_ol]:list-outside [&_ol]:pl-5 [&_ol]:space-y-2
          [&_code]:font-mono [&_code]:text-[14px] [&_code]:bg-slate-100 [&_code]:text-slate-700 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-md
          [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm
          [&_th]:border [&_th]:border-slate-200 [&_th]:bg-slate-50 [&_th]:p-3 [&_th]:text-left [&_th]:font-bold [&_th]:text-slate-700
          [&_td]:border [&_td]:border-slate-200 [&_td]:p-3 [&_td]:text-slate-600
        ">
          {children}
        </div>
      </article>
    </main>
  );
}
