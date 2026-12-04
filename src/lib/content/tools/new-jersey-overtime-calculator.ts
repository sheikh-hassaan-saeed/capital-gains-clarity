import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const newJerseyOvertimeCalculator: Tool = {
  type: "tool",
  slug: "new-jersey-overtime-calculator",
  path: "/tools/new-jersey-overtime-calculator",
  title: "New Jersey Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free New Jersey overtime calculator. Under the NJ Wage and Hour Law, non-exempt workers earn 1.5 times their rate after 40 hours in a week, with no daily overtime.",
  category: "time",
  subcategory: "New Jersey • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["new jersey overtime calculator", "new jersey overtime law", "overtime pay new jersey", "new jersey 40 hour overtime", "new jersey time and a half"],
  aliases: ["new jersey overtime pay calculator", "nj overtime calculator", "new jersey weekly overtime"],
  tags: ["overtime", "new-jersey", "flsa", "time-and-a-half"],
  concepts: ["new-jersey-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "NEW JERSEY • FLSA • WEEKLY OVERTIME",
    titleMain: "New Jersey Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 New Jersey overtime calculator for non-exempt workers. Under the NJ Wage and Hour Law, overtime is 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime and no double time.",
  },
  intro:
    "New Jersey overtime pay is governed by the NJ Wage and Hour Law (N.J.S.A. 34:11-56a), which requires 1.5 times the regular hourly rate for all hours worked beyond 40 in a workweek. New Jersey has no daily overtime, no double time, and no mandatory weekend or holiday premiums. Working a 12-hour shift in New Jersey does not generate overtime unless your total hours across the entire week exceed 40. New Jersey's minimum wage is $15.92 per hour in 2026, with lower tiers for small employers with fewer than 6 employees and seasonal employers ($15.23 per hour) and agriculture ($14.20 per hour), and a tipped cash wage of $6.05 per hour. An announced rate of $16.48 per hour takes effect January 1, 2027. There is no state salary threshold above the federal $684 per week ($35,568 per year). New Jersey is unusually strong on enforcement: the Wage Theft Act allows a 6-year lookback — the longest in the country — and liquidated damages of up to 200% of the wages owed.",
  howToUseHeading: "How to Use the New Jersey Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $22.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "New Jersey uses the 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "new-jersey-overtime-formula",
      label: "How New Jersey Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 46 hours at $22.00 an hour = (40 × $22.00 = $880.00) + (6 × $33.00 = $198.00) = $1,078.00 total gross pay.",
    },
    {
      label: "How New Jersey Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $22.00 × 1.5 = $33.00 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "New Jersey Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "At New Jersey's 2026 minimum wage of $15.92 an hour, 45 hours pays $756.20 (40 × $15.92 = $636.80 regular + 5 × $23.88 = $119.40 overtime, at an overtime rate of $23.88 an hour). These are gross amounts before taxes.",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "New Jersey has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Using the 2025 minimum wage of $15.49",
      detail: "New Jersey's 2026 minimum wage is $15.92 an hour, not the 2025 rate of $15.49. Using the old rate understates both regular and overtime pay.",
    },
    {
      mistake: "Assuming salaried means exempt",
      detail: "Being paid a fixed salary does not automatically exempt you from overtime. You must also satisfy the duties test and earn at least the federal threshold of $684 a week.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in New Jersey?",
      a: "Under the NJ Wage and Hour Law, non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek. For example, 46 hours at $22.00 an hour pays $1,078.00.",
    },
    {
      q: "Is there daily overtime in New Jersey?",
      a: "No. New Jersey has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in New Jersey in 2026?",
      a: "New Jersey's minimum wage is $15.92 an hour in 2026. Small employers with fewer than 6 employees and seasonal employers pay $15.23, agriculture pays $14.20, and the tipped cash wage is $6.05 an hour. The rate rises to $16.48 on January 1, 2027.",
    },
    {
      q: "Do salaried employees get overtime in New Jersey?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the duties test for executive, administrative, or professional work. New Jersey sets no higher state salary threshold.",
    },
    {
      q: "Is overtime taxed at a higher rate in New Jersey?",
      a: "No. Overtime is taxed as ordinary income, the same as regular pay. This calculator shows gross pay before federal tax, New Jersey state tax, and FICA withholding.",
    },
    {
      q: "Does New Jersey require overtime on weekends or holidays?",
      a: "Not under the law. Weekend or holiday hours earn a premium only if your employer policy says so, or if those hours push your week past 40.",
    },
    {
      q: "How long do I have to claim unpaid overtime in New Jersey?",
      a: "New Jersey's Wage Theft Act allows a 6-year lookback — the longest in the country — and liquidated damages of up to 200% of the wages owed. Keep pay stubs and time records for your hours worked.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
    "virginia-overtime-calculator",
    "michigan-overtime-calculator",
    "massachusetts-overtime-calculator",
  ],
};
