import { Glossary } from "../types";

export const takeHomePay: Glossary = {
  type: "glossary",
  slug: "take-home-pay",
  path: "/glossary/take-home-pay",
  title: "How to Calculate Take-Home Pay — Gross Pay to Net Pay",
  term: "Take-Home Pay",
  definition:
    "Take-home pay is the amount of money that actually lands in your bank account after all deductions are taken from your gross pay. It is the same thing as net pay. To calculate it, start with gross pay, then subtract Social Security tax (6.2%), Medicare tax (1.45%), federal income tax, state income tax, and any pre-tax deductions such as a 401(k) contribution or health insurance premium. The fixed-rate deductions are easy to calculate by hand; federal and state income tax are not, because they depend on filing status, W-4 elections, and state. For the exact figure, use the Paycheck Calculator with your salary, pay frequency, filing status, and state.",
  description:
    "How to calculate take-home pay from gross pay, step by step: start with a $5,000 monthly paycheck, subtract verified FICA deductions, and use the Paycheck Calculator for the exact federal and state tax figure.",
  category: "tax",
  keywords: ["how to calculate take home pay", "take home pay", "take home pay calculator", "calculate take home pay", "net pay vs take home pay"],
  relatedTools: ["paycheck-calculator"],
  formulas: [
    {
      label: "How to Calculate Take-Home Pay",
      expression: "take-home_pay = gross_pay − social_security − medicare − federal_income_tax − state_income_tax − pre-tax_deductions",
      example:
        "Start with a $5,000 monthly gross paycheck. Social Security is 6.2% of $5,000 = $310.00. Medicare is 1.45% of $5,000 = $72.50. FICA total is $382.50, leaving $4,617.50 before federal and state income tax. Federal and state income tax then come out of that $4,617.50 — but the exact amount depends on filing status, W-4 elections, and state, so it cannot be calculated from a single rate. Use the Paycheck Calculator for the final take-home figure.",
    },
  ],
  workedExamples: {
    heading: "Take-Home Pay Example: $60,000 Salary",
    intro: "A $60,000 annual salary broken down by pay period, with the fixed FICA deductions applied. Federal and state income tax are not included in these figures — they come out next, and they vary by person.",
    columns: ["Pay period", "Gross pay", "FICA (7.65%)", "Before income tax"],
    rows: [
      ["Monthly", "$5,000.00", "$382.50", "$4,617.50"],
      ["Biweekly", "$2,307.69", "$176.54", "$2,131.15"],
      ["Weekly", "$1,153.85", "$88.27", "$1,065.58"],
      ["Annual", "$60,000.00", "$4,590.00", "$55,410.00"],
    ],
    note: "FICA is Social Security 6.2% plus Medicare 1.45%. On a $5,000 monthly paycheck that is $310.00 Social Security plus $72.50 Medicare. Federal and state income tax still come out of the \"before income tax\" column. The exact take-home figure depends on filing status, W-4 elections, and state — use the Paycheck Calculator.",
  },
  faqs: [
    {
      q: "Is take-home pay the same as net pay?",
      a: "Yes, commonly. Take-home pay and net pay both mean the amount deposited into your bank account after all deductions. Gross pay is the amount before deductions. If a job offer quotes a salary, that number is almost always gross pay, not take-home pay.",
    },
    {
      q: "Why is my take-home pay lower in an overtime week?",
      a: "Federal income tax withholding is calculated as if each paycheck were typical for the whole year. In an overtime week your paycheck is larger, so the withholding formula assumes a higher annual income and withholds a larger share. Your actual tax for the year does not change — the extra withholding is reconciled when you file your tax return.",
    },
    {
      q: "Does a 401(k) contribution raise or lower take-home pay?",
      a: "It lowers take-home pay now, because the contribution comes out of your paycheck before it reaches your bank account. A traditional 401(k) contribution is pre-tax, so it also lowers the income tax withheld on that paycheck — the take-home drop is smaller than the contribution amount. The money is not gone: it goes into your retirement account.",
    },
    {
      q: "How can I increase take-home pay without a raise?",
      a: "Adjust your W-4 if you are over-withholding, or reduce pre-tax contributions such as a 401(k) or HSA. Both raise take-home pay, but both have trade-offs: a W-4 change can mean a smaller refund or a tax bill at filing time, and reducing retirement contributions means less saved for the future. Run the numbers in the Paycheck Calculator before changing anything.",
    },
  ],
};
