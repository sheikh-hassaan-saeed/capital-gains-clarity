import { Tool } from "../types";
import { ageCalculator } from "./age-calculator";
import { aiTokenCalculator } from "./ai-token-calculator";
import { bmiCalculator } from "./bmi-calculator";
import { bonusTaxCalculator } from "./bonus-tax-calculator";
import { burnRateSimulator } from "./burn-rate-simulator";
import { contextWindowEstimator } from "./context-window-estimator";
import { daysBetweenDates } from "./days-between-dates";
import { decimalToFractionCalculator } from "./decimal-to-fraction-calculator";
import { embeddingCostCalculator } from "./embedding-cost-calculator";
import { fineTuningCostCalculator } from "./fine-tuning-cost-calculator";
import { franceVatRefundCalculator } from "./france-vat-refund-calculator";
import { gpaCalculator } from "./gpa-calculator";
import { llmsTxtGenerator } from "./llms-txt-generator";
import { mrrArrCalculator } from "./mrr-arr-calculator";
import { percentageIncreaseCalculator } from "./percentage-increase-calculator";
import { reviewIntelligence } from "./review-intelligence";
import { sCorpTaxCalculator } from "./s-corp-tax-calculator";
import { saasCalculator } from "./saas-calculator";
import { squareFootageCalculator } from "./square-footage-calculator";
import { temperatureConverter } from "./temperature-converter";
import { timeZoneConverter } from "./time-zone-converter";
import { tipCalculator } from "./tip-calculator";
import { vatCalculatorIreland } from "./vat-calculator-ireland";
import { vectorDatabaseCostCalculator } from "./vector-database-cost-calculator";
import { weightedOvertimeCalculator } from "./weighted-overtime-calculator";
import { workHoursCalculator } from "./work-hours-calculator";

/**
 * Every tool migrated to the structured-content architecture. Add one import
 * + one array entry per tool as it's migrated — nothing else needs to change
 * for a new tool to show up in related-content grids, the sitemap, etc.
 */
export const TOOLS_FULL: Tool[] = [
  ageCalculator,
  aiTokenCalculator,
  bmiCalculator,
  bonusTaxCalculator,
  burnRateSimulator,
  contextWindowEstimator,
  daysBetweenDates,
  decimalToFractionCalculator,
  embeddingCostCalculator,
  fineTuningCostCalculator,
  franceVatRefundCalculator,
  gpaCalculator,
  llmsTxtGenerator,
  mrrArrCalculator,
  percentageIncreaseCalculator,
  reviewIntelligence,
  sCorpTaxCalculator,
  saasCalculator,
  squareFootageCalculator,
  temperatureConverter,
  timeZoneConverter,
  tipCalculator,
  vatCalculatorIreland,
  vectorDatabaseCostCalculator,
  weightedOvertimeCalculator,
  workHoursCalculator,
];

export function getToolBySlug(slug: string): Tool | undefined {
  return TOOLS_FULL.find((t) => t.slug === slug);
}
