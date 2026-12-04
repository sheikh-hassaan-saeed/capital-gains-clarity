import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const minnesotaOvertimeCalculator: Tool = {
  type: "tool",
  slug: "minnesota-overtime-calculator",
  path: "/tools/minnesota-overtime-calculator",
  title: "Minnesota Overtime Calculator 2026 — 1.5x After 40 or 48 Hours",
  description:
    "Free Minnesota overtime calculator. FLSA-covered employers pay 1.5x after 40 hours a week; state-only employers pay 1.5x after 48. Calculate regular, overtime, and total pay.",
  category: "time",
  subcategory: "Minnesota • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["minnesota overtime calculator", "minnesota overtime law", "overtime pay minnesota", "minnesota 48 hour overtime", "minnesota 40 hour overtime"],
  aliases: ["minnesota overtime pay calculator", "mn overtime calculator", "minnesota weekly overtime"],
  tags: ["overtime", "minnesota", "flsa", "time-and-a-half"],
  concepts: ["minnesota-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "MINNESOTA • FLSA • WEEKLY OVERTIME",
    titleMain: "Minnesota Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Minnesota overtime calculator for non-exempt workers. Minnesota has a split threshold: FLSA-covered employers pay 1.5 times your rate after 40 hours a week, while employers outside FLSA coverage follow the state rule of 1.5 times after 48 hours.",
  },
  intro:
    "Minnesota overtime has a split threshold, and which one applies to you depends on your employer. Under Minnesota Statutes section 177.25, state law requires 1.5 times the regular rate for hours over 48 in a workweek. But most employers are also covered by the federal Fair Labor Standards Act (FLSA), which applies to employers with more than $500,000 in gross annual sales and requires 1.5 times the regular rate for hours over 40 in a workweek — and when both laws apply, the more generous 40-hour rule wins. So in practice, most Minnesota workers earn overtime after 40 hours, while only workers at small employers outside FLSA coverage wait until 48 hours. Minnesota has no daily overtime rule. Overtime counts actual hours worked only — holiday, vacation, and sick hours do not count toward the threshold. Minnesota's minimum wage in 2026 is $11.41 per hour for all employers, rising to $11.87 per hour on January 1, 2027. Minnesota has no tip credit, so tipped workers are also paid the full $11.41 minimum wage. Minneapolis and St. Paul have higher local minimum wages, so check your city rate if you work there. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year).",
  howToUseHeading: "How to Use the Minnesota Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $18.50)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you actually worked during your employer's fixed 7-day workweek. Paid time off does not count." },
    { step: "3. Pick your overtime threshold", detail: "Leave the 40-hour rule on if your employer is FLSA-covered (most employers). Tick the 48-hour box only if your employer is not covered by the FLSA." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "minnesota-overtime-formula",
      label: "How Minnesota Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, Threshold) × Rate) + (max(0, Hours − Threshold) × Rate × 1.5)",
      example: "Example (40-hour rule): 44 hours at $18.50 an hour = (40 × $18.50 = $740.00) + (4 × $27.75 = $111.00) = $851.00 total gross pay. The same 44 hours under the 48-hour state-only rule pays $814.00 with no overtime (44 × $18.50).",
    },
    {
      label: "How Minnesota Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $18.50 × 1.5 = $27.75 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Minnesota Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard time-and-a-half overtime after 40 weekly hours (the FLSA rule that covers most Minnesota employers).",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "These are gross amounts before taxes. Under the 48-hour state-only rule, 45 hours at $20.00 an hour pays $900.00 with no overtime (45 × $20.00), versus $950.00 under the 40-hour rule.",
  },
  commonMistakes: [
    {
      mistake: "Assuming Minnesota overtime always starts at 48 hours",
      detail: "The 48-hour threshold is the state-only rule. If your employer is covered by the FLSA — most employers with over $500,000 in annual sales — overtime starts after 40 hours, and the 40-hour rule wins.",
    },
    {
      mistake: "Counting paid time off toward the overtime threshold",
      detail: "Only actual hours worked count in Minnesota. Holiday, vacation, and sick hours do not count toward the 40- or 48-hour threshold, even if you were paid for them.",
    },
    {
      mistake: "Using the federal $7.25 minimum wage instead of Minnesota's $11.41",
      detail: "Minnesota's 2026 minimum wage is $11.41 an hour for all employers, and there is no tip credit — tipped workers get the full $11.41 too. Using the wrong floor understates both regular and overtime pay.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Minnesota?",
      a: "Most Minnesota workers follow the FLSA: 1.5 times the regular rate for hours over 40 in a workweek. For example, 44 hours at $18.50 an hour pays $851.00. Only employers outside FLSA coverage use the state 48-hour threshold.",
    },
    {
      q: "Is there daily overtime in Minnesota?",
      a: "No. Minnesota has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 (or 48 for state-only employers) in the week count.",
    },
    {
      q: "What is the minimum wage in Minnesota in 2026?",
      a: "Minnesota's minimum wage is $11.41 an hour in 2026 for all employers, with no tip credit — tipped workers are also paid $11.41. It rises to $11.87 an hour on January 1, 2027.",
    },
    {
      q: "Do paid holidays and vacation count toward overtime in Minnesota?",
      a: "No. Only actual hours worked count toward the overtime threshold. Holiday, vacation, and sick hours do not count, even though you are paid for them.",
    },
    {
      q: "Do salaried employees get overtime in Minnesota?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "Does Minnesota have a higher minimum wage in Minneapolis or St. Paul?",
      a: "Yes. Minneapolis and St. Paul set higher local minimum wages than the state $11.41 rate. Check your city rate — this calculator does not bake a city rate in.",
    },
    {
      q: "What if I work two jobs at different rates in Minnesota?",
      a: "Use the weighted overtime calculator. The FLSA requires a blended regular rate when you earn two rates in one week.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
    "connecticut-overtime-calculator",
    "hawaii-overtime-calculator",
    "kansas-overtime-calculator",
  ],
};
