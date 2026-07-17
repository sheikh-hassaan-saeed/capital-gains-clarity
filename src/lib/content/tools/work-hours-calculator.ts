import { Tool } from "../types";

export const workHoursCalculator: Tool = {
  type: "tool",
  slug: "work-hours-calculator",
  path: "/tools/work-hours-calculator",
  title: "Work Hours Calculator – Free Online Time Calculator",
  description: "Free work hours calculator with lunch break deduction. Enter start and end time to get decimal hours, total minutes, and weekly or monthly totals instantly.",
  category: "time",
  subcategory: "Time & Payroll",
  accentColor: "blue",
  hero: {
    badge: "Time & Payroll",
    titleMain: "Work Hours Calculator",
    titleHighlight: "With Lunch Break",
    subtitle: "Enter your start time, end time, and lunch break to get exact decimal hours, total minutes, and weekly or monthly projections.",
  },
  intro:
    "Tracking exact work hours by hand is tedious and easy to get wrong, especially once you start subtracting unpaid breaks from a shift. This free work hours calculator with lunch break support converts your start time, end time, and break length into precise decimal hours, then projects your weekly and monthly totals automatically. It is built for hourly employees, freelancers invoicing by the hour, payroll administrators, and managers who need to verify timesheets quickly. Instead of guessing at minutes or reaching for a separate break deduction calculator, you get the full breakdown in one place: total hours worked, total minutes, decimal hours for payroll software, and a step-by-step formula showing exactly how the lunch break was subtracted. Enter your shift once and adjust the inputs as needed. Results update instantly with no submit button and no page reload, and you can copy the final hours figure directly to your clipboard for timesheets or invoices.",
  howToUse: [
    { step: "1. Enter your start time", detail: "Use the time picker to set when your shift began." },
    { step: "2. Enter your end time", detail: "If your shift crosses midnight, the calculator automatically adds 24 hours." },
    { step: "3. Enter your lunch break in minutes", detail: "This unpaid time is subtracted from your raw shift length." },
    { step: "4. Enter the number of days you work per week", detail: "Used to calculate your weekly and monthly hour projections." },
  ],
  // The original "How It Works" section has an explanatory paragraph ABOVE
  // the code block, inside the same card. FormulaBlock's `example` field
  // only renders a paragraph BELOW the code block, so that intro sentence
  // doesn't fit the standard Formula shape. Left out of `formulas` here and
  // reproduced verbatim as `extraContent` JSX in page.tsx instead.
  faqs: [
    { q: "How do I calculate work hours with a lunch break?", a: "Subtract your start time from your end time to get the raw shift length, then subtract your unpaid lunch break in minutes. For example, a 9:00 AM to 5:00 PM shift is 8 hours, or 480 minutes. Subtracting a 30 minute lunch break leaves 450 minutes, which equals 7.5 decimal hours." },
    { q: "What is the difference between total hours and decimal hours?", a: "Total hours displays as hours and minutes, such as 7h 30m. Decimal hours convert that same duration into a single number, such as 7.5, which is the format most payroll and invoicing software expects." },
    { q: "Does this calculator handle overnight shifts?", a: "Yes. If your end time is earlier than your start time, the calculator assumes the shift crosses midnight and adds 24 hours automatically before subtracting the lunch break." },
    { q: "How is the weekly and monthly projection calculated?", a: "The weekly projection multiplies your daily decimal hours by the number of days you enter. The monthly projection multiplies the weekly total by 4.33, the average number of weeks in a month." },
    { q: "Can I use this for unpaid breaks other than lunch?", a: "Yes. The lunch break field accepts any unpaid break duration in minutes, including multiple breaks combined into a single total." },
  ],
  relatedTools: ["timesheet-calculator", "overtime-calculator", "time-duration-calculator"],
};
