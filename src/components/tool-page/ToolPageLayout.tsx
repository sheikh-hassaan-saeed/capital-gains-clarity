import { ReactNode } from "react";
import { Tool } from "@/lib/content/types";
import { buildContentJsonLd } from "@/lib/content/seo-service";
import { getRelatedTools, getRelatedArticles } from "@/lib/content/relations";
import Breadcrumbs from "./Breadcrumbs";
import ToolHero from "./ToolHero";
import ToolIntro from "./ToolIntro";
import HowToUse from "./HowToUse";
import FormulaBlock from "./FormulaBlock";
import WorkedExamples from "./WorkedExamples";
import FAQSection from "./FAQSection";
import CommonMistakes from "./CommonMistakes";
import RelatedContent from "./RelatedContent";
import AdSlot from "./AdSlot";
import { ToolAffiliateCTA } from "./AffiliateCTA";
import ToolViewTracker from "./ToolViewTracker";

interface ToolPageLayoutProps {
  tool: Tool;
  /** The interactive calculator, e.g. `<BMIClient />`. */
  children: ReactNode;
  /**
   * Bespoke long-form JSX for tools whose article body doesn't fit the
   * standard howToUse/formulas shape (comparison tables, callouts, etc).
   * Rendered between the worked examples and the FAQ.
   */
  extraContent?: ReactNode;
  /** Rendered last, after related tools/articles — e.g. an E-E-A-T references list. */
  footerContent?: ReactNode;
}

const DEFAULT_DISCLAIMER =
  "These results are estimates for informational purposes only and are not legal, tax, or payroll advice. Wage-and-hour rules vary by state, employer, and individual circumstances, so confirm important figures with your employer, your payroll provider, or a qualified professional.";

export default function ToolPageLayout({ tool, children, extraContent, footerContent }: ToolPageLayoutProps) {
  const jsonLd = buildContentJsonLd(tool);
  // Niche tools link to the hub, the overtime calculator, and a few siblings, so they get a larger related block.
  const relatedTools = getRelatedTools(tool, tool.niche ? 6 : 3);
  const relatedArticles = getRelatedArticles(tool);
  const toolName = `${tool.hero.titleMain} ${tool.hero.titleHighlight}`.trim();

  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <ToolViewTracker slug={tool.slug} category={tool.category} />
      <main className="bg-[#f8fafc] min-h-screen">
        <div className="container mx-auto max-w-5xl px-4 pt-6">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Calculators", path: "/tools" }, { name: toolName }]} />
        </div>
        <ToolHero
          badge={tool.hero.badge}
          titleMain={tool.hero.titleMain}
          titleHighlight={tool.hero.titleHighlight}
          subtitle={tool.hero.subtitle}
          accentColor={tool.accentColor}
        />
        <AdSlot position="below-h1" />

        <noscript>
          <div className="container mx-auto max-w-4xl px-4 pt-6">
            <p className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              This calculator runs in your browser and needs JavaScript. Enable JavaScript to use it. The explanation, formula, examples, and FAQs below work without it.
            </p>
          </div>
        </noscript>

        {/* Calculator first: searchers land here to use the tool, and a long intro above it pushed the calculator below the fold on phones. The intro still renders in the same page, directly under the calculator. */}
        {children}

        {tool.affiliate && <ToolAffiliateCTA program={tool.affiliate} />}

        <ToolIntro intro={tool.intro} />

        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">
          <HowToUse steps={tool.howToUse} accentColor={tool.accentColor} heading={tool.howToUseHeading} />
          {tool.formulas && <FormulaBlock formulas={tool.formulas} accentColor={tool.accentColor} />}
          {tool.workedExamples && <WorkedExamples data={tool.workedExamples} />}
          <AdSlot position="in-content" />
          {extraContent}
          <FAQSection faqs={tool.faqs} />
          {tool.commonMistakes && <CommonMistakes mistakes={tool.commonMistakes} />}
          <RelatedContent heading={tool.relatedToolsHeading ?? "Related Tools"} cards={relatedTools} accentColor={tool.accentColor} />
          {relatedArticles.length > 0 && (
            <RelatedContent heading="Related Guides" cards={relatedArticles} accentColor={tool.accentColor} />
          )}
          {tool.niche && (
            <p className="text-xs text-slate-400 leading-relaxed border-t border-slate-200 pt-6">
              <strong className="text-slate-500">Disclaimer:</strong> {tool.disclaimer ?? DEFAULT_DISCLAIMER}
            </p>
          )}
          <AdSlot position="bottom" />
          {footerContent}
        </div>
      </main>
    </>
  );
}
