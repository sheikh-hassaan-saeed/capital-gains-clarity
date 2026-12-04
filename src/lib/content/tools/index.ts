import { Tool } from "../types";
import { ageCalculator } from "./age-calculator";
import { aiTokenCalculator } from "./ai-token-calculator";
import { bmiCalculator } from "./bmi-calculator";
import { bonusTaxCalculator } from "./bonus-tax-calculator";
import { burnRateSimulator } from "./burn-rate-simulator";
import { contextWindowEstimator } from "./context-window-estimator";
import { countdownCalculator } from "./countdown-calculator";
import { daysBetweenDates } from "./days-between-dates";
import { decimalToFractionCalculator } from "./decimal-to-fraction-calculator";
import { embeddingCostCalculator } from "./embedding-cost-calculator";
import { fineTuningCostCalculator } from "./fine-tuning-cost-calculator";
import { gpaCalculator } from "./gpa-calculator";
import { llmsTxtGenerator } from "./llms-txt-generator";
import { meetingTimeFinder } from "./meeting-time-finder";
import { mrrArrCalculator } from "./mrr-arr-calculator";
import { overtimeCalculator } from "./overtime-calculator";
import { percentageDecreaseCalculator } from "./percentage-decrease-calculator";
import { percentageDifferenceCalculator } from "./percentage-difference-calculator";
import { percentageIncreaseCalculator } from "./percentage-increase-calculator";
import { ptoCalculator } from "./pto-calculator";
import { reviewIntelligence } from "./review-intelligence";
import { sCorpTaxCalculator } from "./s-corp-tax-calculator";
import { saasCalculator } from "./saas-calculator";
import { squareFootageCalculator } from "./square-footage-calculator";
import { temperatureConverter } from "./temperature-converter";
import { timeDurationCalculator } from "./time-duration-calculator";
import { timeZoneConverter } from "./time-zone-converter";
import { timesheetCalculator } from "./timesheet-calculator";
import { tipCalculator } from "./tip-calculator";
import { unixTimestampConverter } from "./unix-timestamp-converter";
import { vatCalculatorIreland } from "./vat-calculator-ireland";
import { vectorDatabaseCostCalculator } from "./vector-database-cost-calculator";
import { websiteConversionScoreChecker } from "./website-conversion-score-checker";
import { weightedOvertimeCalculator } from "./weighted-overtime-calculator";
import { workHoursCalculator } from "./work-hours-calculator";
import { californiaOvertimeCalculator } from "./california-overtime-calculator";
import { holidayPayCalculator } from "./holiday-pay-calculator";
import { paycheckCalculator } from "./paycheck-calculator";
import { ptoPayoutCalculator } from "./pto-payout-calculator";
import { salaryToHourlyCalculator } from "./salary-to-hourly-calculator";
import { shiftDifferentialCalculator } from "./shift-differential-calculator";
import { timeAndAHalfCalculator } from "./time-and-a-half-calculator";
// New paycheck-cluster tools (Phase 1 — Section 3)
import { texasOvertimeCalculator } from "./texas-overtime-calculator";
import { newYorkOvertimeCalculator } from "./new-york-overtime-calculator";
import { floridaOvertimeCalculator } from "./florida-overtime-calculator";
import { coloradoOvertimeCalculator } from "./colorado-overtime-calculator";
import { nightShiftDifferentialCalculatorNurses } from "./night-shift-differential-calculator-nurses";
import { healthcare8And80OvertimeCalculator } from "./healthcare-8-and-80-overtime-calculator";
import { nurseOvertimeCalculator } from "./nurse-overtime-calculator";
import { californiaFinalPaycheckCalculator } from "./california-final-paycheck-calculator";
import { ptoPayoutCalculatorIllinois } from "./pto-payout-calculator-illinois";
import { noTaxOnOvertimeCalculator } from "./no-tax-on-overtime-calculator";
import { ptoAccrualCalculator } from "./pto-accrual-calculator";
import { ohioOvertimeCalculator } from "./ohio-overtime-calculator";
import { illinoisOvertimeCalculator } from "./illinois-overtime-calculator";
import { pennsylvaniaOvertimeCalculator } from "./pennsylvania-overtime-calculator";
// Week 3 — 25 state overtime tools
import { georgiaOvertimeCalculator } from "./georgia-overtime-calculator";
import { arizonaOvertimeCalculator } from "./arizona-overtime-calculator";
import { utahOvertimeCalculator } from "./utah-overtime-calculator";
import { iowaOvertimeCalculator } from "./iowa-overtime-calculator";
import { nebraskaOvertimeCalculator } from "./nebraska-overtime-calculator";
import { southCarolinaOvertimeCalculator } from "./south-carolina-overtime-calculator";
import { tennesseeOvertimeCalculator } from "./tennessee-overtime-calculator";
import { indianaOvertimeCalculator } from "./indiana-overtime-calculator";
import { wisconsinOvertimeCalculator } from "./wisconsin-overtime-calculator";
import { northCarolinaOvertimeCalculator } from "./north-carolina-overtime-calculator";
import { virginiaOvertimeCalculator } from "./virginia-overtime-calculator";
import { michiganOvertimeCalculator } from "./michigan-overtime-calculator";
import { massachusettsOvertimeCalculator } from "./massachusetts-overtime-calculator";
import { newJerseyOvertimeCalculator } from "./new-jersey-overtime-calculator";
import { marylandOvertimeCalculator } from "./maryland-overtime-calculator";
import { minnesotaOvertimeCalculator } from "./minnesota-overtime-calculator";
import { connecticutOvertimeCalculator } from "./connecticut-overtime-calculator";
import { hawaiiOvertimeCalculator } from "./hawaii-overtime-calculator";
import { kansasOvertimeCalculator } from "./kansas-overtime-calculator";
import { missouriOvertimeCalculator } from "./missouri-overtime-calculator";
import { kentuckyOvertimeCalculator } from "./kentucky-overtime-calculator";
import { washingtonOvertimeCalculator } from "./washington-overtime-calculator";
import { oregonOvertimeCalculator } from "./oregon-overtime-calculator";
import { nevadaOvertimeCalculator } from "./nevada-overtime-calculator";
import { alaskaOvertimeCalculator } from "./alaska-overtime-calculator";
// YardMath Landscaping & Yard Materials Tools
import { mulchCalculator } from "./mulch-calculator";
import { topsoilCalculator } from "./topsoil-calculator";
import { gravelCalculator } from "./gravel-calculator";
import { peaGravelCalculator } from "./pea-gravel-calculator";
import { gravelDrivewayCalculator } from "./gravel-driveway-calculator";
import { sandCalculator } from "./sand-calculator";
import { paverSandCalculator } from "./paver-sand-calculator";
import { polymericSandCalculator } from "./polymeric-sand-calculator";
import { paverCalculator } from "./paver-calculator";
import { sodCalculator } from "./sod-calculator";
import { retainingWallCalculator } from "./retaining-wall-calculator";
import { cubicYardCalculator } from "./cubic-yard-calculator";
import { yardsToTonsConverter } from "./yards-to-tons";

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
  countdownCalculator,
  daysBetweenDates,
  decimalToFractionCalculator,
  embeddingCostCalculator,
  fineTuningCostCalculator,
  gpaCalculator,
  llmsTxtGenerator,
  meetingTimeFinder,
  mrrArrCalculator,
  overtimeCalculator,
  percentageDecreaseCalculator,
  percentageDifferenceCalculator,
  percentageIncreaseCalculator,
  ptoCalculator,
  reviewIntelligence,
  sCorpTaxCalculator,
  saasCalculator,
  squareFootageCalculator,
  temperatureConverter,
  timeDurationCalculator,
  timeZoneConverter,
  timesheetCalculator,
  tipCalculator,
  unixTimestampConverter,
  vatCalculatorIreland,
  vectorDatabaseCostCalculator,
  websiteConversionScoreChecker,
  weightedOvertimeCalculator,
  workHoursCalculator,
  californiaOvertimeCalculator,
  holidayPayCalculator,
  paycheckCalculator,
  ptoPayoutCalculator,
  salaryToHourlyCalculator,
  shiftDifferentialCalculator,
  timeAndAHalfCalculator,
  // New Phase 1 paycheck-cluster tools
  texasOvertimeCalculator,
  newYorkOvertimeCalculator,
  floridaOvertimeCalculator,
  coloradoOvertimeCalculator,
  nightShiftDifferentialCalculatorNurses,
  healthcare8And80OvertimeCalculator,
  nurseOvertimeCalculator,
  californiaFinalPaycheckCalculator,
  ptoPayoutCalculatorIllinois,
  noTaxOnOvertimeCalculator,
  ptoAccrualCalculator,
  ohioOvertimeCalculator,
  illinoisOvertimeCalculator,
  pennsylvaniaOvertimeCalculator,
  // Week 3 — 25 state overtime tools
  georgiaOvertimeCalculator,
  arizonaOvertimeCalculator,
  utahOvertimeCalculator,
  iowaOvertimeCalculator,
  nebraskaOvertimeCalculator,
  southCarolinaOvertimeCalculator,
  tennesseeOvertimeCalculator,
  indianaOvertimeCalculator,
  wisconsinOvertimeCalculator,
  northCarolinaOvertimeCalculator,
  virginiaOvertimeCalculator,
  michiganOvertimeCalculator,
  massachusettsOvertimeCalculator,
  newJerseyOvertimeCalculator,
  marylandOvertimeCalculator,
  minnesotaOvertimeCalculator,
  connecticutOvertimeCalculator,
  hawaiiOvertimeCalculator,
  kansasOvertimeCalculator,
  missouriOvertimeCalculator,
  kentuckyOvertimeCalculator,
  washingtonOvertimeCalculator,
  oregonOvertimeCalculator,
  nevadaOvertimeCalculator,
  alaskaOvertimeCalculator,
  // YardMath Landscaping & Yard Materials Tools
  mulchCalculator,
  topsoilCalculator,
  gravelCalculator,
  peaGravelCalculator,
  gravelDrivewayCalculator,
  sandCalculator,
  paverSandCalculator,
  polymericSandCalculator,
  paverCalculator,
  sodCalculator,
  retainingWallCalculator,
  cubicYardCalculator,
  yardsToTonsConverter,
];

export function getToolBySlug(slug: string): Tool | undefined {
  return TOOLS_FULL.find((t) => t.slug === slug);
}
