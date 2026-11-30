import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const ohioOvertimeCalculator: Tool = {
  type: "tool",
  slug: "ohio-overtime-calculator",
  path: "/tools/ohio-overtime-calculator",
  title: "Ohio Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Ohio overtime calculator. Ohio follows federal FLSA rules: 1.5 times your rate after 40 hours in a week, no daily overtime. Calculate regular, overtime, and total pay.",
  category: "time",
  subcategory: "Ohio • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-01",
  keywords: ["ohio overtime calculator", "ohio overtime law", "overtime pay ohio", "ohio 40 hour overtime", "ohio time and a half"],
  aliases: ["ohio overtime pay calculator", "oh overtime calculator", "ohio weekly overtime"],
  tags: ["overtime", "ohio", "flsa", "time-and-a-half"],
  concepts: ["ohio-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "OHIO • FLSA • WEEKLY OVERTIME",
    titleMain: "Ohio Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Ohio overtime calculator for non-exempt workers. Ohio follows the federal Fair Labor Standards Act: 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime, no double time, and no seventh-day rule.",
  },
  intro:
    "Ohio has no separate state overtime statute that changes the federal rule, meaning overtime pay in Ohio is governed by the federal Fair Labor Standards Act (FLSA). Under federal law, non-exempt hourly and salaried employees are entitled to 1.5 times their regular hourly rate for all hours worked beyond 40 in a fixed, recurring 7-day workweek. Ohio has no daily overtime rules, no double time, no mandatory weekend or holiday premiums, and no seventh-consecutive-day rule. Working a 12-hour shift in Ohio does not generate overtime unless your total hours across the entire week exceed 40. Ohio's minimum wage in 2026 is $11.00 per hour for non-tipped employees and $5.50 per hour for tipped employees, applying to employers with gross receipts of $405,000 or more; smaller employers follow the federal $7.25 rate, and workers under 16 are paid $7.25 per hour. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year). This calculator gives gross pay before taxes — it does not apply any state income-tax calculation or withholding, so the result is your pay before federal tax, state tax, and FICA are taken out.",
  howToUseHeading: "How to Use the Ohio Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $22.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Ohio uses the federal 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "ohio-overtime-formula",
      label: "How Ohio Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 46 hours at $22.00 an hour = (40 × $22.00 = $880.00) + (6 × $33.00 = $198.00) = $1,078.00 total gross pay.",
    },
    {
      label: "How Ohio Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $22.00 × 1.5 = $33.00 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Ohio Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard FLSA time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "These are gross amounts before taxes. At $25.00 an hour, 45 hours pays $1,187.50 (40 × $25.00 = $1,000.00 regular + 5 × $37.50 = $187.50 overtime).",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Ohio has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Using the federal $7.25 minimum wage instead of Ohio's $11.00",
      detail: "Ohio's 2026 minimum wage is $11.00 an hour for non-tipped employees at covered employers, not the federal $7.25 rate. Using the wrong floor understates both regular and overtime pay.",
    },
    {
      mistake: "Assuming salaried means exempt",
      detail: "Being paid a fixed salary does not automatically exempt you from overtime. You must also satisfy the FLSA duties test and earn at least the federal threshold of $684 a week.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Ohio?",
      a: "Ohio follows the federal Fair Labor Standards Act. Non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek. For example, 46 hours at $22.00 an hour pays $1,078.00.",
    },
    {
      q: "Is there daily overtime in Ohio?",
      a: "No. Ohio has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Ohio in 2026?",
      a: "Ohio's 2026 minimum wage is $11.00 an hour for non-tipped employees and $5.50 an hour for tipped employees, at employers with gross receipts of $405,000 or more. Smaller employers follow the federal $7.25 rate, and workers under 16 are paid $7.25 an hour.",
    },
    {
      q: "Do salaried employees get overtime in Ohio?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "Is overtime taxed at a higher rate in Ohio?",
      a: "No. Overtime is taxed as ordinary income, the same as regular pay. This calculator shows gross pay before federal tax, Ohio state tax, and FICA withholding.",
    },
    {
      q: "Does Ohio require overtime on weekends or holidays?",
      a: "Not under federal law. Weekend or holiday hours earn a premium only if your employer policy says so, or if those hours push your week past 40.",
    },
    {
      q: "What if I work two jobs at different rates in Ohio?",
      a: "Use the weighted overtime calculator. The FLSA requires a blended regular rate when you earn two rates in one week.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
    "illinois-overtime-calculator",
    "pennsylvania-overtime-calculator",
    "texas-overtime-calculator",
  ],
};
