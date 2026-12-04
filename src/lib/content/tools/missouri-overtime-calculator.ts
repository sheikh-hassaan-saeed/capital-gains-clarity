import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const missouriOvertimeCalculator: Tool = {
  type: "tool",
  slug: "missouri-overtime-calculator",
  path: "/tools/missouri-overtime-calculator",
  title: "Missouri Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Missouri overtime calculator. Missouri law pays 1.5 times your rate after 40 hours a week, no daily overtime. Calculate regular, overtime, and total pay.",
  category: "time",
  subcategory: "Missouri • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["missouri overtime calculator", "missouri overtime law", "overtime pay missouri", "missouri 40 hour overtime", "missouri time and a half"],
  aliases: ["missouri overtime pay calculator", "mo overtime calculator", "missouri weekly overtime"],
  tags: ["overtime", "missouri", "flsa", "time-and-a-half"],
  concepts: ["missouri-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "MISSOURI • FLSA • WEEKLY OVERTIME",
    titleMain: "Missouri Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Missouri overtime calculator for non-exempt workers. Missouri law pays 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime — except seasonal amusement and recreation businesses, which use a 52-hour threshold.",
  },
  intro:
    "Missouri overtime is governed by the Missouri Minimum Wage and Overtime Law, section 290.505, which requires 1.5 times the regular hourly rate for all hours worked beyond 40 in a fixed, recurring 7-day workweek. Missouri has no daily overtime rule. The law covers employers with $500,000 or more in yearly sales and follows the federal exemptions. One distinct exception: seasonal amusement and recreation businesses use a 52-hour threshold under state law instead of 40. Missouri's minimum wage is $15.00 per hour statewide from January 1, 2026, indexed to inflation, and the tipped wage is $7.50 per hour. Kansas City and St. Louis have their own minimum-wage ordinances, so check your city rate if you work there. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year).",
  howToUseHeading: "How to Use the Missouri Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $19.50)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Missouri uses the 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "missouri-overtime-formula",
      label: "How Missouri Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 48 hours at $19.50 an hour = (40 × $19.50 = $780.00) + (8 × $29.25 = $234.00) = $1,014.00 total gross pay.",
    },
    {
      label: "How Missouri Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $19.50 × 1.5 = $29.25 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Missouri Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "These are gross amounts before taxes. At $25.00 an hour, 45 hours pays $1,187.50 (40 × $25.00 = $1,000.00 regular + 5 × $37.50 = $187.50 overtime). Seasonal amusement and recreation workers use a 52-hour threshold, not the 40-hour rule in this table.",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Missouri has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Using the federal $7.25 minimum wage instead of Missouri's $15.00",
      detail: "Missouri's 2026 minimum wage is $15.00 an hour statewide, indexed to inflation. Using the wrong floor understates both regular and overtime pay.",
    },
    {
      mistake: "Applying the 40-hour rule to seasonal amusement and recreation work",
      detail: "Seasonal amusement and recreation businesses use a 52-hour threshold under Missouri state law. Workers there do not earn overtime until after 52 hours in the week.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Missouri?",
      a: "Missouri law pays 1.5 times the regular rate for hours over 40 in a workweek. For example, 48 hours at $19.50 an hour pays $1,014.00.",
    },
    {
      q: "Is there daily overtime in Missouri?",
      a: "No. Missouri has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Missouri in 2026?",
      a: "Missouri's minimum wage is $15.00 an hour statewide from January 1, 2026, indexed to inflation. The tipped wage is $7.50 an hour.",
    },
    {
      q: "Who does Missouri overtime law cover?",
      a: "The Missouri Minimum Wage and Overtime Law covers employers with $500,000 or more in yearly sales and follows the federal exemptions.",
    },
    {
      q: "What is the overtime threshold for seasonal amusement and recreation businesses?",
      a: "Seasonal amusement and recreation businesses use a 52-hour threshold under Missouri state law, instead of the usual 40 hours.",
    },
    {
      q: "Do salaried employees get overtime in Missouri?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "What if I work two jobs at different rates in Missouri?",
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
    "hawaii-overtime-calculator",
  ],
};
