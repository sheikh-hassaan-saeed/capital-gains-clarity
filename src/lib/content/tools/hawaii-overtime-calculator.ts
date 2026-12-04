import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const hawaiiOvertimeCalculator: Tool = {
  type: "tool",
  slug: "hawaii-overtime-calculator",
  path: "/tools/hawaii-overtime-calculator",
  title: "Hawaii Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Hawaii overtime calculator. Hawaii law pays 1.5 times your rate after 40 hours a week, no general daily overtime. Calculate regular, overtime, and total pay.",
  category: "time",
  subcategory: "Hawaii • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["hawaii overtime calculator", "hawaii overtime law", "overtime pay hawaii", "hawaii 40 hour overtime", "hawaii time and a half"],
  aliases: ["hawaii overtime pay calculator", "hi overtime calculator", "hawaii weekly overtime"],
  tags: ["overtime", "hawaii", "flsa", "time-and-a-half"],
  concepts: ["hawaii-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "HAWAII • FLSA • WEEKLY OVERTIME",
    titleMain: "Hawaii Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Hawaii overtime calculator for non-exempt workers. Hawaii law pays 1.5 times your regular rate for hours over 40 in a workweek, with no general daily overtime and no double time — except on public-works construction, where overtime starts after 8 hours a day.",
  },
  intro:
    "Hawaii overtime is governed by Hawaii Revised Statutes section 387-3: non-exempt employees earn 1.5 times their regular hourly rate for all hours worked beyond 40 in a fixed, recurring 7-day workweek. Hawaii has no general daily overtime rule and no double time. The one exception is state and county public-works construction under Hawaii Revised Statutes Chapter 104, where overtime is paid after 8 hours in a day and for all Saturday, Sunday, and state-holiday hours — the only daily overtime in Hawaii. This calculator uses the standard weekly rule; public-works construction is a separate case. Hawaii's minimum wage is $16.00 per hour from January 1, 2026, scheduled to rise to $18.00 on January 1, 2028, with no change in 2027. The tipped cash wage is $14.75 per hour, with a $1.25 tip credit — but only if the cash wage plus tips reaches at least $23.00 per hour combined; if tips fall short, the employer owes the full $16.00. Hawaii also has two distinct exemptions worth knowing: employees guaranteed $4,000 or more per month are exempt from the state minimum-wage and overtime law, and domestic service workers have been covered since Act 248 of 2013. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year).",
  howToUseHeading: "How to Use the Hawaii Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $17.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Hawaii uses the 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week — unless you work on public-works construction, where daily overtime applies." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "hawaii-overtime-formula",
      label: "How Hawaii Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 45 hours at $17.00 an hour = (40 × $17.00 = $680.00) + (5 × $25.50 = $127.50) = $807.50 total gross pay.",
    },
    {
      label: "How Hawaii Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $17.00 × 1.5 = $25.50 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Hawaii Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "These are gross amounts before taxes. Hawaii has a state income tax, so federal tax, Hawaii state tax, and FICA apply to these gross earnings. Public-works construction workers are paid under a different daily-overtime rule and should not use this weekly table.",
  },
  commonMistakes: [
    {
      mistake: "Using the old $14.00 tipped wage",
      detail: "Hawaii's tipped cash wage is $14.75 an hour in 2026. The $14.00 rate was the 2024–2025 rate and is out of date.",
    },
    {
      mistake: "Assuming the tip credit always applies",
      detail: "The $1.25 tip credit applies only if the tipped cash wage plus tips reaches at least $23.00 an hour combined. If tips fall short, the employer owes the full $16.00 minimum wage.",
    },
    {
      mistake: "Using the weekly rule for public-works construction",
      detail: "On state and county public-works construction jobs, overtime starts after 8 hours a day and for all Saturday, Sunday, and state-holiday hours. The weekly 40-hour rule in this calculator does not cover that work.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Hawaii?",
      a: "Hawaii law pays 1.5 times the regular rate for hours over 40 in a workweek. For example, 45 hours at $17.00 an hour pays $807.50.",
    },
    {
      q: "Is there daily overtime in Hawaii?",
      a: "Not generally. Hawaii has no general daily overtime rule. The exception is state and county public-works construction, where overtime starts after 8 hours a day and for all Saturday, Sunday, and state-holiday hours.",
    },
    {
      q: "What is the minimum wage in Hawaii in 2026?",
      a: "Hawaii's minimum wage is $16.00 an hour from January 1, 2026. It is scheduled to rise to $18.00 on January 1, 2028, with no change in 2027.",
    },
    {
      q: "What is the tipped wage in Hawaii?",
      a: "The tipped cash wage is $14.75 an hour, with a $1.25 tip credit — but only if cash wage plus tips reaches at least $23.00 an hour combined. If tips fall short, the employer owes the full $16.00.",
    },
    {
      q: "Are salaried employees exempt from overtime in Hawaii?",
      a: "Under federal law, only if they are non-exempt — generally earning at least $684 a week and meeting the duties test. Hawaii also exempts employees guaranteed $4,000 or more per month from its state minimum-wage and overtime law.",
    },
    {
      q: "Are domestic workers covered by Hawaii overtime law?",
      a: "Yes. Domestic service workers have been covered by Hawaii's wage and hour law since Act 248 of 2013.",
    },
    {
      q: "What if I work two jobs at different rates in Hawaii?",
      a: "Use the weighted overtime calculator. The FLSA requires a blended regular rate when you earn two rates in one week.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
    "minnesota-overtime-calculator",
    "connecticut-overtime-calculator",
    "kansas-overtime-calculator",
  ],
};
