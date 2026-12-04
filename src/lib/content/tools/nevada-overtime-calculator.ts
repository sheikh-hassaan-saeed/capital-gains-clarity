import { Tool } from "../types";
import { dailyPlusWeeklyOvertime, overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const BELOW_LINE_PATTERNS: { label: string; days: number[]; rate: number }[] = [
  { label: "4 × 10 (40 hrs)", days: [10, 10, 10, 10, 0, 0, 0], rate: 16.5 },
  { label: "5 × 9 (45 hrs)", days: [9, 9, 9, 9, 9, 0, 0], rate: 16.5 },
  { label: "6 × 8 (48 hrs)", days: [8, 8, 8, 8, 8, 8, 0], rate: 16.5 },
];
const exampleRows = BELOW_LINE_PATTERNS.map(({ label, days, rate }) => {
  const r = dailyPlusWeeklyOvertime(days, rate, 8);
  return [label, usd(rate), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});
const aboveLine = overtimeAtRate(25, 45);
exampleRows.push([
  "5 × 9 (45 hrs)",
  usd(25),
  num(aboveLine.regularHours),
  num(aboveLine.overtimeHours),
  usd(aboveLine.regularPay),
  usd(aboveLine.overtimePay),
  usd(aboveLine.totalPay),
]);

export const nevadaOvertimeCalculator: Tool = {
  type: "tool",
  slug: "nevada-overtime-calculator",
  path: "/tools/nevada-overtime-calculator",
  title: "Nevada Overtime Calculator 2026 — Daily OT Under $18/hr",
  description:
    "Free Nevada overtime calculator. Earn under $18 an hour and you get 1.5x after 8 hours a day as well as after 40 a week; at $18 or more, weekly overtime only.",
  category: "time",
  subcategory: "Nevada • NRS 608.018 • Wage-Conditional Daily OT",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["nevada overtime calculator", "nevada overtime law", "nevada daily overtime", "nrs 608.018 overtime", "nevada 4x10 overtime"],
  aliases: ["nevada overtime pay calculator", "nv overtime calculator", "nevada 8 hour overtime"],
  tags: ["overtime", "nevada", "daily-overtime", "4x10"],
  concepts: ["nevada-overtime", "daily-overtime", "weekly-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "NEVADA • NRS 608.018 • DAILY OT UNDER $18/HR",
    titleMain: "Nevada Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Nevada overtime calculator for non-exempt workers. Nevada's rule depends on your wage: under $18.00 an hour you earn 1.5x after 8 hours in a day as well as after 40 in a week; at $18.00 or more, weekly overtime only.",
  },
  intro:
    "Nevada overtime is set by NRS 608.018, and it is genuinely different from the federal rule because it depends on what you earn. Nevada's minimum wage is $12.00 an hour in 2026. Workers earning less than 1.5 times the state minimum wage — less than $18.00 an hour — earn 1.5 times their rate after 8 hours in a 24-hour workday (the workday starts when you clock in, under NRS 608.0126) as well as after 40 hours in a week. Workers earning $18.00 an hour or more earn weekly overtime only. Daily and weekly overtime never stack for the same hours, and a mutually agreed 4×10 schedule is exempt from the daily rule. Nevada has no double time. The daily rule is worth real money: four 10-hour days at $16.50 an hour pay $726.00 in Nevada — $66.00 more than the $660.00 the federal weekly rule alone would pay.",
  howToUseHeading: "How to Use the Nevada Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate first", detail: "Your rate decides which rule applies: under $18.00 an hour gets daily overtime, $18.00 or more gets weekly overtime only." },
    { step: "2. Enter hours for each day", detail: "Fill in the hours you worked Monday through Sunday. The workday starts when you clock in." },
    { step: "3. Tick the 4×10 box if it applies", detail: "If you work a mutually agreed four 10-hour-day schedule, tick the box — the daily rule does not apply to 4×10 schedules." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review regular pay, overtime at time and a half, and total gross pay. Daily and weekly overtime are never counted twice for the same hours." },
  ],
  formulas: [
    {
      id: "nevada-overtime-formula",
      label: "How Nevada Overtime Works",
      title: "Daily + weekly overtime (under $18.00/hr)",
      expression: "Overtime = hours over 8 in a day + straight-time hours over 40 in the week, at 1.5×. Hours already paid as daily overtime do not count again toward the weekly 40.",
      example: "Example: four 10-hour days at $16.50 an hour = 32 regular hours ($528.00) + 8 overtime hours ($198.00) = $726.00 total gross pay.",
    },
    {
      label: "How Nevada Overtime Works",
      title: "Weekly overtime only ($18.00/hr or more)",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: five 9-hour days at $25.00 an hour = (40 × $25.00 = $1,000.00) + (5 × $37.50 = $187.50) = $1,187.50 total gross pay.",
    },
  ],
  workedExamples: {
    heading: "Nevada Overtime Pay Examples",
    intro: "Sample gross pay amounts showing how Nevada's $18.00-an-hour line changes the result. Below the line, daily overtime applies; at or above it, weekly overtime only.",
    columns: ["Schedule", "Rate", "Regular hrs", "Overtime hrs", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "Four 10-hour days at $16.50 an hour pay $726.00 in Nevada versus $660.00 under the federal weekly rule alone — a $66.00 difference from the daily rule. A mutually agreed 4×10 schedule is exempt from the daily rule, so the same four days on a 4×10 agreement pay $660.00.",
  },
  commonMistakes: [
    {
      mistake: "Applying the daily rule at $18 an hour or more",
      detail: "The daily overtime rule only applies below $18.00 an hour (1.5 times the $12.00 minimum wage). At $18.00 or more, only hours over 40 in the week are overtime.",
    },
    {
      mistake: "Stacking daily and weekly overtime",
      detail: "Daily and weekly overtime never stack for the same hours. An hour over 8 in a day that is already paid as daily overtime does not count again toward the weekly 40.",
    },
    {
      mistake: "Forgetting the 4×10 exception",
      detail: "A mutually agreed schedule of four 10-hour days is exempt from Nevada's daily overtime rule. Four 10-hour days on a 4×10 agreement pay no daily overtime.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Nevada?",
      a: "It depends on your wage. Under $18.00 an hour, you earn 1.5 times your rate after 8 hours in a day and after 40 hours in a week. At $18.00 or more, only hours over 40 in the week are overtime.",
    },
    {
      q: "What is the $18-an-hour line in Nevada?",
      a: "Nevada's daily overtime rule applies to workers earning less than 1.5 times the state minimum wage. The minimum wage is $12.00 an hour in 2026, so the line is $18.00 an hour.",
    },
    {
      q: "When does a Nevada workday start?",
      a: "Under NRS 608.0126, the 24-hour workday starts when you clock in. Overtime is measured from that start time, not from midnight.",
    },
    {
      q: "Does a 4×10 schedule earn daily overtime in Nevada?",
      a: "No. A mutually agreed schedule of four 10-hour days is exempt from the daily overtime rule, so those 10-hour days earn no daily premium.",
    },
    {
      q: "Can daily and weekly overtime stack in Nevada?",
      a: "No. Daily and weekly overtime never stack for the same hours — an hour already paid as daily overtime does not count again toward the weekly 40.",
    },
    {
      q: "What is the minimum wage in Nevada in 2026?",
      a: "Nevada's minimum wage is $12.00 an hour in 2026.",
    },
    {
      q: "Does Nevada have double time?",
      a: "No. Nevada has no double-time rule. The maximum overtime premium is 1.5 times the regular rate.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
    "kentucky-overtime-calculator",
    "washington-overtime-calculator",
    "alaska-overtime-calculator",
  ],
};
