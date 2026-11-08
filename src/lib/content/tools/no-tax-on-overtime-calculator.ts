import { Tool } from "../types";
import { noTaxOnOvertime } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const SCENARIOS = [
  { rate: 20, hours: 10, weeks: 52, status: "single" as const, magi: 80000, bracket: 22 },
  { rate: 25, hours: 8, weeks: 52, status: "single" as const, magi: 80000, bracket: 22 },
  { rate: 30, hours: 20, weeks: 52, status: "single" as const, magi: 80000, bracket: 22 },
];

const exampleRows = SCENARIOS.map((s, idx) => {
  const r = noTaxOnOvertime(s.rate, s.hours, s.weeks, s.status, s.magi, s.bracket);
  const taxSavedLabel = idx === 2 ? `${usd(r.taxSaved)} capped*` : usd(r.taxSaved);
  return [usd(s.rate), num(s.hours), usd(r.annualPremium), taxSavedLabel];
});

export const noTaxOnOvertimeCalculator: Tool = {
  type: "tool",
  slug: "no-tax-on-overtime-calculator",
  path: "/tools/no-tax-on-overtime-calculator",
  title: "No Tax on Overtime Calculator 2026 — Deduction, Premium Only",
  description:
    "Free no-tax-on-overtime calculator. The 2025-2028 deduction covers only the overtime premium, up to $12,500 single / $25,000 joint. FICA still applies.",
  category: "tax",
  subcategory: "2025-2028 • OBBBA • IRC 225",
  accentColor: "indigo",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-08",
  keywords: [
    "no tax on overtime calculator",
    "overtime tax deduction calculator",
    "one big beautiful bill act overtime",
    "irc 225 overtime deduction",
    "tax free overtime 2026",
    "box 12 code tt overtime",
  ],
  aliases: ["tax free overtime calculator", "overtime deduction calculator", "trump overtime tax deduction"],
  tags: ["overtime", "tax-deduction", "obbba", "irc-225", "federal-tax"],
  concepts: ["overtime-premium-deduction", "qualified-overtime", "irc-225", "schedule-1a"],
  searchIntent: ["transactional"],
  difficulty: "intermediate",
  hero: {
    badge: "2025-2028 • OBBBA • IRC 225",
    titleMain: "No Tax on Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free no-tax-on-overtime calculator for 2025-2028. The One Big Beautiful Bill Act created a federal income tax deduction for qualified overtime compensation. It covers only the overtime premium, the extra half in time-and-a-half, up to $12,500 a year single or $25,000 joint. It does not make overtime tax-free.",
  },
  intro:
    "Under Section 70202 of Public Law 119-21 (the One Big Beautiful Bill Act, signed July 4, 2025), codified at Internal Revenue Code (IRC) Section 225, eligible employees can claim an above-the-line federal income tax deduction for qualified overtime compensation earned between 2025 and 2028. It is critical to understand that this provision does not make overtime pay completely tax-free: the deduction applies exclusively to the overtime premium (the additional 0.5× hourly wage above base pay), capped at $12,500 annually for single filers ($25,000 for married filing jointly). Social Security (6.2%) and Medicare (1.45%) taxes continue to apply to all overtime earnings, and most state income taxes do not conform to this deduction. For the 2026 tax year, qualifying overtime compensation is tracked and reported by employers on Form W-2, Box 12, using code TT.",
  howToUseHeading: "How to Use the No Tax on Overtime Calculator",
  howToUse: [
    { step: "1. Enter your regular hourly rate", detail: "Enter your standard base wage before overtime (e.g., $20.00/hr)." },
    { step: "2. Input overtime hours and weeks", detail: "Provide your average overtime hours worked per week and how many weeks per year you work overtime." },
    { step: "3. Choose your filing status and MAGI", detail: "Select Single ($12,500 cap) or Married Filing Jointly ($25,000 cap), and enter your estimated Modified Adjusted Gross Income." },
    { step: "4. Select your marginal tax bracket", detail: "Choose your federal income tax bracket (10%, 12%, 22%, or 24%) to calculate your estimated annual tax savings." },
  ],
  formulas: [
    {
      id: "overtime-premium-formula",
      label: "How the Overtime Tax Deduction Is Calculated",
      title: "Overtime premium calculation",
      expression: "Overtime Premium = Base Rate × 0.5 × Overtime Hours × Weeks Worked",
      example: "Example: $20.00 base rate × 0.5 = $10.00 premium. $10.00 × 10 hrs/wk × 52 weeks = $5,200.00 annual premium.",
    },
    {
      label: "How the Overtime Tax Deduction Is Calculated",
      title: "Estimated federal tax savings",
      expression: "Tax Saved = Capped Deduction (min(Premium, Cap − Phase-Out)) × Marginal Tax Rate",
      example: "Example: $5,200.00 deduction × 22% bracket = $1,144.00 federal tax saved.",
    },
  ],
  workedExamples: {
    heading: "No Tax on Overtime Deduction Examples",
    intro: "Sample federal income tax savings based on typical hourly wages and a 22% marginal bracket (Single status, MAGI ≤ $150,000).",
    columns: ["Rate", "OT hrs/week", "Annual premium", "Tax saved at 22%"],
    rows: exampleRows,
    note: "*Third row: premium is $15.00 × 20 × 52 = $15,600, capped at the $12,500 statutory limit for single filers; tax saved at 22% is $2,750.00. Total overtime pay is $31,200.",
  },
  commonMistakes: [
    {
      mistake: "Deducting the full overtime payment instead of the premium only",
      detail: "The law only exempts the premium portion (the 0.5× multiplier). The base 1.0× portion remains fully subject to regular federal income tax.",
    },
    {
      mistake: "Assuming FICA is saved too",
      detail: "IRC Section 225 provides an income tax deduction only. FICA payroll taxes (6.2% Social Security and 1.45% Medicare) still apply to 100% of overtime earnings.",
    },
    {
      mistake: "Claiming state-mandated daily overtime that is not FLSA overtime",
      detail: "Only FLSA-required overtime hours (over 40 hours in a workweek) qualify. State-specific daily overtime that does not cross the 40-hour federal threshold is excluded.",
    },
  ],
  faqs: [
    {
      q: "Is overtime really tax-free now?",
      a: "No. This is a deduction for the premium only, up to $12,500 single or $25,000 joint, for 2025-2028. FICA and most state tax still apply.",
    },
    {
      q: "What part of overtime is deductible?",
      a: "Only the premium, the extra half in time-and-a-half. At $20 an hour, overtime pays $30, and $10 per hour is deductible.",
    },
    {
      q: "Who qualifies?",
      a: "W-2 employees with FLSA-required overtime. Self-employed workers do not qualify. State-only daily overtime does not qualify.",
    },
    {
      q: "What is the cap?",
      a: "$12,500 a year single, $25,000 joint. It phases out above $150,000 MAGI single / $300,000 joint.",
    },
    {
      q: "Do I still pay Social Security and Medicare on overtime?",
      a: "Yes. FICA applies to all overtime pay, including the premium.",
    },
    {
      q: "How do I claim it?",
      a: "On Schedule 1-A, Form 1040. For 2026 income, your employer reports qualified overtime in W-2 Box 12, code TT.",
    },
    {
      q: "Does it expire?",
      a: "Yes, after the 2028 tax year, unless Congress extends it.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Paycheck Calculators",
  relatedTools: [
    "overtime-calculator",
    "bonus-tax-calculator",
    "paycheck-calculator",
    "texas-overtime-calculator",
    "california-overtime-calculator",
  ],
};
