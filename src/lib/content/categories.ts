import { Category, CategoryId } from "./types";

/**
 * Top-level taxonomy. Every tool and article belongs to exactly one of these.
 * `color` is only the *default* accent for future category landing pages —
 * individual tools keep their own `accentColor` so migrating existing pages
 * doesn't change their look.
 *
 * `featuredTools`/`featuredArticles` are curated slugs for the future
 * `/category/[slug]` landing page (not routed yet — see architecture/future-automation.md).
 */
export const CATEGORIES: Category[] = [
  {
    id: "ai", slug: "ai", title: "AI & Automation", icon: "🤖", color: "indigo",
    description: "Tools for estimating AI API costs, context windows, and LLM-facing content.",
    seo: { title: "AI Cost & Context Calculators", description: "Free calculators for AI API pricing, context window sizing, and LLM-facing SEO." },
    featuredTools: ["ai-token-calculator", "context-window-estimator", "llms-txt-generator"],
  },
  {
    id: "business", slug: "business", title: "Business & SaaS", icon: "📈", color: "emerald",
    description: "SaaS unit economics, revenue, runway, and business-entity calculators.",
    seo: { title: "SaaS & Business Calculators", description: "Free calculators for SaaS unit economics, MRR/ARR, burn rate, and business entity tax planning." },
    featuredTools: ["saas-calculator", "mrr-arr-calculator", "website-conversion-score-checker"],
  },
  {
    id: "math", slug: "math", title: "Math & Numbers", icon: "🔢", color: "fuchsia",
    description: "General-purpose math, percentage, and number-conversion calculators.",
    featuredTools: ["percentage-increase-calculator", "percentage-difference-calculator", "percentage-decrease-calculator"],
  },
  {
    id: "time", slug: "time", title: "Time & Date", icon: "🕒", color: "purple",
    description: "Age, date-difference, and work-hour calculators.",
    featuredTools: ["age-calculator", "days-between-dates", "work-hours-calculator"],
  },
  {
    id: "health", slug: "health", title: "Health & Fitness", icon: "❤️", color: "pink",
    description: "Body-metric calculators such as BMI.",
    featuredTools: ["bmi-calculator"],
  },
  {
    id: "tax", slug: "tax", title: "Tax & Payroll", icon: "🧾", color: "amber",
    description: "Bonus, VAT, and payroll tax calculators.",
    featuredTools: ["bonus-tax-calculator", "s-corp-tax-calculator"],
  },
  {
    id: "unit-conversion", slug: "unit-conversion", title: "Unit Conversion", icon: "🔁", color: "cyan",
    description: "Converters between measurement systems.",
    featuredTools: ["temperature-converter"],
  },
  {
    id: "education", slug: "education", title: "Education", icon: "🎓", color: "orange",
    description: "Academic calculators such as GPA.",
    featuredTools: ["gpa-calculator"],
  },
  {
    id: "home", slug: "home", title: "Home & Construction", icon: "🏠", color: "amber",
    description: "Room and property measurement calculators.",
    featuredTools: ["square-footage-calculator"],
  },
  {
    id: "dining", slug: "dining", title: "Dining & Service", icon: "🍽️", color: "lime",
    description: "Tipping and service-cost calculators.",
    featuredTools: ["tip-calculator"],
  },
];

export function getCategory(id: CategoryId): Category {
  const category = CATEGORIES.find((c) => c.id === id);
  if (!category) throw new Error(`Unknown category id: ${id}`);
  return category;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
