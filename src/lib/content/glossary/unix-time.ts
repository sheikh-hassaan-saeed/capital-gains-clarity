import { Glossary } from "../types";

export const unixTime: Glossary = {
  type: "glossary",
  slug: "unix-time",
  path: "/glossary/unix-time",
  title: "Unix Time (Epoch Time)",
  term: "Unix Time",
  definition: "Unix time (also called epoch time) is the number of seconds elapsed since midnight UTC on January 1, 1970, ignoring leap seconds. It represents a single absolute instant with no time zone attached, which is why most databases, APIs, and log files store timestamps this way internally rather than as formatted local dates.",
  description: "What Unix time (epoch time) is, why it has no time zone, and why software stores dates this way internally.",
  category: "time",
  keywords: ["what is unix time", "epoch time definition", "unix timestamp meaning"],
  relatedTools: ["unix-timestamp-converter"],
};
