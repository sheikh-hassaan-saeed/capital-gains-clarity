import { Tool } from "../types";
import { usd, num } from "@/lib/calculators/money";

export const timesheetCalculator: Tool = {
  type: "tool",
  slug: "timesheet-calculator",
  path: "/tools/timesheet-calculator",
  title: "Timesheet Calculator — Weekly Hours from Daily Clock In/Out",
  description: "Enter real clock-in and clock-out times for each day of the week and get your actual weekly total hours and gross pay — not a projection from a single day.",
  category: "time",
  subcategory: "Time & Payroll",
  accentColor: "blue",
  keywords: ["timesheet calculator", "time card calculator", "payroll hours calculator", "weekly hours calculator"],
  concepts: ["elapsed-time"],
  tags: ["time", "payroll"],
  journeyStage: "action",
  complementaryTo: ["work-hours-calculator"],
  hero: {
    badge: "Time & Payroll",
    titleMain: "Timesheet",
    titleHighlight: "Calculator",
    subtitle: "Enter real clock-in and clock-out times for each day of the week and get your actual weekly total — not a projection.",
  },
  intro:
    "Most work weeks aren't identical every day — a shorter Friday, a later start on Tuesday, a different lunch break each shift. This calculator gives every day of the week its own clock-in, clock-out, and break fields, then sums the actual daily totals into a real weekly figure, instead of projecting a single day's hours forward as if every day matched. Add an hourly rate and it also totals your gross pay for the week from the entries you've actually logged.",
  howToUse: [
    { step: "1. Enter clock-in and clock-out times for each day", detail: "Leave a day blank if you didn't work it — it's excluded from the total." },
    { step: "2. Enter each day's unpaid break in minutes", detail: "Subtracted from that day's raw hours before it's added to the weekly total." },
    { step: "3. Optionally enter your hourly rate", detail: "Adds a weekly gross pay total alongside the hours total." },
    { step: "4. Read your real weekly hours", detail: "Summed from the actual days and times entered, not a single-day multiplier." },
  ],
  commonMistakes: [
    { mistake: "Using a single-day calculator and multiplying by 5", detail: "That approach only works if every day is truly identical. As soon as one day has a different start time, break length, or is skipped entirely, a multiplied single-day total stops matching reality — enter each day separately instead." },
    { mistake: "Forgetting to zero out unworked days", detail: "A day left with a full clock-in/clock-out pair but no actual shift will get counted into the weekly total. Clear both time fields for any day you didn't work." },
    { mistake: "Not accounting for different break lengths across days", detail: "Break length isn't always identical — a day with a working lunch or a shortened break changes that day's net hours. Enter the actual break minutes per day rather than assuming a fixed 30 or 60 minutes throughout the week." },
  ],
  niche: "paycheck",
  affiliate: "timekeeping",
  lastUpdated: "2026-11-08",
  formulas: [
    {
      id: "timesheet-hours",
      label: "How Timesheet Hours Are Calculated",
      title: "Hours for one day",
      expression: "Daily hours = (Clock-out − Clock-in) − Unpaid break",
      example: "Example: 8:00 AM to 4:30 PM is 8 hours 30 minutes. Taking out a 30-minute unpaid break leaves 8 hours.",
    },
    {
      label: "How Timesheet Hours Are Calculated",
      title: "Weekly total and gross pay",
      expression: "Weekly hours = Sum of daily hours · Gross pay = Weekly hours × Hourly rate",
      example: "Example: a week of 8, 8, 8.5, 8, and 6 hours is 38.5 hours. At $22 an hour, gross pay is 38.5 × $22 = $847.",
    },
  ],
  workedExamples: (() => {
    const toMin = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
    const hours = (a: string, b: string, brk: number) => { let d = toMin(b) - toMin(a); if (d < 0) d += 1440; return (d - brk) / 60; };
    const to12 = (t: string) => { const [h, m] = t.split(":").map(Number); return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
    const week = [
      ["Monday", "08:00", "16:30", 30],
      ["Tuesday", "08:30", "17:00", 30],
      ["Wednesday", "08:00", "17:30", 60],
      ["Thursday", "07:45", "16:15", 30],
      ["Friday", "08:00", "14:00", 0],
    ] as const;
    const total = week.reduce((s, [, a, b, brk]) => s + hours(a, b, brk), 0);
    return {
      heading: "Sample Timesheet",
      intro: "One week with a different shift each day, totalled from the clock times rather than projected from a single day.",
      columns: ["Day", "Clock in", "Clock out", "Unpaid break", "Hours"],
      rows: [
        ...week.map(([day, a, b, brk]) => [day, to12(a), to12(b), `${brk} min`, num(hours(a, b, brk))]),
        ["Weekly total", "", "", "", `${num(total)} (${usd(total * 22)} at $22/hr)`],
      ],
      note: "Gross pay before taxes. If your weekly total is over 40 hours, run it through the overtime calculator or the weighted overtime calculator.",
    };
  })(),
  faqs: [
    {
      q: "How do I calculate hours worked from clock-in and clock-out times?",
      a: "Subtract the clock-in time from the clock-out time for each day, then subtract any unpaid break. Add the daily totals for the weekly figure. For example, 8:00 AM to 4:30 PM with a 30-minute unpaid break is 8 hours. Enter each day's real times in this calculator and it totals the week for you.",
    },
    {
      q: "How is this different from the Work Hours Calculator?",
      a: "The Work Hours Calculator takes one day's shift and projects a weekly or monthly total by multiplying it, which is accurate only if every day is identical. This Timesheet Calculator takes the real times for each day of the week and sums the actual totals, which is accurate when your hours vary from day to day.",
    },
    {
      q: "Can I leave days blank?",
      a: "Yes. Any day with no clock-in and clock-out entered contributes zero hours to the weekly total, so part-time schedules and irregular weeks are handled correctly without extra steps. Just make sure both time fields are cleared for a day you did not work, or the leftover times will be counted.",
    },
    {
      q: "Does it handle overnight shifts?",
      a: "Yes, one day at a time. If a day's clock-out time is earlier than its clock-in time, that day is treated as crossing midnight and the full overnight duration is counted for that day. A 10:00 PM to 6:00 AM shift counts as 8 hours before any unpaid break is subtracted.",
    },
    {
      q: "How do I convert timesheet hours to decimal hours for payroll?",
      a: "Divide the minutes by 60 and add them to the whole hours. A shift of 7 hours 30 minutes is 7.5 decimal hours, and 7 hours 45 minutes is 7.75. Most payroll systems expect decimal hours, which is why this calculator shows the weekly total in that format alongside hours and minutes.",
    },
    {
      q: "How do I calculate overtime from a timesheet?",
      a: "Add up the hours for the whole workweek. For non-exempt employees, hours beyond 40 are overtime and are paid at least 1.5 times the regular rate. Take your weekly total from this timesheet and enter it into the overtime calculator, or the weighted overtime calculator if you were paid more than one rate.",
      affiliate: "timekeeping",
    },
    {
      q: "Is it legal for my employer to round my clock-in and clock-out times?",
      a: "Employers may round time to the nearest quarter hour or tenth of an hour if the rounding is neutral, meaning it averages out over time so employees are paid for all the time they work. Rounding that consistently favors the employer, such as always rounding down, is not allowed. Keep your own record to compare against your pay.",
    },
  ],
  relatedToolsHeading: "Related Pay & Time Calculators",
  relatedTools: ["paycheck-calculator", "overtime-calculator", "work-hours-calculator", "time-duration-calculator", "salary-to-hourly-calculator", "weighted-overtime-calculator"],
};
