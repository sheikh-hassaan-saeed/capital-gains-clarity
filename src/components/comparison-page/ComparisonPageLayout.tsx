import { Comparison } from "@/lib/content/types";
import { buildContentJsonLd } from "@/lib/content/seo-service";
import { getToolBySlug } from "@/lib/content/tools";
import RelatedContent from "@/components/tool-page/RelatedContent";
import FAQSection from "@/components/tool-page/FAQSection";

interface ComparisonPageLayoutProps {
  comparison: Comparison;
}

/** Renders COMPARISON_BLUEPRINT (content-blueprint.md). */
export default function ComparisonPageLayout({ comparison }: ComparisonPageLayoutProps) {
  const jsonLd = buildContentJsonLd(comparison);
  const relatedTools = (comparison.relatedTools ?? [])
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is NonNullable<typeof t> => !!t)
    .map((t) => ({ name: `${t.hero.titleMain} ${t.hero.titleHighlight}`.trim(), path: t.path, description: t.description, accentColor: t.accentColor }));
  const accentColor = relatedTools[0]?.accentColor ?? "indigo";

  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        <div className="container mx-auto max-w-4xl px-4 pt-12 pb-2 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-500 text-xs font-bold uppercase tracking-widest">
            Comparison
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900">{comparison.title}</h1>
        </div>

        <div className="container mx-auto max-w-4xl px-4 pt-6 pb-2">
          <p className="text-slate-600 leading-relaxed text-[15px]">{comparison.intro}</p>
        </div>

        <div className="container mx-auto max-w-4xl px-4 pt-8 pb-20 space-y-16">
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Criterion</th>
                  {comparison.subjects.map((subject) => (
                    <th key={subject} className="text-left px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">{subject}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {comparison.rows.map((row) => (
                  <tr key={row.criterion} className="hover:bg-slate-50/50 align-top">
                    <td className="px-6 py-4 font-medium text-slate-700">{row.criterion}</td>
                    {comparison.subjects.map((subject) => (
                      <td key={subject} className="px-6 py-4 text-slate-600">{row.values[subject] ?? "—"}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {comparison.rows.some((r) => r.note) && (
              <div className="mt-4 space-y-2">
                {comparison.rows.filter((r) => r.note).map((r) => (
                  <p key={r.criterion} className="text-xs text-slate-400"><strong className="text-slate-500">{r.criterion}:</strong> {r.note}</p>
                ))}
              </div>
            )}
          </div>

          {comparison.sections && comparison.sections.length > 0 && (
            <div className="space-y-10">
              {comparison.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-4">{section.heading}</h2>
                  {section.paragraphs.map((paragraph, i) => (
                    <p key={i} className="text-slate-600 leading-relaxed text-[15px] mb-4">{paragraph}</p>
                  ))}
                </section>
              ))}
            </div>
          )}

          {comparison.verdict && (
            <div className="bg-white border border-slate-100 rounded-2xl p-6">
              <p className="text-slate-700 text-sm leading-relaxed"><strong>Bottom line:</strong> {comparison.verdict}</p>
            </div>
          )}

          {comparison.faqs && comparison.faqs.length > 0 && <FAQSection faqs={comparison.faqs} />}

          <RelatedContent heading="Try the Calculator" cards={relatedTools} accentColor={accentColor} />
        </div>
      </main>
    </>
  );
}
