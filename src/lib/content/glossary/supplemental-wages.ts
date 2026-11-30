import { Glossary } from "../types";

export const supplementalWages: Glossary = {
  type: "glossary",
  slug: "supplemental-wages",
  path: "/glossary/supplemental-wages",
  title: "Supplemental Wages — How Bonuses Are Taxed (22% Flat Withholding)",
  term: "Supplemental Wages",
  definition:
    "Supplemental wages are pay you receive on top of your regular salary or hourly wages — bonuses, commissions, severance pay, back pay, overtime pay above your regular rate, and taxable fringe benefits are all supplemental wages. The IRS lets employers withhold federal income tax on them at a flat rate instead of using your W-4: 22% on supplemental wages up to $1,000,000 in a year, and 37% on any supplemental wages above $1,000,000. That flat withholding is not your final tax rate — it is only an estimate collected at payment time, and the difference is settled when you file your tax return. Supplemental wages are still subject to Social Security tax up to the annual wage base and to Medicare tax.",
  description:
    "What supplemental wages are, the 22% flat federal withholding rate up to $1 million and 37% above it, and worked examples for a $5,000 bonus and $1,200,000 in supplemental wages.",
  category: "tax",
  keywords: ["supplemental wages", "supplemental wage withholding", "bonus tax rate 22 percent", "supplemental wages tax rate", "how are bonuses taxed"],
  relatedTools: ["bonus-tax-calculator"],
  formulas: [
    {
      label: "Federal Withholding on Supplemental Wages",
      expression: "withholding = (supplemental_wages_up_to_$1,000,000 × 22%) + (supplemental_wages_over_$1,000,000 × 37%)",
      example:
        "$5,000 bonus: $5,000 × 22% = $1,100 withheld for federal income tax, before state tax and FICA. $1,200,000 in supplemental wages in one year: the first $1,000,000 × 22% = $220,000, plus the remaining $200,000 × 37% = $74,000, for total federal withholding of $294,000.",
    },
  ],
  workedExamples: {
    heading: "Supplemental Wage Withholding Examples",
    intro: "The flat 22% rate applies to the first $1,000,000 of supplemental wages in a year. Above that, the rate jumps to 37% — but only on the amount over $1,000,000.",
    columns: ["Supplemental wages", "At 22% (first $1M)", "At 37% (over $1M)", "Federal withholding"],
    rows: [
      ["$5,000 bonus", "$1,100.00", "$0.00", "$1,100.00"],
      ["$1,000,000", "$220,000.00", "$0.00", "$220,000.00"],
      ["$1,200,000", "$220,000.00", "$74,000.00", "$294,000.00"],
    ],
    note: "These figures are federal income tax withholding only. State income tax and FICA (Social Security up to the annual wage base, plus Medicare) are withheld separately. Your actual tax on the bonus is settled when you file your return.",
  },
  faqs: [
    {
      q: "Is supplemental wage withholding the same as my final tax rate?",
      a: "No. The 22% (or 37%) flat rate is only withholding — an estimate your employer collects when the payment is made. When you file your tax return, the bonus is taxed at your actual marginal rate along with the rest of your income. If 22% was too much, you get a refund; if it was too little, you owe the difference.",
    },
    {
      q: "Can my employer use the aggregate method instead of the flat 22%?",
      a: "Yes. Instead of the flat-rate method, an employer can add the supplemental payment to your regular wages for that pay period and withhold using your W-4 as if it were all regular pay — this is the aggregate method. Which method leaves you with more take-home pay in that paycheck depends on your W-4 and how large the bonus is, but the total tax for the year is the same either way.",
    },
    {
      q: "Are supplemental wages subject to Social Security and Medicare?",
      a: "Yes. Supplemental wages are wages for FICA purposes, so Social Security tax applies up to the annual Social Security wage base and Medicare tax applies to all of it, including any amount over the wage base. The 22% and 37% flat rates are federal income tax withholding only — FICA is calculated separately.",
    },
    {
      q: "What counts as supplemental wages?",
      a: "Bonuses, commissions, severance pay, back pay, overtime pay above the regular rate, taxable fringe benefits, awards, prizes, and retroactive pay increases. Regular salary and hourly wages paid on the normal schedule are not supplemental wages, even if the amount varies from week to week.",
    },
  ],
};
