import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const utahOvertimeCalculator: Tool = {
  type: "tool",
  slug: "utah-overtime-calculator",
  path: "/tools/utah-overtime-calculator",
  title: "Utah Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Utah overtime calculator. Utah follows federal FLSA rules: 1.5 times your rate after 40 hours in a week, no daily overtime. Calculate regular, overtime, and total pay.",
  category: "time",
  subcategory: "Utah • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["utah overtime calculator", "utah overtime law", "overtime pay utah", "utah 40 hour overtime", "utah time and a half"],
  aliases: ["utah overtime pay calculator", "ut overtime calculator", "utah weekly overtime"],
  tags: ["overtime", "utah", "flsa", "time-and-a-half"],
  concepts: ["utah-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "UTAH • FLSA • WEEKLY OVERTIME",
    titleMain: "Utah Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Utah overtime calculator for non-exempt workers. Utah has no state overtime law of its own. Overtime follows the federal Fair Labor Standards Act: 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime.",
  },
  intro:
    "Utah has no state overtime law, meaning overtime pay in Utah is governed entirely by the federal Fair Labor Standards Act (FLSA). Under federal law, non-exempt hourly and salaried employees are entitled to 1.5 times their regular hourly rate for all hours worked beyond 40 in a fixed, recurring 7-day workweek. Utah has no daily overtime rules, no double time, no mandatory weekend or holiday premiums, and no seventh-consecutive-day rule. Working a 12-hour shift in Utah does not generate overtime unless your total hours across the entire week exceed 40. Utah's minimum wage is $7.25 per hour, the same as the federal rate, with a tipped rate of $2.13 per hour, and no Utah city or county sets a local minimum wage above the federal rate. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year).",
  howToUseHeading: "How to Use the Utah Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $22.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Utah uses the federal 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "utah-overtime-formula",
      label: "How Utah Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 45 hours at $18.00 an hour = (40 × $18.00 = $720.00) + (5 × $27.00 = $135.00) = $855.00 total gross pay.",
    },
    {
      label: "How Utah Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $18.00 × 1.5 = $27.00 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Utah Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard FLSA time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "These are gross amounts before taxes. At $25.00 an hour, 45 hours pays $1,187.50 (40 × $25.00 = $1,000.00 regular + 5 × $37.50 = $187.50 overtime).",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Utah has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Expecting double time for long shifts",
      detail: "Utah has no double-time rule. Even a very long shift pays the standard 1.5 times overtime rate, and only for hours past 40 in the week.",
    },
    {
      mistake: "Assuming salaried means exempt",
      detail: "Being paid a fixed salary does not automatically exempt you from overtime. You must also satisfy the FLSA duties test and earn at least the federal threshold of $684 a week.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Utah?",
      a: "Utah follows the federal Fair Labor Standards Act. Non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek. For example, 45 hours at $18.00 an hour pays $855.00.",
    },
    {
      q: "Is there daily overtime in Utah?",
      a: "No. Utah has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Utah in 2026?",
      a: "Utah's minimum wage is $7.25 an hour, the same as the federal rate, with a tipped rate of $2.13 an hour. No Utah city or county sets a higher local minimum wage.",
    },
    {
      q: "Do salaried employees get overtime in Utah?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "Is overtime taxed at a higher rate in Utah?",
      a: "No. Overtime is taxed as ordinary income, the same as regular pay. This calculator shows gross pay before federal tax, Utah state tax, and FICA withholding.",
    },
    {
      q: "Does Utah require overtime on weekends or holidays?",
      a: "Not under federal law. Weekend or holiday hours earn a premium only if your employer policy says so, or if those hours push your week past 40.",
    },
    {
      q: "What if I work two jobs at different rates in Utah?",
      a: "Use the weighted overtime calculator. The FLSA requires a blended regular rate when you earn two rates in one week.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
    "georgia-overtime-calculator",
    "arizona-overtime-calculator",
    "iowa-overtime-calculator",
  ],
};
