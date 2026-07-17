import { CategoryId, ContentType } from "./types";
import { SiloId } from "./silos";

/**
 * A pointer to a piece of supporting content for a cluster. `status:
 * "planned"` entries don't exist yet — they're gaps identified by content
 * strategy, not broken links. Nothing renders these; they're read by the
 * growth-roadmap analysis and (later) the publishing workflow.
 */
export interface SupportingContentRef {
  type: ContentType;
  slug: string;
  title: string;
  status: "published" | "planned";
}

/**
 * A cluster is one content-strategy unit: a set of tools plus the guides,
 * glossary entries, comparisons, and FAQs that support them and each other.
 * Today there's one cluster per category (the natural grouping at 22
 * tools) — the model supports more than one cluster per category so a
 * category can split (e.g. "tax" into personal vs. business tax clusters)
 * without a schema change, only new `Cluster` entries.
 */
export interface Cluster {
  id: string;
  siloId: SiloId;
  categoryId: CategoryId;
  title: string;
  /** Human label of what this cluster is about, e.g. "Tax & Payroll calculators for individuals and small businesses". */
  parentTopic: string;
  /** Subtopics within the cluster — used to scope future tools/guides, not rendered anywhere yet. */
  childTopics: string[];
  /** Slugs into TOOLS_FULL. */
  tools: string[];
  supportingGuides: SupportingContentRef[];
  glossaryEntries: SupportingContentRef[];
  comparisonPages: SupportingContentRef[];
  faqPages: SupportingContentRef[];
  /** Formula ids (Formula.id in tool data) shared across this cluster's tools — the raw material for future "which tools use this formula" cross-links. */
  relatedFormulas: string[];
  /** Concept tags shared across this cluster — same purpose as relatedFormulas but for non-formula concepts. */
  relatedConcepts: string[];
}

