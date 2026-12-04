import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const wisconsinOvertimeCalculator: Tool = {
  type: "tool",
  slug: "wisconsin-overtime-calculator",
  path: "/tools/wisconsin-overtime-calculator",
  title: "Wisconsin Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Wisconsin overtime calculator. Wisconsin follows federal FLSA rules in practice: 1.5 times your rate after 40 hours in a week. Calculate your pay.",
  category: "time",
  subcategory: "Wisconsin • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["wisconsin overtime calculator", "wisconsin overtime law", "overtime pay wisconsin", "wisconsin 40 hour overtime", "wisconsin time and a half"],
  aliases: ["wisconsin overtime pay calculator", "wi overtime calculator", "wisconsin weekly overtime"],
  tags: ["overtime", "wisconsin", "flsa", "time-and-a-half"],
  concepts: ["wisconsin-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "WISCONSIN • FLSA • WEEKLY OVERTIME",
    titleMain: "Wisconsin Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Wisconsin overtime calculator for non-exempt workers. Wisconsin follows the federal Fair Labor Standards Act in practice: 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime.",
  },
  intro:
    "Wisconsin is FLSA-only in practice for overtime: non-exempt hourly and salaried employees are entitled to 1.5 times their regular hourly rate for all hours worked beyond 40 in a fixed, recurring 7-day workweek under the federal Fair Labor Standards Act (FLSA). Wisconsin has no daily overtime rules, no double time, no mandatory weekend or holiday premiums, and no seventh-consecutive-day rule. Working a 12-hour shift in Wisconsin does not generate overtime unless your total hours across the entire week exceed 40. Wisconsin's minimum wage is $7.25 per hour in 2026, the federal rate, unchanged since July 24, 2009. The tipped minimum wage is $2.33 per hour. There are no local minimum-wage ordinances in Wisconsin above the state and federal rate. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year).",
  howToUseHeading: "How to Use the Wisconsin Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $22.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Wisconsin uses the federal 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "wisconsin-overtime-formula",
      label: "How Wisconsin Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 45 hours at $20.00 an hour = (40 × $20.00 = $800.00) + (5 × $30.00 = $150.00) = $950.00 total gross pay.",
    },
    {
      label: "How Wisconsin Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $20.00 × 1.5 = $30.00 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Wisconsin Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard FLSA time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "These are gross amounts before taxes. At the Wisconsin minimum wage of $7.25 an hour, 50 hours pays $398.75 (40 × $7.25 = $290.00 regular + 10 × $10.875 = $108.75 overtime, at an overtime rate of $10.875 an hour).",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Wisconsin has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Using the wrong tipped minimum wage",
      detail: "Wisconsin's tipped minimum wage is $2.33 an hour, not the federal $2.13. Using the federal figure understates a tipped worker's regular and overtime pay.",
    },
    {
      mistake: "Assuming salaried means exempt",
      detail: "Being paid a fixed salary does not automatically exempt you from overtime. You must also satisfy the FLSA duties test and earn at least the federal threshold of $684 a week.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Wisconsin?",
      a: "Wisconsin follows the federal Fair Labor Standards Act. Non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek. For example, 45 hours at $20.00 an hour pays $950.00.",
    },
    {
      q: "Is there daily overtime in Wisconsin?",
      a: "No. Wisconsin has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Wisconsin in 2026?",
      a: "Wisconsin's minimum wage is $7.25 an hour in 2026, the federal rate, unchanged since July 24, 2009. The tipped minimum wage is $2.33 an hour.",
    },
    {
      q: "Do salaried employees get overtime in Wisconsin?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "Is overtime taxed at a higher rate in Wisconsin?",
      a: "No. Overtime is taxed as ordinary income, the same as regular pay. This calculator shows gross pay before federal tax, Wisconsin state tax, and FICA withholding.",
    },
    {
      q: "Does Wisconsin require overtime on weekends or holidays?",
      a: "Not under federal law. Weekend or holiday hours earn a premium only if your employer policy says so, or if those hours push your week past 40.",
    },
    {
      q: "What if I work two jobs at different rates in Wisconsin?",
      a: "Use the weighted overtime calculator. The FLSA requires a blended regular rate when you earn two rates in one week.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
    "south-carolina-overtime-calculator",
    "tennessee-overtime-calculator",
    "indiana-overtime-calculator",
  ],
};
