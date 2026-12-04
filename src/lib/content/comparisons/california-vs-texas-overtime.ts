import { Comparison } from "../types";

export const californiaVsTexasOvertime: Comparison = {
  type: "comparison",
  slug: "california-vs-texas-overtime",
  path: "/comparisons/california-vs-texas-overtime",
  title: "California vs Texas Overtime: Same Hours, Two Paychecks (2026)",
  description: "Four 11-hour days at $24 an hour pay $1,200 in California and $1,104 in Texas. California counts daily overtime; Texas counts weekly only.",
  category: "tax",
  subjects: ["California", "Texas"],
  intro: "Work the same hours in California and Texas and you can take home different pay, because California counts overtime by the day and Texas counts it only by the week. Four 11-hour days at $24 an hour are worth $96 a week more in California. Texas follows the federal FLSA and nothing more, so long days that stay under 40 hours a week earn no premium there at all.",
  rows: [
    {
      criterion: "Overtime trigger",
      values: { "California": "Daily: 1.5x after 8 hours in a day, 2x after 12; plus weekly 1.5x after 40", "Texas": "Weekly only: 1.5x after 40 hours in a workweek (FLSA)" },
    },
    {
      criterion: "Four 11-hour days at $24/hr (44 hours)",
      values: { "California": "$1,200", "Texas": "$1,104" },
      note: "California counts 3 daily overtime hours per day; Texas counts only the 4 hours over 40 in the week. Gap: $96 a week.",
    },
    {
      criterion: "41-hour week at $20/hr",
      values: { "California": "$855", "Texas": "$830" },
      note: "Schedule: 10.5, 9, 8, 7 and 6.5-hour days. California counts 3.5 daily overtime hours; Texas counts 1 weekly overtime hour.",
    },
    {
      criterion: "Seventh consecutive day of work",
      values: { "California": "1.5x for the first 8 hours, 2x after 8 hours", "Texas": "No seventh-day rule — same weekly 40-hour rule" },
    },
    {
      criterion: "Double time",
      values: { "California": "Yes — 2x after 12 hours in a day, and after 8 hours on the seventh consecutive day", "Texas": "No — 1.5x is the maximum under the FLSA" },
    },
    {
      criterion: "Minimum wage (2026)",
      values: { "California": "$16.90 per hour", "Texas": "$7.25 per hour (federal rate; Texas has no higher state rate)" },
      note: "Do not use $16.00 for California — that figure appears on some competitor pages and is wrong. The 2026 rate is $16.90.",
    },
    {
      criterion: "Exempt salary threshold (executive / administrative / professional)",
      values: { "California": "$70,304 a year ($1,352 a week)", "Texas": "$684 a week ($35,568 a year, the federal threshold)" },
      note: "California's threshold is twice the state minimum wage for full-time work. From January 1, 2027 it rises to $72,384 a year as the minimum wage rises to $17.40.",
    },
    {
      criterion: "Who sets the overtime rule",
      values: { "California": "California Labor Code and the Industrial Welfare Commission wage orders", "Texas": "The federal FLSA only — Texas has no state overtime statute" },
    },
  ],
  sections: [
    {
      heading: "Four 11-hour days at $24 an hour",
      paragraphs: [
        "This is the cleanest demonstration of the difference. Four days of 11 hours is 44 hours in the week. In California each 11-hour day splits into 8 hours at straight time and 3 hours at 1.5x: 8 x $24 = $192 plus 3 x $36 = $108, which is $300 a day. Four days at $300 is $1,200.",
        "In Texas the same 44 hours are counted only by the week: 40 hours at $24 = $960, plus 4 hours over 40 at 1.5x, which is 4 x $36 = $144, for $1,104. The gap is $1,200 - $1,104 = $96 a week, or about $4,992 over a 52-week year if the schedule never changes.",
        "Notice what Texas ignores: the 3 extra hours in each of the first three days earn no premium at all, because the week had not yet passed 40 hours when they were worked. California pays a premium on every hour past 8 in a day, whatever the weekly total. Run your own schedule through the California Overtime Calculator (/tools/california-overtime-calculator) or the Texas Overtime Calculator (/tools/texas-overtime-calculator) to see the gap for your hours.",
      ],
    },
    {
      heading: "A 41-hour week at $20 an hour",
      paragraphs: [
        "The gap shrinks when the hours are spread more evenly, but it does not disappear. Take a 41-hour week spread over five uneven days — 10.5, 9, 8, 7 and 6.5 hours. In California the daily overtime is 2.5 hours on the 10.5-hour day plus 1 hour on the 9-hour day, which is 3.5 overtime hours. Straight time is 41 - 3.5 = 37.5 hours at $20, which is $750, and the overtime is 3.5 x $30 = $105, for $855 in total.",
        "In Texas the same week is 40 hours at $20 = $800, plus the single hour over 40 at 1.5x, which is $30, for $830. The gap is $25 for the week — small, but it comes from exactly the same rule: California pays for the long days, Texas waits for the week to pass 40.",
        "The schedule matters here, and it is worth saying so plainly. A perfectly even 41-hour week — five 8-hour days plus one extra hour — pays $830 in both states, because the only overtime hour is the one over 40 and both states count it. California pulls ahead only when individual days run past 8 hours.",
      ],
    },
    {
      heading: "The seventh day and double time",
      paragraphs: [
        "California has two more rules Texas does not. The seventh-day rule says that if you work seven days in a row in a workweek, the seventh day is paid at 1.5x for the first 8 hours and 2x after that. And any day that runs past 12 hours pays 2x for the hours beyond 12, whatever day of the week it is.",
        "Take a single 13-hour day at $24, in a week that stays at or under 40 hours. In California that day pays 8 x $24 = $192, plus 4 x $36 = $144 for the hours from 8 to 12, plus 1 x $48 = $48 for the hour past 12 — $384 for the day. In Texas the same day is 13 hours at straight time, 13 x $24 = $312, because the week has not passed 40 hours. The double-time hour alone is worth $24 more than straight time, and the four 1.5x hours add another $48.",
        "These are the rules that catch people out when they move between the states. A Texas worker used to 12-hour shifts at straight time will find the same shifts worth substantially more in California — and a California employer opening a Texas site cannot assume the daily-overtime habit travels with it.",
      ],
    },
    {
      heading: "Minimum wage and the exempt line",
      paragraphs: [
        "The floor is different too. California's minimum wage in 2026 is $16.90 an hour for all employers; Texas has no state minimum wage above the federal $7.25. That alone is a $9.65-an-hour difference for the lowest-paid workers, and some competitor pages still quote $16.00 for California — that figure is wrong and should not be used.",
        "The exempt salary line is where the difference is starkest for salaried staff. In California an executive, administrative or professional employee must earn at least $70,304 a year ($1,352 a week) in 2026 to be exempt from overtime — twice the state minimum wage for full-time work. In Texas the federal threshold of $684 a week ($35,568 a year) applies. A manager paid $50,000 a year is exempt in Texas and non-exempt, owed overtime, in California.",
        "Both California figures move on January 1, 2027: the minimum wage rises to $17.40 an hour and the exempt threshold to $72,384 a year ($1,392 a week). This page is built on the 2026 figures, so if you are reading it after the new year, check the current rate before relying on it.",
      ],
    },
  ],
  verdict: "California pays more whenever hours bunch into long days or a seventh consecutive day — $96 a week more on four 11-hour days at $24 an hour. Texas only matches California when hours are spread evenly across the week, so the same 40 hours cost the employer the same in both states.",
  faqs: [
    { q: "Why does California pay more for the same 44 hours?", a: "California counts overtime by the day: on four 11-hour days at $24 an hour, each day is 8 x $24 ($192) plus 3 x $36 ($108), which is $300 a day and $1,200 for the week. Texas counts overtime only by the week: 40 x $24 ($960) plus 4 x $36 ($144), which is $1,104. The $96 gap is the 8 daily overtime hours Texas never counts." },
    { q: "How does the 41-hour week at $20 an hour work out?", a: "On a 10.5, 9, 8, 7 and 6.5-hour week, California counts 3.5 daily overtime hours: 37.5 straight hours x $20 = $750, plus 3.5 x $30 = $105, for $855. Texas counts only the 1 hour over 40: 40 x $20 = $800 plus 1 x $30 = $30, for $830. The gap is $25 — and it vanishes on a perfectly even 41-hour week, where both states pay $830." },
    { q: "Does Texas have a seventh-day overtime rule?", a: "No. Texas follows the FLSA only, so a seventh consecutive day of work earns no premium unless the week as a whole passes 40 hours. In California the seventh consecutive day in a workweek is paid at 1.5x for the first 8 hours and 2x after that." },
    { q: "Is the California minimum wage $16.00 or $16.90 in 2026?", a: "$16.90. Some competitor pages say $16.00, which is wrong. California's statewide minimum wage is $16.90 an hour in 2026 for all employers, rising to $17.40 on January 1, 2027. Texas has no state rate above the federal $7.25." },
    { q: "What salary makes someone exempt from overtime in each state?", a: "In California, $70,304 a year ($1,352 a week) in 2026 for the executive, administrative and professional exemptions — rising to $72,384 on January 1, 2027. In Texas the federal threshold applies: $684 a week ($35,568 a year). Meeting the salary figure is not enough on its own; the job must also pass the duties test for the exemption." },
    { q: "Does Texas ever pay daily overtime?", a: "Not by law. Texas has no state overtime statute, so only the federal weekly rule applies. An employer can still choose to pay daily overtime, and a union contract or company policy can require it — but that is a private agreement, not a legal right." },
  ],
  relatedTools: ["california-overtime-calculator", "texas-overtime-calculator", "overtime-calculator"],
};
