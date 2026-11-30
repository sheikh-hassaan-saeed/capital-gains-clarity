import { Glossary } from "../types";

export const ptoAccrual: Glossary = {
  type: "glossary",
  slug: "pto-accrual",
  path: "/glossary/pto-accrual",
  title: "PTO Accrual — How Paid Time Off Accumulates Per Paycheck",
  term: "PTO Accrual",
  definition:
    "PTO accrual is the way paid time off builds up gradually over time instead of being handed out all at once. Under an accrual system, you earn a small amount of PTO with each pay period you work — for example, a few hours per paycheck — and your available balance grows until you use it. The alternative is front-loading, where your employer gives you the full year's PTO on January 1 or on your start date. Accrual is common because it ties time off to time worked: if you leave mid-year, you have only earned the PTO that has accrued so far.",
  description:
    "What PTO accrual means, how to calculate how much PTO you earn per pay period, and a worked example showing your balance after 10 paychecks.",
  category: "time",
  keywords: ["pto accrual", "how does pto accrue", "pto accrual rate", "accrued pto", "pto per paycheck"],
  relatedTools: ["pto-accrual-calculator", "pto-calculator"],
  formulas: [
    {
      label: "How Much PTO You Earn Per Pay Period",
      expression: "accrual_per_pay_period = annual_pto_hours / pay_periods_per_year",
      example:
        "120 hours of PTO per year, paid biweekly (26 pay periods): 120 / 26 = 4.62 hours of PTO earned per paycheck. With 80 hours per year instead: 80 / 26 = 3.08 hours per paycheck. Semi-monthly pay (24 periods) with 120 hours a year would be 120 / 24 = 5.00 hours per paycheck.",
    },
    {
      label: "Your PTO Balance",
      expression: "pto_balance = (accrual_per_pay_period × pay_periods_worked) − pto_hours_used",
      example:
        "At 4.62 hours per paycheck, after 10 pay periods you have accrued 46.15 hours (using the unrounded rate of 4.615 hours; 4.62 × 10 would show 46.20 by rounding alone). If you then use 8 hours, your balance is 46.15 − 8 = 38.15 hours.",
    },
  ],
  workedExamples: {
    heading: "PTO Accrual Example",
    intro: "You get 120 hours of PTO per year and are paid biweekly, which means 26 pay periods a year. Here is how your balance builds up.",
    columns: ["After", "Hours accrued", "Hours used", "Balance"],
    rows: [
      ["1 pay period", "4.62", "0", "4.62"],
      ["5 pay periods", "23.08", "0", "23.08"],
      ["10 pay periods", "46.15", "0", "46.15"],
      ["10 pay periods, after a day off", "46.15", "8.00", "38.15"],
      ["26 pay periods (full year)", "120.00", "8.00", "112.00"],
    ],
    note: "Accrual is calculated on the unrounded rate (120 / 26 = 4.615 hours per period), so the 10-period total is 46.15 hours, not 46.20. Your employer may cap how much PTO you can bank, so check your policy for a maximum accrual limit.",
  },
  faqs: [
    {
      q: "What counts toward PTO accrual?",
      a: "It depends on your employer's policy. Most plans accrue PTO on hours actually worked; some also accrue during paid holidays, sick leave, or vacation, and some do not. Overtime hours sometimes count and sometimes do not. Your employee handbook or HR department can tell you exactly which hours earn PTO at your company.",
    },
    {
      q: "Does unused PTO expire?",
      a: "Sometimes. Some employers let unused PTO roll over into the next year, often with a cap, while others have a use-it-or-lose-it policy where unused hours disappear at year-end. A few states restrict use-it-or-lose-it rules — California, for example, treats earned vacation as wages that cannot be forfeited. Check your state law and your employer's policy.",
    },
    {
      q: "Is accrued PTO paid out when you quit?",
      a: "It varies by state. Illinois requires employers to pay out all earned, unused PTO when you leave. In most other states, payout depends on your employer's written policy — many pay it out, but some do not, and state law may or may not require it. If you are planning to leave a job, check your state rules and your handbook before your last day.",
    },
    {
      q: "What is the difference between front-loaded and accrual PTO?",
      a: "Front-loaded PTO gives you the full year's allotment up front, on January 1 or your start date, so you can use it immediately. Accrual PTO earns a little each pay period, so early in the year you may not have enough banked for a long trip. Front-loading is simpler and more flexible for employees; accrual protects employers when someone leaves early in the year.",
    },
  ],
};
