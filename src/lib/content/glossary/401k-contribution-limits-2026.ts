import { Glossary } from "../types";

export const four01kContributionLimits2026: Glossary = {
  type: "glossary",
  slug: "401k-contribution-limits-2026",
  path: "/glossary/401k-contribution-limits-2026",
  title: "401(k) Contribution Limits 2026 — Employee, Catch-Up, and Total Limits",
  term: "401(k) Contribution Limits 2026",
  definition:
    "The 401(k) contribution limits for 2026 set how much you can put into a 401(k) from your paycheck. The employee elective deferral limit is $24,500, up from $23,500 in 2025. Workers age 50 and older can add a $8,000 catch-up contribution, for a total employee limit of $32,500. Workers ages 60 to 63 can add a larger \"super catch-up\" of $11,250, for a total employee limit of $35,750. The overall limit, including employer contributions such as the company match, is $72,000 for 2026. The $24,500 employee limit is shared between traditional and Roth 401(k) contributions — it is one combined limit, not one per account type.",
  description:
    "The 2026 401(k) limits: $24,500 employee deferral, $32,500 at age 50+, $35,750 at ages 60–63, and a $72,000 overall limit including employer contributions. Full table and worked examples.",
  category: "tax",
  keywords: ["401k contribution limits 2026", "401k limit 2026", "401k catch up 2026", "401k max contribution", "401k super catch up 60-63"],
  relatedTools: ["paycheck-calculator"],
  formulas: [
    {
      label: "How the 2026 Limits Add Up",
      expression: "total_employee_limit = elective_deferral_limit + catch-up_contribution",
      example:
        "Base employee limit: $24,500. Age 50 and over: $24,500 + $8,000 catch-up = $32,500 total employee limit. Ages 60 to 63: $24,500 + $11,250 super catch-up = $35,750 total employee limit. The overall limit including employer contributions is $72,000 — so with a $24,500 employee contribution, an employer could add up to $47,500 more before the overall limit is reached. Your employer match does not count toward your $24,500 employee limit; it counts toward the $72,000 overall limit.",
    },
  ],
  workedExamples: {
    heading: "401(k) Contribution Limits 2026 — Table and Examples",
    intro: "The 2026 limits at a glance, then what they mean for two workers with different contribution levels.",
    columns: ["Limit", "2025", "2026"],
    rows: [
      ["Employee elective deferral limit", "$23,500", "$24,500"],
      ["Catch-up contribution (age 50+)", "$7,500", "$8,000"],
      ["Total employee limit (age 50+)", "$31,000", "$32,500"],
      ["Super catch-up (ages 60–63)", "$11,250", "$11,250"],
      ["Total employee limit (ages 60–63)", "$34,750", "$35,750"],
      ["Overall limit incl. employer contributions", "$70,000", "$72,000"],
    ],
    note: "Example 1: a worker earning $80,000 who contributes 10% of pay puts in $8,000 per year — well under the $24,500 limit. Example 2: a worker maxing out at $24,500 contributes $24,500 / 12 = $2,041.67 per month. Contributions are pre-tax for a traditional 401(k), so they reduce taxable income and take-home pay now.",
  },
  faqs: [
    {
      q: "Does the employer match count toward my $24,500 limit?",
      a: "No. The $24,500 limit applies only to what you contribute from your own paycheck. Your employer's matching contributions and any other employer contributions count toward the $72,000 overall limit instead. That is why the overall limit is much higher than the employee limit.",
    },
    {
      q: "What happens if I over-contribute to my 401(k)?",
      a: "Tell your plan administrator as soon as you notice. The excess amount must be withdrawn by April 15 of the following year, and the excess is taxed as income in the year you contributed it (plus earnings on it are taxed in the year of withdrawal). If it is not corrected in time, the excess can be taxed twice — once when contributed and again when withdrawn in retirement.",
    },
    {
      q: "Do Roth 401(k) and traditional 401(k) contributions share one limit?",
      a: "Yes. The $24,500 employee limit is a single combined limit across both account types. You can split it — for example, $14,500 to traditional and $10,000 to Roth — but the total cannot exceed $24,500 (or $32,500 / $35,750 with catch-up contributions). The tax treatment differs: traditional contributions are pre-tax, Roth contributions are after-tax.",
    },
    {
      q: "Can I change my 401(k) contributions mid-year?",
      a: "Yes, in most plans. You can usually increase, decrease, or stop your contribution rate at any time through your employer's payroll or benefits portal, and the change takes effect in the next pay period or two. Changing your rate does not change the annual limit — it only changes how fast you reach it.",
    },
  ],
};
