import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const connecticutOvertimeCalculator: Tool = {
  type: "tool",
  slug: "connecticut-overtime-calculator",
  path: "/tools/connecticut-overtime-calculator",
  title: "Connecticut Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Connecticut overtime calculator. Connecticut mirrors the FLSA: 1.5 times your rate after 40 hours a week, no daily overtime. Calculate regular, overtime, and total pay.",
  category: "time",
  subcategory: "Connecticut • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["connecticut overtime calculator", "connecticut overtime law", "overtime pay connecticut", "connecticut 40 hour overtime", "connecticut time and a half"],
  aliases: ["connecticut overtime pay calculator", "ct overtime calculator", "connecticut weekly overtime"],
  tags: ["overtime", "connecticut", "flsa", "time-and-a-half"],
  concepts: ["connecticut-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "CONNECTICUT • FLSA • WEEKLY OVERTIME",
    titleMain: "Connecticut Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Connecticut overtime calculator for non-exempt workers. Connecticut law mirrors the federal Fair Labor Standards Act: 1.5 times your regular rate for hours over 40 in a workweek, with no general daily overtime and no double time.",
  },
  intro:
    "Connecticut overtime is governed by Connecticut General Statutes section 31-76c, which mirrors the federal Fair Labor Standards Act (FLSA): non-exempt employees earn 1.5 times their regular hourly rate for all hours worked beyond 40 in a fixed, recurring 7-day workweek. Connecticut has no general daily overtime rule and no double time. The seventh-day rule — overtime for working seven days in a week — applies only to restaurant and hotel workers under Connecticut Agencies Regulations section 31-62-E1(c), at 1.5 times the minimum rate; it does not apply generally. Connecticut's minimum wage in 2026 is $16.94 per hour, one of the highest state minimums in the United States, rising to $17.48 per hour on January 1, 2027. The tipped cash wage is $6.38 per hour ($8.23 for bartenders), and tipped overtime is calculated on the full minimum wage: $16.94 × 1.5 = $25.41 per overtime hour. The maximum tip credit is $10.56 per hour ($16.94 − $6.38). The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year).",
  howToUseHeading: "How to Use the Connecticut Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $18.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Connecticut uses the 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "connecticut-overtime-formula",
      label: "How Connecticut Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 45 hours at $18.00 an hour = (40 × $18.00 = $720.00) + (5 × $27.00 = $135.00) = $855.00 total gross pay.",
    },
    {
      label: "How Connecticut Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $18.00 × 1.5 = $27.00 per overtime hour. For tipped workers, overtime is calculated on the full minimum wage: $16.94 × 1.5 = $25.41 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Connecticut Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "These are gross amounts before taxes. For tipped workers, overtime is calculated on the full $16.94 minimum wage, not the $6.38 cash wage: the tipped overtime rate is $25.41 per hour.",
  },
  commonMistakes: [
    {
      mistake: "Calculating tipped overtime on the $6.38 cash wage",
      detail: "Tipped overtime in Connecticut is calculated on the full minimum wage of $16.94, giving a $25.41 overtime rate. Using the $6.38 cash wage badly understates tipped overtime pay.",
    },
    {
      mistake: "Applying the seventh-day rule to every job",
      detail: "Connecticut's seventh-day overtime rule applies only to restaurant and hotel workers. Most workers earn overtime only after 40 hours in the week, however many days they worked.",
    },
    {
      mistake: "Using a stale minimum wage or tipped overtime rate",
      detail: "Connecticut's 2026 minimum wage is $16.94 an hour, and the tipped overtime rate is $25.41. The 2025 wage of $16.35 and the old $24.53 tipped overtime figure are both out of date.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Connecticut?",
      a: "Connecticut mirrors the FLSA: 1.5 times the regular rate for hours over 40 in a workweek. For example, 45 hours at $18.00 an hour pays $855.00.",
    },
    {
      q: "Is there daily overtime in Connecticut?",
      a: "No. Connecticut has no general daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Connecticut in 2026?",
      a: "Connecticut's minimum wage is $16.94 an hour in 2026, one of the highest state minimums in the US. It rises to $17.48 an hour on January 1, 2027.",
    },
    {
      q: "How is overtime calculated for tipped workers in Connecticut?",
      a: "Tipped overtime is calculated on the full minimum wage, not the cash wage: $16.94 × 1.5 = $25.41 per overtime hour. The tipped cash wage is $6.38 an hour ($8.23 for bartenders), and the maximum tip credit is $10.56 an hour.",
    },
    {
      q: "Does Connecticut have a seventh-day overtime rule?",
      a: "Only for restaurant and hotel workers, at 1.5 times the minimum rate. It does not apply generally — most workers earn overtime only after 40 hours in the week.",
    },
    {
      q: "Do salaried employees get overtime in Connecticut?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "What if I work two jobs at different rates in Connecticut?",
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
    "hawaii-overtime-calculator",
    "kansas-overtime-calculator",
  ],
};
