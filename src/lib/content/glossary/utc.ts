import { Glossary } from "../types";

export const utc: Glossary = {
  type: "glossary",
  slug: "utc",
  path: "/glossary/utc",
  title: "UTC (Coordinated Universal Time)",
  term: "UTC",
  definition: "UTC (Coordinated Universal Time) is the primary time standard the world coordinates against — every time zone is defined as a fixed or seasonal offset from it. Unlike local time zones, UTC never observes daylight saving time, which is why servers, APIs, and scheduling systems typically store timestamps in UTC and convert to a local time zone only for display.",
  description: "What UTC is, why it doesn't observe daylight saving time, and why software stores timestamps in it rather than local time.",
  category: "time",
  keywords: ["what is utc", "utc definition", "coordinated universal time"],
  relatedTools: ["time-zone-converter"],
};
