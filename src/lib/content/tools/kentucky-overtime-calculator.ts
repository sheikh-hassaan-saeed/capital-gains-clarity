import { Tool } from "../types";
import { kentuckyOvertime } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const EXAMPLE_PATTERNS: { label: string; days: number[]; rate: number }[] = [
  { label: "5 × 8 (40 hrs)", days: [8, 8, 8, 8, 8, 0, 0], rate: 20 },
  { label: "6 × 8 (48 hrs)", days: [8, 8, 8, 8, 8, 8, 0], rate: 20 },
  { label: "7 × 8 (56 hrs)", days: [8, 8, 8, 8, 8, 8, 8], rate: 20 },
  { label: "7 × 6 (42 hrs) at $7.25/hr", days: [6, 6, 6, 6, 6, 6, 6], rate: 7.25 },
];
const exampleRows = EXAMPLE_PATTERNS.map(({ label, days, rate }) => {
  const r = kentuckyOvertime(days, rate);
  return [label, num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const kentuckyOvertimeCalculator: Tool = {
  type: "tool",
  slug: "kentucky-overtime-calculator",
  path: "/tools/kentucky-overtime-calculator",
  title: "Kentucky Overtime Calculator 2026 — Seventh-Day Rule & 1.5x Pay",
  description:
    "Free Kentucky overtime calculator: 1.5x after 40 hours a week, plus the seventh-day rule — work all 7 days and Sunday pays time and a half, credited once.",
  category: "time",
  subcategory: "Kentucky • KRS 337.285 • Seventh-Day Rule",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["kentucky overtime calculator", "kentucky overtime law", "kentucky seventh day rule", "krs 337.285 overtime", "overtime pay kentucky"],
  aliases: ["kentucky overtime pay calculator", "ky overtime calculator", "kentucky seventh day overtime"],
  tags: ["overtime", "kentucky", "seventh-day", "time-and-a-half"],
  concepts: ["kentucky-overtime", "seventh-day-rule", "weekly-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "KENTUCKY • KRS 337.285 • SEVENTH-DAY RULE",
    titleMain: "Kentucky Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Kentucky overtime calculator for non-exempt workers. Kentucky pays 1.5 times your rate after 40 hours in a week — and if you work all seven days, every hour on the seventh day is overtime too, credited against your weekly overtime so no hour is ever counted twice.",
  },
  intro:
    "Kentucky overtime is set by KRS 337.285: non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek, with no daily overtime and no double time. Kentucky adds a rule most states do not have — the seventh-day rule in KRS 337.050. If you work all seven days in one workweek and the week totals more than 40 hours, every hour you work on the seventh day is paid at 1.5 times your rate. The seventh-day premium is credited against your weekly overtime, so an hour earns the premium once, never twice: a 56-hour week of seven 8-hour days pays 16 overtime hours, not 24. Kentucky's minimum wage is $7.25 an hour in 2026, matching the federal rate. Kentucky also requires a reasonable meal period between the third and fifth hour of work and a paid 10-minute rest break for every four hours worked. Note that retail store, restaurant, hotel, and motel employees are exempt from the state 40-hour rule under KRS 337.285(2), although federal FLSA overtime can still apply.",
  howToUseHeading: "How to Use the Kentucky Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your regular hourly wage before overtime (e.g., $20.00)." },
    { step: "2. Enter hours for each day", detail: "Fill in the hours you worked Monday through Sunday. Leave days off at 0." },
    { step: "3. Use a preset or check the seventh day", detail: "Try 7 × 8 to see the seventh-day rule in action: all seven days and more than 40 hours means Sunday is overtime." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review regular pay, overtime at time and a half, and total gross pay. Seventh-day hours are credited against weekly overtime, never added on top." },
  ],
  formulas: [
    {
      id: "kentucky-overtime-formula",
      label: "How Kentucky Overtime Works",
      title: "Weekly overtime + seventh-day rule",
      expression: "Overtime Hours = max(Hours over 40, hours on the seventh day) — if you worked all 7 days and the week is over 40 hours",
      example: "Example: 56 hours (7 × 8) at $20.00 an hour = (40 × $20.00 = $800.00) + (16 × $30.00 = $480.00) = $1,280.00 total gross pay.",
    },
    {
      label: "How Kentucky Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $20.00 × 1.5 = $30.00 per overtime hour. At Kentucky's $7.25 minimum wage, the overtime rate is $10.88 an hour.",
    },
  ],
  workedExamples: {
    heading: "Kentucky Overtime Pay Examples",
    intro: "Sample gross pay amounts showing how the seventh-day rule changes the result. Overtime hours are the greater of the weekly overtime and the seventh-day hours — never both added together.",
    columns: ["Schedule", "Regular hrs", "Overtime hrs", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "A 56-hour week of seven 8-hour days pays $1,280.00 — 16 overtime hours. Counting the 8 seventh-day hours on top of the 16 weekly overtime hours would give a wrong $1,360.00; Kentucky credits the seventh-day hours against weekly overtime instead.",
  },
  commonMistakes: [
    {
      mistake: "Double-counting the seventh day",
      detail: "The most common Kentucky error is adding seventh-day overtime on top of weekly overtime. A 7 × 8 week has 16 overtime hours, not 24. The seventh-day hours are credited against weekly overtime, so each hour earns the premium once.",
    },
    {
      mistake: "Assuming the seventh-day rule applies to any 7-day stretch",
      detail: "The rule only applies when you work all seven days of one workweek AND the week totals more than 40 hours. Seven days totalling 35 hours earns no seventh-day premium.",
    },
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Kentucky has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours and it is not the seventh consecutive day.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Kentucky?",
      a: "Non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek under KRS 337.285. For example, 56 hours (7 × 8) at $20.00 an hour pays $1,280.00.",
    },
    {
      q: "What is Kentucky's seventh-day rule?",
      a: "Under KRS 337.050, if you work all seven days in one workweek and the week totals more than 40 hours, every hour on the seventh day is paid at 1.5 times your rate. Those hours are credited against your weekly overtime — an hour earns the premium once, never twice.",
    },
    {
      q: "Is there daily overtime in Kentucky?",
      a: "No. Kentucky has no daily overtime rule. A long single shift is not overtime unless the week passes 40 hours or it is the seventh consecutive day of a week over 40 hours.",
    },
    {
      q: "What is the minimum wage in Kentucky in 2026?",
      a: "Kentucky's minimum wage is $7.25 an hour in 2026, the same as the federal rate. The overtime rate at minimum wage is $10.88 an hour.",
    },
    {
      q: "Do retail and restaurant workers get overtime in Kentucky?",
      a: "Retail store, restaurant, hotel, and motel employees are exempt from Kentucky's state 40-hour rule under KRS 337.285(2). Federal FLSA overtime can still apply, so check your status under federal law.",
    },
    {
      q: "Does Kentucky require meal and rest breaks?",
      a: "Yes. Kentucky requires a reasonable meal period between the third and fifth hour of work and a paid 10-minute rest break for every four hours worked.",
    },
    {
      q: "What if I work two jobs at different rates in Kentucky?",
      a: "Use the weighted overtime calculator. The FLSA requires a blended regular rate when you earn two rates in one week.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
    "washington-overtime-calculator",
    "oregon-overtime-calculator",
    "nevada-overtime-calculator",
  ],
};
