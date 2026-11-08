import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 20;
const HOURS_EXAMPLES = [40, 45, 50];
const exampleRows = HOURS_EXAMPLES.map((h) => {
  const r = overtimeAtRate(RATE, h);
  return [num(h), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
});

export const newYorkOvertimeCalculator: Tool = {
  type: "tool",
  slug: "new-york-overtime-calculator",
  path: "/tools/new-york-overtime-calculator",
  title: "New York Overtime Calculator 2026 — 1.5x After 40 Hours",
  description:
    "Free New York overtime calculator. 1.5 times your rate after 40 hours a week, no daily overtime, plus spread-of-hours pay. Minimum wage $17.00 downstate, $16.00 elsewhere in 2026.",
  category: "time",
  subcategory: "NEW YORK • 2026 MINIMUM WAGE",
  accentColor: "indigo",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-08",
  keywords: ["new york overtime calculator", "ny overtime pay", "new york spread of hours", "ny overtime rate 2026", "new york 40 hour rule"],
  aliases: ["ny overtime calculator", "new york overtime pay calculator", "ny time and a half"],
  tags: ["overtime", "new-york", "spread-of-hours", "minimum-wage"],
  concepts: ["new-york-overtime", "spread-of-hours", "minimum-wage-ny", "weekly-overtime"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "NEW YORK • 2026 MINIMUM WAGE",
    titleMain: "New York Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 New York overtime calculator for non-exempt workers. New York requires 1.5 times your regular rate for hours over 40 in a workweek. There is no daily overtime, but a workday spread over more than 10 hours can earn an extra hour of pay.",
  },
  intro:
    "Under New York Labor Law and the federal Fair Labor Standards Act, non-exempt employees earn 1.5 times their regular rate for hours worked beyond 40 in a workweek. New York does not mandate daily overtime — a 10-hour or 12-hour day alone does not trigger overtime pay if total weekly hours stay at or under 40. However, New York features a unique 'spread-of-hours' regulation: when the interval between the beginning and end of your workday exceeds 10 hours (including split shifts and meal intervals), you are owed one extra hour of pay at the basic state minimum wage. In 2026, New York minimum wage is $17.00 per hour in New York City, Long Island, and Westchester County ($25.50 overtime rate), and $16.00 per hour across the remainder of New York State ($24.00 overtime rate). The salary threshold for exempt executive and administrative workers in 2026 is $1,275.00 per week downstate and $1,199.10 per week upstate.",
  howToUseHeading: "How to Use the New York Overtime Calculator",
  howToUse: [
    { step: "1. Select your region", detail: "Choose downstate (NYC, Long Island, Westchester at $17.00 min) or Remainder of New York State ($16.00 min)." },
    { step: "2. Enter your regular hourly rate", detail: "Type your standard wage. The calculator alerts you if the rate falls below the legal regional minimum wage." },
    { step: "3. Enter hours worked this week", detail: "Enter your total hours worked during the week. Overtime begins after 40 hours." },
    { step: "4. Add spread of hours (optional)", detail: "Enter any days where your shift spanned more than 10 total hours from start to finish to add spread-of-hours pay." },
  ],
  formulas: [
    {
      id: "ny-overtime-formula",
      label: "How New York Overtime Works",
      title: "Weekly overtime formula",
      expression: "Total Pay = (min(Hours, 40) × Rate) + (max(0, Hours − 40) × Rate × 1.5) + (Spread Days × Regional Minimum Wage)",
      example: "Example: 45 hours at $17.00 an hour downstate = (40 × $17.00 = $680.00) + (5 × $25.50 = $127.50) = $807.50 total gross pay.",
    },
    {
      label: "How New York Overtime Works",
      title: "Spread-of-hours pay",
      expression: "Spread-of-Hours Pay = Qualifying Days × 1 Hour × Basic Minimum Wage ($17.00 or $16.00)",
      example: "Example: 2 days spanning >10 hours downstate adds 2 × $17.00 = $34.00 in spread-of-hours pay.",
    },
  ],
  workedExamples: {
    heading: "New York Overtime Pay Examples ($20/hr)",
    intro: "Sample gross pay amounts at $20.00 per hour under New York weekly overtime rules (no spread of hours).",
    columns: ["Hours", "Regular pay", "Overtime pay", "Total"],
    rows: exampleRows,
    note: "Spread-of-hours pay is paid in addition to worked hours at the basic state minimum wage ($17.00 downstate / $16.00 upstate) whenever a workday spans more than 10 hours.",
  },
  commonMistakes: [
    {
      mistake: "Assuming daily overtime exists",
      detail: "Working 10 or 12 hours in a single day does not trigger overtime under NY law if total hours for the week remain at or under 40.",
    },
    {
      mistake: "Forgetting spread-of-hours pay",
      detail: "If a shift spans more than 10 hours from start to finish (including split shifts and meal breaks), employees are entitled to one additional hour of pay at basic minimum wage.",
    },
    {
      mistake: "Using the federal $684 exempt threshold instead of New York's higher threshold",
      detail: "New York requires executive and administrative exemptions to earn at least $1,275.00/week downstate or $1,199.10/week upstate, far higher than federal FLSA thresholds.",
    },
  ],
  faqs: [
    {
      q: "How is overtime calculated in New York?",
      a: "After 40 hours in a week, at 1.5 times your regular rate. At $17.00 an hour, 45 hours pays $807.50.",
    },
    {
      q: "Is there daily overtime in New York?",
      a: "No. Overtime is weekly, not daily. A 10-hour day alone does not trigger overtime.",
    },
    {
      q: "What is spread-of-hours pay?",
      a: "If your workday spans more than 10 hours from start to finish, you are owed one extra hour at the basic minimum wage for that day, in addition to your pay for hours worked.",
    },
    {
      q: "What is the minimum wage in New York in 2026?",
      a: "$17.00 an hour in New York City, Long Island, and Westchester, and $16.00 an hour in the rest of the state, effective 1 January 2026.",
    },
    {
      q: "What is the overtime rate at minimum wage?",
      a: "$25.50 an hour downstate and $24.00 an hour elsewhere in 2026.",
    },
    {
      q: "Do live-in employees get overtime after 40 hours?",
      a: "No. Residential employees earn overtime after 44 hours in a workweek.",
    },
    {
      q: "Do salaried employees get overtime in New York?",
      a: "Only if non-exempt. New York's exempt salary threshold is $1,275.00 a week downstate and $1,199.10 elsewhere in 2026, plus a duties test.",
    },
  ],
  relatedToolsHeading: "Related Overtime & Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "texas-overtime-calculator",
    "florida-overtime-calculator",
    "weighted-overtime-calculator",
    "time-and-a-half-calculator",
  ],
};
