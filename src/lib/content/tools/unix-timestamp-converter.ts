import { Tool } from "../types";

export const unixTimestampConverter: Tool = {
  type: "tool",
  slug: "unix-timestamp-converter",
  path: "/tools/unix-timestamp-converter",
  title: "Unix Timestamp Converter — Epoch to Date & Date to Epoch",
  description: "Convert Unix timestamps to human-readable dates and back. Automatically detects seconds vs. milliseconds, with ISO 8601 and UTC output.",
  category: "time",
  subcategory: "Developer Time Tools",
  accentColor: "cyan",
  keywords: ["unix timestamp converter", "epoch converter", "timestamp to date"],
  concepts: ["unix-epoch"],
  tags: ["time", "developer-tool"],
  journeyStage: "action",
  hero: {
    badge: "Developer Time Tools",
    titleMain: "Unix Timestamp",
    titleHighlight: "Converter",
    subtitle: "Convert Unix timestamps to human-readable dates and back, with automatic seconds/milliseconds detection.",
  },
  intro:
    "A Unix timestamp counts seconds (or milliseconds) since January 1, 1970 UTC — the \"epoch\" — and it's how most APIs, databases, and log files actually store time internally, even though nobody reads it directly. This converter goes both directions: paste a timestamp to see the exact UTC and local date it represents, or enter a date and time to get the corresponding timestamp for use in code, API calls, or database queries. It automatically distinguishes seconds-based timestamps from millisecond-based ones, since both formats are common and mixing them up is one of the most frequent timestamp bugs.",
  howToUse: [
    { step: "1. Paste a timestamp to convert it to a date", detail: "Works with both second-based and millisecond-based timestamps — detected automatically." },
    { step: "2. Or enter a date and time to get its timestamp", detail: "Enter the date and time in UTC to get the exact Unix timestamp." },
    { step: "3. Copy whichever format you need", detail: "ISO 8601, UTC string, or the raw timestamp — all shown at once." },
  ],
  formulas: [
    { label: "How It Works", expression: "seconds_since_epoch = (target_date − 1970-01-01T00:00:00Z) / 1000", example: "The timestamp 1700000000 represents November 14, 2023, 22:13:20 UTC — 1,700,000,000 seconds after midnight UTC on January 1, 1970." },
  ],
  commonMistakes: [
    { mistake: "Mixing up seconds and milliseconds", detail: "JavaScript's Date.now() returns milliseconds, but many APIs and Unix tools expect seconds. Feeding a millisecond value into a seconds-expecting field produces a date far in the future (or vice versa, a date near 1970) — this is the single most common timestamp bug." },
    { mistake: "Assuming a timestamp includes time zone information", detail: "A Unix timestamp is always a single point in absolute time (UTC) — it has no time zone attached. \"Converting a timestamp to my time zone\" means displaying that same instant using local formatting, not changing the underlying number." },
    { mistake: "Using timestamps for dates before 1970 or far in the future without checking overflow", detail: "Negative timestamps represent dates before 1970 and are valid, but not every system handles them correctly. Very large timestamps can also overflow older 32-bit systems (the well-known \"Year 2038 problem\") — worth checking if you're integrating with legacy software." },
  ],
  niche: "paycheck",
  lastUpdated: "2026-11-02",
  workedExamples: {
    heading: "Notable Unix Timestamps",
    intro: "Landmark timestamps and the UTC moments they represent, calculated directly from the epoch.",
    columns: ["Unix timestamp", "What it is", "UTC date and time"],
    rows: [
      [0, "The Unix epoch"],
      [1000000000, "One billion seconds"],
      [1700000000, "A common sample value"],
      [2000000000, "Two billion seconds"],
      [2147483647, "The 32-bit limit (Year 2038 problem)"],
    ].map(([ts, label]) => [Number(ts).toLocaleString("en-US"), String(label), new Date(Number(ts) * 1000).toISOString().replace(".000Z", "Z")]),
    note: "Millisecond timestamps, as returned by JavaScript's Date.now(), are 1,000 times larger: 1700000000000 is the same moment as 1700000000.",
  },
  faqs: [
    {
      q: "What is a Unix timestamp?",
      a: "A Unix timestamp, or epoch time, is the number of seconds that have passed since midnight UTC on January 1, 1970, not counting leap seconds. It is one number that identifies a single instant in time unambiguously, which is why so much software, including databases, APIs, and log files, stores dates this way internally.",
    },
    {
      q: "How do I know if a timestamp is in seconds or milliseconds?",
      a: "Timestamps in seconds for current dates have 10 digits, while timestamps in milliseconds have 13 digits. This tool checks the magnitude automatically and converts accordingly. If a date comes out in January 1970, you probably fed a seconds value into something expecting milliseconds, or the reverse if it lands tens of thousands of years away.",
    },
    {
      q: "How do I get the current Unix timestamp?",
      a: "In JavaScript, Math.floor(Date.now() / 1000) gives seconds, and Date.now() gives milliseconds. In Python, use int(time.time()). On a Linux or macOS command line, run date +%s. Pasting any of those into this converter shows the matching date, and it works the other way around when you enter a date and time.",
    },
    {
      q: "What is the Year 2038 problem?",
      a: "Many older systems store Unix time as a signed 32-bit integer, whose largest value is 2,147,483,647. That second is January 19, 2038 at 03:14:07 UTC, and one second later the number overflows and wraps to a date in 1901. Systems using 64-bit timestamps are not affected, but embedded and legacy software may be.",
    },
    {
      q: "Why do timestamps not include a time zone?",
      a: "A Unix timestamp represents an absolute instant, equivalent to UTC, not a wall-clock time in any place. Displaying it in a particular time zone is a formatting choice made afterward, not something encoded in the number. Converting a timestamp to your local time changes how it is shown, never the underlying value.",
    },
    {
      q: "How do I convert a Unix timestamp to a date in Excel or Google Sheets?",
      a: "Divide the timestamp by 86,400, the seconds in a day, and add the date of the epoch: =A1/86400+DATE(1970,1,1), then format the cell as a date and time. For millisecond timestamps, divide by 86,400,000 instead. The result is in UTC, so add or subtract your time zone offset divided by 24 if you want local time.",
    },
    {
      q: "What happens with dates before 1970?",
      a: "They are represented as negative timestamps, counting backward from the epoch. Most modern systems handle negative timestamps correctly, but it is worth verifying if you work with older or embedded software, because some libraries reject them or treat them as invalid and return an error or an unexpected date.",
    },
  ],
  relatedToolsHeading: "Related Pay & Time Calculators",
  relatedTools: ["paycheck-calculator", "overtime-calculator", "time-zone-converter", "time-duration-calculator", "countdown-calculator", "meeting-time-finder"],
};
