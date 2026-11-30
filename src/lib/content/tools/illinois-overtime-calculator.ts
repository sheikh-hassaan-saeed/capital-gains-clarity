import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const illinoisOvertimeCalculator: Tool = {
  type: "tool",
  slug: "illinois-overtime-calculator",
  path: "/tools/illinois-overtime-calculator",
  title: "Illinois Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Illinois overtime calculator. Illinois follows federal FLSA rules: 1.5 times your rate after 40 hours in a week, no daily overtime. Calculate regular, overtime, and total pay.",
  category: "time",
  subcategory: "Illinois • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-01",
  keywords: ["illinois overtime calculator", "illinois overtime law", "overtime pay illinois", "illinois 40 hour overtime", "illinois time and a half"],
  aliases: ["illinois overtime pay calculator", "il overtime calculator", "illinois weekly overtime"],
  tags: ["overtime", "illinois", "flsa", "time-and-a-half"],
  concepts: ["illinois-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "ILLINOIS • FLSA • WEEKLY OVERTIME",
    titleMain: "Illinois Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Illinois overtime calculator for non-exempt workers. Illinois follows the federal Fair Labor Standards Act: 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime and no double time.",
  },
  intro:
    "Illinois follows the federal Fair Labor Standards Act (FLSA) for overtime. Non-exempt hourly and salaried employees are entitled to 1.5 times their regular hourly rate for all hours worked beyond 40 in a fixed, recurring 7-day workweek. Illinois has no daily overtime rules, no double time, and no mandatory weekend or holiday premiums. Working a 12-hour shift in Illinois does not generate overtime unless your total hours across the entire week exceed 40. Illinois' minimum wage is $15.00 per hour in 2026, and Chicago's minimum wage is $16.60 per hour, so check which rate applies to where you work. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year). Illinois also has the One Day Rest in Seven Act, which entitles employees to at least 24 consecutive hours of rest in every 7-day period, with limited exceptions — that is a rest requirement, not an automatic overtime premium. This calculator gives gross pay before taxes are withheld.",
  howToUseHeading: "How to Use the Illinois Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $22.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Illinois uses the federal 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "illinois-overtime-formula",
      label: "How Illinois Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 45 hours at $20.00 an hour = (40 × $20.00 = $800.00) + (5 × $30.00 = $150.00) = $950.00 total gross pay.",
    },
    {
      label: "How Illinois Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $20.00 × 1.5 = $30.00 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Illinois Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard FLSA time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "These are gross amounts before federal, Illinois state, and FICA withholding. At $22.00 an hour, 46 hours pays $1,078.00 (40 × $22.00 = $880.00 regular + 6 × $33.00 = $198.00 overtime).",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Illinois has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Assuming the seventh day automatically earns overtime",
      detail: "The One Day Rest in Seven Act gives you at least 24 consecutive hours of rest in every 7-day period. It does not by itself pay an overtime premium — overtime still depends on whether the week passes 40 hours.",
    },
    {
      mistake: "Using the statewide $15.00 minimum wage in Chicago",
      detail: "Chicago's minimum wage is $16.60 per hour in 2026, higher than the statewide $15.00 rate. Using the wrong floor understates both regular and overtime pay.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Illinois?",
      a: "Illinois follows the federal Fair Labor Standards Act. Non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek. For example, 45 hours at $20.00 an hour pays $950.00.",
    },
    {
      q: "Is there daily overtime in Illinois?",
      a: "No. Illinois has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Illinois in 2026?",
      a: "Illinois' minimum wage is $15.00 an hour in 2026. Chicago's minimum wage is $16.60 an hour, so Chicago workers are covered by the higher city rate.",
    },
    {
      q: "What is the One Day Rest in Seven Act?",
      a: "It entitles Illinois employees to at least 24 consecutive hours of rest in every 7-day period, with limited exceptions. It is a rest requirement, not an automatic overtime premium.",
    },
    {
      q: "Do salaried employees get overtime in Illinois?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "Is overtime taxed at a higher rate in Illinois?",
      a: "No. Overtime is taxed as ordinary income, the same as regular pay. This calculator shows gross pay before federal tax, Illinois state tax, and FICA withholding.",
    },
    {
      q: "What if I work two jobs at different rates in Illinois?",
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
    "pennsylvania-overtime-calculator",
    "pto-payout-calculator-illinois",
  ],
};
