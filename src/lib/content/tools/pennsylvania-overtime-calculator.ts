import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const pennsylvaniaOvertimeCalculator: Tool = {
  type: "tool",
  slug: "pennsylvania-overtime-calculator",
  path: "/tools/pennsylvania-overtime-calculator",
  title: "Pennsylvania Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Pennsylvania overtime calculator. Pennsylvania follows the federal 40-hour rule under the Pennsylvania Minimum Wage Act: 1.5 times your rate after 40 hours in a week, no daily overtime. Calculate regular, overtime, and total pay.",
  category: "time",
  subcategory: "Pennsylvania • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-01",
  keywords: ["pennsylvania overtime calculator", "pennsylvania overtime law", "overtime pay pennsylvania", "pennsylvania 40 hour overtime", "pennsylvania time and a half"],
  aliases: ["pennsylvania overtime pay calculator", "pa overtime calculator", "pennsylvania weekly overtime"],
  tags: ["overtime", "pennsylvania", "flsa", "time-and-a-half"],
  concepts: ["pennsylvania-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "PENNSYLVANIA • FLSA • WEEKLY OVERTIME",
    titleMain: "Pennsylvania Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Pennsylvania overtime calculator for non-exempt workers. Pennsylvania follows the federal 40-hour rule under the Pennsylvania Minimum Wage Act: 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime, no double time, and no seventh-day rule.",
  },
  intro:
    "Pennsylvania follows the federal 40-hour overtime rule under the Pennsylvania Minimum Wage Act. Non-exempt hourly and salaried employees are entitled to 1.5 times their regular hourly rate for all hours worked beyond 40 in a fixed, recurring 7-day workweek. Pennsylvania has no daily overtime rules, no double time, no mandatory weekend or holiday premiums, and no seventh-consecutive-day rule. Working a 12-hour shift in Pennsylvania does not generate overtime unless your total hours across the entire week exceed 40. Pennsylvania's minimum wage is $7.25 per hour — the federal rate, as Pennsylvania has not set a higher state rate — and the tipped wage is $2.83 per hour. For salaried non-exempt workers, Pennsylvania uses a distinctive rule: the regular rate is the salary divided by 40, not the half-time shortcut some employers use, so a salaried non-exempt employee's overtime is calculated on that full regular rate. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year). This calculator gives gross pay before taxes are withheld.",
  howToUseHeading: "How to Use the Pennsylvania Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $20.00). Salaried non-exempt workers: divide your weekly salary by 40 to get your regular rate." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Pennsylvania uses the federal 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "pennsylvania-overtime-formula",
      label: "How Pennsylvania Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 45 hours at $20.00 an hour = (40 × $20.00 = $800.00) + (5 × $30.00 = $150.00) = $950.00 total gross pay.",
    },
    {
      label: "How Pennsylvania Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $20.00 × 1.5 = $30.00 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Pennsylvania Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard FLSA time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "These are gross amounts before federal, Pennsylvania state, and FICA withholding. At $25.00 an hour, 45 hours pays $1,187.50 (40 × $25.00 = $1,000.00 regular + 5 × $37.50 = $187.50 overtime).",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Pennsylvania has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Using the half-time shortcut for salaried non-exempt workers",
      detail: "In Pennsylvania, a salaried non-exempt worker's regular rate is the salary divided by 40 — not a half-time calculation on hours actually worked. Using the shortcut understates overtime pay.",
    },
    {
      mistake: "Assuming Pennsylvania's minimum wage is higher than $7.25",
      detail: "Pennsylvania has not set a higher state rate, so the minimum wage remains $7.25 an hour, the federal rate, with a $2.83 tipped wage.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Pennsylvania?",
      a: "Pennsylvania follows the federal 40-hour rule under the Pennsylvania Minimum Wage Act. Non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek. For example, 45 hours at $20.00 an hour pays $950.00.",
    },
    {
      q: "Is there daily overtime in Pennsylvania?",
      a: "No. Pennsylvania has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Pennsylvania in 2026?",
      a: "Pennsylvania's minimum wage is $7.25 an hour, the federal rate, because Pennsylvania has not set a higher state rate. The tipped wage is $2.83 an hour.",
    },
    {
      q: "How is overtime calculated for salaried non-exempt workers in Pennsylvania?",
      a: "The regular rate is the weekly salary divided by 40. Overtime is then 1.5 times that regular rate for hours over 40 — Pennsylvania does not use the half-time shortcut some employers apply.",
    },
    {
      q: "Do salaried employees get overtime in Pennsylvania?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "Is overtime taxed at a higher rate in Pennsylvania?",
      a: "No. Overtime is taxed as ordinary income, the same as regular pay. This calculator shows gross pay before federal tax, Pennsylvania state tax, and FICA withholding.",
    },
    {
      q: "What if I work two jobs at different rates in Pennsylvania?",
      a: "Use the weighted overtime calculator. The FLSA requires a blended regular rate when you earn two rates in one week.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
    "ohio-overtime-calculator",
    "illinois-overtime-calculator",
    "texas-overtime-calculator",
  ],
};
