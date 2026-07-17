import { CategoryId, SeoFields } from "./types";

/**
 * Silos are the top-level topical-authority units for SEO — one level above
 * `Category`. A category (e.g. "tax") groups tools by what they compute; a
 * silo (e.g. "finance") groups categories by what a search engine — and a
 * user doing topic research — considers one subject. Existing `CategoryId`s
 * are unchanged and still drive tool pages directly; silos are a new,
 * additive layer that clusters them for content strategy and future
 * `/topics/[slug]` hub pages. See architecture/topical-silos.md.
 */
export type SiloId =
  | "finance"
  | "math"
  | "construction"
  | "health"
  | "time"
  | "ai"
  | "education"
  | "conversions"
  | "everyday-life";

export interface Silo {
  id: SiloId;
  slug: string;
  title: string;
  description: string;
  seo?: SeoFields;
  /** Categories nested under this silo. Every CategoryId belongs to exactly one silo. */
  childCategories: CategoryId[];
}

export const SILOS: Silo[] = [
  {
    id: "finance",
    slug: "finance",
    title: "Finance",
    description: "Business, tax, and payroll calculators — the largest existing cluster by tool count and the strongest commercial-intent silo on the site.",
    childCategories: ["business", "tax"],
  },
  {
    id: "math",
    slug: "math",
    title: "Math",
    description: "General-purpose math and number-conversion calculators. Small today, enormous long-tail search surface (percentages, fractions, algebra, geometry, statistics).",
    childCategories: ["math"],
  },
  {
    id: "construction",
    slug: "construction",
    title: "Construction & Home",
    description: "Measurement calculators for home, renovation, and construction projects — high commercial intent, currently the thinnest-built silo.",
    childCategories: ["home"],
  },
  {
    id: "health",
    slug: "health",
    title: "Health",
    description: "Body-metric and wellness calculators. High search volume but YMYL-sensitive — requires the highest quality/citation bar of any silo.",
    childCategories: ["health"],
  },
  {
    id: "time",
    slug: "time",
    title: "Time & Scheduling",
    description: "Date, age, and work-hour calculators. Steady evergreen demand, straightforward to scale — low content risk.",
    childCategories: ["time"],
  },
  {
    id: "ai",
    slug: "ai",
    title: "AI",
    description: "AI API cost, context window, and LLM-facing SEO tools. Newest and fastest-growing search category on the site; low competition today.",
    childCategories: ["ai"],
  },
  {
    id: "education",
    slug: "education",
    title: "Education",
    description: "Academic calculators such as GPA. Modest today, natural adjacency to grade/class-rank/study-planning tools.",
    childCategories: ["education"],
  },
  {
    id: "conversions",
    slug: "conversions",
    title: "Conversions",
    description: "Unit converters. Only one tool today (temperature) but the single highest-volume, lowest-complexity expansion opportunity on the site — see the growth roadmap.",
    childCategories: ["unit-conversion"],
  },
  {
    id: "everyday-life",
    slug: "everyday-life",
    title: "Everyday Life",
    description: "Dining, service, and other day-to-day calculators. Thin and unlikely to justify heavy investment relative to other silos.",
    childCategories: ["dining"],
  },
];

export function getSilo(id: SiloId): Silo {
  const silo = SILOS.find((s) => s.id === id);
  if (!silo) throw new Error(`Unknown silo id: ${id}`);
  return silo;
}

export function getSiloForCategory(categoryId: CategoryId): Silo {
  const silo = SILOS.find((s) => s.childCategories.includes(categoryId));
  if (!silo) throw new Error(`Category ${categoryId} is not assigned to any silo`);
  return silo;
}