export const CLUSTERS: Cluster[] = [
  {
    id: "business-finance",
    siloId: "finance",
    categoryId: "business",
    title: "SaaS & Startup Finance",
    parentTopic: "Unit economics, revenue modeling, and cash management for SaaS founders and operators",
    childTopics: ["Unit economics (LTV/CAC)", "Revenue metrics (MRR/ARR/NRR)", "Cash runway & burn", "Entity tax elections", "Review/fraud intelligence"],
    tools: ["saas-calculator", "mrr-arr-calculator", "burn-rate-simulator", "s-corp-tax-calculator", "review-intelligence"],
    supportingGuides: [
      { type: "article", slug: "ltv-cac-ratio-guide", title: "What Is a Good LTV:CAC Ratio?", status: "published" },
      { type: "article", slug: "mrr-vs-arr-guide", title: "MRR vs ARR: The Complete Guide", status: "published" },
      { type: "article", slug: "burn-rate-runway-explained", title: "Burn Rate and Runway Explained", status: "published" },
      { type: "article", slug: "best-saas-tools-for-startups", title: "Best SaaS Tools for Startups", status: "published" },
      { type: "article", slug: "best-saas-seo-tools", title: "Best SaaS SEO Tools", status: "published" },
      { type: "guide", slug: "s-corp-vs-llc-tax-guide", title: "S Corp vs. LLC: Which Saves More Tax?", status: "planned" },
    ],
    glossaryEntries: [
      { type: "glossary", slug: "arpu", title: "ARPU (Average Revenue Per User)", status: "planned" },
      { type: "glossary", slug: "net-revenue-retention", title: "Net Revenue Retention (NRR)", status: "planned" },
      { type: "glossary", slug: "qualified-business-income", title: "Qualified Business Income (QBI)", status: "planned" },
    ],
    comparisonPages: [
      { type: "comparison", slug: "s-corp-vs-sole-proprietorship", title: "S Corp vs. Sole Proprietorship", status: "planned" },
    ],
    faqPages: [],
    relatedFormulas: ["ltv", "cac-payback", "net-new-mrr", "burn-rate"],
    relatedConcepts: ["churn", "self-employment-tax", "gross-margin"],
  },
  {
    id: "tax-payroll",
    siloId: "finance",
    categoryId: "tax",
    title: "Tax & Payroll",
    parentTopic: "Withholding, VAT, and payroll tax calculators for employees, travelers, and small businesses",
    childTopics: ["Bonus/supplemental withholding", "VAT refunds & rates", "International tax comparison"],
    tools: ["bonus-tax-calculator", "france-vat-refund-calculator", "vat-calculator-ireland"],
    // No supporting blog content exists for this cluster today — a real gap (see growth roadmap).
    supportingGuides: [
      { type: "article", slug: "how-bonus-tax-withholding-works", title: "How Bonus Tax Withholding Works", status: "planned" },
      { type: "article", slug: "vat-refund-guide-for-tourists", title: "VAT Refunds for Tourists: A Complete Guide", status: "planned" },
    ],
    glossaryEntries: [
      { type: "glossary", slug: "supplemental-wages", title: "Supplemental Wages", status: "planned" },
      { type: "glossary", slug: "value-added-tax", title: "Value-Added Tax (VAT)", status: "planned" },
    ],
    comparisonPages: [
      { type: "comparison", slug: "vat-rates-by-eu-country", title: "VAT Rates by EU Country", status: "planned" },
    ],
    faqPages: [],
    relatedFormulas: ["supplemental-withholding", "vat-refund"],
    relatedConcepts: ["withholding", "tax-residency"],
  },
  {
    id: "math-numbers",
    siloId: "math",
    categoryId: "math",
    title: "Math & Numbers",
    parentTopic: "General-purpose math and number-format conversion",
    childTopics: ["Percentages", "Fractions & decimals", "Algebra (planned)", "Geometry (planned)", "Statistics (planned)"],
    tools: ["percentage-increase-calculator", "decimal-to-fraction-calculator"],
    supportingGuides: [
      { type: "article", slug: "how-to-calculate-percentage-increase", title: "How to Calculate Percentage Increase", status: "published" },
      { type: "article", slug: "how-to-convert-decimal-to-fraction", title: "How to Convert a Decimal to a Fraction", status: "published" },
    ],
    glossaryEntries: [
      { type: "glossary", slug: "percentage-change", title: "Percentage Change", status: "planned" },
    ],
    comparisonPages: [],
    faqPages: [],
    relatedFormulas: ["percentage-change", "decimal-to-fraction"],
    relatedConcepts: ["ratios"],
  },
  {
    id: "construction-home",
    siloId: "construction",
    categoryId: "home",
    title: "Construction & Home Measurement",
    parentTopic: "Area, material, and cost estimation for home and construction projects",
    childTopics: ["Flooring & square footage", "Concrete (planned)", "Roofing (planned)", "Paint & material coverage (planned)"],
    tools: ["square-footage-calculator"],
    supportingGuides: [
      { type: "article", slug: "how-to-calculate-square-footage-of-a-room", title: "How to Calculate Square Footage of a Room", status: "published" },
      { type: "article", slug: "flooring-cost-calculator-guide", title: "How to Estimate Flooring Cost by Square Footage", status: "planned" },
    ],
    glossaryEntries: [],
    comparisonPages: [],
    faqPages: [],
    relatedFormulas: ["area-rectangle", "area-irregular"],
    relatedConcepts: [],
  },
  {
    id: "health-metrics",
    siloId: "health",
    categoryId: "health",
    title: "Health & Body Metrics",
    parentTopic: "Body-metric screening calculators",
    childTopics: ["BMI", "Calories (planned)", "Nutrition (planned)", "Pregnancy (planned)"],
    tools: ["bmi-calculator"],
    supportingGuides: [
      { type: "article", slug: "how-to-calculate-bmi", title: "How to Calculate BMI", status: "published" },
    ],
    glossaryEntries: [
      { type: "glossary", slug: "body-mass-index", title: "Body Mass Index (BMI)", status: "planned" },
    ],
    comparisonPages: [],
    faqPages: [],
    relatedFormulas: ["bmi-imperial", "bmi-metric"],
    relatedConcepts: ["healthy-weight-range"],
  },
  {
    id: "time-scheduling",
    siloId: "time",
    categoryId: "time",
    title: "Time & Scheduling",
    parentTopic: "Date, age, work-hour, payroll, and time zone calculations",
    childTopics: ["Age & dates", "Work hours & overtime", "Time zones & scheduling", "Payroll & leave", "Developer time tools"],
    tools: [
      "age-calculator", "days-between-dates", "work-hours-calculator", "weighted-overtime-calculator", "time-zone-converter",
      "time-duration-calculator", "timesheet-calculator", "overtime-calculator", "pto-calculator",
      "countdown-calculator", "meeting-time-finder", "unix-timestamp-converter",
    ],
    supportingGuides: [
      { type: "article", slug: "how-to-calculate-age-from-date-of-birth", title: "How to Calculate Age from Date of Birth", status: "published" },
      { type: "article", slug: "how-to-calculate-days-between-two-dates", title: "How to Calculate Days Between Two Dates", status: "published" },
      { type: "article", slug: "how-to-calculate-work-hours-with-lunch-break", title: "How to Calculate Work Hours with Lunch Break", status: "published" },
      { type: "article", slug: "flsa-weighted-overtime-guide", title: "FLSA Weighted Overtime: A Complete Guide", status: "planned" },
      { type: "guide", slug: "pto-accrual-explained", title: "How PTO Accrual Actually Works", status: "planned" },
    ],
    glossaryEntries: [
      { type: "glossary", slug: "regular-rate-of-pay", title: "Regular Rate of Pay", status: "planned" },
      { type: "glossary", slug: "utc", title: "UTC (Coordinated Universal Time)", status: "published" },
      { type: "glossary", slug: "unix-time", title: "Unix Time (Epoch Time)", status: "published" },
    ],
    comparisonPages: [],
    faqPages: [],
    relatedFormulas: ["weighted-overtime", "business-days"],
    relatedConcepts: ["flsa-compliance"],
  },
  {
    id: "ai-tools",
    siloId: "ai",
    categoryId: "ai",
    title: "AI & LLM Tooling",
    parentTopic: "Cost, capacity, and discoverability tools for people building on top of LLM APIs",
    childTopics: ["Token & API cost", "Context window sizing", "AI-facing SEO (llms.txt)", "Prompt engineering (planned)"],
    tools: ["ai-token-calculator", "context-window-estimator", "llms-txt-generator"],
    supportingGuides: [
      { type: "article", slug: "ai-token-costs-explained", title: "AI API Token Costs Explained", status: "published" },
      { type: "article", slug: "llm-context-windows-explained", title: "LLM Context Windows Explained", status: "published" },
      { type: "article", slug: "best-ai-tools-for-saas-startups", title: "Best AI Tools for SaaS Startups", status: "published" },
      { type: "guide", slug: "llms-txt-vs-robots-txt", title: "llms.txt vs. robots.txt: What's the Difference?", status: "planned" },
    ],
    glossaryEntries: [
      { type: "glossary", slug: "context-window", title: "Context Window", status: "planned" },
      { type: "glossary", slug: "token", title: "Token (LLM)", status: "planned" },
    ],
    comparisonPages: [
      { type: "comparison", slug: "gpt-vs-claude-vs-gemini-pricing", title: "GPT vs. Claude vs. Gemini: API Pricing Compared", status: "planned" },
    ],
    faqPages: [],
    relatedFormulas: ["words-to-tokens", "token-cost"],
    relatedConcepts: ["context-window", "tokenization"],
  },
  {
    id: "education",
    siloId: "education",
    categoryId: "education",
    title: "Education",
    parentTopic: "Academic calculators for students",
    childTopics: ["GPA", "Grade conversion (planned)", "Class rank (planned)", "Study time planning (planned)"],
    tools: ["gpa-calculator"],
    supportingGuides: [
      { type: "article", slug: "how-to-calculate-gpa", title: "How to Calculate GPA", status: "published" },
    ],
    glossaryEntries: [],
    comparisonPages: [],
    faqPages: [],
    relatedFormulas: ["gpa-weighted", "gpa-unweighted"],
    relatedConcepts: [],
  },
  {
    id: "conversions",
    siloId: "conversions",
    categoryId: "unit-conversion",
    title: "Unit Conversions",
    parentTopic: "Converters between measurement systems",
    childTopics: ["Temperature", "Length (planned)", "Weight (planned)", "Volume (planned)", "Speed (planned)", "Data storage (planned)"],
    tools: ["temperature-converter"],
    supportingGuides: [
      { type: "article", slug: "how-to-convert-celsius-to-fahrenheit", title: "How to Convert Celsius to Fahrenheit", status: "published" },
    ],
    glossaryEntries: [],
    comparisonPages: [],
    faqPages: [],
    relatedFormulas: ["celsius-fahrenheit", "celsius-kelvin"],
    relatedConcepts: [],
  },
  {
    id: "everyday-life",
    siloId: "everyday-life",
    categoryId: "dining",
    title: "Dining & Service",
    parentTopic: "Tipping and bill-splitting calculators",
    childTopics: ["Tipping", "Bill splitting (planned)"],
    tools: ["tip-calculator"],
    supportingGuides: [
      { type: "article", slug: "how-much-to-tip-at-a-restaurant", title: "How Much to Tip at a Restaurant", status: "published" },
    ],
    glossaryEntries: [],
    comparisonPages: [],
    faqPages: [],
    relatedFormulas: ["tip-amount"],
    relatedConcepts: [],
  },
];

export function getClusterById(id: string): Cluster | undefined {
  return CLUSTERS.find((c) => c.id === id);
}

export function getClustersBySilo(siloId: SiloId): Cluster[] {
  return CLUSTERS.filter((c) => c.siloId === siloId);
}

export function getClusterForCategory(categoryId: CategoryId): Cluster | undefined {
  return CLUSTERS.find((c) => c.categoryId === categoryId);
}

/**
 * Coverage counts for a cluster: how much of its planned supporting content
 * exists today vs. is still a gap. This is the number the growth roadmap
 * and (later) the publishing workflow read — nothing generates content from
 * calling this, it just measures the gap.
 */
export interface ClusterCoverage {
  publishedCount: number;
  plannedCount: number;
  completionRatio: number;
}

export function getClusterCoverage(cluster: Cluster): ClusterCoverage {
  const all = [...cluster.supportingGuides, ...cluster.glossaryEntries, ...cluster.comparisonPages, ...cluster.faqPages];
  const publishedCount = all.filter((c) => c.status === "published").length;
  const plannedCount = all.filter((c) => c.status === "planned").length;
  const total = publishedCount + plannedCount;
  return { publishedCount, plannedCount, completionRatio: total === 0 ? 0 : publishedCount / total };
}
