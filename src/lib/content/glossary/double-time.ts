import { Glossary } from "../types";

export const doubleTime: Glossary = {
  type: "glossary",
  slug: "double-time",
  path: "/glossary/double-time",
  title: "Double Time Pay — What It Is and When It Applies",
  term: "Double Time Pay",
  definition:
    "Double time pay is payment at twice an employee's regular hourly rate — 2x, instead of the 1.5x used for time and a half. Federal law (FLSA) does not require double time at all: it only requires overtime after 40 hours in a workweek. Double time is required by some states, most notably California, and by some employers, unions, and contracts. In California, double time applies to hours over 12 in a single workday, and to hours over 8 on the seventh consecutive day of a workweek.",
  description:
    "What double time pay is, when it applies, and a worked California example showing regular, overtime, and double-time pay in one day.",
  category: "time",
  keywords: ["double time pay", "double time", "what is double time pay", "double time calculator"],
  relatedTools: ["california-overtime-calculator", "overtime-calculator", "time-and-a-half-calculator"],
  formulas: [
    {
      label: "How to Calculate Double Time",
      expression: "double_time_pay = hours_at_double_time × regular_rate × 2",
      example:
        "California, $24/hour, 13 hours in one day: first 8 hours at the regular rate, 8 × $24 = $192. Next 4 hours at time and a half, 4 × $36 = $144. The 13th hour at double time, 1 × $48 = $48. Total for the day is $192 + $144 + $48 = $384.",
    },
  ],
  workedExamples: {
    heading: "Double Time Examples",
    intro: "California rules, at $24/hour unless stated otherwise.",
    columns: ["Situation", "Hours", "Rate", "Pay"],
    rows: [
      ["13-hour day, $24/hour — regular", "8", "$24.00", "$192.00"],
      ["13-hour day, $24/hour — overtime", "4", "$36.00", "$144.00"],
      ["13-hour day, $24/hour — double time", "1", "$48.00", "$48.00"],
      ["13-hour day total", "13", "—", "$384.00"],
      ["7th consecutive day, $20/hour — overtime", "8", "$30.00", "$240.00"],
      ["7th consecutive day, $20/hour — double time", "2", "$40.00", "$80.00"],
    ],
    note: "Gross pay before taxes. The seventh-day rule does not apply when the week totals 30 hours or fewer and no day exceeds 6 hours.",
  },
  faqs: [
    {
      q: "Does federal law require double time?",
      a: "No. The FLSA requires overtime at 1.5x after 40 hours in a workweek, but it has no double-time requirement. Double time comes from state law — California is the main example — or from an employer's policy, a union contract, or an individual employment agreement.",
    },
    {
      q: "When does California require double time?",
      a: "For hours over 12 in a single workday, and for hours over 8 on the seventh consecutive day of a workweek. The first 8 hours on that seventh day are paid at time and a half, and anything beyond 8 hours at double time.",
    },
    {
      q: "Is double time the same as overtime?",
      a: "No. Overtime is usually time and a half (1.5x) after 40 hours in a week, or after 8 hours in a day in California. Double time is 2x, and it only applies in the specific situations above. A worker can earn both in the same day, as in the 13-hour example.",
    },
    {
      q: "Do all states have double time?",
      a: "No. Most states follow only the federal 40-hour rule and have no daily overtime or double time at all. California is the best-known exception. Check your state's rules before assuming double time applies.",
    },
  ],
};
