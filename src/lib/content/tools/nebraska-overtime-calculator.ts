import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const nebraskaOvertimeCalculator: Tool = {
  type: "tool",
  slug: "nebraska-overtime-calculator",
  path: "/tools/nebraska-overtime-calculator",
  title: "Nebraska Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Nebraska overtime calculator. Nebraska follows federal FLSA rules: 1.5 times your rate after 40 hours in a week, no daily overtime. Calculate regular, overtime, and total pay.",
  category: "time",
  subcategory: "Nebraska • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["nebraska overtime calculator", "nebraska overtime law", "overtime pay nebraska", "nebraska 40 hour overtime", "nebraska time and a half"],
  aliases: ["nebraska overtime pay calculator", "ne overtime calculator", "nebraska weekly overtime"],
  tags: ["overtime", "nebraska", "flsa", "time-and-a-half"],
  concepts: ["nebraska-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "NEBRASKA • FLSA • WEEKLY OVERTIME",
    titleMain: "Nebraska Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Nebraska overtime calculator for non-exempt workers. Nebraska has no separate overtime law for private employers. Overtime follows the federal Fair Labor Standards Act: 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime.",
  },
  intro:
    "Nebraska has no separate overtime law for private employers, meaning overtime pay in Nebraska is governed entirely by the federal Fair Labor Standards Act (FLSA). Under federal law, non-exempt hourly and salaried employees are entitled to 1.5 times their regular hourly rate for all hours worked beyond 40 in a fixed, recurring 7-day workweek. Nebraska has no daily overtime rules, no double time, no mandatory weekend or holiday premiums, and no seventh-consecutive-day rule. Working a 12-hour shift in Nebraska does not generate overtime unless your total hours across the entire week exceed 40. Nebraska's minimum wage is $15.00 per hour from January 1, 2026 under voter-approved Initiative 436, with a tipped rate of $2.13 per hour, and it rises to $15.26 per hour on January 1, 2027 as the rate is indexed to the Consumer Price Index. No Nebraska city sets a local rate above the state rate. The Nebraska Wage and Hour Act covers employers with four or more employees for minimum wage purposes, but overtime itself comes from the FLSA. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year).",
  howToUseHeading: "How to Use the Nebraska Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $22.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Nebraska uses the federal 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "nebraska-overtime-formula",
      label: "How Nebraska Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 45 hours at $17.00 an hour = (40 × $17.00 = $680.00) + (5 × $25.50 = $127.50) = $807.50 total gross pay.",
    },
    {
      label: "How Nebraska Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $17.00 × 1.5 = $25.50 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Nebraska Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard FLSA time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "These are gross amounts before taxes. At $25.00 an hour, 45 hours pays $1,187.50 (40 × $25.00 = $1,000.00 regular + 5 × $37.50 = $187.50 overtime).",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Nebraska has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Using the 2027 rate of $15.26 for 2026 pay",
      detail: "Nebraska's minimum wage is $15.00 per hour in 2026 under Initiative 436. The $15.26 rate does not take effect until January 1, 2027, so using it now overstates 2026 pay.",
    },
    {
      mistake: "Assuming salaried means exempt",
      detail: "Being paid a fixed salary does not automatically exempt you from overtime. You must also satisfy the FLSA duties test and earn at least the federal threshold of $684 a week.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Nebraska?",
      a: "Nebraska follows the federal Fair Labor Standards Act. Non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek. For example, 45 hours at $17.00 an hour pays $807.50.",
    },
    {
      q: "Is there daily overtime in Nebraska?",
      a: "No. Nebraska has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Nebraska in 2026?",
      a: "Nebraska's minimum wage is $15.00 an hour from January 1, 2026 under Initiative 436, with a tipped rate of $2.13 an hour. It rises to $15.26 an hour on January 1, 2027 as the rate is indexed to the Consumer Price Index.",
    },
    {
      q: "Do salaried employees get overtime in Nebraska?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "Is overtime taxed at a higher rate in Nebraska?",
      a: "No. Overtime is taxed as ordinary income, the same as regular pay. This calculator shows gross pay before federal tax, Nebraska state tax, and FICA withholding.",
    },
    {
      q: "Does Nebraska require overtime on weekends or holidays?",
      a: "Not under federal law. Weekend or holiday hours earn a premium only if your employer policy says so, or if those hours push your week past 40.",
    },
    {
      q: "What if I work two jobs at different rates in Nebraska?",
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
    "iowa-overtime-calculator",
    "georgia-overtime-calculator",
  ],
};
