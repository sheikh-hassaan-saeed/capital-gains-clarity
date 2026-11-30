import { Glossary } from "../types";

export const socialSecurityWageBase2026: Glossary = {
  type: "glossary",
  slug: "social-security-wage-base-2026",
  path: "/glossary/social-security-wage-base-2026",
  title: "Social Security Wage Base 2026 — $184,500 Limit and Maximum Tax",
  term: "Social Security Wage Base 2026",
  definition:
    "The Social Security wage base is the maximum amount of earnings in a year that are subject to the Social Security tax. For 2026, the wage base is $184,500, up from $176,100 in 2025. Social Security tax is 6.2% of wages up to the wage base, so the maximum Social Security tax an employee pays in 2026 is $11,439.00. Earnings above the wage base are not taxed for Social Security at all — but Medicare tax is different: it has no cap, so Medicare is charged on every dollar of wages.",
  description:
    "The 2026 Social Security wage base is $184,500 with a maximum employee tax of $11,439.00. See the 2025 vs 2026 comparison, a worked example at $200,000, and how Medicare differs.",
  category: "tax",
  keywords: ["social security wage base 2026", "social security tax limit", "social security max tax 2026", "wage base 2026", "social security cap"],
  relatedTools: ["paycheck-calculator"],
  formulas: [
    {
      label: "Maximum Social Security Tax for 2026",
      expression: "max_social_security_tax = wage_base × 6.2%",
      example:
        "In 2026 the wage base is $184,500, so the maximum employee Social Security tax is $184,500 × 6.2% = $11,439.00. In 2025 the wage base was $176,100, so the maximum was $176,100 × 6.2% = $10,918.20. The 2026 maximum is $520.80 higher than in 2025. Medicare is separate and has no cap: it is 1.45% on all wages, plus a 0.9% Additional Medicare Tax on wages over $200,000 (single) or $250,000 (married filing jointly).",
    },
  ],
  workedExamples: {
    heading: "Social Security Wage Base Example: $200,000 Salary in 2026",
    intro: "A worker earning $200,000 in 2026 hits the wage base during the year. Social Security stops at $184,500, but Medicare is charged on the full $200,000.",
    columns: ["Item", "Wages taxed", "Rate", "Tax"],
    rows: [
      ["Social Security tax", "$184,500 (first $184,500 only)", "6.2%", "$11,439.00"],
      ["Social Security on remaining wages", "$15,500 (not taxed)", "0%", "$0.00"],
      ["Medicare tax", "$200,000 (all wages)", "1.45%", "$2,900.00"],
      ["Total Social Security + Medicare", "—", "—", "$14,339.00"],
    ],
    note: "Gross pay before federal and state income tax. The $200,000 salary does not trigger the 0.9% Additional Medicare Tax for a single filer, because that tax applies only to wages over $200,000.",
  },
  faqs: [
    {
      q: "What happens when you hit the Social Security wage base mid-year?",
      a: "Social Security tax stops being withheld from your paychecks once your year-to-date wages reach $184,500. Your later paychecks in the year are bigger because that 6.2% deduction disappears. Medicare tax keeps being withheld on every dollar, because Medicare has no wage base.",
    },
    {
      q: "Does the Social Security wage base apply per employer?",
      a: "Yes. The wage base is applied separately by each employer. If you change jobs mid-year, your new employer starts withholding Social Security tax from your first paycheck there, even if you already reached the wage base with your previous employer. If you overpay Social Security tax across employers in a year, you claim the excess back as a credit on your federal tax return.",
    },
    {
      q: "Is the wage base the same for self-employed workers?",
      a: "Yes, the same $184,500 wage base applies to self-employment income, but self-employed workers pay both the employee and employer shares of Social Security and Medicare — 12.4% Social Security (up to the wage base) and 2.9% Medicare (on all income). The 0.9% Additional Medicare Tax over $200,000 single or $250,000 married also applies to self-employment income.",
    },
    {
      q: "Why is there a wage base at all?",
      a: "Social Security benefits are also capped: only earnings up to the wage base count toward your Social Security benefit calculation. The tax cap mirrors the benefit cap, so earnings above the wage base are neither taxed nor credited toward benefits. Medicare benefits are not tied to a wage cap, which is why Medicare tax has no limit.",
    },
  ],
};
