import { Glossary } from "../types";

export const spreadOfHours: Glossary = {
  type: "glossary",
  slug: "spread-of-hours",
  path: "/glossary/spread-of-hours",
  title: "Spread of Hours Pay — New York's Extra Hour of Pay Explained",
  term: "Spread of Hours Pay",
  definition:
    "Spread of hours pay is a New York rule that gives certain hourly workers one extra hour of pay when their workday stretches too long. The spread of hours is measured from the start of your first shift to the end of your last shift in a day, including unpaid meal breaks and gaps between split shifts. If that spread is more than 10 hours, your employer must pay you one additional hour at the minimum wage rate for that day. This is not overtime: it does not count toward your overtime hours, and it is paid at the minimum wage rate, not at your regular rate of pay. The rule applies mainly to non-exempt hourly workers in industries such as hospitality and restaurants.",
  description:
    "New York's spread of hours rule: one extra hour of pay at the minimum wage when your workday spans more than 10 hours, with 2026 rates and a worked example.",
  category: "time",
  keywords: ["spread of hours", "spread of hours pay", "spread of hours ny", "new york spread of hours", "split shift pay new york"],
  relatedTools: ["new-york-overtime-calculator", "overtime-calculator"],
  formulas: [
    {
      label: "When Spread of Hours Pay Applies",
      expression: "spread_of_hours = end_of_last_shift − start_of_first_shift; if spread > 10 hours, extra_pay = 1 × minimum_wage",
      example:
        "A New York City restaurant worker starts at 8:00 AM and finishes at 8:00 PM. The spread is 12 hours, which is more than 10, so the worker is owed one extra hour at the 2026 NYC minimum wage: 1 × $17.00 = $17.00 for that day. The same spread anywhere else in New York State pays 1 × $16.00 = $16.00.",
    },
  ],
  workedExamples: {
    heading: "Spread of Hours Example",
    intro: "Two workers each have a 12-hour spread in one day — one in New York City, one in the rest of New York State. Both get one extra hour of pay, at their local minimum wage.",
    columns: ["Worker", "Spread of hours", "Minimum wage (2026)", "Extra pay for the day"],
    rows: [
      ["New York City worker", "12 hours", "$17.00/hour", "$17.00"],
      ["Rest of New York State worker", "12 hours", "$16.00/hour", "$16.00"],
      ["Worker with a 10-hour spread", "10 hours", "—", "$0.00 (no extra hour)"],
    ],
    note: "The 2026 minimum wage is $17.00/hour in New York City, Nassau, Suffolk, and Westchester counties, and $16.00/hour in the rest of New York State. The extra hour is paid at the minimum wage even if your regular hourly rate is higher, and it is separate from any overtime you earn that day.",
  },
  faqs: [
    {
      q: "Does spread of hours pay apply to all workers in New York?",
      a: "No. The rule mainly covers non-exempt hourly workers in industries such as hospitality, restaurants, and other service jobs covered by New York's Wage Payment Act and the Hospitality Wage Order. Salaried exempt employees and workers in industries not covered by the rule do not get the extra hour.",
    },
    {
      q: "Does spread of hours pay stack with overtime?",
      a: "Yes, they are separate. If your spread is over 10 hours and you also worked more than 40 hours in the week, you can be owed both the extra hour at the minimum wage and overtime pay. The extra hour itself does not count as an hour worked for overtime purposes — it is an additional payment on top of your regular and overtime wages.",
    },
    {
      q: "What if my spread of hours is exactly 10 hours?",
      a: "No extra hour is owed. The rule only kicks in when the spread exceeds 10 hours. A day that runs exactly 10 hours from the start of your first shift to the end of your last shift does not trigger spread of hours pay.",
    },
    {
      q: "Is spread of hours pay the same as overtime?",
      a: "No. Overtime is 1.5 times your regular rate of pay for hours over 40 in a workweek (and, in some cases, over 8 in a day). Spread of hours pay is a flat one extra hour at the minimum wage, paid because your day was long and broken up, even if you only worked 8 hours total. It is not paid at your regular rate and does not count toward overtime hours.",
    },
  ],
};
