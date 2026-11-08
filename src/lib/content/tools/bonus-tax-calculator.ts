import { Tool } from "../types";
import { supplementalPayout } from "@/lib/calculators/payroll";
import { usd } from "@/lib/calculators/money";

export const bonusTaxCalculator: Tool = {
  type: "tool",
  slug: "bonus-tax-calculator",
  path: "/tools/bonus-tax-calculator",
  title: "Bonus Tax Calculator – 2026 Net Take-Home Pay (Flat Tax)",
  description: "Calculate your net take-home bonus check using standard IRS supplemental wage rules for 2026. Compare flat 22% percentage and aggregate payroll methods.",
  category: "tax",
  subcategory: "Payroll & Personal Finance",
  accentColor: "amber",
  hero: {
    badge: "Payroll & Personal Finance",
    titleMain: "Bonus Tax",
    titleHighlight: "Calculator",
    subtitle: "Calculate your estimated net take-home bonus pay using 2026 IRS rules. Compare Percentage and Aggregate withholding methods, and estimate your tax return refund.",
  },
  intro:
    "Receiving a bonus is always exciting, but seeing the tax withholding on your check can be a surprise. The IRS classifies bonuses as **supplemental wages**, which are subject to different tax withholding rules than your standard paychecks. Most employers use the **Percentage Method**, applying a flat 22% federal tax withholding rate to your bonus. If your employer uses the **Aggregate Method** instead, the withholding can be even higher because it simulates a temporarily higher tax bracket. Furthermore, standard FICA payroll taxes apply, but they are limited by annual wage base caps (for 2026, Social Security taxes cease after $184,500 in total wages). Use this calculator to estimate your actual net take-home bonus, FICA tax allocations, state withholding rates, and discover if you will receive a tax refund at the end of the year.",
  // This tool has no section titled "How to Use This Calculator" and no
  // single clean formula card — the body is dominated by bespoke long-form
  // sections (a two-track method comparison, a FICA caps callout, a
  // withholding-vs-liability explainer, and a state rates table). Those stay
  // as JSX passed via `extraContent` in page.tsx, the same way s-corp-tax-calculator
  // handles its bespoke sections.
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-08",
  howToUse: [
    { step: "1. Enter your bonus amount", detail: "The gross bonus before any taxes are withheld." },
    { step: "2. Enter your annual salary", detail: "Used to estimate your tax bracket and whether you have already passed the Social Security wage base." },
    { step: "3. Choose your filing status and state", detail: "Filing status sets the federal brackets, and your state sets the state withholding rate." },
    { step: "4. Pick the withholding method", detail: "Percentage uses the flat 22% rate; Aggregate combines the bonus with your regular paycheck. Your employer chooses which applies." },
    { step: "5. Add pre-tax deductions", detail: "Use the deductions slider for 401(k) or HSA contributions taken from the bonus, then read your net take-home." },
  ],
  workedExamples: (() => {
    const bonuses = [1000, 2500, 5000, 10000, 25000, 50000];
    return {
      heading: "Bonus Tax Examples",
      intro: "What is withheld from a bonus using the flat 22% federal method plus Social Security and Medicare. State income tax is not included.",
      columns: ["Bonus", "Federal (22%)", "Social Security (6.2%)", "Medicare (1.45%)", "Total withheld", "Net bonus"],
      rows: bonuses.map((b) => {
        const r = supplementalPayout(b);
        return [usd(b, 0), usd(r.federalWithholding), usd(r.socialSecurity), usd(r.medicare), usd(b - r.net), usd(r.net)];
      }),
      note: "Assumes your wages for the year are still under the $184,500 Social Security wage base. Once you pass it, no Social Security tax is withheld on additional pay.",
    };
  })(),
  faqs: [
    {
      q: "Why are bonuses taxed differently than regular pay?",
      a: "The IRS classifies bonuses as supplemental wages, so employers withhold on them using separate rules, usually a flat 22% federal rate, instead of the paycheck withholding tables. On your tax return, though, the bonus is simply added to your other income and taxed at your regular bracket rates. The flat rate is just how much is withheld up front.",
    },
    {
      q: "What is the flat tax rate for bonuses?",
      a: "For 2026, federal withholding on supplemental wages is a flat 22% on bonuses up to $1 million in a year. Any supplemental wages above $1 million are withheld at 37%, the top rate. These flat rates apply when the bonus is paid separately and the employer uses the percentage method. State withholding and FICA are added on top.",
    },
    {
      q: "How much of a $5,000 bonus do I keep?",
      a: `Using the flat 22% method, federal withholding on a ${usd(5000, 0)} bonus is ${usd(supplementalPayout(5000).federalWithholding, 0)}, Social Security is ${usd(supplementalPayout(5000).socialSecurity, 0)}, and Medicare is ${usd(supplementalPayout(5000).medicare, 2)}, leaving about ${usd(supplementalPayout(5000).net)} before state tax. Your state's income tax, if any, comes out of that remaining amount as well.`,
    },
    {
      q: "What is the difference between the Percentage and Aggregate methods?",
      a: "The Percentage method applies a flat 22% federal withholding directly to the bonus. The Aggregate method adds the bonus to your regular paycheck and withholds based on the combined total, as if that larger amount were your pay for the period. Aggregate can withhold more, because it temporarily pushes the paycheck into higher withholding. Your employer picks the method.",
    },
    {
      q: "Is FICA tax paid on bonuses?",
      a: "Yes. Social Security at 6.2% and Medicare at 1.45% apply to bonuses just like regular wages. The exception is Social Security when your wages for the year already exceed the 2026 wage base of $184,500: no more Social Security tax is withheld after that point, though Medicare continues, with an extra 0.9% on wages above $200,000.",
    },
    {
      q: "Do pre-tax deductions like a 401(k) reduce the tax on my bonus?",
      a: "If your employer allows it, contributing part of your bonus to a pre-tax traditional 401(k) or HSA lowers the federal and state income tax withheld on it. These deductions do not reduce Social Security or Medicare tax, which are still taken on the full bonus. Roth contributions come out after tax and do not reduce withholding.",
    },
    {
      q: "Can I get the tax withheld from my bonus back?",
      a: "Possibly. Withholding is only a prepayment, not your final tax. If the flat 22% withheld on your bonus is more than the tax you actually owe at your bracket, the difference comes back as a refund when you file, assuming your total withholding for the year exceeds your total tax. If you fall in a higher bracket, you may owe more instead.",
      affiliate: "payroll",
    },
  ],
  relatedToolsHeading: "Related Pay Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "no-tax-on-overtime-calculator",
    "pto-payout-calculator",
    "salary-to-hourly-calculator",
    "time-and-a-half-calculator",
    "s-corp-tax-calculator",
  ],
};
