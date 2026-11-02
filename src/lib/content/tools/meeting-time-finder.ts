import { Tool } from "../types";
import { num } from "@/lib/calculators/money";

export const meetingTimeFinder: Tool = {
  type: "tool",
  slug: "meeting-time-finder",
  path: "/tools/meeting-time-finder",
  title: "Meeting Time Finder — Best Time Across Time Zones",
  description: "Find overlapping working hours across up to 3 time zones to schedule a meeting everyone can actually attend, with correct daylight saving time handling.",
  category: "time",
  subcategory: "Time Zones",
  accentColor: "emerald",
  keywords: ["meeting time finder", "best time to meet across time zones", "world clock meeting planner"],
  concepts: ["utc-offset", "daylight-saving-time"],
  tags: ["time", "scheduling"],
  journeyStage: "action",
  complementaryTo: ["time-zone-converter"],
  prerequisites: ["time-zone-converter"],
  hero: {
    badge: "Time Zones",
    titleMain: "Meeting Time",
    titleHighlight: "Finder",
    subtitle: "Find overlapping working hours across up to 3 time zones, so you can schedule a meeting everyone can actually attend.",
  },
  intro:
    "Converting one specific time between zones (what the Time Zone Converter does) answers a different question than finding when several people in different zones are all simultaneously available — the second question is what actually matters when scheduling a meeting. This tool takes up to three time zones and a working-hours window for each, then scans every hour of a chosen date to find the windows where everyone is inside their own working hours at the same moment. If no overlap exists, it tells you that directly instead of suggesting an inconvenient time.",
  howToUse: [
    { step: "1. Select each participant's time zone", detail: "Choose up to three time zones, one per participant or group." },
    { step: "2. Set the working-hours window", detail: "The local start and end hour each person is generally available, e.g. 9 to 17." },
    { step: "3. Pick a date", detail: "Time zone offsets can shift with daylight saving time, so results are calculated for the specific date you choose." },
    { step: "4. Read the overlapping hours", detail: "Every UTC hour where all selected zones are within working hours, shown in each person's own local time." },
  ],
  commonMistakes: [
    { mistake: "Assuming a good meeting time in January still works in July", detail: "If any participant's zone observes daylight saving time, the overlap window can shift by an hour across the year. Recheck for dates far from when you first found a good time, especially around DST transition dates." },
    { mistake: "Picking working hours that are too narrow", detail: "A tight 9-to-5 window in every zone leaves little room for overlap once three or more time zones are involved. Widening the window even by an hour on one side can reveal an overlap that a strict 9-to-5 window misses entirely." },
    { mistake: "Forgetting that zero overlap is a real, common outcome", detail: "Some time zone combinations (e.g. US West Coast and East Asia) simply don't share standard working hours. When that happens, the realistic options are an early or late call for one side, not a hidden overlap this tool failed to find." },
  ],
  niche: "paycheck",
  lastUpdated: "2026-11-02",
  formulas: [
    {
      id: "meeting-overlap",
      label: "How the Overlap Is Found",
      title: "Shared working hours",
      expression: "Overlap = hours where every zone's local time falls inside its working window",
      example: "Example: with 9 AM to 5 PM windows in standard time, New York (UTC−5) works 14:00 to 22:00 UTC and London (UTC+0) works 09:00 to 17:00 UTC. They overlap from 14:00 to 17:00 UTC, which is 9 AM to 12 PM in New York and 2 PM to 5 PM in London: 3 hours.",
    },
  ],
  workedExamples: (() => {
    // Standard-time UTC offsets, 9 AM to 5 PM local working hours.
    const START = 9;
    const END = 17;
    type Zone = { name: string; offset: number };
    const NY = { name: "New York", offset: -5 };
    const CHI = { name: "Chicago", offset: -6 };
    const SF = { name: "San Francisco", offset: -8 };
    const LON = { name: "London", offset: 0 };
    const BER = { name: "Berlin", offset: 1 };
    const TOK = { name: "Tokyo", offset: 9 };
    // Overlap length in hours, checking the neighbouring days too so windows that wrap past midnight UTC are found.
    const overlap = (zones: Zone[]) => {
      let best = { hours: 0, start: 0 };
      for (let shift = -24; shift <= 24; shift += 24) {
        const lo = Math.max(...zones.map((z, i) => START - z.offset + (i === 0 ? 0 : shift)));
        const hi = Math.min(...zones.map((z, i) => END - z.offset + (i === 0 ? 0 : shift)));
        if (hi - lo > best.hours) best = { hours: hi - lo, start: lo };
      }
      return best;
    };
    const clock = (utcHour: number, offset: number) => {
      const h = (((utcHour + offset) % 24) + 24) % 24;
      return `${h % 12 || 12}:00 ${h < 12 ? "AM" : "PM"}`;
    };
    const combos: Zone[][] = [[NY, LON], [SF, NY], [CHI, LON], [NY, BER], [SF, LON], [NY, TOK], [NY, LON, BER]];
    return {
      heading: "Meeting Overlap Examples",
      intro: "Shared 9 AM to 5 PM working hours for common team pairings, using standard time in every zone.",
      columns: ["Time zones", "Overlap", "In the first zone's time"],
      rows: combos.map((zones) => {
        const o = overlap(zones);
        return [
          zones.map((z) => z.name).join(" + "),
          o.hours > 0 ? `${num(o.hours)} hr${o.hours === 1 ? "" : "s"}` : "None",
          o.hours > 0 ? `${clock(o.start, zones[0].offset)} to ${clock(o.start + o.hours, zones[0].offset)}` : "No shared hours",
        ];
      }),
      note: "Daylight saving time shifts these. The US changes its clocks on March 8 and November 1, 2026 and the UK and EU on March 29 and October 25, so US and European overlaps are an hour shorter or longer for a few weeks each spring and autumn.",
    };
  })(),
  faqs: [
    {
      q: "How is this different from the Time Zone Converter?",
      a: "The Time Zone Converter answers what time it is in Tokyo when it is 3 PM in New York, a single conversion. This tool answers when someone in New York and someone in Tokyo can both be in a meeting, a search across the whole day for overlapping working hours. Use the converter for one time and this finder to pick a meeting slot.",
    },
    {
      q: "What is the best meeting time for the US and the UK?",
      a: "With 9 AM to 5 PM workdays, the overlap between New York and London is 3 hours: 9 AM to 12 PM Eastern, which is 2 PM to 5 PM in the UK. California and the UK share no hours within strict 9 to 5 workdays, so that pairing needs a wider window. The overlap shifts for a few weeks each year because the US and UK change clocks on different dates.",
    },
    {
      q: "Why does the result change if I pick a different date?",
      a: "Time zones that observe daylight saving time change their UTC offset on specific dates each year. The overlap is calculated with each zone's real rules for the exact date selected, so it can differ between a January date and a July date, and for a few weeks in March and October when the US and Europe are out of step.",
    },
    {
      q: "What if there is no overlap at all?",
      a: "It happens, especially with zones around 12 hours apart, such as New York and Tokyo. When there is no true overlap, the practical options are an early morning or late evening call for one or more participants. This tool tells you plainly when that is the case instead of suggesting a time outside everyone's working hours.",
    },
    {
      q: "How do I schedule a meeting across three time zones?",
      a: "Choose all three zones and a shared working-hours window, and the tool shows only the hours that fall inside everyone's window. Adding a third zone usually shrinks the overlap, so a two-hour window for two zones may drop to one hour or none. Widening the window by an hour on one side can reveal an option.",
    },
    {
      q: "Which working hours should I use?",
      a: "Use the hours people are actually willing to take calls, not just a strict 9 to 5. A window such as 8 AM to 6 PM often finds an overlap that 9 to 5 misses, but make sure it is realistic for everyone. For distributed teams, rotating the inconvenient slot is fairer than always asking the same people to join early or late.",
    },
  ],
  relatedToolsHeading: "Related Pay & Time Calculators",
  relatedTools: ["paycheck-calculator", "overtime-calculator", "time-zone-converter", "countdown-calculator", "time-duration-calculator", "work-hours-calculator"],
};
