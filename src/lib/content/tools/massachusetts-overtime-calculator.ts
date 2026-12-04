import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const massachusettsOvertimeCalculator: Tool = {
  type: "tool",
  slug: "massachusetts-overtime-calculator",
  path: "/tools/massachusetts-overtime-calculator",
  title: "Massachusetts Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Massachusetts overtime calculator. Under M.G.L. c. 151, section 1A, non-exempt workers earn 1.5 times their rate after 40 hours in a week, with no daily overtime.",
  category: "time",
  subcategory: "Massachusetts • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["massachusetts overtime calculator", "massachusetts overtime law", "overtime pay massachusetts", "massachusetts 40 hour overtime", "massachusetts time and a half"],
  aliases: ["massachusetts overtime pay calculator", "ma overtime calculator", "massachusetts weekly overtime"],
  tags: ["overtime", "massachusetts", "flsa", "time-and-a-half"],
  concepts: ["massachusetts-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "MASSACHUSETTS • FLSA • WEEKLY OVERTIME",
    titleMain: "Massachusetts Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Massachusetts overtime calculator for non-exempt workers. Under M.G.L. c. 151, section 1A, overtime is 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime.",
  },
  intro:
    "Massachusetts overtime pay is governed by M.G.L. c. 151, section 1A, which requires 1.5 times the regular hourly rate for all hours worked beyond 40 in a workweek. Massachusetts has no daily overtime and no mandatory weekend or holiday premiums. The former Sunday premium for retail workers ended in 2023, so Sunday hours are now paid at the regular rate unless they push the week past 40. Working a 12-hour shift in Massachusetts does not generate overtime unless your total hours across the entire week exceed 40. Massachusetts' minimum wage is $15.00 per hour, unchanged since January 2023, with an overtime rate of $22.50 per hour at minimum wage. The exempt salary threshold is $684 per week ($35,568 per year) — the 2024 federal rule that would have raised it was vacated by a federal court in November 2024 and formally removed by the U.S. Department of Labor on May 15, 2026. Massachusetts is unusually strong on enforcement: unpaid overtime can bring treble damages plus attorney fees.",
  howToUseHeading: "How to Use the Massachusetts Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $22.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Massachusetts uses the 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "massachusetts-overtime-formula",
      label: "How Massachusetts Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 46 hours at $22.00 an hour = (40 × $22.00 = $880.00) + (6 × $33.00 = $198.00) = $1,078.00 total gross pay.",
    },
    {
      label: "How Massachusetts Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $22.00 × 1.5 = $33.00 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Massachusetts Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "At Massachusetts' minimum wage of $15.00 an hour, 45 hours pays $712.50 (40 × $15.00 = $600.00 regular + 5 × $22.50 = $112.50 overtime, at an overtime rate of $22.50 an hour). These are gross amounts before taxes.",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Massachusetts has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Expecting a Sunday premium in retail",
      detail: "The former Sunday premium for retail workers ended in 2023. Sunday hours are now paid at the regular rate unless the week passes 40 hours.",
    },
    {
      mistake: "Using a $1,128 weekly exempt threshold",
      detail: "The exempt threshold in Massachusetts is $684 a week. The 2024 federal rule that would have raised it was vacated by a federal court in November 2024 and formally removed by the Department of Labor on May 15, 2026.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Massachusetts?",
      a: "Under M.G.L. c. 151, section 1A, non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek. For example, 46 hours at $22.00 an hour pays $1,078.00.",
    },
    {
      q: "Is there daily overtime in Massachusetts?",
      a: "No. Massachusetts has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Massachusetts in 2026?",
      a: "Massachusetts' minimum wage is $15.00 an hour in 2026, unchanged since January 2023. The overtime rate at minimum wage is $22.50 an hour.",
    },
    {
      q: "Do salaried employees get overtime in Massachusetts?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the duties test for executive, administrative, or professional work.",
    },
    {
      q: "Is overtime taxed at a higher rate in Massachusetts?",
      a: "No. Overtime is taxed as ordinary income, the same as regular pay. This calculator shows gross pay before federal tax, Massachusetts state tax, and FICA withholding.",
    },
    {
      q: "Does Massachusetts require overtime on weekends or holidays?",
      a: "Not under the law. Weekend or holiday hours earn a premium only if your employer policy says so, or if those hours push your week past 40. The old retail Sunday premium ended in 2023.",
    },
    {
      q: "What happens if my employer does not pay overtime in Massachusetts?",
      a: "Unpaid overtime in Massachusetts can bring treble damages — three times the wages owed — plus attorney fees. Keep pay stubs and time records for your hours worked.",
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
    "new-jersey-overtime-calculator",
  ],
};
