import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const michiganOvertimeCalculator: Tool = {
  type: "tool",
  slug: "michigan-overtime-calculator",
  path: "/tools/michigan-overtime-calculator",
  title: "Michigan Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Michigan overtime calculator. Under Michigan's Improved Workforce Opportunity Wage Act, non-exempt workers earn 1.5 times their rate after 40 hours in a week.",
  category: "time",
  subcategory: "Michigan • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["michigan overtime calculator", "michigan overtime law", "overtime pay michigan", "michigan 40 hour overtime", "michigan time and a half"],
  aliases: ["michigan overtime pay calculator", "mi overtime calculator", "michigan weekly overtime"],
  tags: ["overtime", "michigan", "flsa", "time-and-a-half"],
  concepts: ["michigan-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "MICHIGAN • FLSA • WEEKLY OVERTIME",
    titleMain: "Michigan Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Michigan overtime calculator for non-exempt workers. Under the Improved Workforce Opportunity Wage Act, overtime is 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime and no double time.",
  },
  intro:
    "Michigan overtime pay is governed by the Improved Workforce Opportunity Wage Act (MCL 408.414a), which requires 1.5 times the regular hourly rate for all hours worked beyond 40 in a workweek. The law covers employers with 2 or more employees. Michigan has no daily overtime, no double time, and no mandatory weekend or holiday premiums. Working a 12-hour shift in Michigan does not generate overtime unless your total hours across the entire week exceed 40. Michigan's minimum wage is $13.73 per hour in 2026, rising to $15.00 in 2027. The tipped minimum wage is $5.49 per hour, and tipped overtime is calculated on the full minimum wage, not the tipped cash wage. Employees have a 3-year window to bring an overtime claim. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year).",
  howToUseHeading: "How to Use the Michigan Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $22.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Michigan uses the 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "michigan-overtime-formula",
      label: "How Michigan Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 46 hours at $22.00 an hour = (40 × $22.00 = $880.00) + (6 × $33.00 = $198.00) = $1,078.00 total gross pay.",
    },
    {
      label: "How Michigan Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $22.00 × 1.5 = $33.00 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Michigan Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "At Michigan's 2026 minimum wage of $13.73 an hour, 45 hours pays $652.18 (40 × $13.73 = $549.20 regular + 5 × $20.60 = $102.98 overtime, at an overtime rate of $20.60 an hour). These are gross amounts before taxes.",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Michigan has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Using a stale Michigan minimum wage",
      detail: "Michigan's 2026 minimum wage is $13.73 an hour, not the older $10.33 or $12.48 figures. Using a stale rate understates both regular and overtime pay.",
    },
    {
      mistake: "Calculating tipped overtime on the tipped cash wage",
      detail: "Tipped overtime in Michigan is calculated on the full $13.73 minimum wage, not the $5.49 tipped cash wage.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Michigan?",
      a: "Under the Improved Workforce Opportunity Wage Act, non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek. For example, 46 hours at $22.00 an hour pays $1,078.00.",
    },
    {
      q: "Is there daily overtime in Michigan?",
      a: "No. Michigan has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Michigan in 2026?",
      a: "Michigan's minimum wage is $13.73 an hour in 2026, rising to $15.00 in 2027. The tipped minimum wage is $5.49 an hour.",
    },
    {
      q: "Do salaried employees get overtime in Michigan?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "Is overtime taxed at a higher rate in Michigan?",
      a: "No. Overtime is taxed as ordinary income, the same as regular pay. This calculator shows gross pay before federal tax, Michigan state tax, and FICA withholding.",
    },
    {
      q: "Does Michigan require overtime on weekends or holidays?",
      a: "Not under the law. Weekend or holiday hours earn a premium only if your employer policy says so, or if those hours push your week past 40.",
    },
    {
      q: "How long do I have to claim unpaid overtime in Michigan?",
      a: "Michigan has a 3-year window to bring an overtime claim. Keep pay stubs and time records for your hours worked.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
    "virginia-overtime-calculator",
    "massachusetts-overtime-calculator",
    "new-jersey-overtime-calculator",
  ],
};
