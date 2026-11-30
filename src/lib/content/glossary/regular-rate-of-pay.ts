import { Glossary } from "../types";

export const regularRateOfPay: Glossary = {
  type: "glossary",
  slug: "regular-rate-of-pay",
  path: "/glossary/regular-rate-of-pay",
  title: "Regular Rate of Pay — The FLSA Rate That Sets Your Overtime",
  term: "Regular Rate of Pay",
  definition:
    "The regular rate of pay is the single hourly rate the Fair Labor Standards Act (FLSA) uses to calculate overtime. It is total straight-time earnings for the workweek divided by total hours worked — not simply the rate printed on your pay stub. If you worked at one rate all week, your regular rate is just that rate. But if you worked two jobs at different rates, earned a non-discretionary bonus, or got a shift differential, those earnings change the regular rate, and therefore change what your overtime is worth. Overtime hours are paid at half the regular rate on top of straight-time pay, which works out to 1.5 times the regular rate in total.",
  description:
    "What the regular rate of pay is, how to calculate it from total straight-time earnings, what is included and excluded, and a worked example with two pay rates.",
  category: "time",
  keywords: ["regular rate of pay", "flsa regular rate", "how to calculate regular rate", "regular rate overtime", "weighted average regular rate"],
  relatedTools: ["weighted-overtime-calculator", "overtime-calculator"],
  formulas: [
    {
      label: "How to Calculate the Regular Rate",
      expression: "regular_rate = total_straight-time_earnings / total_hours_worked",
      example:
        "30 hours at $20/hour plus 20 hours at $25/hour: straight-time earnings are (30 × $20) + (20 × $25) = $600 + $500 = $1,100. Total hours are 50, so the regular rate is $1,100 / 50 = $22.00/hour. The overtime premium is half the regular rate: $22.00 × 0.5 = $11.00 per overtime hour.",
    },
  ],
  workedExamples: {
    heading: "Regular Rate Example",
    intro: "One week, two rates: 30 hours at $20/hour and 20 hours at $25/hour. The regular rate is the weighted average, not a simple average.",
    columns: ["Job", "Hours", "Rate", "Straight-time pay"],
    rows: [
      ["Job A", "30", "$20.00", "$600.00"],
      ["Job B", "20", "$25.00", "$500.00"],
      ["Total", "50", "$22.00 regular rate", "$1,100.00"],
      ["Overtime premium", "10 hours", "$11.00/hour", "$110.00"],
    ],
    note: "The simple average of $20 and $25 is $22.50, but the correct regular rate is $22.00 because more hours were worked at the lower rate. A non-discretionary bonus earned in the same week is added to the $1,100 before dividing, which raises the regular rate.",
  },
  faqs: [
    {
      q: "Is the regular rate the same as my hourly rate?",
      a: "Only if you worked at one rate all week and earned nothing else that counts. The moment you work a second rate, earn a non-discretionary bonus, or receive a shift differential, your regular rate becomes the weighted average of all straight-time earnings divided by all hours worked — which will differ from any single hourly rate.",
    },
    {
      q: "How do bonuses change the regular rate?",
      a: "Non-discretionary bonuses — ones you earn by meeting a target, like a production or attendance bonus — are added to straight-time earnings before dividing by total hours, which raises the regular rate and therefore your overtime pay. Discretionary bonuses, where the employer decides the amount after the fact with no prior promise, are excluded.",
    },
    {
      q: "What is included in the regular rate?",
      a: "Included: hourly wages, salaries apportioned to the week, non-discretionary bonuses, shift differentials, and commissions. Excluded: discretionary bonuses, gifts, expense reimbursements, and pay for time not worked such as vacation, holidays, and sick leave.",
    },
    {
      q: "Does California use a different regular rate?",
      a: "California's regular rate is similar in concept but not identical. California divides total compensation by total hours worked, and it includes some items the federal rule excludes — for example, California counts most non-discretionary bonuses and certain flat-sum payments differently. If you work in California, use the California Overtime Calculator and expect a slightly different result than the federal calculation.",
    },
  ],
};
