import { Glossary } from "../types";

export const grossPayVsNetPay: Glossary = {
  type: "glossary",
  slug: "gross-pay-vs-net-pay",
  path: "/glossary/gross-pay-vs-net-pay",
  title: "Gross Pay vs Net Pay — What's the Difference?",
  term: "Gross Pay vs Net Pay",
  definition:
    "Gross pay is the total amount you earn before any deductions — your salary or hourly wages before taxes and other withholdings. Net pay, also called take-home pay, is what actually lands in your bank account after deductions are taken out. The difference between the two is everything your employer withholds: Social Security tax, Medicare tax, federal and state income tax, and any pre-tax contributions or deductions such as a 401(k) or health insurance premiums. Two workers with the same gross pay can have different net pay, because deductions depend on filing status, W-4 elections, state, and benefit choices.",
  description:
    "Gross pay is what you earn before deductions; net pay is what you take home. A $60,000 salary broken down by pay period, with verified FICA rates and what actually comes out of a paycheck.",
  category: "tax",
  keywords: ["gross pay vs net pay", "gross vs net pay", "gross pay meaning", "net pay meaning", "gross pay vs take home pay"],
  relatedTools: ["paycheck-calculator"],
  formulas: [
    {
      label: "Gross Pay by Pay Period",
      expression: "gross_per_period = annual_salary / pay_periods_per_year",
      example:
        "On a $60,000 salary: gross monthly = $60,000 / 12 = $5,000.00; gross biweekly = $60,000 / 26 = $2,307.69; gross weekly = $60,000 / 52 = $1,153.85. Deductions are then taken from each paycheck's gross amount. The two deductions with fixed rates are Social Security at 6.2% and Medicare at 1.45%, a combined FICA rate of 7.65%. On a $5,000 monthly gross paycheck, Social Security is $310.00 and Medicare is $72.50, so FICA alone is $382.50, leaving $4,617.50 before federal and state income tax.",
    },
  ],
  workedExamples: {
    heading: "Gross vs Net Pay Example: $60,000 Salary",
    intro: "A worker on a $60,000 salary. Gross pay is the same every period; net pay is what is left after deductions.",
    columns: ["Pay period", "Gross pay", "FICA (7.65%)", "Before income tax"],
    rows: [
      ["Monthly", "$5,000.00", "$382.50", "$4,617.50"],
      ["Biweekly", "$2,307.69", "$176.54", "$2,131.15"],
      ["Weekly", "$1,153.85", "$88.27", "$1,065.58"],
      ["Annual", "$60,000.00", "$4,590.00", "$55,410.00"],
    ],
    note: "FICA is Social Security 6.2% plus Medicare 1.45%. The \"before income tax\" column is not take-home pay: federal income tax and state income tax still come out, and those depend on filing status, W-4 elections, and state. Use the Paycheck Calculator for the exact take-home figure.",
  },
  faqs: [
    {
      q: "Is net pay the same as take-home pay?",
      a: "Yes. Net pay and take-home pay mean the same thing: the amount deposited into your bank account after all deductions. \"Gross pay\" is the amount before deductions, and it is usually the number quoted in a salary offer or job listing.",
    },
    {
      q: "Why does my net pay change when I get a raise?",
      a: "A raise increases gross pay, and most deductions are percentages of gross pay, so they rise too. Social Security and Medicare take 7.65% of the higher amount, and a higher income can push you into a higher federal income tax bracket for the extra dollars. Net pay still goes up — just by less than the full raise.",
    },
    {
      q: "Does overtime change gross pay or net pay?",
      a: "Both. Overtime pay is added to gross pay first, so the gross amount for that week is higher. Then deductions are calculated on the higher gross, so more is withheld — but net pay is still higher than in a week without overtime, because only a portion of the extra pay is withheld.",
    },
    {
      q: "Can net pay ever be higher than gross pay?",
      a: "No. Net pay is gross pay minus deductions, and deductions are never negative. The only way a paycheck looks larger than gross pay is if it includes a reimbursement, such as a mileage or expense repayment, which is not pay and is not taxed — that money is separate from wages.",
    },
  ],
};
