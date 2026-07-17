import Link from "next/link";
import { Category } from "@/lib/content/types";
import { TOOLS_FULL } from "@/lib/content/tools";
import { GLOSSARY_ENTRIES } from "@/lib/content/glossary";
import { COMPARISONS } from "@/lib/content/comparisons";
import { ALL_BLOG_POSTS } from "@/lib/config";
import { NEW_GUIDES } from "@/lib/content/guides";
import { ACCENT_STYLES } from "@/lib/content/accent-colors";
import { TOOL_SLUG_CATEGORY } from "@/lib/content/tool-categories";

interface CategoryPageLayoutProps {
  category: Category;
}

/**
 * The silo pillar page — every tool/guide/glossary term/comparison in one
 * category, so nothing in the category is an orphan reachable only by deep
 * link. See architecture/ai-silo-blueprint.md for the hierarchy this
 * renders (the AI category page is that plan's root).
 */
export default function CategoryPageLayout({ category }: CategoryPageLayoutProps) {
  const styles = ACCENT_STYLES[category.color];
  const tools = TOOLS_FULL.filter((t) => t.category === category.id);
  const guides = [
    ...ALL_BLOG_POSTS.filter((p) => TOOL_SLUG_CATEGORY[p.relatedTool.path.split("/").pop() ?? ""] === category.id),
    ...NEW_GUIDES.filter((g) => g.category === category.id),
  ];
  const glossaryEntries = GLOSSARY_ENTRIES.filter((g) => g.category === category.id);
  const comparisons = COMPARISONS.filter((c) => c.category === category.id);

  return (
    <main className="bg-[#f8fafc] min-h-screen">
      <div className="container mx-auto max-w-5xl px-4 pt-12 pb-2 text-center space-y-4">
        {category.icon && <div className="text-4xl">{category.icon}</div>}
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${styles.badgeBg} border ${styles.badgeBorder} ${styles.badgeText} text-xs font-bold uppercase tracking-widest`}>
          {category.title}
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">{category.title}</h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto">{category.description}</p>
      </div>

      <div className="container mx-auto max-w-5xl px-4 pt-10 pb-20 space-y-16">
        {tools.length > 0 && (
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Tools</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {tools.map((tool) => (
                <Link key={tool.slug} href={tool.path} className={`bg-white border border-slate-100 ${styles.hoverBorder} rounded-2xl p-5 transition-colors group`}>
                  <p className={`font-semibold text-slate-800 ${styles.hoverText} text-sm mb-1`}>{tool.hero.titleMain} {tool.hero.titleHighlight}</p>
                  <p className="text-slate-400 text-xs line-clamp-2">{tool.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {comparisons.length > 0 && (
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Comparisons</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {comparisons.map((c) => (
                <Link key={c.slug} href={c.path} className={`bg-white border border-slate-100 ${styles.hoverBorder} rounded-2xl p-5 transition-colors group`}>
                  <p className={`font-semibold text-slate-800 ${styles.hoverText} text-sm mb-1`}>{c.title}</p>
                  <p className="text-slate-400 text-xs line-clamp-2">{c.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {guides.length > 0 && (
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Guides</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {guides.map((g) => (
                <Link key={g.slug} href={g.path} className={`bg-white border border-slate-100 ${styles.hoverBorder} rounded-2xl p-5 transition-colors group`}>
                  <p className={`font-semibold text-slate-800 ${styles.hoverText} text-sm mb-1`}>{g.title}</p>
                  <p className="text-slate-400 text-xs line-clamp-2">{g.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {glossaryEntries.length > 0 && (
          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">Glossary</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {glossaryEntries.map((entry) => (
                <Link key={entry.slug} href={entry.path} className={`bg-white border border-slate-100 ${styles.hoverBorder} rounded-2xl p-5 transition-colors group`}>
                  <p className={`font-semibold text-slate-800 ${styles.hoverText} text-sm mb-1`}>{entry.term}</p>
                  <p className="text-slate-400 text-xs line-clamp-2">{entry.definition}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
