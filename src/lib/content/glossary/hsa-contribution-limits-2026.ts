import { Glossary } from "../types";

export const hsaContributionLimits2026: Glossary = {
  type: "glossary",
  slug: "hsa-contribution-limits-2026",
  path: "/glossary/hsa-contribution-limits-2026",
  title: "HSA Contribution Limits 2026 — Self-Only, Family, and Catch-Up Amounts",
  term: "HSA Contribution Limits 2026",
  definition:
    "The HSA contribution limits for 2026 are $4,400 for self-only coverage and $8,750 for family coverage, with an extra $1,000 catch-up contribution allowed if you are 55 or older. A Health Savings Account (HSA) is a tax-advantaged account you can use only if you are enrolled in a high-deductible health plan (HDHP). Contributions are tax-deductible, growth is tax-free, and withdrawals for qualified medical expenses are tax-free — the only triple-tax-advantaged account in the U.S. tax code. You have until April 15, 2027 to make contributions that count toward 2026. Two states break the pattern: California and New Jersey tax HSA contributions at the state level, so an HSA is less valuable if you live in either state.",
  description:
    "The 2026 HSA contribution limits ($4,400 self-only, $8,750 family, $1,000 catch-up), the 2025 vs 2026 comparison, HDHP deductibles, and the California and New Jersey catch.",
  category: "tax",
  keywords: ["hsa contribution limits 2026", "hsa limits 2026", "hsa max contribution 2026", "hsa family limit 2026", "hsa catch up contribution"],
  relatedTools: ["paycheck-calculator"],
  formulas: [
    {
      label: "Your 2026 HSA Limit",
      expression: "max_contribution = coverage_limit + catch_up (if age 55 or older)",
      example:
        "Self-only coverage: $4,400. Family coverage: $8,750. Age 55 or older with self-only coverage: $4,400 + $1,000 = $5,400. Age 55 or older with family coverage: $8,750 + $1,000 = $9,750. Employer contributions count toward the same limit — they do not add on top of it.",
    },
  ],
  workedExamples: {
    heading: "HSA Contribution Limits: 2025 vs 2026",
    intro: "The IRS raises HSA limits most years for inflation. Both limits went up by a small amount from 2025 to 2026; the catch-up contribution stayed at $1,000.",
    columns: ["Limit", "2025", "2026", "Increase"],
    rows: [
      ["Self-only coverage", "$4,300", "$4,400", "$100"],
      ["Family coverage", "$8,550", "$8,750", "$200"],
      ["Catch-up (age 55+)", "$1,000", "$1,000", "$0"],
      ["HDHP minimum deductible, self-only", "—", "$1,700", "—"],
      ["HDHP minimum deductible, family", "—", "$3,400", "—"],
    ],
    note: "2025 figures are from the brief for this page. The deadline to contribute for tax year 2026 is April 15, 2027. The HDHP minimum deductibles for 2026 are $1,700 for self-only coverage and $3,400 for family coverage — your plan must meet those to qualify for an HSA.",
  },
  faqs: [
    {
      q: "What is an HDHP?",
      a: "A high-deductible health plan is a health insurance plan with a higher deductible and lower premiums than a traditional plan. For 2026, a plan qualifies as an HDHP if its minimum deductible is $1,700 for self-only coverage or $3,400 for family coverage. You must be enrolled in an HDHP to open or contribute to an HSA, and you cannot have other disqualifying coverage such as a general-purpose FSA.",
    },
    {
      q: "Can you contribute to an HSA after age 65?",
      a: "You can keep your HSA and spend it after 65, but you can no longer contribute once you enroll in Medicare — Medicare counts as disqualifying coverage. Many people delay Medicare enrollment while still working so they can keep contributing. After 65, you can withdraw HSA money for any purpose without the 20% penalty, though non-medical withdrawals are taxed as income.",
    },
    {
      q: "What happens to unused HSA money?",
      a: "It rolls over. Unlike a flexible spending account (FSA), where unused money is usually lost at year-end, HSA funds carry forward indefinitely and stay yours even if you change jobs or health plans. That is why many people treat an HSA as a long-term savings and retirement account, not just a medical spending account.",
    },
    {
      q: "Do employer contributions count toward the HSA limit?",
      a: "Yes. The $4,400 self-only and $8,750 family limits for 2026 include everything contributed to the account — your payroll contributions, any employer contributions, and any direct contributions you make yourself. Only the $1,000 catch-up for age 55 and older sits on top, and it belongs to the individual account holder, not the family.",
    },
  ],
};
