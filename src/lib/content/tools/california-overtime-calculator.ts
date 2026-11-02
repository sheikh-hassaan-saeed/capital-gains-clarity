import { Tool } from "../types";
import { californiaOvertime } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 25;

export const CA_SCENARIOS: { label: string; hours: number[] }[] = [
  { label: "Mon–Fri, 8 hours a day", hours: [8, 8, 8, 8, 8, 0, 0] },
  { label: "Mon–Fri, 10 hours a day", hours: [10, 10, 10, 10, 10, 0, 0] },
  { label: "Mon–Fri, 12 hours a day", hours: [12, 12, 12, 12, 12, 0, 0] },
  { label: "Mon–Sat, 9 hours a day", hours: [9, 9, 9, 9, 9, 9, 0] },
  { label: "Mon–Sun, 8 hours a day", hours: [8, 8, 8, 8, 8, 8, 8] },
  { label: "One 13-hour day", hours: [13, 0, 0, 0, 0, 0, 0] },
];

const rows = CA_SCENARIOS.map((s) => {
  const r = californiaOvertime(s.hours, RATE);
  return [s.label, num(r.totalHours), num(r.regularHours), num(r.overtimeHours), num(r.doubleTimeHours), usd(r.totalPay)];
});

const week6x9 = californiaOvertime([9, 9, 9, 9, 9, 9, 0], RATE);
const week7x8 = californiaOvertime([8, 8, 8, 8, 8, 8, 8], RATE);

