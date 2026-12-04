import { Comparison } from "../types";
import { gptVsClaudeVsGeminiPricing } from "./gpt-vs-claude-vs-gemini-pricing";
import { pineconeVsWeaviateVsQdrant } from "./pinecone-vs-weaviate-vs-qdrant";
import { w2Vs1099 } from "./w-2-vs-1099";
import { californiaVsTexasOvertime } from "./california-vs-texas-overtime";
import { biweeklyVsSemimonthlyPay } from "./biweekly-vs-semimonthly-pay";
import { overtimeVsHolidayPay } from "./overtime-vs-holiday-pay";
import { californiaVsNewYorkOvertime } from "./california-vs-new-york-overtime";
import { hourlyVsSalaryForNurses } from "./hourly-vs-salary-for-nurses";
import { weeklyVsBiweeklyPay } from "./weekly-vs-biweekly-pay";
import { ptoPayoutVsUsingPto } from "./pto-payout-vs-using-pto";
import { overtimeVsCompTime } from "./overtime-vs-comp-time";
import { weeklyVsMonthlyPay } from "./weekly-vs-monthly-pay";

export const COMPARISONS: Comparison[] = [
  gptVsClaudeVsGeminiPricing,
  pineconeVsWeaviateVsQdrant,
  // Week 4 pSEO comparisons (2026-12-04) — rich, indexable entries, see
  // INDEXABLE_COMPARISON_SLUGS in src/lib/indexing.ts. The two AI
  // comparisons above stay noindexed.
  w2Vs1099,
  californiaVsTexasOvertime,
  biweeklyVsSemimonthlyPay,
  overtimeVsHolidayPay,
  californiaVsNewYorkOvertime,
  hourlyVsSalaryForNurses,
  weeklyVsBiweeklyPay,
  ptoPayoutVsUsingPto,
  overtimeVsCompTime,
  weeklyVsMonthlyPay,
];

export function getComparisonBySlug(slug: string): Comparison | undefined {
  return COMPARISONS.find((c) => c.slug === slug);
}
