import { Tool } from "../types";
import { illinoisPtoPayout } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const SCENARIOS = [
  { rate: 25, hours: 80 },
  { rate: 30, hours: 80 },
  { rate: 40, hours: 120 },
];

const exampleRows = SCENARIOS.map((s) => {
  const r = illinoisPtoPayout(s.rate, s.hours);
  return [usd(s.rate), num(s.hours), usd(r.grossPayout), usd(r.netBeforeStateTax)];
});

export const ptoPayoutCalculatorIllinois: Tool = {
  type: "tool",
  slug: "pto-payout-calculator-illinois",
  path: "/tools/pto-payout-calculator-illinois",
  title: "Illinois PTO Payout Calculator — Earned Vacation at Separation",
  description:
    "Free Illinois PTO payout calculator. Illinois requires payout of earned, unused vacation at separation under the Wage Payment and Collection Act. Calculate gross and net.",
  category: "tax",
  subcategory: "ILLINOIS • PTO PAYOUT • 820 ILCS 115",
  accentColor: "emerald",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-08",
  keywords: [
    "illinois pto payout calculator",
    "illinois vacation payout laws",
    "820 ilcs 115 pto payout",
    "illinois wage payment and collection act pto",
    "illinois unused vacation pay",
  ],
  aliases: ["illinois vacation payout calculator", "il pto payout calculator", "illinois accrued pto calculator"],
  tags: ["illinois", "pto-payout", "vacation-payout", "820-ilcs-115"],
  concepts: ["illinois-pto-payout", "wage-payment-and-collection-act", "plawa", "supplemental-tax"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "ILLINOIS • PTO PAYOUT • 820 ILCS 115",
    titleMain: "Illinois PTO Payout",
    titleHighlight: "Calculator",
    subtitle:
      "Free Illinois PTO payout calculator. Illinois requires employers to pay out earned, unused vacation when you leave, under the Illinois Wage Payment and Collection Act (820 ILCS 115). Use this calculator to turn unused hours into gross pay and an estimated net after tax.",
  },
  intro:
    "Under Section 5 of the Illinois Wage Payment and Collection Act (820 ILCS 115/5), whenever an employment contract or employer policy provides for paid vacation and an employee resigns, is discharged, or is laid off without having taken all earned vacation, the employer is legally obligated to pay the monetary equivalent of all unused vacation as final compensation at the employee's final rate of pay. Employment agreements cannot provide for forfeiture of earned vacation upon separation. While leave under the Paid Leave for All Workers Act (PLAWA, 820 ILCS 192) is not required to be paid out if tracked separately, any leave merged into a unified PTO bank must be paid out in full. Final compensation in Illinois must be paid at separation if possible, but no later than the next regularly scheduled payday.",
  howToUseHeading: "How to Use the Illinois PTO Payout Calculator",
  howToUse: [
    { step: "1. Choose hourly or salaried", detail: "Enter your regular hourly rate, or switch to salary and enter your annual salary and typical weekly hours." },
    { step: "2. Enter your unused earned vacation hours", detail: "Enter the number of accrued, unused vacation or PTO hours shown on your final pay stub or HR portal." },
    { step: "3. State rule is fixed to Illinois", detail: "Illinois state law requires 100% payout of earned vacation at your final rate of pay upon separation." },
    { step: "4. Read gross payout and estimated net", detail: "Review gross payout, federal supplemental withholding (22%), Social Security (6.2%), Medicare (1.45%), and net before state tax." },
  ],
  formulas: [
    {
      id: "illinois-gross-formula",
      label: "How Illinois PTO Payouts Are Calculated",
      title: "Gross payout",
      expression: "Gross Payout = Hourly Rate × Unused Vacation Hours",
      example: "Example: $30.00 an hour × 80 unused hours = $2,400.00 gross payout.",
    },
    {
      label: "How Illinois PTO Payouts Are Calculated",
      title: "Estimated net before state tax",
      expression: "Net = Gross − (Gross × 22% Federal) − (Gross × 6.2% Social Security) − (Gross × 1.45% Medicare)",
      example: "Example: $2,400.00 − $528.00 − $148.80 − $34.80 = $1,688.40 net before state tax.",
    },
  ],
  workedExamples: {
    heading: "Illinois PTO Payout Examples",
    intro: "Sample gross and estimated net payouts under the 22% federal supplemental flat withholding method.",
    columns: ["Hourly rate", "Unused hours", "Gross", "Net before state tax"],
    rows: exampleRows,
    note: "Amounts reflect federal withholding (22%) and FICA (7.65%). Illinois personal income tax (flat 4.95%) will reduce take-home pay further.",
  },
  commonMistakes: [
    {
      mistake: "Assuming PLAWA leave is always paid out",
      detail: "Mandatory leave under the Paid Leave for All Workers Act does not require payout upon separation if tracked separately from vacation.",
    },
    {
      mistake: "Assuming sick leave is paid out like vacation",
      detail: "Illinois law protects earned vacation time; sick leave is generally not required to be paid out unless company policy provides for it.",
    },
    {
      mistake: "Forgetting that the payout is at final rate of pay, not the rate when the time was earned",
      detail: "Under 820 ILCS 115/5, unused vacation must be cashed out at your current final hourly wage, even if accrued when your rate was lower.",
    },
  ],
  faqs: [
    {
      q: "Does Illinois require PTO payout when I quit?",
      a: "Yes, for earned, unused vacation. Illinois law requires payout at your final rate of pay, whether you quit, are fired, or are laid off.",
    },
    {
      q: "How do I calculate my Illinois PTO payout?",
      a: "Multiply unused hours by your hourly rate. At $30.00 an hour, 80 hours is $2,400.00 gross.",
    },
    {
      q: "Is Paid Leave for All Workers leave paid out?",
      a: "No, if it is tracked separately. If it is merged into a general PTO bank, the balance may have to be paid out as vacation.",
    },
    {
      q: "Can my employer use a use-it-or-lose-it policy in Illinois?",
      a: "A use-by date is allowed with fair notice and a chance to use the time, but earned vacation cannot be forfeited at separation.",
    },
    {
      q: "When must my final pay arrive in Illinois?",
      a: "At separation if possible, but no later than the next regularly scheduled payday.",
    },
    {
      q: "Is PTO payout taxed?",
      a: "Yes. It is taxable wages. Federal withholding can use the 22% flat method when paid separately, plus Social Security and Medicare.",
    },
  ],
  relatedToolsHeading: "Related Leave & Pay Calculators",
  relatedTools: [
    "pto-payout-calculator",
    "pto-calculator",
    "paycheck-calculator",
    "bonus-tax-calculator",
    "california-final-paycheck-calculator",
  ],
};
