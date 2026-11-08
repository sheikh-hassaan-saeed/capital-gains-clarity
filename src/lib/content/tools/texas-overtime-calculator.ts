import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const texasOvertimeCalculator: Tool = {
  type: "tool",
  slug: "texas-overtime-calculator",
  path: "/tools/texas-overtime-calculator",
  title: "Texas Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Texas overtime calculator. Texas follows federal FLSA rules: 1.5 times your rate after 40 hours in a week, no daily overtime. Calculate regular, overtime, and total pay.",
  category: "time",
  subcategory: "Texas • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-08",
  keywords: ["texas overtime calculator", "texas overtime law", "overtime pay texas", "texas 40 hour overtime", "texas time and a half"],
  aliases: ["texas overtime pay calculator", "tx overtime calculator", "texas weekly overtime"],
  tags: ["overtime", "texas", "flsa", "time-and-a-half"],
  concepts: ["texas-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "TEXAS • FLSA • WEEKLY OVERTIME",
    titleMain: "Texas Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Texas overtime calculator for non-exempt workers. Texas has no state overtime law of its own. Overtime follows the federal Fair Labor Standards Act: 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime.",
  },
  intro:
    "Texas has no separate state overtime statute, meaning overtime pay in Texas is governed entirely by the federal Fair Labor Standards Act (FLSA). Under federal law, non-exempt hourly and salaried employees are entitled to 1.5 times their regular hourly rate for all hours worked beyond 40 in a fixed, recurring 7-day workweek. Texas has no daily overtime rules, no mandatory weekend or holiday premiums, and no seventh-consecutive-day rule. Working a 12-hour or 14-hour shift in Texas does not generate overtime unless your total hours across the entire week exceed 40. Minimum wage in Texas remains aligned with the federal rate of $7.25 per hour in 2026, and the standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year).",
  howToUseHeading: "How to Use the Texas Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $22.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Texas uses the federal 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "texas-overtime-formula",
      label: "How Texas Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 46 hours at $22.00 an hour = (40 × $22.00 = $880.00) + (6 × $33.00 = $198.00) = $1,078.00 total gross pay.",
    },
    {
      label: "How Texas Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $22.00 × 1.5 = $33.00 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Texas Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard FLSA time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "Texas has no state income tax, so only federal income tax withholding and FICA (6.2% Social Security + 1.45% Medicare) apply to these gross earnings.",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Texas has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Using the lowest rate for overtime when you worked two rates",
      detail: "Under the FLSA, working multiple jobs or pay rates in one week requires a weighted blended rate, not just the rate in effect during the overtime hours.",
    },
    {
      mistake: "Assuming salaried means exempt",
      detail: "Being paid a fixed salary does not automatically exempt you from overtime. You must also satisfy the FLSA duties test and earn at least the federal threshold.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Texas?",
      a: "Texas follows the federal Fair Labor Standards Act. Non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek. For example, 46 hours at $22.00 an hour pays $1,078.00.",
    },
    {
      q: "Is there daily overtime in Texas?",
      a: "No. Texas has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Texas in 2026?",
      a: "Texas uses the federal minimum wage, $7.25 an hour in 2026. It does not set a higher state rate.",
    },
    {
      q: "Do salaried employees get overtime in Texas?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "Is overtime taxed at a higher rate in Texas?",
      a: "No. Overtime is taxed as ordinary income. Texas has no state income tax, so only federal tax and FICA apply.",
    },
    {
      q: "Does Texas require overtime on weekends or holidays?",
      a: "Not under federal law. Weekend or holiday hours earn a premium only if your employer policy says so, or if those hours push your week past 40.",
    },
    {
      q: "What if I work two jobs at different rates in Texas?",
      a: "Use the weighted overtime calculator. The FLSA requires a blended regular rate when you earn two rates in one week.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
    "california-overtime-calculator",
    "new-york-overtime-calculator",
    "florida-overtime-calculator",
  ],
};
