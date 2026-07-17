import { Tool } from "../types";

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
  faqs: [
    { q: "How is this different from the Work Hours Calculator?", a: "The Work Hours Calculator takes a single day's shift and projects a weekly or monthly total by multiplying it, which is accurate only if every day is identical. This Timesheet Calculator takes real, individually entered times for each day of the week and sums the actual totals, which is accurate for weeks where hours vary day to day." },
    { q: "Can I leave days blank?", a: "Yes. Any day with no clock-in and clock-out entered contributes zero hours to the weekly total, so part-time schedules and irregular weeks are handled correctly without extra steps." },
    { q: "Does it handle overnight shifts?", a: "Yes, per day. If a day's clock-out time is earlier than its clock-in time, that day is treated as crossing midnight and the full overnight duration is counted for that day." },
  ],
  relatedTools: ["work-hours-calculator", "overtime-calculator", "time-duration-calculator"],
};
