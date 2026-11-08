import { Tool } from "../types";
import { ptoPayout } from "@/lib/calculators/pay";
import { usd } from "@/lib/calculators/money";

const CASES: [number, number][] = [[18, 40], [25, 80], [30, 80], [40, 120], [50, 120], [60, 160]];
const rows = CASES.map(([rate, hours]) => {
  const p = ptoPayout(rate, hours);
  return [usd(rate), String(hours), usd(p.gross), usd(p.federalWithholding), usd(p.socialSecurity + p.medicare), usd(p.net)];
});

const ex = ptoPayout(30, 80);

export const ptoPayoutCalculator: Tool = {
  type: "tool",
  slug: "pto-payout-calculator",
  path: "/tools/pto-payout-calculator",
  title: "PTO Payout Calculator – Unused Vacation Pay When You Quit",
  description:
    "Free PTO payout calculator. Turn unused vacation hours into gross pay, estimate withholding, and see whether your state requires payout when you leave.",
  category: "time",
  subcategory: "Time Off & Leave",
  accentColor: "emerald",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-08",
  keywords: ["pto payout calculator", "unused vacation pay calculator", "accrued pto payout", "vacation payout when you quit"],
  aliases: ["vacation payout calculator", "unused pto pay calculator", "accrued vacation payout"],
  tags: ["pto", "payout", "final-paycheck", "vacation"],
  concepts: ["pto-payout", "accrued-vacation", "final-paycheck", "supplemental-wages"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "Time Off & Leave",
    titleMain: "PTO Payout",
    titleHighlight: "Calculator",
    subtitle: "Free PTO payout calculator for US workers. Convert your unused vacation hours into gross pay, estimate what's withheld, and see your state's payout rule.",
  },
  intro:
    "When you leave a job with unused paid time off, whether you get paid for it depends on where you work and what your employer's policy says. This PTO payout calculator multiplies your accrued hours by your hourly rate, which for a salaried worker means annual salary divided by the hours you work in a year. It then estimates federal withholding using the 22% flat method for one-time supplemental pay, plus Social Security and Medicare, so you can see roughly what the payout is worth after tax. A state selector shows whether your state requires payout.",
  howToUseHeading: "How to Use the PTO Payout Calculator",
  howToUse: [
    { step: "1. Choose hourly or salary", detail: "Enter your hourly rate, or switch to salary and enter your annual salary and weekly hours." },
    { step: "2. Enter your unused PTO hours", detail: "Add the accrued, unused hours on your most recent pay stub or in your HR portal." },
    { step: "3. Select your state", detail: "The result shows whether state law requires payout or leaves it to your employer's policy." },
    { step: "4. Read the payout", detail: "See gross payout, estimated federal withholding and FICA, and what remains before state tax." },
  ],
  formulas: [
    {
      id: "pto-payout",
      label: "PTO Payout Formula",
      title: "Gross payout",
      expression: "Payout = Hourly rate × Unused PTO hours",
      example: `Example: ${usd(30)} an hour × 80 unused hours = ${usd(ex.gross)}.`,
    },
    {
      label: "PTO Payout Formula",
      title: "Hourly rate from a salary",
      expression: "Hourly rate = Annual salary ÷ (Hours per week × 52)",
      example: "Example: a $62,400 salary at 40 hours a week is $62,400 ÷ 2,080 = $30 an hour.",
    },
    {
      label: "PTO Payout Formula",
      title: "Estimated take-home",
      expression: "Net = Payout − 22% federal withholding − 6.2% Social Security − 1.45% Medicare",
      example: `Example: ${usd(ex.gross)} − ${usd(ex.federalWithholding)} − ${usd(ex.socialSecurity)} − ${usd(ex.medicare)} = ${usd(ex.net)}, before any state income tax.`,
    },
  ],
  workedExamples: {
    heading: "PTO Payout Examples",
    intro: "Payouts at common wages and balances, using the 22% federal flat method for supplemental wages plus Social Security and Medicare.",
    columns: ["Hourly rate", "Unused PTO hours", "Gross payout", "Federal withholding (22%)", "Social Security + Medicare", "Net before state tax"],
    rows,
    note: "Withholding on the payout can differ from your actual tax: employers may combine it with your final regular paycheck, and you settle the difference when you file. State income tax is not included.",
  },
  faqs: [
    {
      q: "Do employers have to pay out unused PTO when you quit?",
      a: "It depends on your state. California, Colorado, Illinois, and Montana require employers to pay out earned, unused vacation or PTO at separation. Most other states leave it to the employer's written policy or contract, and a few add conditions. If your handbook promises payout, the employer generally must honor it.",
    },
    {
      q: "Does California require PTO payout when I quit?",
      a: "Yes. Accrued, unused vacation is wages in California and must be paid at your final rate of pay. Use-it-or-lose-it forfeiture of vested vacation is not allowed.",
    },
    {
      q: "How do I calculate my PTO payout?",
      a: `Multiply your unused PTO hours by your hourly rate. If you are salaried, divide your annual salary by the hours you work in a year, usually 2,080, to get an hourly rate first. For example, 80 unused hours at ${usd(30)} an hour is ${usd(ex.gross)} in gross pay before taxes.`,
    },
    {
      q: "Is PTO payout taxed differently than regular pay?",
      a: "A PTO payout is supplemental wages. Federal withholding on it can use the 22% flat rate when it is paid separately from regular wages, and it is also subject to Social Security and Medicare tax and state withholding. If it is combined with your final regular paycheck, withholding is calculated the same way as regular pay.",
      affiliate: "payroll",
    },
    {
      q: "What does use-it-or-lose-it mean for PTO?",
      a: "A use-it-or-lose-it policy makes unused PTO disappear at a set date, usually year end. California prohibits it for vested vacation because earned vacation is treated as wages. Some other states allow it if the policy is clear and employees have a fair chance to use their time. Check your state law and handbook before assuming your balance will expire.",
    },
    {
      q: "Does PTO payout include sick leave?",
      a: "Usually not. Many states treat sick leave differently from vacation, and employers often do not pay out unused sick time at separation unless their policy or contract says so. If your employer combines vacation and sick time into one PTO bank, the whole balance may be treated as vacation. Read your policy to see how your hours are classified.",
    },
    {
      q: "When must my final paycheck with PTO be paid?",
      a: "Timing is set by state law. California requires final wages, including earned vacation, immediately when you are fired and within 72 hours if you quit without notice. Other states allow the next regular payday or a set number of days. Your state labor department publishes the deadline for final paychecks.",
    },
    {
      q: "Can I negotiate PTO payout if my state doesn't require it?",
      a: "Yes. When the law leaves payout to the employer, it can still be part of a negotiated exit, a severance agreement, or a standard offer letter. Ask about it before signing an agreement or giving notice, since after a resignation your leverage is limited. Get any promise in writing so it is easy to enforce.",
    },
  ],
  relatedToolsHeading: "Related Pay & Leave Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "california-final-paycheck-calculator",
    "pto-payout-calculator-illinois",
    "pto-calculator",
    "bonus-tax-calculator",
    "salary-to-hourly-calculator",
    "holiday-pay-calculator",
  ],
};
