import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const southCarolinaOvertimeCalculator: Tool = {
  type: "tool",
  slug: "south-carolina-overtime-calculator",
  path: "/tools/south-carolina-overtime-calculator",
  title: "South Carolina Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free South Carolina overtime calculator. South Carolina has no state overtime law, so FLSA rules apply: 1.5 times your rate after 40 hours in a week. Calculate your pay.",
  category: "time",
  subcategory: "South Carolina • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["south carolina overtime calculator", "south carolina overtime law", "overtime pay south carolina", "south carolina 40 hour overtime", "south carolina time and a half"],
  aliases: ["south carolina overtime pay calculator", "sc overtime calculator", "south carolina weekly overtime"],
  tags: ["overtime", "south-carolina", "flsa", "time-and-a-half"],
  concepts: ["south-carolina-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "SOUTH CAROLINA • FLSA • WEEKLY OVERTIME",
    titleMain: "South Carolina Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 South Carolina overtime calculator for non-exempt workers. South Carolina has no state overtime law of its own. Overtime follows the federal Fair Labor Standards Act: 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime.",
  },
  intro:
    "South Carolina has no state minimum-wage law and no state overtime law, meaning overtime pay in South Carolina is governed entirely by the federal Fair Labor Standards Act (FLSA). Under federal law, non-exempt hourly and salaried employees are entitled to 1.5 times their regular hourly rate for all hours worked beyond 40 in a fixed, recurring 7-day workweek. South Carolina has no daily overtime rules, no double time, no mandatory weekend or holiday premiums, and no seventh-consecutive-day rule. Working a 12-hour shift in South Carolina does not generate overtime unless your total hours across the entire week exceed 40. The federal minimum wage of $7.25 per hour applies in South Carolina in 2026, and the tipped minimum wage is $2.13 per hour. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year). South Carolina's Payment of Wages Act does not set a wage floor or an overtime rule; it only requires employers to give written notice of the pay rate and payday.",
  howToUseHeading: "How to Use the South Carolina Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $22.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "South Carolina uses the federal 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "south-carolina-overtime-formula",
      label: "How South Carolina Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 46 hours at $13.00 an hour (Charleston hospitality) = (40 × $13.00 = $520.00) + (6 × $19.50 = $117.00) = $637.00 total gross pay.",
    },
    {
      label: "How South Carolina Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $13.00 × 1.5 = $19.50 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "South Carolina Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard FLSA time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "These are gross amounts before taxes. At $13.00 an hour, 46 hours pays $637.00 (40 × $13.00 = $520.00 regular + 6 × $19.50 = $117.00 overtime).",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "South Carolina has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Assuming South Carolina has its own overtime or minimum-wage law",
      detail: "South Carolina has neither. Overtime and the $7.25 minimum wage come from the federal FLSA, so there is no higher state rate to apply.",
    },
    {
      mistake: "Assuming salaried means exempt",
      detail: "Being paid a fixed salary does not automatically exempt you from overtime. You must also satisfy the FLSA duties test and earn at least the federal threshold of $684 a week.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in South Carolina?",
      a: "South Carolina follows the federal Fair Labor Standards Act. Non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek. For example, 46 hours at $13.00 an hour pays $637.00.",
    },
    {
      q: "Is there daily overtime in South Carolina?",
      a: "No. South Carolina has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in South Carolina in 2026?",
      a: "South Carolina has no state minimum-wage law, so the federal minimum wage of $7.25 an hour applies in 2026. The tipped minimum wage is $2.13 an hour.",
    },
    {
      q: "Do salaried employees get overtime in South Carolina?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "Is overtime taxed at a higher rate in South Carolina?",
      a: "No. Overtime is taxed as ordinary income, the same as regular pay. This calculator shows gross pay before federal tax, South Carolina state tax, and FICA withholding.",
    },
    {
      q: "Does South Carolina require overtime on weekends or holidays?",
      a: "Not under federal law. Weekend or holiday hours earn a premium only if your employer policy says so, or if those hours push your week past 40.",
    },
    {
      q: "What if I work two jobs at different rates in South Carolina?",
      a: "Use the weighted overtime calculator. The FLSA requires a blended regular rate when you earn two rates in one week.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
    "tennessee-overtime-calculator",
    "indiana-overtime-calculator",
    "wisconsin-overtime-calculator",
  ],
};
