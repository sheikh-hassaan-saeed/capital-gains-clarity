import { Tool } from "../types";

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
  howToUse: [],
  faqs: [
    { q: "Why are bonuses taxed differently than regular pay?", a: "Under IRS rules, bonuses are classified as 'supplemental wages'. Because they are paid in addition to your regular salary, employers must withhold taxes using separate guidelines (typically a flat 22% rate) rather than standard paycheck progressive withholding. However, on your annual tax return, bonuses are taxed as ordinary income at your regular marginal rate." },
    { q: "What is the flat tax rate for bonuses?", a: "For the 2026 tax year, the federal flat supplemental withholding rate is 22% on bonuses under $1 million. For the portion of supplemental wages that exceeds $1 million, the withholding rate is 37%." },
    { q: "What is the difference between the Percentage and Aggregate methods?", a: "The Percentage Method applies a flat 22% federal tax withholding directly to the bonus. The Aggregate Method combines the bonus with your regular paycheck and calculates withholding based on your total earnings for that pay period. The aggregate method often results in higher withholding because it temporarily pushes you into a higher tax bracket for that check." },
    { q: "Is FICA tax paid on bonuses?", a: "Yes. Standard FICA payroll taxes (6.2% Social Security and 1.45% Medicare) apply to bonuses. However, if your regular annual salary already exceeds the 2026 Social Security wage base limit of $184,500, no Social Security tax will be withheld from your bonus." },
    { q: "Do pre-tax deductions like 401(k) reduce the tax on my bonus?", a: "If your employer allows it, contributing to a pre-tax traditional 401(k) or HSA from your bonus will reduce the amount of federal and state income tax withheld. However, pre-tax deductions do not reduce FICA (Social Security and Medicare) taxes." },
  ],
  relatedToolsHeading: "Related Calculators",
  relatedTools: ["work-hours-calculator", "s-corp-tax-calculator", "weighted-overtime-calculator"],
};