export const californiaOvertimeCalculator: Tool = {
  type: "tool",
  slug: "california-overtime-calculator",
  path: "/tools/california-overtime-calculator",
  title: "California Overtime Calculator – Daily OT & Double Time",
  description:
    "Free 2026 California overtime calculator. Apply daily overtime, double time, and the seventh-day rule to a week of hours and see your pay.",
  category: "time",
  subcategory: "Overtime & Work Hours",
  accentColor: "rose",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-02",
  keywords: ["california overtime calculator", "california daily overtime", "california double time calculator", "ca overtime pay calculator"],
  aliases: ["ca overtime calculator", "california daily overtime calculator", "california double time"],
  tags: ["overtime", "california", "double-time", "labor-code-510"],
  concepts: ["california-overtime", "daily-overtime", "double-time", "seventh-day-rule"],
  searchIntent: ["transactional"],
  difficulty: "intermediate",
  hero: {
    badge: "Overtime & Work Hours",
    titleMain: "California Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free California overtime calculator for non-exempt workers. Enter your hourly rate and the hours you worked each day to apply daily overtime, double time, and seventh-day pay.",
  },
  intro:
    "California is stricter than federal law. Under Labor Code section 510, overtime is owed for hours worked beyond 8 in a day, not only beyond 40 in a week. Hours past 12 in a day are paid at double time, and the seventh consecutive day of a workweek carries its own premium. This California overtime calculator applies all of those rules to a Monday-through-Sunday week, then adds weekly overtime for regular hours past 40 without counting any hour twice. It covers hourly, non-exempt employees on a standard schedule; alternative workweek schedules and exempt jobs follow different rules.",
  howToUseHeading: "How to Use the California Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your regular hourly pay before overtime. This is the base the 1.5× and 2× rates are built on." },
    { step: "2. Enter hours for each day", detail: "Fill in the hours you worked Monday through Sunday. Use the presets for common schedules, then edit any day." },
    { step: "3. Review the daily breakdown", detail: "The table shows which hours were regular, overtime, or double time each day, and which became overtime only because the week passed 40 hours." },
    { step: "4. Read your total pay", detail: "See regular, overtime, and double-time pay added together, with notes if the seventh-day rule applied." },
  ],
  formulas: [
    {
      id: "california-daily-overtime",
      label: "How California Overtime Works",
      title: "Daily rules",
      expression: "Over 8 hrs/day: 1.5× · Over 12 hrs/day: 2× · 7th consecutive day: first 8 hrs 1.5×, beyond 8 hrs 2×",
      example: `Example: a 13-hour day is 8 regular hours, 4 overtime hours, and 1 double-time hour. At ${usd(RATE)} an hour that is ${usd(8 * RATE)} + ${usd(4 * RATE * 1.5)} + ${usd(RATE * 2)} = ${usd(californiaOvertime([13, 0, 0, 0, 0, 0, 0], RATE).totalPay)}.`,
    },
    {
      label: "How California Overtime Works",
      title: "Weekly rule",
      expression: "Regular hours over 40 in the week: 1.5×. Hours already paid as daily overtime don't count again.",
      example: `Example: six 9-hour days is 54 hours. Daily overtime covers ${num(week6x9.days.reduce((s, d) => s + d.overtime - d.weeklyOvertime, 0))} hours, and the remaining ${num(week6x9.days.reduce((s, d) => s + d.weeklyOvertime, 0))} hours over 40 regular become weekly overtime: ${num(week6x9.regularHours)} regular and ${num(week6x9.overtimeHours)} overtime hours.`,
    },
    {
      label: "How California Overtime Works",
      title: "Total pay",
      expression: "Pay = Regular hrs × rate + Overtime hrs × 1.5 × rate + Double-time hrs × 2 × rate",
      example: `Example: seven 8-hour days at ${usd(RATE)} gives ${num(week7x8.regularHours)} regular and ${num(week7x8.overtimeHours)} overtime hours, so ${usd(week7x8.regularPay)} + ${usd(week7x8.overtimePay)} = ${usd(week7x8.totalPay)}.`,
    },
  ],
  workedExamples: {
    heading: "California Overtime Examples",
    intro: `Six common schedules calculated at ${usd(RATE)} an hour, for one Monday-through-Sunday workweek.`,
    columns: ["Schedule", "Total hours", "Regular hrs", "Overtime hrs (1.5×)", "Double-time hrs (2×)", "Gross pay"],
    rows,
    note: "The seventh-day rule applies only when you work all seven days of the workweek, and not when the week totals 30 hours or fewer with no day over 6 hours. Alternative workweek schedules, such as four 10-hour days adopted by a valid vote, are not modelled.",
  },
  commonMistakes: [
    { mistake: "Only counting hours over 40 in a week", detail: "California requires overtime for hours beyond 8 in a day, so a Monday through Friday schedule of 10-hour days is 10 hours of overtime even though the week is only 50 hours." },
    { mistake: "Counting an hour as both daily and weekly overtime", detail: "An hour paid at the daily overtime rate does not also count toward the 40 weekly hours. Only regular hours accumulate toward the weekly threshold." },
    { mistake: "Missing the seventh-day premium", detail: "Working all seven days of the workweek makes the seventh day overtime from the first hour and double time after eight hours, even if the total hours that week are modest." },
  ],
  faqs: [
    {
      q: "How is California overtime calculated?",
      a: "California pays 1.5 times your regular rate for hours over 8 in a day and over 40 in a week, and 2 times your rate for hours over 12 in a day. The seventh consecutive day in a workweek pays 1.5 times for the first 8 hours and double after that. Daily and weekly overtime are not counted twice for the same hour.",
      affiliate: "payroll",
    },
    {
      q: "When do I get double time in California?",
      a: "You earn double time for hours worked beyond 12 in a single workday, and for hours beyond 8 on the seventh consecutive day of the workweek. Double time pays 2 times your regular rate. Time between 8 and 12 hours on a normal day is overtime at 1.5 times, not double time.",
    },
    {
      q: "What is the seventh day overtime rule in California?",
      a: "If you work all seven days of a workweek, your first 8 hours on the seventh day are paid at 1.5 times your rate, and any hours beyond 8 are paid at double. The rule does not apply when the week totals 30 hours or fewer and no day exceeds 6 hours.",
    },
    {
      q: "Does California use daily or weekly overtime?",
      a: "Both. Hours over 8 in a day earn overtime, and regular hours past 40 in the workweek also earn overtime. The two are combined without double counting, so an hour paid as daily overtime does not also count toward the weekly 40. This is why a six-day week of 9-hour days can produce more overtime than daily rules alone.",
    },
    {
      q: "Do I get daily overtime on a 4x10 schedule?",
      a: "Not if you work a valid alternative workweek schedule adopted by your employer through a secret-ballot election. Under that schedule, the agreed daily hours, such as 10, are regular time and overtime starts after them. Without a valid adoption, hours past 8 in a day are overtime. This calculator uses the standard 8-hour rule.",
    },
    {
      q: "Who is exempt from overtime in California?",
      a: "Executive, administrative, and professional employees can be exempt if they meet the duties test and earn at least twice the state minimum wage for full-time work, which is $70,304 a year in 2026 with a $16.90 minimum wage. A salary alone does not make a job exempt, because the duties must qualify too.",
    },
    {
      q: "How do I calculate California overtime pay?",
      a: `Multiply your regular hours by your rate, your overtime hours by 1.5 times your rate, and your double-time hours by 2 times your rate, then add the three together. For example, one 13-hour day at ${usd(RATE, 0)} is 8 regular, 4 overtime, and 1 double-time hour, which pays ${usd(californiaOvertime([13, 0, 0, 0, 0, 0, 0], RATE).totalPay, 0)}. The calculator above does this for a full week.`,
    },
    {
      q: "Does paid time off count toward overtime in California?",
      a: "Generally no. Overtime is based on hours actually worked, so vacation, sick leave, and holiday hours you were paid for but did not work do not count toward the 8-hour daily or 40-hour weekly thresholds. Only time spent working, including required on-duty meal periods, counts.",
    },
  ],
  relatedToolsHeading: "Related Overtime Calculators",
  relatedTools: ["paycheck-calculator", "overtime-calculator", "weighted-overtime-calculator", "time-and-a-half-calculator", "holiday-pay-calculator", "timesheet-calculator"],
};
