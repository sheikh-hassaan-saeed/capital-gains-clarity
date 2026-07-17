import { Tool } from "../types";

export const daysBetweenDates: Tool = {
  type: "tool",
  slug: "days-between-dates",
  path: "/tools/days-between-dates",
  title: "Days Between Dates Calculator – Free Date Difference Tool",
  description: "Free days between dates calculator with business day count. Get total days, weeks and days, months and days, and a month-by-month breakdown instantly.",
  category: "time",
  subcategory: "Dates & Time",
  accentColor: "teal",
  hero: {
    badge: "Dates & Time",
    titleMain: "Days Between Dates",
    titleHighlight: "Calculator",
    subtitle: "Calculate total days, business days, weeks and days, and months and days between any two dates.",
  },
  intro:
    "Counting the exact number of days between two dates by hand is easy to get wrong, especially across months with different lengths or when weekends need to be excluded. This days between dates calculator takes a start date and an end date and instantly returns the total days, the business days only count with weekends excluded, and the same span expressed as weeks and days or months and days. It is built for project managers tracking deadlines, HR teams calculating notice periods, landlords prorating rent, and anyone planning around a specific date range. A month-by-month breakdown table shows exactly how many days from the range fall into each calendar month, which is useful for billing or payroll that splits across partial months. It also helps when comparing two scheduling options side by side, since you can adjust either date and immediately see how the total and business day counts change. Change either date and every number updates immediately, with the final total ready to copy to your clipboard.",
  howToUse: [
    { step: "1. Enter the start date", detail: "Select the first date in your range." },
    { step: "2. Enter the end date", detail: "Select the last date in your range. It must be on or after the start date." },
    { step: "3. Review the totals", detail: "See total days, business days, weeks and days, and months and days." },
    { step: "4. Check the month-by-month breakdown", detail: "See exactly how many days fall into each calendar month." },
  ],
  formulas: [
    {
      label: "How It Works",
      expression: "Total Days = End Date − Start Date",
      example: "Example: from January 15 to March 10 is 54 total days. Excluding Saturdays and Sundays, that range contains 39 business days, or roughly 7 weeks and 5 days.",
    },
  ],
  faqs: [
    { q: "How do I calculate the number of days between two dates?", a: "Subtract the start date from the end date. This calculator does that automatically and also breaks the total down into weeks and days, and months and days." },
    { q: "What counts as a business day?", a: "A business day is any weekday, Monday through Friday. This calculator excludes Saturdays and Sundays when calculating the business days count, but does not account for public holidays." },
    { q: "Why does the month-by-month breakdown matter?", a: "It shows exactly how many days from your date range fall into each calendar month, which is useful for prorating rent, billing, or payroll across partial months." },
    { q: "Does this calculator include both the start and end date?", a: "The total days figure represents the full span between the two dates. The month-by-month breakdown includes both the start date and end date in their respective months." },
    { q: "Can I use this for project deadlines or contract terms?", a: "Yes. Many people use a days between dates calculator to count down to deadlines, calculate notice periods, or verify the length of a lease or contract term." },
  ],
  relatedTools: ["age-calculator", "countdown-calculator", "unix-timestamp-converter"],
};
