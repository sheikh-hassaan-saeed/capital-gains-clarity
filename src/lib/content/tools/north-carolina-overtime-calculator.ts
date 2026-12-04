import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const northCarolinaOvertimeCalculator: Tool = {
  type: "tool",
  slug: "north-carolina-overtime-calculator",
  path: "/tools/north-carolina-overtime-calculator",
  title: "North Carolina Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free North Carolina overtime calculator. NC Wage and Hour Act and FLSA both require 1.5 times your rate after 40 hours in a week. Calculate your pay.",
  category: "time",
  subcategory: "North Carolina • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["north carolina overtime calculator", "north carolina overtime law", "overtime pay north carolina", "north carolina 40 hour overtime", "north carolina time and a half"],
  aliases: ["north carolina overtime pay calculator", "nc overtime calculator", "north carolina weekly overtime"],
  tags: ["overtime", "north-carolina", "flsa", "time-and-a-half"],
  concepts: ["north-carolina-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "NORTH CAROLINA • FLSA • WEEKLY OVERTIME",
    titleMain: "North Carolina Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 North Carolina overtime calculator for non-exempt workers. The NC Wage and Hour Act and the federal Fair Labor Standards Act both require 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime.",
  },
  intro:
    "North Carolina overtime is governed by both the North Carolina Wage and Hour Act (G.S. 95-25.4) and the federal Fair Labor Standards Act (FLSA), and both require 1.5 times the regular hourly rate for all hours worked beyond 40 in a workweek. North Carolina has no daily overtime rules and no double time. A workweek is a fixed 168-hour period, and hours cannot be averaged across weeks to avoid overtime — a 50-hour week followed by a 30-hour week still earns overtime on the 10 hours over 40 in the first week. One distinct state angle: seasonal amusement and recreational establishments have a 45-hour overtime threshold under state law. North Carolina's minimum wage is $7.25 per hour in 2026. The standard salary threshold for FLSA exempt status is $684 per week ($35,568 per year). Note: a 2026 Fourth Circuit ruling confirmed that the FLSA provides the exclusive remedies for covered employees. This is a flag for further reading, not legal advice — talk to an employment attorney about your specific situation.",
  howToUseHeading: "How to Use the North Carolina Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $22.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "North Carolina uses the 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week (45 hours for seasonal amusement and recreational establishments under state law)." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "north-carolina-overtime-formula",
      label: "How North Carolina Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 46 hours at $22.00 an hour = (40 × $22.00 = $880.00) + (6 × $33.00 = $198.00) = $1,078.00 total gross pay.",
    },
    {
      label: "How North Carolina Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $22.00 × 1.5 = $33.00 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "North Carolina Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "These are gross amounts before taxes. At $22.00 an hour, 46 hours pays $1,078.00 (40 × $22.00 = $880.00 regular + 6 × $33.00 = $198.00 overtime). Hours cannot be averaged across weeks.",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "North Carolina has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Averaging hours across two weeks",
      detail: "A workweek is a fixed 168-hour period. A 50-hour week followed by a 30-hour week still earns overtime on the 10 hours over 40 in the first week — the weeks cannot be averaged to 40 each.",
    },
    {
      mistake: "Assuming salaried means exempt",
      detail: "Being paid a fixed salary does not automatically exempt you from overtime. You must also satisfy the FLSA duties test and earn at least the federal threshold of $684 a week.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in North Carolina?",
      a: "Both the NC Wage and Hour Act (G.S. 95-25.4) and the federal FLSA require 1.5 times the regular rate for hours over 40 in a workweek. For example, 46 hours at $22.00 an hour pays $1,078.00.",
    },
    {
      q: "Is there daily overtime in North Carolina?",
      a: "No. North Carolina has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in North Carolina in 2026?",
      a: "North Carolina's minimum wage is $7.25 an hour in 2026, the federal rate.",
    },
    {
      q: "Can my employer average my hours across two weeks to avoid overtime?",
      a: "No. The workweek is a fixed 168-hour period, and hours cannot be averaged across weeks. Each week is measured on its own against the 40-hour threshold.",
    },
    {
      q: "Do salaried employees get overtime in North Carolina?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the federal duties test for executive, administrative, or professional work.",
    },
    {
      q: "Is overtime taxed at a higher rate in North Carolina?",
      a: "No. Overtime is taxed as ordinary income, the same as regular pay. This calculator shows gross pay before federal tax, North Carolina state tax, and FICA withholding.",
    },
    {
      q: "What if I work two jobs at different rates in North Carolina?",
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
    "tennessee-overtime-calculator",
    "indiana-overtime-calculator",
  ],
};
