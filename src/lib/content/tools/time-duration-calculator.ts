import { Tool } from "../types";
import { num } from "@/lib/calculators/money";

export const timeDurationCalculator: Tool = {
  type: "tool",
  slug: "time-duration-calculator",
  path: "/tools/time-duration-calculator",
  title: "Time Duration Calculator — Hours Between Two Times",
  description: "Calculate the exact duration between two clock times, in hours, minutes, and decimal hours. Handles durations that cross midnight.",
  category: "time",
  subcategory: "Time & Payroll",
  accentColor: "sky",
  keywords: ["time duration calculator", "hours between times", "how many hours between"],
  concepts: ["elapsed-time"],
  tags: ["time"],
  journeyStage: "action",
  hero: {
    badge: "Time & Payroll",
    titleMain: "Time Duration",
    titleHighlight: "Calculator",
    subtitle: "Calculate the exact duration between two clock times, in hours, minutes, and decimal hours.",
  },
  intro:
    "Working out how much time falls between two clock readings is one of those calculations that's simple in theory and easy to get wrong by hand, especially once the span crosses midnight. This calculator takes a start time and an end time and returns the exact duration in hours and minutes, plus decimal hours for anything that needs a single number — timesheets, cooking or workout timing, travel duration, or just settling an argument about how long something actually took. If the end time is earlier than the start time, it's treated as spanning into the next day rather than producing a negative result.",
  howToUse: [
    { step: "1. Enter the start time", detail: "The time something began." },
    { step: "2. Enter the end time", detail: "The time it ended. If it's earlier than the start time, the calculator assumes it crossed midnight." },
    { step: "3. Read the duration", detail: "Shown as hours and minutes, decimal hours, and total minutes." },
  ],
  formulas: [
    { label: "How It Works", expression: "duration = end_time − start_time (+24h if end_time < start_time)", example: "From 9:00 AM to 5:30 PM: 17:30 − 9:00 = 8 hours 30 minutes, or 8.5 decimal hours." },
  ],
  commonMistakes: [
    { mistake: "Treating an overnight span as a negative or zero duration", detail: "If a shift or event runs from, say, 10:00 PM to 6:00 AM, subtracting the times directly gives a negative number. The correct duration crosses midnight and adds 24 hours before subtracting — this calculator does that automatically whenever the end time is earlier than the start time." },
    { mistake: "Confusing decimal hours with hours and minutes", detail: "8 hours 30 minutes is 8.5 decimal hours, not 8.30 — the minutes portion needs to be divided by 60, not just moved after the decimal point. Payroll and invoicing software almost always wants the decimal format." },
  ],
  niche: "paycheck",
  affiliate: "timekeeping",
  lastUpdated: "2026-11-02",
  workedExamples: (() => {
    const toMin = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
    const to12 = (t: string) => { const [h, m] = t.split(":").map(Number); return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
    const spans = [["09:00", "17:30"], ["08:30", "16:45"], ["07:30", "16:00"], ["12:00", "20:30"], ["22:00", "06:00"], ["23:30", "07:15"]];
    return {
      heading: "Time Duration Examples",
      intro: "The time between common start and end times, including shifts that cross midnight.",
      columns: ["Start", "End", "Duration", "Decimal hours", "Total minutes"],
      rows: spans.map(([a, b]) => {
        let d = toMin(b) - toMin(a);
        if (d < 0) d += 1440;
        return [to12(a), to12(b), `${Math.floor(d / 60)}h ${d % 60}m`, num(d / 60), num(d, 0)];
      }),
      note: "If the end time is earlier than the start time on the clock, the span crosses midnight and 24 hours are added before subtracting.",
    };
  })(),
  faqs: [
    {
      q: "How do I calculate hours between two times?",
      a: "Subtract the start time from the end time. If the end time is earlier on the clock than the start time, add 24 hours first to account for the span crossing midnight, then subtract. For example, 9:00 AM to 5:30 PM is 8 hours 30 minutes, which is 8.5 decimal hours.",
    },
    {
      q: "How do I calculate the time between two times that cross midnight?",
      a: "Add 24 hours to the end time, then subtract the start time. From 10:00 PM to 6:00 AM, treat 6:00 AM as 30:00, so 30:00 minus 22:00 is 8 hours. Another way is to add the hours until midnight, 2 hours here, to the hours after midnight, 6 hours here. This calculator does it automatically.",
    },
    {
      q: "How many hours is 7:30 AM to 4:00 PM?",
      a: "Seven thirty in the morning to four in the afternoon is 8 hours 30 minutes, or 8.5 decimal hours. That is the elapsed time on the clock. If you take an unpaid lunch during that time, subtract it, so a 30-minute lunch leaves 8 hours of paid work. Enter your own times above to check any span.",
    },
    {
      q: "How do I convert hours and minutes to decimal hours?",
      a: "Divide the minutes by 60 and add them to the whole hours. Eight hours 30 minutes is 8.5, and 8 hours 45 minutes is 8.75. The common error is writing 8.30 or 8.45, which treats minutes as decimals of an hour. Payroll and invoicing software almost always wants the true decimal format.",
    },
    {
      q: "What is the difference between this and a work hours calculator?",
      a: "This tool calculates the raw duration between any two clock times for any purpose. A work-hours calculator also subtracts unpaid breaks and projects weekly or monthly totals for payroll. Use this one for a quick general duration, and the work hours or timesheet calculator when you are totalling paid time.",
      affiliate: "timekeeping",
    },
    {
      q: "Can I use this for durations longer than 24 hours?",
      a: "This tool is built for a single start and end clock time within one day, or crossing into the next day. For a span covering several full days, use the days between dates calculator instead. For a multi-day shift or travel time, add the full days to the result from this calculator.",
    },
  ],
  relatedToolsHeading: "Related Pay & Time Calculators",
  relatedTools: ["paycheck-calculator", "overtime-calculator", "timesheet-calculator", "work-hours-calculator", "countdown-calculator", "time-zone-converter"],
};
