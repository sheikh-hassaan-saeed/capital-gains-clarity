import { Glossary } from "@/lib/content/types";
import { buildContentJsonLd } from "@/lib/content/seo-service";
import { getRelatedGlossaryEntries } from "@/lib/content/relations";
import RelatedContent from "@/components/tool-page/RelatedContent";
import FormulaBlock from "@/components/tool-page/FormulaBlock";
import WorkedExamples from "@/components/tool-page/WorkedExamples";
import FAQSection from "@/components/tool-page/FAQSection";
import { getToolBySlug } from "@/lib/content/tools";

interface GlossaryPageLayoutProps {
  entry: Glossary;
}

/**
 * Renders GLOSSARY_BLUEPRINT (content-blueprint.md): definition, related
 * tools, related terms, schema, metadata.
 *
 * Updated 2026-12-01 (Week 1 pSEO pilot): no thin pages. When an entry
 * carries optional formulas / workedExamples / faqs, they render below
 * the definition using the same tool-page components, so a glossary
 * page can carry a formula, a worked example and FAQs. Entries without
 * those fields render exactly as before.
 */
export default function GlossaryPageLayout({ entry }: GlossaryPageLayoutProps) {
  const jsonLd = buildContentJsonLd(entry);
  const relatedTerms = getRelatedGlossaryEntries(entry);
  const relatedTools = (entry.relatedTools ?? [])
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is NonNullable<typeof t> => !!t)
    .map((t) => ({ name: `${t.hero.titleMain} ${t.hero.titleHighlight}`.trim(), path: t.path, description: t.description, accentColor: t.accentColor }));
  // Related-content cards use the primary related tool's accent color, so a glossary page visually matches the tool it supports.
  const accentColor = relatedTools[0]?.accentColor ?? "indigo";

  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        <div className="container mx-auto max-w-3xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-500 text-xs font-bold uppercase tracking-widest">
            Glossary
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900">{entry.term}</h1>
        </div>

        <div className="container mx-auto max-w-3xl px-4 pt-8 pb-20 space-y-12">
          <div className="bg-white border border-slate-100 rounded-2xl p-8">
            <p className="text-slate-600 leading-relaxed text-[15px]">{entry.definition}</p>
          </div>

          {entry.formulas && <FormulaBlock formulas={entry.formulas} accentColor={accentColor} />}
          {entry.workedExamples && <WorkedExamples data={entry.workedExamples} />}
          {entry.faqs && entry.faqs.length > 0 && <FAQSection faqs={entry.faqs} />}

          <RelatedContent heading="Where This Term Is Used" cards={relatedTools} accentColor={accentColor} />
          {relatedTerms.length > 0 && (
            <RelatedContent heading="Related Terms" cards={relatedTerms} accentColor={accentColor} />
          )}
        </div>
      </main>
    </>
  );
}
