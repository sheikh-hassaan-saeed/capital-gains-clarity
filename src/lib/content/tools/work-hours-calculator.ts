import { Tool } from "../types";
import { num } from "@/lib/calculators/money";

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
  niche: "paycheck",
  affiliate: "timekeeping",
  lastUpdated: "2026-11-02",
  relatedArticles: ["how-to-calculate-work-hours-with-lunch-break"],
  workedExamples: (() => {
    const toMin = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
    const to12 = (t: string) => { const [h, m] = t.split(":").map(Number); return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
    const shifts = [
      ["09:00", "17:00", 30],
      ["08:00", "16:30", 30],
      ["07:30", "16:00", 60],
      ["09:00", "18:00", 60],
      ["08:15", "16:45", 45],
      ["22:00", "06:00", 30],
    ] as const;
    return {
      heading: "Work Hours Examples",
      intro: "Common shifts with an unpaid lunch break, converted to decimal hours and a five-day week.",
      columns: ["Start", "End", "Lunch", "Hours and minutes", "Decimal hours", "5-day week"],
      rows: shifts.map(([a, b, brk]) => {
        let d = toMin(b) - toMin(a);
        if (d < 0) d += 1440;
        const net = d - brk;
        return [to12(a), to12(b), `${brk} min`, `${Math.floor(net / 60)}h ${net % 60}m`, num(net / 60), `${num((net / 60) * 5)} hrs`];
      }),
      note: "Decimal hours are minutes divided by 60, so 7 hours 45 minutes is 7.75, not 7.45.",
    };
  })(),
  faqs: [
    {
      q: "How do I calculate work hours with a lunch break?",
      a: "Subtract your start time from your end time to get the raw shift length, then subtract your unpaid lunch break in minutes. For example, a 9:00 AM to 5:00 PM shift is 8 hours, or 480 minutes. Subtracting a 30 minute lunch break leaves 450 minutes, which equals 7.5 decimal hours.",
    },
    {
      q: "How many hours is 8 to 5 with a lunch break?",
      a: "Eight in the morning to five in the afternoon is 9 hours on the clock. With a 1-hour unpaid lunch you work 8 hours, and with a 30-minute unpaid lunch you work 8.5 hours. If your lunch is paid, the full 9 hours counts. Enter your own times above to confirm.",
    },
    {
      q: "What is the difference between total hours and decimal hours?",
      a: "Total hours displays as hours and minutes, such as 7h 30m. Decimal hours convert that same duration into a single number, such as 7.5, which is the format most payroll and invoicing software expects. To convert by hand, divide the minutes by 60 and add them to the whole hours.",
    },
    {
      q: "How do I convert minutes to decimal hours?",
      a: "Divide the minutes by 60. Fifteen minutes is 0.25 hours, 30 minutes is 0.5, 45 minutes is 0.75, and 20 minutes is about 0.33. So a shift of 7 hours 45 minutes is 7.75 decimal hours. A common mistake is writing 7.45, which treats the minutes as a decimal fraction of an hour.",
    },
    {
      q: "Are lunch breaks paid or unpaid under federal law?",
      a: "Federal law does not require meal breaks. When one is given, a bona fide meal period of at least 30 minutes during which you are completely relieved of duty can be unpaid. Short rest breaks of about 5 to 20 minutes must be paid. If you work through lunch, that time counts as hours worked.",
      affiliate: "timekeeping",
    },
    {
      q: "Does this calculator handle overnight shifts?",
      a: "Yes. If your end time is earlier than your start time, the calculator assumes the shift crosses midnight and adds 24 hours automatically before subtracting the lunch break. A 10:00 PM to 6:00 AM shift with a 30-minute break comes out to 7.5 decimal hours, matching the last row of the table above.",
    },
    {
      q: "How is the weekly and monthly projection calculated?",
      a: "The weekly projection multiplies your daily decimal hours by the number of days you enter. The monthly projection multiplies the weekly total by 4.33, the average number of weeks in a month. Because it multiplies a single day, it is accurate only if every day is the same, so use the timesheet calculator for varying hours.",
    },
    {
      q: "Can I use this for unpaid breaks other than lunch?",
      a: "Yes. The lunch break field accepts any unpaid break duration in minutes, including several breaks added together into one total. If you take a 30-minute lunch and two unpaid 10-minute breaks, enter 50. Paid breaks should not be entered, because paid time stays inside your total hours.",
    },
  ],
  relatedToolsHeading: "Related Pay & Time Calculators",
  relatedTools: ["paycheck-calculator", "overtime-calculator", "timesheet-calculator", "time-duration-calculator", "salary-to-hourly-calculator", "pto-calculator"],
};
