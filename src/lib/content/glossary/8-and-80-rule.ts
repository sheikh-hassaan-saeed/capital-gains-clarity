import { Glossary } from "../types";

export const eightAndEightyRule: Glossary = {
  type: "glossary",
  slug: "8-and-80-rule",
  path: "/glossary/8-and-80-rule",
  title: "8-and-80 Overtime Rule — How Hospitals Calculate Nurse Overtime",
  term: "8-and-80 Overtime Rule",
  definition:
    "The 8-and-80 overtime rule is a special Fair Labor Standards Act (FLSA) rule, under Section 207(j), that lets hospitals and residential care facilities calculate overtime over a 14-day work period instead of the usual 7-day workweek. Under the rule, an employee earns overtime at 1.5 times their regular rate for hours over 8 in a single workday and for hours over 80 in the 14-day period. It exists because hospitals run on long shifts — a nurse working three 12-hour shifts a week would otherwise trigger daily overtime under some state rules, while the 14-day period smooths out the uneven schedule. An employer must formally elect to use the 8-and-80 system; it is not automatic, and it only applies to hospitals and residential care facilities.",
  description:
    "The FLSA 8-and-80 overtime rule for hospitals and residential care: overtime over 8 hours a day and over 80 hours in 14 days, with two fully worked examples.",
  category: "time",
  keywords: ["8 and 80 rule", "8-and-80 overtime", "nurse overtime rule", "hospital overtime 14 day period", "flsa 207j"],
  relatedTools: ["healthcare-8-and-80-overtime-calculator", "nurse-overtime-calculator"],
  formulas: [
    {
      label: "How the 8-and-80 Rule Works",
      expression: "daily_overtime = hours_over_8_in_a_day; period_overtime = straight-time_hours_over_80_in_14_days; overtime_pay = overtime_hours × regular_rate × 1.5",
      example:
        "A nurse at $30/hour works seven 12-hour shifts in 14 days (84 hours). Daily overtime is (12 − 8) × 7 = 28 hours. Straight-time hours are 8 × 7 = 56, which is under 80, so period overtime is 0. Regular pay is 56 × $30 = $1,680, overtime pay is 28 × $45 = $1,260, and total pay is $1,680 + $1,260 = $2,940.",
    },
    {
      label: "The 80-Hour Period Test",
      expression: "period_overtime = max(0, straight-time_hours_in_14_days − 80)",
      example:
        "A nurse at $30/hour works eleven 8-hour shifts in 14 days (88 hours). Daily overtime is 0, because no day went over 8 hours. Straight-time hours are 88, so period overtime is 88 − 80 = 8 hours. Regular pay is 80 × $30 = $2,400, overtime pay is 8 × $45 = $360, and total pay is $2,400 + $360 = $2,760.",
    },
  ],
  workedExamples: {
    heading: "8-and-80 Overtime Examples",
    intro: "Both nurses earn $30/hour, so their overtime rate is $45/hour. The first works long 12-hour shifts; the second works many 8-hour shifts. The rule catches each one differently.",
    columns: ["Schedule (14 days)", "Total hours", "Daily OT hours", "Period OT hours", "Total pay"],
    rows: [
      ["Seven 12-hour shifts", "84", "28", "0", "$2,940.00"],
      ["Eleven 8-hour shifts", "88", "0", "8", "$2,760.00"],
    ],
    note: "Example 1: regular pay 56 × $30 = $1,680 plus overtime 28 × $45 = $1,260, total $2,940. Example 2: regular pay 80 × $30 = $2,400 plus overtime 8 × $45 = $360, total $2,760. Daily overtime hours do not count toward the 80-hour period total — only straight-time hours do.",
  },
  faqs: [
    {
      q: "Who can use the 8-and-80 rule?",
      a: "Only hospitals and residential care facilities, under FLSA Section 207(j). The employer must elect to use the 14-day work period — it is not automatic, and it cannot be used by other industries, clinics that are not hospitals, or home-care agencies. Employees covered by it are typically nurses, aides, and other hospital staff.",
    },
    {
      q: "Does daily overtime double-count toward the 80-hour period total?",
      a: "No. The two tests are separate. Hours over 8 in a day are paid as daily overtime and are removed from the straight-time count before the 80-hour test. In the first example above, the nurse worked 84 total hours but only 56 straight-time hours, so there was no period overtime on top of the 28 daily overtime hours.",
    },
    {
      q: "What if I work 9 hours one day and 7 hours the next?",
      a: "Under the 8-and-80 system, the 9-hour day gives you 1 hour of daily overtime (9 − 8) at 1.5 times your rate. The 7-hour day is all straight time. For the period test, your straight-time hours are 8 + 7 = 15 for those two days, and only straight-time hours count toward the 80-hour threshold.",
    },
    {
      q: "Does the 8-and-80 rule replace state overtime laws?",
      a: "No. State overtime rules still apply on top of the federal rule, and the employee gets whichever is more generous. California, for example, has its own daily overtime and double-time rules that take precedence for hours worked in California, even if the employer uses the 8-and-80 system for federal purposes.",
    },
  ],
};
