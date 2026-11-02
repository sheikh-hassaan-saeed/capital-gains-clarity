import { Tool } from "../types";
import { num } from "@/lib/calculators/money";

export const countdownCalculator: Tool = {
  type: "tool",
  slug: "countdown-calculator",
  path: "/tools/countdown-calculator",
  title: "Countdown Calculator — Days, Hours & Minutes Until Any Date",
  description: "Count down to any date and time in days, hours, minutes, and seconds — live-updating, with presets for popular dates like New Year's and Christmas.",
  category: "time",
  subcategory: "Dates & Time",
  accentColor: "purple",
  keywords: ["countdown calculator", "days until", "countdown timer"],
  concepts: [],
  tags: ["time"],
  journeyStage: "action",
  hero: {
    badge: "Dates & Time",
    titleMain: "Countdown",
    titleHighlight: "Calculator",
    subtitle: "Count down to any date and time in days, hours, minutes, and seconds — updating live.",
  },
  intro:
    "Whether it's a wedding, a launch date, a vacation, or just Friday, counting down to a specific moment is a different question from calculating the span between two arbitrary dates — it's forward-looking, often emotionally charged, and usually wants a live, ticking answer rather than a static number. This tool counts down to any date and time you set, refreshing every second, and includes one-click presets for a few dates people search for constantly. If the target has already passed, it switches to showing how much time has elapsed since instead.",
  howToUse: [
    { step: "1. Set your target date and time", detail: "Pick any future (or past) date and time." },
    { step: "2. Or pick a preset", detail: "One-click presets jump to the next occurrence of a few commonly searched dates." },
    { step: "3. Watch it count down live", detail: "Days, hours, minutes, and seconds update every second without reloading the page." },
  ],
  niche: "paycheck",
  lastUpdated: "2026-11-02",
  formulas: [
    {
      id: "countdown",
      label: "How a Countdown Is Calculated",
      title: "Time remaining",
      expression: "Time remaining = Target date and time − Current date and time",
      example: `Example: from noon on November 2 to noon on December 25 is ${(Date.UTC(2026, 11, 25) - Date.UTC(2026, 10, 2)) / 86400000} days, which is ${num(((Date.UTC(2026, 11, 25) - Date.UTC(2026, 10, 2)) / 86400000) * 24, 0)} hours.`,
    },
    {
      label: "How a Countdown Is Calculated",
      title: "Breaking it into units",
      expression: "Days = ⌊total seconds ÷ 86,400⌋ · Hours = remainder ÷ 3,600 · Minutes = remainder ÷ 60",
      example: "Example: 200,000 seconds is 2 days (172,800), plus 7 hours (25,200), plus 33 minutes (1,980), plus 20 seconds.",
    },
  ],
  workedExamples: {
    heading: "Days to Hours, Minutes, and Seconds",
    intro: "A quick reference for how common countdown spans convert, since one day is 24 hours, 1,440 minutes, or 86,400 seconds.",
    columns: ["Days", "Hours", "Minutes", "Seconds"],
    rows: [1, 7, 14, 30, 60, 90, 100, 365].map((d) => [num(d, 0), num(d * 24, 0), num(d * 1440, 0), num(d * 86400, 0)]),
    note: "A 365-day countdown across a daylight saving change can differ by an hour on the clock, because one local day that year is 23 or 25 hours long.",
  },
  faqs: [
    {
      q: "How do I calculate the days until a date?",
      a: `Subtract today's date from the target date. The calculator does this to the second and shows the result as days, hours, minutes, and seconds. For example, November 2 to December 25 is ${(Date.UTC(2026, 11, 25) - Date.UTC(2026, 10, 2)) / 86400000} days. It updates live, so you can leave the page open and watch it tick down.`,
    },
    {
      q: "What happens if I set a date in the past?",
      a: "The calculator switches from time remaining to time since, and shows how long ago that date was, using the same day, hour, minute, and second breakdown. That makes it useful for counting how long it has been since an event, such as an anniversary or a start date, as well as for counting down.",
    },
    {
      q: "Why do the presets say next occurrence?",
      a: "Dates like Christmas or New Year's happen every year, so each preset always jumps to the next upcoming instance rather than a fixed year. That keeps the presets useful all year, instead of only being correct for a few weeks, and it means you never have to update the year yourself.",
    },
    {
      q: "How many hours and minutes are in a day or a week?",
      a: "A day is 24 hours, 1,440 minutes, or 86,400 seconds. A week is 7 days, which is 168 hours, 10,080 minutes, or 604,800 seconds. The table above lists common spans, such as 30, 60, and 100 days, converted into hours, minutes, and seconds so you can check a countdown quickly.",
    },
    {
      q: "Does the countdown use my time zone?",
      a: "Yes. The target date and time are interpreted in your device's local time zone, and the countdown runs on your device clock. If you are counting down to an event in another time zone, convert the event time to your local time first, which the time zone converter can do.",
    },
    {
      q: "Does the countdown keep running if I leave the page open?",
      a: "Yes, it recalculates every second for as long as the page stays open. Closing the tab and reopening it later shows the correct updated countdown for the same target date, because the remaining time is always worked out from your current clock rather than stored.",
    },
  ],
  relatedToolsHeading: "Related Pay & Time Calculators",
  relatedTools: ["paycheck-calculator", "overtime-calculator", "time-duration-calculator", "meeting-time-finder", "time-zone-converter", "pto-calculator"],
};
