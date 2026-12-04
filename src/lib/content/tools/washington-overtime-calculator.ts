import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const washingtonOvertimeCalculator: Tool = {
  type: "tool",
  slug: "washington-overtime-calculator",
  path: "/tools/washington-overtime-calculator",
  title: "Washington Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Washington overtime calculator: 1.5x after 40 hours a week at the $17.13 minimum wage, with Washington's own $1,541.70/week exempt threshold.",
  category: "time",
  subcategory: "Washington • 40-Hour Rule • $17.13 Minimum Wage",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["washington overtime calculator", "washington overtime law", "washington minimum wage 2026", "washington exempt salary threshold", "overtime pay washington"],
  aliases: ["washington overtime pay calculator", "wa overtime calculator", "washington weekly overtime"],
  tags: ["overtime", "washington", "minimum-wage", "exempt-threshold"],
  concepts: ["washington-overtime", "weekly-overtime", "exempt-threshold", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "WASHINGTON • 40-HOUR RULE • $17.13 MINIMUM WAGE",
    titleMain: "Washington Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Washington overtime calculator for non-exempt workers. Washington pays 1.5 times your rate after 40 hours in a week, with no daily overtime — and its exempt salary threshold is $1,541.70 a week, far above the federal $684.",
  },
  intro:
    "Washington overtime follows the 40-hour weekly rule: non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek, with no daily overtime (except for certain public works jobs) and no double time. Washington's minimum wage is $17.13 an hour in 2026, rising to $17.73 an hour on January 1, 2027. Agricultural workers have earned overtime after 40 hours since January 1, 2024, after a phase-in from 55 hours, then 48. The figure that catches most people out is the exempt threshold: Washington sets its own salary threshold for exempt executive, administrative, and professional employees at $1,541.70 a week for all employers in 2026 — $80,168.40 a year, or 2.25 times the state minimum wage. Do not use the federal $684-a-week figure for Washington; an employee earning $1,000 a week in Washington is still non-exempt and owed overtime. Computer professionals paid hourly must earn at least $59.96 an hour to be exempt.",
  howToUseHeading: "How to Use the Washington Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your regular hourly wage before overtime (e.g., $17.13 at the state minimum wage)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Washington uses a weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review regular pay, overtime at time and a half, and total gross pay. Then check the exempt threshold: if you earn less than $1,541.70 a week, you are likely non-exempt." },
  ],
  formulas: [
    {
      id: "washington-overtime-formula",
      label: "How Washington Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 46 hours at $22.00 an hour = (40 × $22.00 = $880.00) + (6 × $33.00 = $198.00) = $1,078.00 total gross pay.",
    },
    {
      label: "How Washington Overtime Works",
      title: "Washington exempt salary threshold",
      expression: "Exempt threshold = $1,541.70 per week = $1,541.70 × 52 = $80,168.40 per year",
      example: "Example: a salaried employee earning $1,000.00 a week in Washington is below the state threshold and is non-exempt, even though $1,000.00 is above the federal $684.00 threshold. Do not use the federal figure for Washington.",
    },
  ],
  workedExamples: {
    heading: "Washington Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "At the 2026 minimum wage of $17.13 an hour, 45 hours pays $813.68: 40 × $17.13 = $685.20 regular plus 5 overtime hours at $25.695 ($17.13 × 1.5) = $128.48. From January 1, 2027 the minimum wage rises to $17.73 an hour.",
  },
  commonMistakes: [
    {
      mistake: "Using the federal $684 exempt threshold in Washington",
      detail: "Washington's exempt threshold is $1,541.70 a week for all employers in 2026. The federal $684 figure does not apply here, and neither do the old 2025 split figures of $1,332.80 and $1,499.40.",
    },
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Washington has no general daily overtime rule. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Assuming salaried means exempt",
      detail: "A salary alone does not make you exempt in Washington. You must earn at least $1,541.70 a week and meet the state duties test for executive, administrative, or professional work.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Washington?",
      a: "Non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek. For example, 46 hours at $22.00 an hour pays $1,078.00.",
    },
    {
      q: "Is there daily overtime in Washington?",
      a: "No, not generally. Washington has no daily overtime rule for most workers, though some public works jobs have their own daily rules. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Washington in 2026?",
      a: "Washington's minimum wage is $17.13 an hour in 2026. It rises to $17.73 an hour on January 1, 2027.",
    },
    {
      q: "What is Washington's exempt salary threshold?",
      a: "Washington's exempt threshold is $1,541.70 a week ($80,168.40 a year) for all employers in 2026. The federal $684-a-week figure does not apply in Washington.",
    },
    {
      q: "Do agricultural workers get overtime in Washington?",
      a: "Yes. Agricultural workers have earned overtime after 40 hours a week since January 1, 2024, after a phase-in from 55 hours, then 48 hours.",
    },
    {
      q: "What is the exempt rate for computer professionals in Washington?",
      a: "Computer professionals paid hourly must earn at least $59.96 an hour to be exempt in Washington in 2026.",
    },
    {
      q: "What if I work two jobs at different rates in Washington?",
      a: "Use the weighted overtime calculator. The FLSA requires a blended regular rate when you earn two rates in one week.",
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
    "alaska-overtime-calculator",
  ],
};
