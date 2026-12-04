import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const indianaOvertimeCalculator: Tool = {
  type: "tool",
  slug: "indiana-overtime-calculator",
  path: "/tools/indiana-overtime-calculator",
  title: "Indiana Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Indiana overtime calculator. Indiana law requires 1.5 times your rate after 40 hours in a week, matching the federal FLSA rule. Calculate your pay.",
  category: "time",
  subcategory: "Indiana • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["indiana overtime calculator", "indiana overtime law", "overtime pay indiana", "indiana 40 hour overtime", "indiana time and a half"],
  aliases: ["indiana overtime pay calculator", "in overtime calculator", "indiana weekly overtime"],
  tags: ["overtime", "indiana", "flsa", "time-and-a-half"],
  concepts: ["indiana-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "INDIANA • FLSA • WEEKLY OVERTIME",
    titleMain: "Indiana Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Indiana overtime calculator for non-exempt workers. Indiana requires 1.5 times your regular rate for hours over 40 in a workweek, matching the federal Fair Labor Standards Act, with no daily overtime.",
  },
  intro:
    "Under the Indiana Minimum Wage Law, employers with 2 or more employees who are not covered by the federal Fair Labor Standards Act (FLSA) must pay 1.5 times the regular rate for hours worked beyond 40 in a workweek. Employers covered by the FLSA follow the same 40-hour federal rule, so in practice Indiana overtime is 1.5 times the regular rate after 40 hours in a week either way. Indiana has no daily overtime rules, no double time, and no mandatory weekend or holiday premiums. Working a 12-hour shift in Indiana does not generate overtime unless your total hours across the entire week exceed 40. Indiana's minimum wage is $7.25 per hour in 2026, unchanged since July 24, 2009, and it is not indexed to inflation. The tipped minimum wage is $2.13 per hour. State law pre-empts local minimum-wage ordinances, so no Indiana city or county sets a higher rate. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year).",
  howToUseHeading: "How to Use the Indiana Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $22.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Indiana uses the 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "indiana-overtime-formula",
      label: "How Indiana Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 50 hours at $27.50 an hour = (40 × $27.50 = $1,100.00) + (10 × $41.25 = $412.50) = $1,512.50 total gross pay.",
    },
    {
      label: "How Indiana Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $27.50 × 1.5 = $41.25 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Indiana Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "These are gross amounts before taxes. At $27.50 an hour, 50 hours pays $1,512.50 (40 × $27.50 = $1,100.00 regular + 10 × $41.25 = $412.50 overtime).",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Indiana has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Expecting a higher local minimum wage in an Indiana city",
      detail: "State law pre-empts local minimum-wage ordinances in Indiana, so no city or county can set a rate above the state $7.25 an hour.",
    },
    {
      mistake: "Assuming salaried means exempt",
      detail: "Being paid a fixed salary does not automatically exempt you from overtime. You must also satisfy the FLSA duties test and earn at least the federal threshold of $684 a week.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Indiana?",
      a: "Indiana requires 1.5 times the regular rate for hours over 40 in a workweek, the same as the federal FLSA rule. For example, 50 hours at $27.50 an hour pays $1,512.50.",
    },
    {
      q: "Is there daily overtime in Indiana?",
      a: "No. Indiana has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Indiana in 2026?",
      a: "Indiana's minimum wage is $7.25 an hour in 2026, unchanged since July 24, 2009. It is not indexed to inflation. The tipped minimum wage is $2.13 an hour.",
    },
    {
      q: "Do salaried employees get overtime in Indiana?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "Is overtime taxed at a higher rate in Indiana?",
      a: "No. Overtime is taxed as ordinary income, the same as regular pay. This calculator shows gross pay before federal tax, Indiana state tax, and FICA withholding.",
    },
    {
      q: "Does Indiana require overtime on weekends or holidays?",
      a: "Not under state or federal law. Weekend or holiday hours earn a premium only if your employer policy says so, or if those hours push your week past 40.",
    },
    {
      q: "What if I work two jobs at different rates in Indiana?",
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
    "wisconsin-overtime-calculator",
  ],
};
