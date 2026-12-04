import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50, 55, 60];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const marylandOvertimeCalculator: Tool = {
  type: "tool",
  slug: "maryland-overtime-calculator",
  path: "/tools/maryland-overtime-calculator",
  title: "Maryland Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Maryland overtime calculator. Under the Maryland Wage and Hour Law, non-exempt workers earn 1.5 times their rate after 40 hours in a week, with no daily overtime.",
  category: "time",
  subcategory: "Maryland • FLSA • Weekly Overtime",
  accentColor: "blue",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-12-04",
  keywords: ["maryland overtime calculator", "maryland overtime law", "overtime pay maryland", "maryland 40 hour overtime", "maryland time and a half"],
  aliases: ["maryland overtime pay calculator", "md overtime calculator", "maryland weekly overtime"],
  tags: ["overtime", "maryland", "flsa", "time-and-a-half"],
  concepts: ["maryland-overtime", "weekly-overtime", "flsa-overtime", "time-and-a-half"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "MARYLAND • FLSA • WEEKLY OVERTIME",
    titleMain: "Maryland Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Maryland overtime calculator for non-exempt workers. Under the Maryland Wage and Hour Law, overtime is 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime and no double time.",
  },
  intro:
    "Maryland overtime pay is governed by the Maryland Wage and Hour Law (Labor and Employment §3-415), which requires 1.5 times the regular hourly rate for all hours worked beyond 40 in a workweek. Maryland has no daily overtime, no double time, and no mandatory weekend or holiday premiums. Working a 12-hour shift in Maryland does not generate overtime unless your total hours across the entire week exceed 40. Maryland's minimum wage is $15.00 per hour from January 1, 2026, indexed to the Consumer Price Index thereafter, and the tipped cash wage is $3.63 per hour. The exempt salary threshold is $684 per week ($35,568 per year), with a parallel state exemption test. Local rates can beat the state rate: Montgomery County pays $16.70 per hour and Prince George's County pays $17.00 per hour in 2026, so check your county rate before calculating.",
  howToUseHeading: "How to Use the Maryland Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly wage before overtime (e.g., $22.00). In Montgomery County or Prince George's County, use your higher local rate." },
    { step: "2. Enter hours worked this week", detail: "Enter the total number of hours you worked during your employer's fixed 7-day workweek." },
    { step: "3. Check the 40-hour threshold", detail: "Maryland uses the 40-hour weekly rule, not a daily rule. Overtime begins only after 40 total hours in the week." },
    { step: "4. Read regular, overtime, and total pay", detail: "Review your regular pay, overtime premium pay at time and a half, and total gross paycheck amount." },
  ],
  formulas: [
    {
      id: "maryland-overtime-formula",
      label: "How Maryland Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 50 hours at $17.50 an hour = (40 × $17.50 = $700.00) + (10 × $26.25 = $262.50) = $962.50 total gross pay.",
    },
    {
      label: "How Maryland Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $17.50 × 1.5 = $26.25 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Maryland Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour with standard time-and-a-half overtime after 40 weekly hours.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "At $17.50 an hour, 50 hours pays $962.50 (40 × $17.50 = $700.00 regular + 10 × $26.25 = $262.50 overtime). At Maryland's $15.00 minimum wage, 45 hours pays $712.50 (40 × $15.00 = $600.00 + 5 × $22.50 = $112.50). These are gross amounts before taxes.",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours instead of weekly hours",
      detail: "Maryland has no daily overtime law. A 12-hour shift is not overtime on its own if the week stays at or under 40 hours.",
    },
    {
      mistake: "Using the $15.00 state rate when a county rate is higher",
      detail: "Montgomery County pays $16.70 an hour and Prince George's County pays $17.00 an hour in 2026. Using the state rate understates both regular and overtime pay for workers in those counties.",
    },
    {
      mistake: "Assuming salaried means exempt",
      detail: "Being paid a fixed salary does not automatically exempt you from overtime. You must also satisfy the exemption duties test and earn at least $684 a week.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Maryland?",
      a: "Under the Maryland Wage and Hour Law, non-exempt employees earn 1.5 times their regular rate for hours over 40 in a workweek. For example, 50 hours at $17.50 an hour pays $962.50.",
    },
    {
      q: "Is there daily overtime in Maryland?",
      a: "No. Maryland has no daily overtime rule. A 12-hour shift is not overtime on its own. Only hours past 40 in the week count.",
    },
    {
      q: "What is the minimum wage in Maryland in 2026?",
      a: "Maryland's minimum wage is $15.00 an hour from January 1, 2026, indexed to the Consumer Price Index thereafter. The tipped cash wage is $3.63 an hour. Montgomery County pays $16.70 and Prince George's County pays $17.00 an hour in 2026.",
    },
    {
      q: "Do salaried employees get overtime in Maryland?",
      a: "Only if they are non-exempt. To be exempt, an employee generally must earn at least $684 a week and meet the duties test for executive, administrative, or professional work, under a parallel state exemption test.",
    },
    {
      q: "Is overtime taxed at a higher rate in Maryland?",
      a: "No. Overtime is taxed as ordinary income, the same as regular pay. This calculator shows gross pay before federal tax, Maryland state tax, and FICA withholding.",
    },
    {
      q: "Does Maryland require overtime on weekends or holidays?",
      a: "Not under the law. Weekend or holiday hours earn a premium only if your employer policy says so, or if those hours push your week past 40.",
    },
    {
      q: "What if I work two jobs at different rates in Maryland?",
      a: "Use the weighted overtime calculator. The FLSA requires a blended regular rate when you earn two rates in one week.",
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
