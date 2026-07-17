import { Tool } from "../types";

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
  howToUse: [],
  faqs: [
    { q: "What is the difference between an LLC and an S Corp?", a: "An LLC (Limited Liability Company) is a legal business entity formed at the state level. An S Corp (S Corporation) is not a business entity type, but rather a tax status election that an LLC or a C Corporation can make with the IRS by filing Form 2553." },
    { q: "What is a 'reasonable salary' for an S Corp owner?", a: "The IRS requires S Corp shareholder-employees to be paid a reasonable W-2 salary for the services they perform. A common guideline is the 60/40 rule (60% salary, 40% distribution), but it must also align with market rates for similar positions in your industry and geographic area." },
    { q: "How does the QBI deduction differ between a Sole Proprietorship and an S Corp?", a: "For a Sole Proprietor, Qualified Business Income (QBI) is generally net profit minus the 50% self-employment tax deduction. For an S Corp, QBI is the pass-through K-1 profit, which excludes the owner's W-2 salary. However, for high earners, S Corp W-2 wages help unlock the QBI deduction because the deduction is limited to 50% of W-2 wages once taxable income exceeds the 2026 phase-in threshold ($201,750 for Single, $403,500 for Married)." },
    { q: "When does it make sense to elect S Corp status?", a: "Electing S Corp status typically becomes beneficial once net business income (before owner salary) reaches $70,000 to $80,000. Below this level, the administrative costs—such as running payroll software, paying additional CPA fees for corporate tax returns (Form 1120S), and state franchise fees—usually wipe out any self-employment tax savings." },
    { q: "Does an S Corp pay federal income taxes directly?", a: "Generally, no. An S Corp is a pass-through entity. The corporation files an informational tax return (Form 1120S), but the net income or loss passes through to the owners on Schedule K-1. The owners then report this income on their personal tax returns and pay income taxes at their individual rates." },
  ],
  relatedToolsHeading: "Related Calculators",
  relatedTools: ["saas-calculator", "burn-rate-simulator", "work-hours-calculator"],
};
