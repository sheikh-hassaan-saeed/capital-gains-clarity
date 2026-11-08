import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 15;
const HOURS_EXAMPLES = [40, 45, 50];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const floridaOvertimeCalculator: Tool = {
  type: "tool",
  slug: "florida-overtime-calculator",
  path: "/tools/florida-overtime-calculator",
  title: "Florida Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free Florida overtime calculator. Florida follows federal FLSA rules: 1.5 times your rate after 40 hours a week, no daily overtime. Minimum wage $15.00 from 30 Sep 2026.",
  category: "time",
  subcategory: "FLORIDA • FLSA • WEEKLY OVERTIME",
  accentColor: "emerald",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-08",
  keywords: ["florida overtime calculator", "florida overtime law", "fl overtime pay", "florida 40 hours overtime", "florida time and a half"],
  aliases: ["fl overtime calculator", "florida overtime pay calculator", "florida weekly overtime"],
  tags: ["overtime", "florida", "flsa", "minimum-wage"],
  concepts: ["florida-overtime", "weekly-overtime", "flsa-overtime", "florida-minimum-wage"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "FLORIDA • FLSA • WEEKLY OVERTIME",
    titleMain: "Florida Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 Florida overtime calculator for non-exempt workers. Florida has no state overtime statute. Overtime follows the federal Fair Labor Standards Act: 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime.",
  },
  intro:
    "Florida has no separate state overtime statute. Overtime compensation for Florida employees is governed strictly by the federal Fair Labor Standards Act (FLSA). Non-exempt hourly and salaried employees earn 1.5 times their regular rate for hours worked beyond 40 in a standard 7-day workweek. There is no daily overtime in Florida, and no statutory premium for working weekends or holidays unless those hours push your weekly total past 40. Under Florida Amendment 2 (2020), Florida minimum wage is $14.00 per hour through 29 September 2026, and increases to $15.00 per hour effective 30 September 2026 (yielding a minimum overtime rate of $22.50 per hour). Florida levies no state personal income tax, so only federal income tax and FICA apply to your paycheck.",
  howToUseHeading: "How to Use the Florida Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your regular hourly pay before overtime (default: $20.00)." },
    { step: "2. Enter hours worked this week", detail: "Enter your total hours worked in your employer's fixed 7-day workweek." },
    { step: "3. Review the 40-hour threshold", detail: "Florida uses the federal 40-hour weekly rule, with no daily overtime limits." },
    { step: "4. Read regular, overtime, and total pay", detail: "View regular earnings, overtime pay at time and a half, and total gross paycheck." },
  ],
  formulas: [
    {
      id: "florida-overtime-formula",
      label: "How Florida Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5)",
      example: "Example: 48 hours at $20.00 an hour = (40 × $20.00 = $800.00) + (8 × $30.00 = $240.00) = $1,040.00 total gross pay.",
    },
    {
      label: "How Florida Overtime Works",
      title: "Overtime rate",
      expression: "Overtime Rate = Regular Hourly Rate × 1.5",
      example: "Example: $20.00 × 1.5 = $30.00 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Florida Minimum Wage Overtime Examples ($15/hr)",
    intro: "Sample gross pay amounts at the 2026 Florida $15.00/hr minimum wage under standard weekly FLSA rules.",
    columns: ["Hours", "Regular", "Overtime", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "Florida has no state personal income tax. Withholding consists only of federal income taxes and FICA (6.2% Social Security + 1.45% Medicare).",
  },
  commonMistakes: [
    {
      mistake: "Counting daily hours",
      detail: "Florida has no daily overtime requirement; working 10 or 12 hours in one day does not generate overtime if the week stays at or under 40 hours.",
    },
    {
      mistake: "Using the old $14.00 minimum after 30 September 2026",
      detail: "Florida minimum wage rises to $15.00 on 30 September 2026, increasing the minimum overtime rate to $22.50/hr.",
    },
    {
      mistake: "Assuming Florida Statute 448.01 creates a daily overtime right for most workers",
      detail: "The 19th-century 10-hour manual labor statute does not establish a general daily overtime entitlement under modern wage law.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in Florida?",
      a: "1.5 times your regular rate for hours over 40 in a workweek. At $20.00 an hour, 48 hours pays $1,040.00.",
    },
    {
      q: "Is there daily overtime in Florida?",
      a: "No. Florida has no daily overtime rule.",
    },
    {
      q: "What is the minimum wage in Florida in 2026?",
      a: "$14.00 an hour through 29 September 2026, then $15.00 an hour from 30 September 2026.",
    },
    {
      q: "What is the overtime rate at minimum wage?",
      a: "$21.00 an hour before 30 September 2026, then $22.50 an hour.",
    },
    {
      q: "Does Florida have a state income tax on overtime?",
      a: "No. Florida has no state personal income tax. Federal tax and FICA still apply.",
    },
    {
      q: "Do I get overtime for working a holiday in Florida?",
      a: "Not by law. Holiday premium is employer policy, unless those hours push your week past 40.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "texas-overtime-calculator",
    "new-york-overtime-calculator",
    "time-and-a-half-calculator",
  ],
};
