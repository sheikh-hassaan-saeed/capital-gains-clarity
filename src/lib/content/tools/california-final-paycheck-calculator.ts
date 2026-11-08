import { Tool } from "../types";
import { californiaFinalPaycheck } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const SCENARIOS = [
  { label: "Hourly $30/hr, 10 days late", payType: "hourly" as const, rate: 30, hrs: 8, daysLate: 10, unpaid: 2400 },
  { label: "Hourly $30/hr, 30 days late (max)", payType: "hourly" as const, rate: 30, hrs: 8, daysLate: 30, unpaid: 2400 },
  { label: "Salaried $78,000/yr, 30 days late (max)", payType: "salary" as const, rate: 78000, hrs: 8, daysLate: 30, unpaid: 3000 },
];

const exampleRows = SCENARIOS.map((s) => {
  const r = californiaFinalPaycheck(s.payType, s.rate, s.hrs, s.daysLate, s.unpaid);
  return [s.label, usd(r.dailyRate), `${num(r.penaltyDays)} days`, usd(r.waitingTimePenalty), usd(r.totalOwed)];
});

export const californiaFinalPaycheckCalculator: Tool = {
  type: "tool",
  slug: "california-final-paycheck-calculator",
  path: "/tools/california-final-paycheck-calculator",
  title: "California Final Paycheck Calculator — Waiting Time Penalty",
  description:
    "Free California final paycheck calculator. When final wages are due, and the waiting time penalty: one day of pay per day late, up to 30 days, Labor Code 203.",
  category: "tax",
  subcategory: "CALIFORNIA • FINAL PAY • LABOR CODE 203",
  accentColor: "rose",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-08",
  keywords: [
    "california final paycheck calculator",
    "california waiting time penalty",
    "labor code 203 penalty calculator",
    "final paycheck laws california",
    "late final paycheck california",
  ],
  aliases: ["labor code 203 calculator", "ca final paycheck calculator", "waiting time penalty calculator"],
  tags: ["california", "final-paycheck", "labor-code-203", "waiting-time-penalty"],
  concepts: ["california-final-pay", "labor-code-203", "waiting-time-penalty", "accrued-vacation-payout"],
  searchIntent: ["transactional"],
  difficulty: "intermediate",
  hero: {
    badge: "CALIFORNIA • FINAL PAY • LABOR CODE 203",
    titleMain: "California Final Paycheck",
    titleHighlight: "Calculator",
    subtitle:
      "Free California final paycheck calculator. Calculate when your final wages were due, and the waiting time penalty if they were late: one full day of pay for each calendar day late, up to 30 days, under Labor Code Section 203.",
  },
  intro:
    "Under California Labor Code Sections 201 and 202, an employee who is discharged or laid off must be paid all earned wages immediately at the time and place of termination, including accrued, unused vacation (Labor Code 227.3). An employee who quits with at least 72 hours of advance notice must be paid on their final working day, while an employee who resigns without notice must be paid within 72 hours. Under Labor Code Section 203, if an employer willfully fails to pay all final wages on time, the employee's daily wages continue as a waiting time penalty from the due date until paid, up to a maximum of 30 calendar days. The penalty is calculated on full daily wages, regardless of whether the unpaid amount is $5 or $5,000.",
  howToUseHeading: "How to Use the California Final Paycheck Calculator",
  howToUse: [
    { step: "1. Select pay type and compensation", detail: "Choose hourly and enter your hourly rate and daily hours, or choose salary and enter your annual salary." },
    { step: "2. Choose your separation type", detail: "Select fired/laid off (due immediately), quit with 72+ hours notice (due last day), or quit without notice (due in 72 hours)." },
    { step: "3. Enter calendar days late", detail: "Enter the number of calendar days between your statutory due date and when payment was actually made or received." },
    { step: "4. Add unpaid wages owed", detail: "Enter unpaid regular hours, overtime, or accrued vacation/PTO balances to see your total recovery amount." },
  ],
  formulas: [
    {
      id: "daily-rate-formula",
      label: "How Waiting Time Penalties Are Calculated",
      title: "Daily wage rate",
      expression: "Hourly Daily Rate = Hourly Rate × Hours Per Day · Salary Daily Rate = Annual Salary ÷ 260",
      example: "Example: $30.00/hr × 8 hrs/day = $240.00 daily rate. Or $78,000 salary ÷ 260 = $300.00 daily rate.",
    },
    {
      label: "How Waiting Time Penalties Are Calculated",
      title: "Waiting time penalty (Labor Code 203)",
      expression: "Waiting Time Penalty = Daily Rate × min(30, Calendar Days Late)",
      example: "Example: $240.00 daily rate × 10 calendar days late = $2,400.00 penalty ($7,200.00 cap at 30 days).",
    },
    {
      label: "How Waiting Time Penalties Are Calculated",
      title: "Total compensation owed",
      expression: "Total Owed = Unpaid Wages + Waiting Time Penalty",
      example: "Example: $2,400.00 unpaid PTO + $2,400.00 waiting time penalty = $4,800.00 total owed.",
    },
  ],
  workedExamples: {
    heading: "California Final Paycheck & Penalty Examples",
    intro: "Sample waiting time penalties under Labor Code 203 calculated on calendar days late.",
    columns: ["Scenario", "Daily wage rate", "Days late", "Waiting time penalty", "Total owed"],
    rows: exampleRows,
    note: "Waiting time penalties accrue on calendar days (including weekends and holidays). The statutory penalty caps at 30 calendar days.",
  },
  commonMistakes: [
    {
      mistake: "Counting only business days — calendar days count",
      detail: "Labor Code 203 accrues on every calendar day, including Saturdays, Sundays, and holidays, up to 30 calendar days.",
    },
    {
      mistake: "Using monthly salary / 30 instead of annual salary / 260",
      detail: "The California DLSE calculates the daily wage for salaried exempt workers by dividing the annual salary by 260 working days.",
    },
    {
      mistake: "Assuming the penalty is automatic — willfulness matters",
      detail: "Penalties require a willful failure to pay; a good-faith legal dispute over whether wages were owed can defeat the penalty.",
    },
  ],
  faqs: [
    {
      q: "When is my final paycheck due in California?",
      a: "If you are fired or laid off, immediately on your last day. If you quit with at least 72 hours notice, on your last day. If you quit without notice, within 72 hours.",
    },
    {
      q: "How is the waiting time penalty calculated?",
      a: "Daily rate of pay multiplied by calendar days late, capped at 30 days. At $30.00 an hour for 8 hours, that is $240.00 a day, up to $7,200.00.",
    },
    {
      q: "What is my daily rate if I am salaried?",
      a: "Annual salary divided by 260. At $78,000 a year, that is $300.00 a day.",
    },
    {
      q: "Does the penalty apply if my employer shorted me by $1?",
      a: "Yes, if wages were owed and wilfully unpaid. The penalty is based on your daily wage, not on the size of the shortfall.",
    },
    {
      q: "Does filing a wage claim stop the penalty?",
      a: "No. Filing a DLSE claim does not stop accrual. Paying the wages or filing a lawsuit does.",
    },
    {
      q: "Is the waiting time penalty taxed as wages?",
      a: "The IRS treats Labor Code 203 penalties as liquidated damages, not wages, for federal employment tax purposes. This is general information, not tax advice.",
    },
    {
      q: "How long do I have to claim?",
      a: "Generally three years for the penalty, tied to the statute of limitations on the underlying unpaid wages.",
    },
  ],
  relatedToolsHeading: "Related California & Pay Calculators",
  relatedTools: [
    "pto-payout-calculator",
    "california-overtime-calculator",
    "paycheck-calculator",
  ],
};
