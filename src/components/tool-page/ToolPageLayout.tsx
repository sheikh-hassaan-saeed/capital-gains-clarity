import { ReactNode } from "react";
import { Tool } from "@/lib/content/types";
import { buildContentJsonLd } from "@/lib/content/seo-service";
import { getRelatedTools, getRelatedArticles } from "@/lib/content/relations";
import ToolHero from "./ToolHero";
import ToolIntro from "./ToolIntro";
import HowToUse from "./HowToUse";
import FormulaBlock from "./FormulaBlock";
import FAQSection from "./FAQSection";
import CommonMistakes from "./CommonMistakes";
import RelatedContent from "./RelatedContent";
import AdSlot from "./AdSlot";
import ToolViewTracker from "./ToolViewTracker";

interface ToolPageLayoutProps {
  tool: Tool;
  /** The interactive calculator, e.g. `<BMIClient />`. */
  children: ReactNode;
  /**
   * Bespoke long-form JSX for tools whose article body doesn't fit the
   * standard howToUse/formulas shape (comparison tables, callouts, etc).
   * Rendered between the formula block and the FAQ.
   */
  extraContent?: ReactNode;
  /** Rendered last, after related tools/articles — e.g. an E-E-A-T references list. */
  footerContent?: ReactNode;
}

export default function ToolPageLayout({ tool, children, extraContent, footerContent }: ToolPageLayoutProps) {
  const jsonLd = buildContentJsonLd(tool);
  const relatedTools = getRelatedTools(tool);
  const relatedArticles = getRelatedArticles(tool);

  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <ToolViewTracker slug={tool.slug} category={tool.category} />
      <main className="bg-[#f8fafc] min-h-screen">
        <ToolHero
          badge={tool.hero.badge}
          titleMain={tool.hero.titleMain}
          titleHighlight={tool.hero.titleHighlight}
          subtitle={tool.hero.subtitle}
          accentColor={tool.accentColor}
        />

        {/* Calculator first: searchers land here to use the tool, and a long intro above it pushed the calculator below the fold on phones. The intro still renders in the same page, directly under the calculator. */}
        {children}

        <ToolIntro intro={tool.intro} />

        <div className="container mx-auto max-w-4xl px-4 pb-20 space-y-16">
          <HowToUse steps={tool.howToUse} accentColor={tool.accentColor} heading={tool.howToUseHeading} />
          {tool.formulas && <FormulaBlock formulas={tool.formulas} accentColor={tool.accentColor} />}
          <AdSlot position="in-content" />
          {extraContent}
          <FAQSection faqs={tool.faqs} />
          {tool.commonMistakes && <CommonMistakes mistakes={tool.commonMistakes} />}
          <RelatedContent heading={tool.relatedToolsHeading ?? "Related Tools"} cards={relatedTools} accentColor={tool.accentColor} />
          {relatedArticles.length > 0 && (
            <RelatedContent heading="Related Guides" cards={relatedArticles} accentColor={tool.accentColor} />
          )}
          {footerContent}
        </div>
      </main>
    </>
  );
}
