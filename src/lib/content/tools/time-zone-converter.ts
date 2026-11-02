import { Tool } from "../types";

export const timeZoneConverter: Tool = {
  type: "tool",
  slug: "time-zone-converter",
  path: "/tools/time-zone-converter",
  title: "Time Zone Converter — Accurate World Clock Conversion",
  description: "Convert a date and time between time zones with correct daylight saving time handling for the exact date you enter, across 13 major world time zones.",
  category: "time",
  subcategory: "Time Zones",
  accentColor: "sky",
  keywords: ["time zone converter", "convert time zone", "world clock converter"],
  concepts: ["utc-offset", "daylight-saving-time"],
  tags: ["time", "scheduling"],
  journeyStage: "action",
  hero: {
    badge: "Time Zones",
    titleMain: "Time Zone",
    titleHighlight: "Converter",
    subtitle: "Convert a date and time between 13 major world time zones, with daylight saving time handled correctly for the exact date you enter.",
  },
  intro:
    "Fixed UTC-offset tables get daylight saving time wrong for roughly half the year in every zone that observes it — a converter that says \"New York is always UTC-5\" is only correct outside DST. This tool reads the actual timezone rules for the specific date you enter, using the same timezone database built into your browser, so the offset shown is correct whether or not daylight saving is in effect on that date. Enter a date, time, and source time zone, and see the equivalent local time across 13 major cities at once.",
  howToUse: [
    { step: "1. Enter the date and time", detail: "The date and time as they'd read on a clock in your source time zone." },
    { step: "2. Choose the source time zone", detail: "The time zone the date and time you entered are in." },
    { step: "3. Read the converted times", detail: "Every other time zone in the table updates to show the equivalent local time instantly." },
  ],
  commonMistakes: [
    { mistake: "Assuming a fixed offset works year-round", detail: "Most US and European time zones shift by an hour for daylight saving time roughly half the year. A converter using a fixed offset (\"always UTC-5\") is wrong for whichever half of the year it doesn't account for — this tool reads the actual date-specific rule instead." },
    { mistake: "Scheduling across the DST transition itself", detail: "The one or two days each year when a time zone's clocks actually change are genuinely ambiguous or skip an hour entirely. If you're scheduling something exactly on a transition date, double-check the specific time with the people involved rather than relying on any calculator." },
    { mistake: "Confusing a time zone name with its abbreviation", detail: "\"ET\" alone doesn't specify whether it means Eastern Standard Time or Eastern Daylight Time — the abbreviation itself changes with the season. Referring to the IANA zone name (e.g. America/New_York) sidesteps the ambiguity entirely, which is what this tool does internally." },
  ],
  niche: "paycheck",
  lastUpdated: "2026-11-02",
  formulas: [
    {
      id: "time-zone-conversion",
      label: "How Time Zone Conversion Works",
      title: "Convert through UTC",
      expression: "Target time = Source time − Source UTC offset + Target UTC offset",
      example: "Example: 9:00 AM in New York in January (UTC−5) is 14:00 UTC, which is 6:00 AM in Los Angeles (UTC−8) and 3:00 PM in London (UTC+0).",
    },
    {
      label: "How Time Zone Conversion Works",
      title: "Daylight saving time",
      expression: "UTC offset = Standard offset + 1 hour while daylight saving time is in effect",
      example: "Example: New York is UTC−5 in winter and UTC−4 in summer, so the same 9:00 AM is 14:00 UTC in January but 13:00 UTC in July.",
    },
  ],
  workedExamples: {
    heading: "US Time Zone Offsets",
    intro: "UTC offsets for the main US time zones in 2026. Daylight saving time runs from March 8 to November 1.",
    columns: ["Time zone", "Standard time (UTC offset)", "Daylight time (UTC offset)", "When it is 9:00 AM Eastern"],
    rows: [
      ["Eastern", "UTC−5", "UTC−4", "9:00 AM"],
      ["Central", "UTC−6", "UTC−5", "8:00 AM"],
      ["Mountain", "UTC−7", "UTC−6", "7:00 AM"],
      ["Pacific", "UTC−8", "UTC−7", "6:00 AM"],
      ["Alaska", "UTC−9", "UTC−8", "5:00 AM"],
      ["Hawaii", "UTC−10", "No daylight time", "4:00 AM (3:00 AM during Eastern daylight time)"],
    ],
    note: "Arizona, apart from the Navajo Nation, also stays on standard time all year, so it matches Pacific time in summer and Mountain time in winter.",
  },
  faqs: [
    {
      q: "How does this tool handle daylight saving time correctly?",
      a: "It reads the actual time zone rules for the specific date you enter, using the browser's built-in time zone database, the same one operating systems and most software rely on. That means the offset shown is automatically right for that date, whether it falls in winter, summer, or on a transition day, instead of using one fixed offset for each zone.",
    },
    {
      q: "How do I convert EST to PST?",
      a: "Subtract 3 hours. Pacific time is three hours behind Eastern time all year, because both zones change clocks on the same dates. Noon Eastern is 9:00 AM Pacific, and 9:00 AM Eastern is 6:00 AM Pacific. Use the converter above for any other pair, or to check a date near a clock change.",
    },
    {
      q: "What is the difference between EST and EDT?",
      a: "EST is Eastern Standard Time, UTC−5, used in winter. EDT is Eastern Daylight Time, UTC−4, used when daylight saving time is in effect, which in 2026 runs from March 8 to November 1. People often say EST year-round, but the correct abbreviation changes with the season, which is why the ambiguous letters ET are safer.",
    },
    {
      q: "Which US states don't observe daylight saving time?",
      a: "Hawaii and most of Arizona do not change their clocks, and neither do the US territories such as Puerto Rico and Guam. The Navajo Nation in northeastern Arizona does observe daylight saving time. Because these places stay on standard time, their difference from other US zones changes by an hour when the others move.",
    },
    {
      q: "Why do some time zones show a half-hour or 45-minute offset?",
      a: "Not every time zone is offset from UTC by a whole hour. India Standard Time is UTC+5:30, and a small number of other zones use 30 or 45 minute offsets, such as Nepal at UTC+5:45. This is a real feature of how those zones are defined, not a rounding error in the converter.",
    },
    {
      q: "Can I convert a time zone that isn't in the list?",
      a: "The list covers 13 major zones chosen to represent every populated UTC offset region. If you need a city that is not listed, use the closest zone in the same country or region, because most locations within one country share the same time zone rules. For two US cities, the table above gives the usual offsets.",
    },
  ],
  relatedToolsHeading: "Related Pay & Time Calculators",
  relatedTools: ["paycheck-calculator", "overtime-calculator", "meeting-time-finder", "unix-timestamp-converter", "countdown-calculator", "time-duration-calculator"],
};
