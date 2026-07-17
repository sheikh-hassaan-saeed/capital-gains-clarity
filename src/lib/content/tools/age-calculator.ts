import { Tool } from "../types";

export const ageCalculator: Tool = {
  type: "tool",
  slug: "age-calculator",
  path: "/tools/age-calculator",
  title: "Age Calculator – Free Online Age From Date of Birth",
  description: "Free age calculator from date of birth. Get exact age in years, months, and days, a next birthday countdown, and fun facts like your generation.",
  category: "time",
  subcategory: "Dates & Time",
  accentColor: "purple",
  hero: {
    badge: "Dates & Time",
    titleMain: "Age Calculator",
    titleHighlight: "From Date of Birth",
    subtitle: "Calculate your exact age in years, months, and days, plus a next birthday countdown and fun facts.",
  },
  intro:
    "Figuring out an exact age down to the day is harder than it sounds once you account for leap years and varying month lengths. This age calculator from date of birth takes your birth date and a target date, then instantly returns your exact age in years, months, and days, along with totals in days, hours, and minutes. It is built for parents tracking a child's age, anyone filling out a form that requires a precise age, and people who are simply curious how old they really are down to the minute. Beyond the basic breakdown, the calculator includes a countdown to your next birthday and a set of fun facts: the day of the week you were born, roughly how many weekend days you have lived through, and which generation you belong to. It also works well for estimating age-related eligibility, such as minimum age requirements for school enrollment, employment, or retirement benefits. Change either date and every result updates immediately, with no page reload required.",
  howToUse: [
    { step: "1. Enter your date of birth", detail: "Use the date picker to select the exact day you were born." },
    { step: "2. Confirm the target date", detail: "This defaults to today, but you can change it to calculate age on any other date." },
    { step: "3. Review your exact age", detail: "See your age broken into years, months, and days, plus total days, hours, and minutes." },
    { step: "4. Check the fun facts", detail: "View your birth weekday, weekends lived, and generational label." },
  ],
  formulas: [
    {
      label: "How It Works",
      expression: "Age = Target Date − Date of Birth, adjusted for month length",
      example: "Example: someone born on June 15, 1995, calculated as of June 20, 2026, is 31 years, 0 months, and 5 days old. Total elapsed time is over 11,300 days, more than 271,000 hours, and the calculator estimates they have lived through roughly 3,230 weekend days.",
    },
  ],
  faqs: [
    { q: "How do I calculate my exact age from my date of birth?", a: "Enter your date of birth and the target date you want to calculate against (defaults to today). The calculator subtracts the dates and adjusts for varying month lengths to give an exact years, months, and days breakdown." },
    { q: "How is the next birthday countdown calculated?", a: "The calculator finds your birthday in the current year. If that date has already passed relative to the target date, it counts down to your birthday next year instead." },
    { q: "What does the generation label mean?", a: "The generation label is based on common generational birth year ranges, such as Millennial (1981 to 1996), Generation Z (1997 to 2012), and Generation Alpha (2013 onward)." },
    { q: "Can I calculate age as of a date other than today?", a: "Yes. Change the 'Calculate Age As Of' field to any date to see what your age was or will be on that specific date." },
    { q: "Why does the calculator show an error for some dates?", a: "If the date of birth is set after the target date, the age cannot be calculated and the calculator shows an error so you can correct the input." },
  ],
  relatedTools: ["days-between-dates", "work-hours-calculator", "bmi-calculator"],
};
