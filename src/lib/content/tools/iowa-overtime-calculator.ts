import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const iowaOvertimeCalculator: Tool = {
  type: "tool",
  slug: "iowa-overtime-calculator",
  path: "/tools/iowa-overtime-calculator",
  title: "Iowa Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Iowa overtime calculator. Iowa follows federal FLSA rules: 1.5 times your rate after 40 hours in a week, no daily overtime. Calculate regular, overtime, and total pay.",
  category: "time",
  subcategory: "Iowa • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["iowa overtime calculator", "iowa overtime law", "overtime pay iowa", "iowa 40 hour overtime", "iowa time and a half"],
  aliases: ["iowa overtime pay calculator", "ia overtime calculator", "iowa weekly overtime"],
  tags: ["overtime", "iowa", "flsa", "time-and-a-half"],
  concepts: ["iowa-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "IOWA • FLSA • WEEKLY OVERTIME",
    titleMain: "Iowa Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Iowa overtime calculator for non-exempt workers. Iowa has no state overtime law of its own. Overtime follows the federal Fair Labor Standards Act: 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime.",
  },
  intro:
    "Iowa has no state overtime law, meaning overtime pay in Iowa is governed entirely by the federal Fair Labor Standards Act (FLSA). Under federal law, non-exempt hourly and salaried employees are entitled to 1.5 times their regular hourly rate for all hours worked beyond 40 in a fixed, recurring 7-day workweek. Iowa has no daily overtime rules, no double time, no mandatory weekend or holiday premiums, and no seventh-consecutive-day rule. Working a 12-hour shift in Iowa does not generate overtime unless your total hours across the entire week exceed 40. Iowa's minimum wage has been $7.25 per hour since January 1, 2008 under Iowa Code section 91D.1, with a tipped rate of $4.35 per hour, and Iowa law pre-empts local minimum-wage ordinances, so no Iowa city sets a higher rate. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year).",
  howToUseHeading: "How to Use the Iowa Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $22.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Iowa uses the federal 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "iowa-overtime-formula",
      label: "How Iowa Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 44 hours at $16.00 an hour (Des Moines healthcare aide) = (40 × $16.00 = $640.00) + (4 × $24.00 = $96.00) = $736.00 total gross pay.",
    },
    {
      label: "How Iowa Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $16.00 × 1.5 = $24.00 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Iowa Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard FLSA time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "These are gross amounts before taxes. At $25.00 an hour, 45 hours pays $1,187.50 (40 × $25.00 = $1,000.00 regular + 5 × $37.50 = $187.50 overtime).",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Iowa has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Expecting a higher minimum wage in an Iowa city",
      detail: "Iowa law pre-empts local minimum-wage ordinances, so no Iowa city can set a rate above the state's $7.25 per hour. Using a higher assumed city rate overstates regular and overtime pay.",
    },
    {
      mistake: "Assuming salaried means exempt",
      detail: "Being paid a fixed salary does not automatically exempt you from overtime. You must also satisfy the FLSA duties test and earn at least the federal threshold of $684 a week.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Iowa?",
      a: "Iowa follows the federal Fair Labor Standards Act. Non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek. For example, 44 hours at $16.00 an hour pays $736.00.",
    },
    {
      q: "Is there daily overtime in Iowa?",
      a: "No. Iowa has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Iowa in 2026?",
      a: "Iowa's minimum wage is $7.25 an hour, unchanged since January 1, 2008 under Iowa Code section 91D.1, with a tipped rate of $4.35 an hour. Iowa law pre-empts local minimum-wage ordinances, so no Iowa city sets a higher rate.",
    },
    {
      q: "Do salaried employees get overtime in Iowa?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "Is overtime taxed at a higher rate in Iowa?",
      a: "No. Overtime is taxed as ordinary income, the same as regular pay. This calculator shows gross pay before federal tax, Iowa state tax, and FICA withholding.",
    },
    {
      q: "Does Iowa require overtime on weekends or holidays?",
      a: "Not under federal law. Weekend or holiday hours earn a premium only if your employer policy says so, or if those hours push your week past 40.",
    },
    {
      q: "What if I work two jobs at different rates in Iowa?",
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
    "utah-overtime-calculator",
    "nebraska-overtime-calculator",
  ],
};
