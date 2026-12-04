import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const georgiaOvertimeCalculator: Tool = {
  type: "tool",
  slug: "georgia-overtime-calculator",
  path: "/tools/georgia-overtime-calculator",
  title: "Georgia Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Georgia overtime calculator. Georgia follows federal FLSA rules: 1.5 times your rate after 40 hours in a week, no daily overtime. Calculate regular, overtime, and total pay.",
  category: "time",
  subcategory: "Georgia • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["georgia overtime calculator", "georgia overtime law", "overtime pay georgia", "georgia 40 hour overtime", "georgia time and a half"],
  aliases: ["georgia overtime pay calculator", "ga overtime calculator", "georgia weekly overtime"],
  tags: ["overtime", "georgia", "flsa", "time-and-a-half"],
  concepts: ["georgia-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "GEORGIA • FLSA • WEEKLY OVERTIME",
    titleMain: "Georgia Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Georgia overtime calculator for non-exempt workers. Georgia has no state overtime law of its own. Overtime follows the federal Fair Labor Standards Act: 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime.",
  },
  intro:
    "Georgia has no state overtime law, meaning overtime pay in Georgia is governed entirely by the federal Fair Labor Standards Act (FLSA). Under federal law, non-exempt hourly and salaried employees are entitled to 1.5 times their regular hourly rate for all hours worked beyond 40 in a fixed, recurring 7-day workweek. Georgia has no daily overtime rules, no double time, no mandatory weekend or holiday premiums, and no seventh-consecutive-day rule. Working a 12-hour shift in Georgia does not generate overtime unless your total hours across the entire week exceed 40. Georgia's own state minimum wage of $5.15 per hour is lower than the federal rate, so the federal minimum wage of $7.25 per hour applies in practice for covered employees. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year).",
  howToUseHeading: "How to Use the Georgia Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $22.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Georgia uses the federal 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "georgia-overtime-formula",
      label: "How Georgia Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 48 hours at $16.00 an hour = (40 × $16.00 = $640.00) + (8 × $24.00 = $192.00) = $832.00 total gross pay.",
    },
    {
      label: "How Georgia Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $16.00 × 1.5 = $24.00 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Georgia Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard FLSA time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "These are gross amounts before taxes. At $25.00 an hour, 45 hours pays $1,187.50 (40 × $25.00 = $1,000.00 regular + 5 × $37.50 = $187.50 overtime).",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Georgia has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Using Georgia's $5.15 state minimum wage in the calculation",
      detail: "Georgia's $5.15 state minimum wage is below the federal rate, so the federal $7.25 per hour floor applies for covered employees. Using $5.15 understates both regular and overtime pay.",
    },
    {
      mistake: "Assuming salaried means exempt",
      detail: "Being paid a fixed salary does not automatically exempt you from overtime. You must also satisfy the FLSA duties test and earn at least the federal threshold of $684 a week.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Georgia?",
      a: "Georgia follows the federal Fair Labor Standards Act. Non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek. For example, 48 hours at $16.00 an hour pays $832.00.",
    },
    {
      q: "Is there daily overtime in Georgia?",
      a: "No. Georgia has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Georgia in 2026?",
      a: "Georgia's state minimum wage is $5.15 an hour, but it is lower than the federal rate, so the federal minimum wage of $7.25 an hour applies in practice for covered employees.",
    },
    {
      q: "Do salaried employees get overtime in Georgia?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "Is overtime taxed at a higher rate in Georgia?",
      a: "No. Overtime is taxed as ordinary income, the same as regular pay. This calculator shows gross pay before federal tax, Georgia state tax, and FICA withholding.",
    },
    {
      q: "Does Georgia require overtime on weekends or holidays?",
      a: "Not under federal law. Weekend or holiday hours earn a premium only if your employer policy says so, or if those hours push your week past 40.",
    },
    {
      q: "What if I work two jobs at different rates in Georgia?",
      a: "Use the weighted overtime calculator. The FLSA requires a blended regular rate when you earn two rates in one week.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
    "arizona-overtime-calculator",
    "utah-overtime-calculator",
    "iowa-overtime-calculator",
  ],
};
