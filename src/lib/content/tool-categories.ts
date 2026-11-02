import { CategoryId } from "./types";

/**
 * Single source of truth mapping every tool slug to its category. Each
 * migrated `Tool` data file also declares `category` directly (so the tool
 * page itself never depends on this file) — this map exists so code that
 * only has a slug (the legacy blog-post adapter in registry.ts, sitemap
 * helpers, etc.) can still resolve a category without importing every tool's
 * full data file.
 */
export const TOOL_SLUG_CATEGORY: Record<string, CategoryId> = {
  "ai-token-calculator": "ai",
  "context-window-estimator": "ai",
  "llms-txt-generator": "ai",
  "saas-calculator": "business",
  "mrr-arr-calculator": "business",
  "burn-rate-simulator": "business",
  "review-intelligence": "business",
  "s-corp-tax-calculator": "business",
  "website-conversion-score-checker": "business",
  "percentage-increase-calculator": "math",
  "percentage-difference-calculator": "math",
  "percentage-decrease-calculator": "math",
  "decimal-to-fraction-calculator": "math",
  "age-calculator": "time",
  "days-between-dates": "time",
  "work-hours-calculator": "time",
  "weighted-overtime-calculator": "time",
  "bmi-calculator": "health",
  "bonus-tax-calculator": "tax",
  "vat-calculator-ireland": "tax",
  "temperature-converter": "unit-conversion",
  "gpa-calculator": "education",
  "square-footage-calculator": "home",
  "tip-calculator": "dining",
  "california-overtime-calculator": "time",
  "holiday-pay-calculator": "time",
  "paycheck-calculator": "tax",
  "pto-payout-calculator": "time",
  "salary-to-hourly-calculator": "tax",
  "shift-differential-calculator": "time",
  "time-and-a-half-calculator": "time",
};
