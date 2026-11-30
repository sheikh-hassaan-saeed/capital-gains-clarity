import { Metadata } from "next";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ContentEntity, Tool, Article, Comparison } from "./types";

/**
 * The one place that turns a content entity into: Next.js `Metadata`
 * (title/description/canonical/OG/Twitter), and JSON-LD. No page should
 * build its own `<title>` or `<script type="application/ld+json">` — it
 * hands its data object to this service instead. That's what makes SEO
 * output consistent across 22 tools today and 5,000 tomorrow.
 */

export function buildCanonicalUrl(path: string): string {
  return `${BASE_URL}${path}`;
}

export function buildContentMetadata(entity: ContentEntity): Metadata {
  return constructMetadata({
    title: entity.seo?.title ?? entity.title,
    description: entity.seo?.description ?? entity.description,
    path: entity.path,
  });
}

function breadcrumbJsonLd(entity: ContentEntity, sectionName: string, sectionPath: string, itemName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: sectionName, item: `${BASE_URL}${sectionPath}` },
      { "@type": "ListItem", position: 3, name: itemName, item: buildCanonicalUrl(entity.path) },
    ],
  };
}

function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

function buildToolJsonLd(tool: Tool): object[] {
  const name = `${tool.hero.titleMain} ${tool.hero.titleHighlight}`.trim();
  const schemas: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name,
      description: tool.description,
      applicationCategory: tool.niche ? "FinanceApplication" : "UtilitiesApplication",
      operatingSystem: "Any",
      url: buildCanonicalUrl(tool.path),
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    breadcrumbJsonLd(tool, "Calculators", "/tools", name),
  ];
  if (tool.faqs.length > 0) schemas.push(faqJsonLd(tool.faqs));
  return schemas;
}

function buildArticleJsonLd(article: Article): object[] {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      datePublished: article.publishedAt,
      dateModified: article.lastUpdated ?? article.publishedAt,
      author: { "@type": "Person", name: "Sheikh Hassaan", url: "https://www.sheikhhassaan.com" },
      publisher: { "@type": "Organization", name: "Utilitymania", url: BASE_URL },
      mainEntityOfPage: buildCanonicalUrl(article.path),
    },
    breadcrumbJsonLd(article, "Guides", "/blog", article.title),
  ];
}

/**
 * schema.org has no dedicated "comparison" type — `ItemList` (one item per
 * subject being compared) is the closest fit, same conclusion reached in
 * architecture/ai-silo-seo-validation.md finding 7. `additionalProperty`
 * carries the per-criterion values so the comparison table's actual content
 * is machine-readable, not just the subject names.
 */
function buildComparisonJsonLd(comparison: Comparison): object[] {
  const schemas: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: comparison.title,
      description: comparison.description,
      url: buildCanonicalUrl(comparison.path),
      itemListElement: comparison.subjects.map((subject, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: subject,
        item: {
          "@type": "Thing",
          name: subject,
          additionalProperty: comparison.rows.map((row) => ({
            "@type": "PropertyValue",
            name: row.criterion,
            value: row.values[subject] ?? "",
          })),
        },
      })),
    },
    breadcrumbJsonLd(comparison, "Comparisons", "/comparisons", comparison.title),
  ];
  if (comparison.faqs?.length) schemas.push(faqJsonLd(comparison.faqs));
  return schemas;
}

/** Covers guide/best-of/tutorial until those content types get their own routes. */
function buildGenericContentJsonLd(entity: ContentEntity): object[] {
  return [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: entity.title,
      description: entity.description,
      url: buildCanonicalUrl(entity.path),
    },
  ];
}

function buildGlossaryJsonLd(entity: Extract<ContentEntity, { type: "glossary" }>): object[] {
  const schemas: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "DefinedTerm",
      name: entity.term,
      description: entity.definition,
      url: buildCanonicalUrl(entity.path),
    },
  ];
  if (entity.faqs?.length) schemas.push(faqJsonLd(entity.faqs));
  return schemas;
}

export function buildContentJsonLd(entity: ContentEntity): object[] {
  switch (entity.type) {
    case "tool":
      return buildToolJsonLd(entity);
    case "article":
      return buildArticleJsonLd(entity);
    case "glossary":
      return buildGlossaryJsonLd(entity);
    case "comparison":
      return buildComparisonJsonLd(entity);
    default:
      return buildGenericContentJsonLd(entity);
  }
}
