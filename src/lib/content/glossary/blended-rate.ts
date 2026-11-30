import { Glossary } from "../types";

export const blendedRate: Glossary = {
  type: "glossary",
  slug: "blended-rate",
  path: "/glossary/blended-rate",
  title: "Blended Overtime Rate — Weighted Average Regular Rate (FLSA)",
  term: "Blended Overtime Rate",
  definition:
    "The blended overtime rate, also called the weighted average regular rate, is the single hourly rate used to calculate overtime when an employee works two or more jobs at different pay rates in the same workweek. Under the Fair Labor Standards Act (FLSA), the regular rate is total straight-time earnings for the week divided by total hours worked. Overtime hours are then paid at half that regular rate on top of the straight-time pay already earned — not at time and a half of either individual job rate. If you only worked one rate all week, there is nothing to blend: use the standard overtime calculation instead.",
  description:
    "What a blended overtime rate is, how the FLSA weighted-average regular rate is calculated, and a worked example with two pay rates in one week.",
  category: "time",
  keywords: ["blended overtime rate", "blended rate", "weighted average regular rate", "weighted overtime rate"],
  relatedTools: ["weighted-overtime-calculator", "overtime-calculator"],
  formulas: [
    {
      label: "How to Calculate the Blended Rate",
      expression: "regular_rate = total_straight-time_earnings / total_hours_worked",
      example:
        "30 hours at $20/hour plus 20 hours at $25/hour: straight-time pay is (30 × $20) + (20 × $25) = $600 + $500 = $1,100. Total hours are 50, so the regular rate is $1,100 / 50 = $22.00/hour. Overtime is 10 hours over 40, paid at half the regular rate: $22.00 × 0.5 = $11.00/hour premium, $11.00 × 10 = $110 premium pay. Total pay is $1,100 + $110 = $1,210.",
    },
  ],
  workedExamples: {
    heading: "Blended Overtime Example",
    intro: "One week, two rates: 30 hours at $20/hour and 20 hours at $25/hour. Total 50 hours, so 10 overtime hours.",
    columns: ["Job", "Hours", "Rate", "Straight-time pay"],
    rows: [
      ["Job A", "30", "$20.00", "$600.00"],
      ["Job B", "20", "$25.00", "$500.00"],
      ["Total", "50", "$22.00 regular rate", "$1,100.00"],
      ["Overtime premium", "10 hours", "$11.00/hour", "$110.00"],
      ["Total pay", "50 hours", "—", "$1,210.00"],
    ],
    note: "Gross pay before taxes. A non-discretionary bonus earned in the same week is added to straight-time earnings before dividing by total hours.",
  },
  faqs: [
    {
      q: "Is the blended rate the same as time and a half?",
      a: "No. Time and a half applies the 1.5x multiplier to a single hourly rate. The blended rate first averages all rates worked in the week into one regular rate, then pays only the extra half-time premium on overtime hours, because straight-time pay for those hours was already earned at their own rates.",
    },
    {
      q: "When does the blended rate apply?",
      a: "When an employee works two or more jobs or roles at different hourly rates in the same workweek, and the total hours pass 40. It also applies when a non-discretionary bonus is earned in that week, because the bonus changes total straight-time earnings and therefore the regular rate.",
    },
    {
      q: "Do I add the two rates together and divide by two?",
      a: "No — that would be a simple average, and it is wrong when the hours are not equal. The FLSA requires a weighted average: total straight-time earnings divided by total hours worked. In the example above, the simple average of $20 and $25 is $22.50, but the correct weighted regular rate is $22.00.",
    },
    {
      q: "Does the blended rate apply in California?",
      a: "California has its own daily overtime and double-time rules, which take precedence for hours worked in California. The federal blended-rate rule still matters for the weekly calculation and for bonuses. If you work in California, use the California Overtime Calculator first.",
    },
  ],
};
