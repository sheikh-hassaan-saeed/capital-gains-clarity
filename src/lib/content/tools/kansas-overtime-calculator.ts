import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const kansasOvertimeCalculator: Tool = {
  type: "tool",
  slug: "kansas-overtime-calculator",
  path: "/tools/kansas-overtime-calculator",
  title: "Kansas Overtime Calculator 2026 — 1.5x After 40 or 46 Hours",
  description:
    "Free Kansas overtime calculator. FLSA-covered employers pay 1.5x after 40 hours a week; state-only employers pay 1.5x after 46. Calculate regular, overtime, and total pay.",
  category: "time",
  subcategory: "Kansas • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["kansas overtime calculator", "kansas overtime law", "overtime pay kansas", "kansas 46 hour overtime", "kansas 40 hour overtime"],
  aliases: ["kansas overtime pay calculator", "ks overtime calculator", "kansas weekly overtime"],
  tags: ["overtime", "kansas", "flsa", "time-and-a-half"],
  concepts: ["kansas-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "KANSAS • FLSA • WEEKLY OVERTIME",
    titleMain: "Kansas Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Kansas overtime calculator for non-exempt workers. Kansas has a dual threshold: FLSA-covered employers pay 1.5 times your rate after 40 hours a week, while employers outside FLSA coverage follow the state rule of 1.5 times after 46 hours.",
  },
  intro:
    "Kansas overtime has a dual threshold, and which one applies to you depends on your employer. The federal Fair Labor Standards Act (FLSA) requires 1.5 times the regular rate for hours over 40 in a workweek and covers almost all employers. Employers outside FLSA coverage follow the Kansas Minimum Wage and Maximum Hours Law, Kansas Statutes Annotated section 44-1204, which requires 1.5 times the regular rate for hours over 46 in a workweek. When both laws apply, the more generous 40-hour rule wins, so in practice nearly every Kansas worker earns overtime after 40 hours. Kansas has no daily overtime rule. Kansas minimum wage is $7.25 per hour, the same as the federal rate, and the tipped wage is $2.13 per hour. Kansas state law pre-empts local minimum-wage ordinances, so cities and counties cannot set a higher local minimum wage. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year).",
  howToUseHeading: "How to Use the Kansas Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $15.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Pick your overtime threshold", detail: "Leave the 40-hour rule on — it covers almost all Kansas employers. Tick the 46-hour box only if your employer is not covered by the FLSA." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "kansas-overtime-formula",
      label: "How Kansas Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, Threshold) × Rate) + (max(0, Hours − Threshold) × Rate × 1.5)",
      example: "Example (40-hour rule): 47 hours at $15.00 an hour = (40 × $15.00 = $600.00) + (7 × $22.50 = $157.50) = $757.50 total gross pay. The same 47 hours under the 46-hour state-only rule pays $712.50 (46 × $15.00 = $690.00 regular + 1 × $22.50 = $22.50 overtime).",
    },
    {
      label: "How Kansas Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $15.00 × 1.5 = $22.50 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Kansas Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard time-and-a-half overtime after 40 weekly hours (the FLSA rule that covers almost all Kansas employers).",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "These are gross amounts before taxes. Under the 46-hour state-only rule, 45 hours at $20.00 an hour pays $900.00 with no overtime (45 × $20.00), versus $950.00 under the 40-hour rule.",
  },
  commonMistakes: [
    {
      mistake: "Assuming Kansas overtime always starts at 46 hours",
      detail: "The 46-hour threshold is the state-only rule. If your employer is covered by the FLSA — almost all employers — overtime starts after 40 hours, and the 40-hour rule wins.",
    },
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Kansas has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under the threshold.",
    },
    {
      mistake: "Expecting a higher city minimum wage in Kansas",
      detail: "Kansas state law pre-empts local minimum-wage ordinances, so no Kansas city or county can set a minimum wage above the state $7.25 rate.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Kansas?",
      a: "Most Kansas workers follow the FLSA: 1.5 times the regular rate for hours over 40 in a workweek. For example, 47 hours at $15.00 an hour pays $757.50. Only employers outside FLSA coverage use the state 46-hour threshold.",
    },
    {
      q: "Is there daily overtime in Kansas?",
      a: "No. Kansas has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 (or 46 for state-only employers) in the week count.",
    },
    {
      q: "What is the minimum wage in Kansas in 2026?",
      a: "Kansas minimum wage is $7.25 an hour in 2026, the same as the federal rate. The tipped wage is $2.13 an hour.",
    },
    {
      q: "Can Kansas cities set a higher minimum wage?",
      a: "No. Kansas state law pre-empts local minimum-wage ordinances, so cities and counties cannot set a minimum wage above $7.25 an hour.",
    },
    {
      q: "Do salaried employees get overtime in Kansas?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "Does Kansas require overtime on weekends or holidays?",
      a: "Not under federal or state law. Weekend or holiday hours earn a premium only if your employer policy says so, or if those hours push your week past the threshold.",
    },
    {
      q: "What if I work two jobs at different rates in Kansas?",
      a: "Use the weighted overtime calculator. The FLSA requires a blended regular rate when you earn two rates in one week.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
    "minnesota-overtime-calculator",
    "connecticut-overtime-calculator",
    "hawaii-overtime-calculator",
  ],
};
