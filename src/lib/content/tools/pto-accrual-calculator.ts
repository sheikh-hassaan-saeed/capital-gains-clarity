import { Tool } from "../types";
import { ptoAccrual } from "@/lib/calculators/overtime";
import { num } from "@/lib/calculators/money";

const SCENARIOS = [
  { annual: 80, periods: 26, label: "Biweekly (26)" },
  { annual: 120, periods: 26, label: "Biweekly (26)" },
  { annual: 160, periods: 12, label: "Monthly (12)" },
];

const exampleRows = SCENARIOS.map((s) => {
  const r = ptoAccrual(s.annual, s.periods, 1, 0, 0);
  return [`${num(s.annual)} hours`, s.label, `${num(r.perPeriod)} hours`];
});

export const ptoAccrualCalculator: Tool = {
  type: "tool",
  slug: "pto-accrual-calculator",
  path: "/tools/pto-accrual-calculator",
  title: "PTO Accrual Calculator — Hours Per Pay Period",
  description:
    "Free PTO accrual calculator. Enter your annual PTO allotment and pay frequency to see how much PTO you earn per paycheck and your balance.",
  category: "tax",
  subcategory: "PTO • ACCRUAL • BALANCE",
  accentColor: "emerald",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-08",
  keywords: [
    "pto accrual calculator",
    "vacation accrual calculator",
    "pto hours per pay period",
    "pto balance calculator",
    "biweekly pto accrual rate",
    "calculate accrued vacation",
  ],
  aliases: ["vacation accrual calculator", "pto rate calculator", "pto earn rate calculator"],
  tags: ["pto", "accrual", "vacation", "pay-period", "paid-time-off"],
  concepts: ["pto-accrual", "pay-frequency", "pto-balance", "carryover-hours"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "PTO • ACCRUAL • BALANCE",
    titleMain: "PTO Accrual",
    titleHighlight: "Calculator",
    subtitle:
      "Free PTO accrual calculator for US workers. Enter your annual PTO allotment and how often you are paid to see how much PTO you earn per pay period, and your balance after time used.",
  },
  intro:
    "Most employers grant Paid Time Off (PTO) or vacation time as an annual allotment divided evenly across pay periods throughout the year. Some companies front-load the entire PTO allotment on January 1, while others accrue hours dynamically based on actual hours worked. This calculator uses the standard even-division accrual method used by major payroll systems (ADP, Paychex, Gusto). If your employer front-loads time, your available balance is simply your full annual allotment minus time taken, rather than an accrued-to-date schedule. Accrual limits, carryover caps, use-it-or-lose-it deadlines, and separation payout rules vary by employer policy and state law.",
  howToUseHeading: "How to Use the PTO Accrual Calculator",
  howToUse: [
    { step: "1. Enter your annual PTO allotment", detail: "Enter the total number of paid time off or vacation hours granted per year (e.g., 120 hours for 3 weeks)." },
    { step: "2. Select your pay frequency", detail: "Choose how often you receive a paycheck: Weekly (52), Biweekly (26), Semimonthly (24), or Monthly (12)." },
    { step: "3. Input elapsed periods and time used", detail: "Enter how many pay cycles have elapsed so far this year and any PTO hours you have already taken." },
    { step: "4. Add prior year carryover (optional)", detail: "If you rolled over unused hours from the previous calendar year, include them in the carryover field." },
  ],
  formulas: [
    {
      id: "pto-per-period-formula",
      label: "How PTO Accruals Are Calculated",
      title: "PTO earned per pay period",
      expression: "PTO Per Pay Period = Annual PTO Allotment ÷ Pay Periods Per Year",
      example: "Example: 120 hours ÷ 26 biweekly pay periods = 4.62 hours earned per paycheck.",
    },
    {
      label: "How PTO Accruals Are Calculated",
      title: "Accrued balance to date",
      expression: "Current Balance = (PTO Per Period × Pay Periods Elapsed) + Carryover − PTO Hours Used",
      example: "Example: (4.615 × 10) + 0 − 16 = 46.15 accrued − 16 used = 30.15 hours remaining balance.",
    },
  ],
  workedExamples: {
    heading: "PTO Accrual Rate Examples",
    intro: "Sample accrual rates across common annual allotments and standard payroll frequencies.",
    columns: ["Annual PTO", "Pay frequency", "Per period"],
    rows: exampleRows,
    note: "Rates are rounded to 2 decimal places matching payroll stub standards.",
  },
  commonMistakes: [
    {
      mistake: "Dividing by 12 when you are paid biweekly (26 periods, not 12)",
      detail: "Biweekly employees receive 26 paychecks per year, not 24 or 12. Using monthly or semimonthly divisors understates your per-check accrual.",
    },
    {
      mistake: "Forgetting carryover",
      detail: "Unused hours rolled over from the prior plan year increase your starting bank and must be added to current-year accruals.",
    },
    {
      mistake: "Assuming accrued means available if your employer front-loads",
      detail: "If your employer front-loads your entire vacation balance on January 1, you do not need to wait for accrual cycles to request time off.",
    },
  ],
  faqs: [
    {
      q: "How much PTO do I earn per paycheck?",
      a: "Divide your annual allotment by pay periods. At 120 hours a year paid biweekly, that is 4.62 hours per paycheck.",
    },
    {
      q: "What is the difference between accrual and front-loading?",
      a: "Accrual earns PTO evenly across the year. Front-loading gives you the full amount on 1 January.",
    },
    {
      q: "Does unused PTO carry over?",
      a: "It depends on your employer policy and state law. Some employers allow carryover up to a cap, others use use-it-or-lose-it.",
    },
    {
      q: "Is accrued PTO paid out when I leave?",
      a: "It depends on your state. California, Colorado, Illinois, and Montana require payout of earned vacation. Most other states follow employer policy.",
    },
    {
      q: "Does sick leave accrue the same way?",
      a: "Often yes, but sick leave payout rules are different. Many employers do not pay out unused sick leave.",
    },
    {
      q: "What if I work part-time?",
      a: "Your allotment is usually prorated by hours worked. Enter your actual annual allotment, not the full-time amount.",
    },
  ],
  relatedToolsHeading: "Related Leave & Time Calculators",
  relatedTools: [
    "pto-calculator",
    "pto-payout-calculator",
    "pto-payout-calculator-illinois",
    "paycheck-calculator",
    "timesheet-calculator",
  ],
};
