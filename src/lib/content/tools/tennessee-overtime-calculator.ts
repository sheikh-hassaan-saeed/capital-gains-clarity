import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const tennesseeOvertimeCalculator: Tool = {
  type: "tool",
  slug: "tennessee-overtime-calculator",
  path: "/tools/tennessee-overtime-calculator",
  title: "Tennessee Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Tennessee overtime calculator. Tennessee has no state overtime law, so FLSA rules apply: 1.5 times your rate after 40 hours in a week. Calculate your pay.",
  category: "time",
  subcategory: "Tennessee • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["tennessee overtime calculator", "tennessee overtime law", "overtime pay tennessee", "tennessee 40 hour overtime", "tennessee time and a half"],
  aliases: ["tennessee overtime pay calculator", "tn overtime calculator", "tennessee weekly overtime"],
  tags: ["overtime", "tennessee", "flsa", "time-and-a-half"],
  concepts: ["tennessee-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "TENNESSEE • FLSA • WEEKLY OVERTIME",
    titleMain: "Tennessee Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Tennessee overtime calculator for non-exempt workers. Tennessee has no state overtime law of its own. Overtime follows the federal Fair Labor Standards Act: 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime.",
  },
  intro:
    "Tennessee has no state minimum-wage law and no state overtime law, meaning overtime pay in Tennessee is governed entirely by the federal Fair Labor Standards Act (FLSA). Under federal law, non-exempt hourly and salaried employees are entitled to 1.5 times their regular hourly rate for all hours worked beyond 40 in a fixed, recurring 7-day workweek. Tennessee has no daily overtime rules, no double time, and no mandatory weekend or holiday premiums. Working a 12-hour shift in Tennessee does not generate overtime unless your total hours across the entire week exceed 40. The federal minimum wage of $7.25 per hour applies in Tennessee in 2026, and the tipped minimum wage is $2.13 per hour. There are no local minimum-wage ordinances in Tennessee above the federal rate. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year).",
  howToUseHeading: "How to Use the Tennessee Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $22.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Tennessee uses the federal 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "tennessee-overtime-formula",
      label: "How Tennessee Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 46 hours at $14.00 an hour (Nashville hospitality) = (40 × $14.00 = $560.00) + (6 × $21.00 = $126.00) = $686.00 total gross pay.",
    },
    {
      label: "How Tennessee Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $14.00 × 1.5 = $21.00 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Tennessee Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard FLSA time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "These are gross amounts before taxes. Tennessee has no state income tax on wages, so only federal income tax withholding and FICA (6.2% Social Security + 1.45% Medicare) apply to these gross earnings. At $14.00 an hour, 46 hours pays $686.00 (40 × $14.00 = $560.00 regular + 6 × $21.00 = $126.00 overtime).",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Tennessee has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Assuming Tennessee has its own overtime or minimum-wage law",
      detail: "Tennessee has neither. Overtime and the $7.25 minimum wage come from the federal FLSA, and no local ordinance sets a higher rate.",
    },
    {
      mistake: "Assuming salaried means exempt",
      detail: "Being paid a fixed salary does not automatically exempt you from overtime. You must also satisfy the FLSA duties test and earn at least the federal threshold of $684 a week.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Tennessee?",
      a: "Tennessee follows the federal Fair Labor Standards Act. Non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek. For example, 46 hours at $14.00 an hour pays $686.00.",
    },
    {
      q: "Is there daily overtime in Tennessee?",
      a: "No. Tennessee has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Tennessee in 2026?",
      a: "Tennessee has no state minimum-wage law, so the federal minimum wage of $7.25 an hour applies in 2026. The tipped minimum wage is $2.13 an hour.",
    },
    {
      q: "Do salaried employees get overtime in Tennessee?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "Is overtime taxed at a higher rate in Tennessee?",
      a: "No. Overtime is taxed as ordinary income, the same as regular pay. Tennessee has no state income tax on wages, so only federal tax and FICA apply to these gross amounts.",
    },
    {
      q: "Does Tennessee require overtime on weekends or holidays?",
      a: "Not under federal law. Weekend or holiday hours earn a premium only if your employer policy says so, or if those hours push your week past 40.",
    },
    {
      q: "What if I work two jobs at different rates in Tennessee?",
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
    "indiana-overtime-calculator",
    "wisconsin-overtime-calculator",
  ],
};
