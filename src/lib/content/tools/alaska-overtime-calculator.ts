import { Tool } from "../types";
import { dailyPlusWeeklyOvertime } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const EXAMPLE_PATTERNS: { label: string; days: number[] }[] = [
  { label: "5 × 8 (40 hrs)", days: [8, 8, 8, 8, 8, 0, 0] },
  { label: "4 × 10 (40 hrs)", days: [10, 10, 10, 10, 0, 0, 0] },
  { label: "5 × 10 (50 hrs)", days: [10, 10, 10, 10, 10, 0, 0] },
  { label: "6 × 10 (60 hrs)", days: [10, 10, 10, 10, 10, 10, 0] },
];
const exampleRows = EXAMPLE_PATTERNS.map(({ label, days }) => {
  const r = dailyPlusWeeklyOvertime(days, RATE, 8);
  return [label, num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const alaskaOvertimeCalculator: Tool = {
  type: "tool",
  slug: "alaska-overtime-calculator",
  path: "/tools/alaska-overtime-calculator",
  title: "Alaska Overtime Calculator 2026 — Daily OT After 8 Hours",
  description:
    "Free Alaska overtime calculator: 1.5x after 8 hours a day and after 40 a week, no double-counting, $14.00 minimum wage, no tip credit.",
  category: "time",
  subcategory: "Alaska • AS 23.10.060 • Daily Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["alaska overtime calculator", "alaska overtime law", "alaska daily overtime", "alaska minimum wage 2026", "overtime pay alaska"],
  aliases: ["alaska overtime pay calculator", "ak overtime calculator", "alaska 8 hour overtime"],
  tags: ["overtime", "alaska", "daily-overtime", "minimum-wage"],
  concepts: ["alaska-overtime", "daily-overtime", "weekly-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "ALASKA • AS 23.10.060 • DAILY OVERTIME",
    titleMain: "Alaska Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Alaska overtime calculator for non-exempt workers. Alaska pays 1.5 times your rate after 8 hours in a day and after 40 in a week — so four 10-hour days still earn 8 hours of overtime.",
  },
  intro:
    "Alaska is a daily-overtime state under AS 23.10.060: non-exempt employees earn 1.5 times their regular rate for hours over 8 in a workday and over 40 in a workweek, for employers with four or more employees. Daily and weekly overtime are not double-counted — you are paid the greater of the two calculations, and an hour already paid as daily overtime does not count again toward the weekly 40. Alaska has no double time and no seventh-day rule. Alaska's minimum wage is $14.00 an hour from July 1, 2026, rising to $15.00 an hour on July 1, 2027. There is no tip credit in Alaska, so tipped workers also earn $14.00 an hour. The exempt salaried floor is $1,120 a week — twice the minimum wage times 40 hours. The daily rule is worth real money: four 10-hour days at $15.00 an hour pay $660.00 in Alaska — $60.00 more than the $600.00 the federal weekly rule alone would pay, because 40 hours in a week still earns 8 hours of daily overtime.",
  howToUseHeading: "How to Use the Alaska Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your regular hourly wage before overtime (e.g., $20.00)." },
    { step: "2. Enter hours for each day", detail: "Fill in the hours you worked Monday through Sunday. Leave days off at 0." },
    { step: "3. Use a preset to see the daily rule", detail: "Try 4 × 10: four 10-hour days total 40 hours, but Alaska still pays 8 hours of overtime." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review regular pay, overtime at time and a half, and total gross pay. Daily and weekly overtime are shown separately and never double-counted." },
  ],
  formulas: [
    {
      id: "alaska-overtime-formula",
      label: "How Alaska Overtime Works",
      title: "Daily + weekly overtime",
      expression: "Overtime = hours over 8 in a day + straight-time hours over 40 in the week, at 1.5×. Hours already paid as daily overtime do not count again toward the weekly 40.",
      example: "Example: four 10-hour days at $15.00 an hour = 32 regular hours ($480.00) + 8 overtime hours ($180.00) = $660.00 total gross pay.",
    },
    {
      label: "How Alaska Overtime Works",
      title: "Exempt salary floor",
      expression: "Exempt floor = 2 × $14.00 × 40 hours = $1,120.00 per week",
      example: "Example: a salaried employee must earn at least $1,120.00 a week to be exempt in Alaska in 2026 — twice the $14.00 minimum wage times 40 hours.",
    },
  ],
  workedExamples: {
    heading: "Alaska Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with time-and-a-half overtime after 8 hours a day and 40 hours a week.",
    columns: ["Schedule", "Regular hrs", "Overtime hrs", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "Four 10-hour days at $15.00 an hour pay $660.00 in Alaska versus $600.00 under the federal weekly rule alone — $60.00 more from the daily rule, even though the week totals only 40 hours.",
  },
  commonMistakes: [
    {
      mistake: "Using the federal weekly rule only",
      detail: "Alaska also pays overtime after 8 hours in a day. Four 10-hour days total 40 hours but still earn 8 hours of overtime in Alaska — $0 extra under the federal rule alone.",
    },
    {
      mistake: "Double-counting daily and weekly overtime",
      detail: "An hour over 8 in a day that is already paid as daily overtime does not count again toward the weekly 40. Alaska pays the greater of the two calculations, never both for the same hour.",
    },
    {
      mistake: "Using an old minimum wage",
      detail: "Alaska's minimum wage is $14.00 an hour from July 1, 2026. Older figures such as $11.91 or $13.00 no longer apply, and the exempt floor is $1,120 a week, not the federal $684.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Alaska?",
      a: "Non-exempt employees earn 1.5 times their regular rate for hours over 8 in a workday and over 40 in a workweek under AS 23.10.060. For example, four 10-hour days at $15.00 an hour pay $660.00.",
    },
    {
      q: "Is there daily overtime in Alaska?",
      a: "Yes. Alaska is a daily-overtime state: hours over 8 in a day are overtime, as well as hours over 40 in a week.",
    },
    {
      q: "Can daily and weekly overtime stack in Alaska?",
      a: "No. Daily and weekly overtime are not double-counted — you are paid the greater of the two calculations, and an hour already paid as daily overtime does not count again toward the weekly 40.",
    },
    {
      q: "What is the minimum wage in Alaska in 2026?",
      a: "Alaska's minimum wage is $14.00 an hour from July 1, 2026. It is scheduled to rise to $15.00 an hour on July 1, 2027.",
    },
    {
      q: "Do tipped workers earn less in Alaska?",
      a: "No. Alaska has no tip credit, so tipped workers also earn the full $14.00-an-hour minimum wage.",
    },
    {
      q: "What is the exempt salary floor in Alaska?",
      a: "The exempt salaried floor is $1,120 a week in 2026 — twice the $14.00 minimum wage times 40 hours.",
    },
    {
      q: "Does Alaska have double time or a seventh-day rule?",
      a: "No. Alaska has no double-time rule and no seventh-day rule. The maximum overtime premium is 1.5 times the regular rate.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
    "kentucky-overtime-calculator",
    "oregon-overtime-calculator",
    "nevada-overtime-calculator",
  ],
};
