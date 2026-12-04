import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const virginiaOvertimeCalculator: Tool = {
  type: "tool",
  slug: "virginia-overtime-calculator",
  path: "/tools/virginia-overtime-calculator",
  title: "Virginia Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Virginia overtime calculator. Under the Virginia Overtime Wage Act, non-exempt workers earn 1.5 times their rate after 40 hours in a week, with no daily overtime.",
  category: "time",
  subcategory: "Virginia • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["virginia overtime calculator", "virginia overtime law", "overtime pay virginia", "virginia 40 hour overtime", "virginia time and a half"],
  aliases: ["virginia overtime pay calculator", "va overtime calculator", "virginia weekly overtime"],
  tags: ["overtime", "virginia", "flsa", "time-and-a-half"],
  concepts: ["virginia-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "VIRGINIA • FLSA • WEEKLY OVERTIME",
    titleMain: "Virginia Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Virginia overtime calculator for non-exempt workers. Under the Virginia Overtime Wage Act, overtime is 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime and no double time.",
  },
  intro:
    "Virginia overtime pay is governed by the Virginia Overtime Wage Act (VOWA), which has followed the federal Fair Labor Standards Act (FLSA) 40-hour rule since 2022. A 2021 state law briefly used its own overtime rules, but the current law tracks the FLSA: non-exempt employees earn 1.5 times their regular hourly rate for all hours worked beyond 40 in a fixed, recurring 7-day workweek. Virginia has no daily overtime, no double time, and no mandatory weekend or holiday premiums. Working a 12-hour shift in Virginia does not generate overtime unless your total hours across the entire week exceed 40. Virginia's minimum wage is $12.77 per hour in 2026, rising to $13.75 on January 1, 2027 and $15.00 on January 1, 2028. The tipped cash wage stays at $2.13 per hour. Under VOWA, a salaried non-exempt employee's regular rate is the weekly salary divided by 40, and the fluctuating-workweek method is not available. Employees have a 3-year window to bring an overtime claim. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year).",
  howToUseHeading: "How to Use the Virginia Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $22.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Virginia uses the 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "virginia-overtime-formula",
      label: "How Virginia Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 46 hours at $22.00 an hour = (40 × $22.00 = $880.00) + (6 × $33.00 = $198.00) = $1,078.00 total gross pay.",
    },
    {
      label: "How Virginia Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $22.00 × 1.5 = $33.00 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Virginia Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "At Virginia's 2026 minimum wage of $12.77 an hour, 45 hours pays $606.58 (40 × $12.77 = $510.80 regular + 5 × $19.16 = $95.78 overtime, at an overtime rate of $19.16 an hour). These are gross amounts before taxes.",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Virginia has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Using the fluctuating-workweek method for salaried non-exempt workers",
      detail: "Under VOWA, a salaried non-exempt employee's regular rate is the weekly salary divided by 40. The fluctuating-workweek method is not available in Virginia.",
    },
    {
      mistake: "Assuming salaried means exempt",
      detail: "Being paid a fixed salary does not automatically exempt you from overtime. You must also satisfy the FLSA duties test and earn at least the federal threshold of $684 a week.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Virginia?",
      a: "Under the Virginia Overtime Wage Act, non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek. For example, 46 hours at $22.00 an hour pays $1,078.00.",
    },
    {
      q: "Is there daily overtime in Virginia?",
      a: "No. Virginia has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Virginia in 2026?",
      a: "Virginia's minimum wage is $12.77 an hour in 2026. It rises to $13.75 on January 1, 2027 and $15.00 on January 1, 2028. The tipped cash wage stays at $2.13 an hour.",
    },
    {
      q: "Do salaried employees get overtime in Virginia?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work. A salaried non-exempt employee's regular rate is the weekly salary divided by 40.",
    },
    {
      q: "Is overtime taxed at a higher rate in Virginia?",
      a: "No. Overtime is taxed as ordinary income, the same as regular pay. This calculator shows gross pay before federal tax, Virginia state tax, and FICA withholding.",
    },
    {
      q: "Does Virginia require overtime on weekends or holidays?",
      a: "Not under the law. Weekend or holiday hours earn a premium only if your employer policy says so, or if those hours push your week past 40.",
    },
    {
      q: "How long do I have to claim unpaid overtime in Virginia?",
      a: "Virginia has a 3-year window to bring an overtime claim. Keep pay stubs and time records for your hours worked.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
    "michigan-overtime-calculator",
    "massachusetts-overtime-calculator",
    "new-jersey-overtime-calculator",
  ],
};
