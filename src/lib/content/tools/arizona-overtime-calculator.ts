import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const arizonaOvertimeCalculator: Tool = {
  type: "tool",
  slug: "arizona-overtime-calculator",
  path: "/tools/arizona-overtime-calculator",
  title: "Arizona Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Arizona overtime calculator. Arizona follows federal FLSA rules: 1.5 times your rate after 40 hours in a week, no daily overtime. Calculate regular, overtime, and total pay.",
  category: "time",
  subcategory: "Arizona • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["arizona overtime calculator", "arizona overtime law", "overtime pay arizona", "arizona 40 hour overtime", "arizona time and a half"],
  aliases: ["arizona overtime pay calculator", "az overtime calculator", "arizona weekly overtime"],
  tags: ["overtime", "arizona", "flsa", "time-and-a-half"],
  concepts: ["arizona-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "ARIZONA • FLSA • WEEKLY OVERTIME",
    titleMain: "Arizona Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Arizona overtime calculator for non-exempt workers. Arizona has no state overtime law of its own. Overtime follows the federal Fair Labor Standards Act: 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime.",
  },
  intro:
    "Arizona has no state overtime law, meaning overtime pay in Arizona is governed entirely by the federal Fair Labor Standards Act (FLSA). Under federal law, non-exempt hourly and salaried employees are entitled to 1.5 times their regular hourly rate for all hours worked beyond 40 in a fixed, recurring 7-day workweek. Arizona has no daily overtime rules, no double time, no mandatory weekend or holiday premiums, and no seventh-consecutive-day rule. Working a 12-hour shift in Arizona does not generate overtime unless your total hours across the entire week exceed 40. Arizona's statewide minimum wage in 2026 is $15.15 per hour, with a tipped rate of $12.15 per hour, and it rises to $15.65 per hour on January 1, 2027. Flagstaff sets a higher local rate of $18.35 per hour in 2026, and Tucson sets $15.45 per hour, so workers in those cities earn more per hour before overtime is applied. Public-sector employers may offer compensatory time off instead of overtime pay in some cases. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year).",
  howToUseHeading: "How to Use the Arizona Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $22.00). In Flagstaff, use the local $18.35 rate." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Arizona uses the federal 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "arizona-overtime-formula",
      label: "How Arizona Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 46 hours at $22.00 an hour = (40 × $22.00 = $880.00) + (6 × $33.00 = $198.00) = $1,078.00 total gross pay.",
    },
    {
      label: "How Arizona Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $22.00 × 1.5 = $33.00 per overtime hour. Flagstaff example: 45 hours at $18.35 an hour = (40 × $18.35 = $734.00) + (5 × $27.525 = $137.63) = $871.63 total gross pay.",
    },
  ],
  workedExamples: {
    heading: "Arizona Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard FLSA time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "These are gross amounts before taxes. At the 2026 Flagstaff rate of $18.35 an hour, 45 hours pays $871.63 (40 × $18.35 = $734.00 regular + 5 overtime hours at the exact $27.525 rate = $137.63 overtime).",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Arizona has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Using the statewide $15.15 rate in Flagstaff or Tucson",
      detail: "Flagstaff's 2026 minimum wage is $18.35 an hour and Tucson's is $15.45 an hour, both above the statewide $15.15 rate. Using the statewide rate in those cities understates both regular and overtime pay.",
    },
    {
      mistake: "Assuming salaried means exempt",
      detail: "Being paid a fixed salary does not automatically exempt you from overtime. You must also satisfy the FLSA duties test and earn at least the federal threshold of $684 a week.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Arizona?",
      a: "Arizona follows the federal Fair Labor Standards Act. Non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek. For example, 46 hours at $22.00 an hour pays $1,078.00.",
    },
    {
      q: "Is there daily overtime in Arizona?",
      a: "No. Arizona has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Arizona in 2026?",
      a: "Arizona's statewide minimum wage is $15.15 an hour in 2026, with a tipped rate of $12.15 an hour. It rises to $15.65 an hour on January 1, 2027. Flagstaff is higher at $18.35 an hour and Tucson at $15.45 an hour.",
    },
    {
      q: "Do salaried employees get overtime in Arizona?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "Is overtime taxed at a higher rate in Arizona?",
      a: "No. Overtime is taxed as ordinary income, the same as regular pay. This calculator shows gross pay before federal tax, Arizona state tax, and FICA withholding.",
    },
    {
      q: "Does Arizona require overtime on weekends or holidays?",
      a: "Not under federal law. Weekend or holiday hours earn a premium only if your employer policy says so, or if those hours push your week past 40.",
    },
    {
      q: "What if I work two jobs at different rates in Arizona?",
      a: "Use the weighted overtime calculator. The FLSA requires a blended regular rate when you earn two rates in one week.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
    "georgia-overtime-calculator",
    "utah-overtime-calculator",
    "nebraska-overtime-calculator",
  ],
};
