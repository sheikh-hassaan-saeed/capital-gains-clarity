import { Tool } from "../types";
import { usd } from "@/lib/calculators/money";

export const sCorpTaxCalculator: Tool = {
  type: "tool",
  slug: "s-corp-tax-calculator",
  path: "/tools/s-corp-tax-calculator",
  title: "S Corp Tax Calculator – Compare Tax Savings & Salary (2026 Rules)",
  description: "Calculate tax savings from electing S Corporation status in 2026. Compare self-employment tax, W-2 reasonable salaries, QBI deductions, and state corp fees.",
  category: "business",
  subcategory: "SaaS & Business",
  accentColor: "emerald",
  hero: {
    badge: "SaaS & Business",
    titleMain: "S Corp Tax",
    titleHighlight: "Savings Calculator",
    subtitle: "Compare Sole Proprietorship vs. S Corporation tax liabilities, model reasonable salaries, QBI deductions, and state corp fees using the latest 2026 rules.",
  },
  intro:
    "Operating as a Sole Proprietor or a single-member LLC exposes your entire net business income to self-employment tax. For the 2026 tax year, this includes a 12.4% Social Security tax on earnings up to $184,500, a 2.9% Medicare tax on all earnings, and an additional 0.9% tax for high-income earners. By electing S Corporation status under IRS rules, you split your business profits into a W-2 salary and pass-through distributions. Self-employment tax (FICA) is only paid on the salary component, shielding the remaining profits. However, these savings must be balanced against S Corp administrative costs, state-level franchise taxes (like California's $800 minimum), and shifts in your Section 199A Qualified Business Income (QBI) deduction. Use this calculator to simulate your exact tax comparison and find your financial break-even point.",
  // This tool's body is dominated by bespoke long-form sections (comparison
  // tracks, a rates table, a compliance callout, an "official references"
  // block) that don't fit the standard howToUse/formulas shape used by most
  // tools. Those stay as JSX passed via `extraContent` in page.tsx, the same
  // way blog post prose stays as JSX rather than being forced into data.
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-02",
  howToUse: [
    { step: "1. Enter your net business income", detail: "Your profit before paying yourself, which is what a sole proprietor reports on Schedule C." },
    { step: "2. Set a reasonable W-2 salary", detail: "The salary the S corporation pays you. It has to reflect what the work would cost on the open market." },
    { step: "3. Choose filing status and state", detail: "Filing status sets the federal brackets; the state selection applies any state S corp fees or taxes." },
    { step: "4. Add other income and costs", detail: "Include other household income and the extra costs of running an S corp, such as payroll service and a corporate tax return." },
    { step: "5. Compare the totals", detail: "See the Sole Proprietorship and S Corporation tax totals side by side, with the estimated net savings." },
  ],
  workedExamples: (() => {
    const WAGE_BASE = 184500;
    // Self-employment tax: 15.3% on 92.35% of net earnings (12.4% Social Security up to the base, 2.9% Medicare).
    const seTax = (np: number) => 0.124 * Math.min(np * 0.9235, WAGE_BASE) + 0.029 * np * 0.9235;
    // S corp: the same 15.3% (employer + employee halves) but only on the W-2 salary.
    const fica = (salary: number) => 0.124 * Math.min(salary, WAGE_BASE) + 0.029 * salary;
    const profits = [60000, 80000, 100000, 125000, 150000, 200000];
    return {
      heading: "S Corp vs Sole Proprietor: Payroll Tax Examples",
      intro: "Payroll tax only, assuming the owner pays themselves a W-2 salary of 60% of net profit. The rest of the profit is taken as distributions, which are not subject to self-employment or FICA tax.",
      columns: ["Net business profit", "Owner W-2 salary (60%)", "Self-employment tax (sole proprietor)", "FICA on salary (S corp)", "Payroll tax difference"],
      rows: profits.map((p) => [usd(p, 0), usd(p * 0.6, 0), usd(seTax(p), 0), usd(fica(p * 0.6), 0), usd(seTax(p) - fica(p * 0.6), 0)]),
      note: "An illustration of payroll tax only. It ignores income tax, the QBI deduction, the extra 0.9% Medicare tax, and the cost of payroll, a corporate tax return, and state fees. The salary must be reasonable for the work, and 60% is a rule of thumb, not an IRS rule.",
    };
  })(),
  faqs: [
    {
      q: "What is the difference between an LLC and an S Corp?",
      a: "An LLC is a legal business entity formed at the state level. An S corporation is not an entity type but a tax status that an LLC or a corporation can elect with the IRS by filing Form 2553. The same LLC can be taxed as a sole proprietorship, a partnership, or an S corporation depending on that election.",
    },
    {
      q: "What is a reasonable salary for an S Corp owner?",
      a: "The IRS requires an S corporation owner who does work for the company to be paid a reasonable W-2 salary for those services. A common rule of thumb is around 60% salary and 40% distributions, but the real test is what the company would pay someone else to do the job, based on duties, experience, hours, and industry pay.",
    },
    {
      q: "What is the self-employment tax rate in 2026?",
      a: "Self-employment tax is 15.3% on 92.35% of your net earnings: 12.4% for Social Security on earnings up to the $184,500 wage base, plus 2.9% for Medicare on all earnings. High earners owe an additional 0.9% Medicare tax above $200,000 for single filers. You can deduct half of the self-employment tax when figuring income tax.",
    },
    {
      q: "How does the QBI deduction differ between a sole proprietorship and an S Corp?",
      a: "For a sole proprietor, qualified business income is generally net profit minus the deduction for half of self-employment tax. For an S corporation owner, it is the K-1 profit, which excludes the owner's W-2 salary. For higher earners, limits based on W-2 wages and the type of business can reduce or eliminate the deduction.",
    },
    {
      q: "When does it make sense to elect S Corp status?",
      a: "It typically starts to pay off once net business income reaches roughly $70,000 to $80,000 before the owner's salary. Below that, the added costs of running payroll, paying for a corporate tax return, and meeting state requirements can cancel out the payroll tax savings. Your own numbers decide it, which is what this calculator compares.",
    },
    {
      q: "What happens if an S Corp owner pays themselves too low a salary?",
      a: "The IRS can reclassify distributions as wages and assess the payroll taxes that should have been paid, plus penalties and interest. Setting the salary far below market pay to avoid payroll tax is a well-known audit target. Document how you chose the figure, using what comparable positions in your industry and area pay.",
      affiliate: "payroll",
    },
    {
      q: "Does an S Corp pay federal income tax directly?",
      a: "Generally no. An S corporation is a pass-through entity. It files an informational return, Form 1120-S, and the profit or loss passes to the owners on Schedule K-1. The owners report that income on their personal returns and pay income tax there. Some states, however, charge their own entity-level fee or tax.",
    },
  ],
  relatedToolsHeading: "Related Pay Calculators",
  relatedTools: ["paycheck-calculator", "overtime-calculator", "bonus-tax-calculator", "salary-to-hourly-calculator", "weighted-overtime-calculator", "timesheet-calculator"],
};
