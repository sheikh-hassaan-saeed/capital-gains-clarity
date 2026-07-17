import { Tool } from "../types";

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
  faqs: [
    { q: "What happens if I set a date in the past?", a: "The calculator switches from \"time remaining\" to \"time since\" and shows how long ago that date was, using the same day/hour/minute/second breakdown." },
    { q: "Why do the presets say \"next occurrence\"?", a: "Dates like Christmas or New Year's happen every year, so the preset always jumps to the next upcoming instance rather than a fixed year — useful year-round instead of only working correctly for a few weeks." },
    { q: "Does the countdown keep running if I leave the page open?", a: "Yes, it recalculates every second for as long as the page stays open. Closing the tab and reopening it later will show the correct updated countdown from the same target date." },
  ],
  relatedTools: ["days-between-dates", "time-zone-converter"],
};
