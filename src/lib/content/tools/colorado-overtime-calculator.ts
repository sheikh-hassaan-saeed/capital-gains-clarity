import { Tool } from "../types";
import { coloradoOvertime } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 25;
const SCENARIOS = [
  { label: "Three 14-hour days", hours: [14, 14, 14, 0, 0, 0, 0] },
  { label: "Two 16-hour days", hours: [16, 16, 0, 0, 0, 0, 0] },
  { label: "Five 9-hour days", hours: [9, 9, 9, 9, 9, 0, 0] },
];

const exampleRows = SCENARIOS.map((s) => {
  const r = coloradoOvertime(s.hours, RATE);
  return [s.label, num(r.totalHours), num(r.regularHours), num(r.overtimeHours), usd(r.totalPay)];
});

export const coloradoOvertimeCalculator: Tool = {
  type: "tool",
  slug: "colorado-overtime-calculator",
  path: "/tools/colorado-overtime-calculator",
  title: "Colorado Overtime Calculator 2026 — Daily 12 Hours, Weekly 40",
  description:
    "Free Colorado overtime calculator. COMPS Order: 1.5 times after 40 hours a week, 12 hours a day, or 12 consecutive hours, whichever pays more. No double time.",
  category: "time",
  subcategory: "COLORADO • COMPS ORDER • DAILY + WEEKLY",
  accentColor: "sky",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-08",
  keywords: ["colorado overtime calculator", "colorado overtime law", "comps order overtime", "colorado 12 hour overtime", "colorado daily overtime"],
  aliases: ["colorado overtime pay calculator", "co overtime calculator", "colorado comps calculator"],
  tags: ["overtime", "colorado", "comps-order", "daily-overtime"],
  concepts: ["colorado-overtime", "daily-overtime", "comps-order", "weekly-overtime"],
  searchIntent: ["transactional"],
  difficulty: "intermediate",
  hero: {
    badge: "COLORADO • COMPS ORDER • DAILY + WEEKLY",
    titleMain: "Colorado Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Colorado overtime calculator for non-exempt workers. Under the Colorado Overtime and Minimum Pay Standards (COMPS) Order, overtime is 1.5 times your rate after 40 hours in a week, 12 hours in a day, or 12 consecutive hours, whichever pays more. There is no double time.",
  },
  intro:
    "Colorado overtime rules are established under the Colorado Overtime and Minimum Pay Standards (COMPS) Order #40 (7 CCR 1103-1), administered by the Colorado Department of Labor and Employment (CDLE). Overtime in Colorado is 1.5 times an employee's regular rate of pay under three distinct triggers, whichever produces the greater overtime payment: (1) hours worked beyond 40 in a workweek, (2) hours worked beyond 12 in a single workday, or (3) hours worked beyond 12 consecutive hours regardless of the start and end time of the workday. Colorado law strictly forbids pyramiding — hours paid as daily overtime are not counted again toward weekly overtime. Unlike California, Colorado has no double-time rate and no seventh-consecutive-day rule. The Colorado statewide minimum wage in 2026 is $15.16 per hour (local municipalities such as Denver at $19.29, Edgewater at $18.17, and Boulder at $16.82 have higher rates).",
  howToUseHeading: "How to Use the Colorado Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your regular hourly pay before overtime (default: $25.00)." },
    { step: "2. Enter hours for each day", detail: "Enter hours worked Monday through Sunday. Use the schedule presets or enter exact daily hours." },
    { step: "3. Review daily and weekly overtime", detail: "The calculator checks both the 12-hour daily rule and the 40-hour weekly rule without double-counting hours." },
    { step: "4. Read your total pay", detail: "See regular pay, overtime pay at 1.5×, total gross earnings, and which rule governed." },
  ],
  formulas: [
    {
      id: "colorado-daily-rule",
      label: "How Colorado Overtime Works",
      title: "Daily rule (12 hours)",
      expression: "Daily Overtime = Sum of max(0, Daily Hours − 12) for each day",
      example: "Example: Three 14-hour days = 3 × 2 daily overtime hours = 6 overtime hours.",
    },
    {
      label: "How Colorado Overtime Works",
      title: "Weekly rule (40 hours)",
      expression: "Weekly Overtime = max(0, Sum of min(Daily Hours, 12) − 40)",
      example: "Example: Five 9-hour days = 45 total regular hours. Hours over 40 = 5 weekly overtime hours.",
    },
    {
      label: "How Colorado Overtime Works",
      title: "Total gross pay",
      expression: "Pay = Regular Hours × Rate + Overtime Hours × Rate × 1.5",
      example: "Example: 36 regular hours ($900.00) + 6 overtime hours ($225.00) at $25/hr = $1,125.00 total pay.",
    },
  ],
  workedExamples: {
    heading: "Colorado Overtime Schedule Examples ($25/hr)",
    intro: "Sample weekly schedules calculated at $25.00 an hour under Colorado COMPS Order rules.",
    columns: ["Schedule", "Total", "Regular", "Overtime", "Total pay at $25/hr"],
    rows: exampleRows,
    note: "This calculator models the 12-hour daily and 40-hour weekly rules. It does not model the 12-consecutive-hours rule, which needs clock-in times.",
  },
  commonMistakes: [
    {
      mistake: "Using 8 hours as the daily threshold",
      detail: "Colorado daily overtime triggers after 12 hours in a workday, not 8 hours. Many articles mistakenly cite federal or California 8-hour standards.",
    },
    {
      mistake: "Adding daily and weekly overtime for the same hour",
      detail: "Colorado prohibits pyramiding; hours paid as daily overtime do not also count toward the 40-hour weekly threshold.",
    },
    {
      mistake: "Assuming double time exists",
      detail: "Colorado has no statutory double-time multiplier; all overtime is paid at 1.5 times the regular rate.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Colorado?",
      a: "1.5 times after 40 hours a week, 12 hours a day, or 12 consecutive hours, whichever pays more. No double counting.",
    },
    {
      q: "Is Colorado daily overtime after 8 hours?",
      a: "No. It is after 12 hours in a day. Many articles get this wrong.",
    },
    {
      q: "Is there double time in Colorado?",
      a: "No. Colorado has no double-time rule.",
    },
    {
      q: "What is the minimum wage in Colorado in 2026?",
      a: "$15.16 an hour statewide. Denver, Boulder, and Edgewater have higher local rates.",
    },
    {
      q: "I worked three 13-hour shifts, 39 hours total. Do I get overtime?",
      a: "Yes. Each shift is 1 hour over 12, so 3 overtime hours, even though the week is under 40.",
    },
    {
      q: "What is the 12-consecutive-hours rule?",
      a: "If you work more than 12 hours in a row, even across midnight, the hours past 12 are overtime, regardless of the workday boundary.",
    },
  ],
  relatedToolsHeading: "Related Overtime Calculators",
  relatedTools: [
    "overtime-calculator",
    "california-overtime-calculator",
    "weighted-overtime-calculator",
    "nurse-overtime-calculator",
    "healthcare-8-and-80-overtime-calculator",
  ],
};
