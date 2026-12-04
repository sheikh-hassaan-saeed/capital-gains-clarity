import { Comparison } from "../types";

export const californiaVsNewYorkOvertime: Comparison = {
  type: "comparison",
  slug: "california-vs-new-york-overtime",
  path: "/comparisons/california-vs-new-york-overtime",
  title: "California vs New York Overtime: Same Schedule, Two Paychecks (2026)",
  description: "A 13-hour day at $24 an hour pays $384 in California and $312 in New York. California counts daily overtime and double time; New York counts weekly overtime only.",
  category: "tax",
  subjects: ["California", "New York"],
  intro: "California and New York both pay more than the federal minimums, but they pay it in different ways. California counts overtime by the day — 1.5x after 8 hours, double time after 12 — while New York counts it only by the week, 1.5x after 40 hours. The result is that a single long day is worth much more in California, while New York answers with spread-of-hours pay, an extra hour at the minimum wage for days that stretch past 10 hours.",
  rows: [
    {
      criterion: "Overtime trigger",
      values: { "California": "Daily: 1.5x after 8 hours in a day, 2x after 12; plus weekly 1.5x after 40", "New York": "Weekly only: 1.5x after 40 hours in a workweek (44 for live-in residential employees)" },
    },
    {
      criterion: "One 13-hour day at $24/hr (in a week of 40 hours or fewer)",
      values: { "California": "$384 (8 x $24 + 4 x $36 + 1 x $48)", "New York": "$312 (13 x $24, straight time)" },
      note: "California pays a premium on 5 of the 13 hours; New York pays no premium at all unless the week passes 40 hours.",
    },
    {
      criterion: "37-hour week with one 13-hour day, at $24/hr",
      values: { "California": "$960", "New York": "$888" },
      note: "13-hour Monday plus three 8-hour days. New York adds spread-of-hours pay in a covered job: one extra hour at the $17.00 downstate minimum wage takes it to $905 ($904 upstate at $16.00).",
    },
    {
      criterion: "Seventh consecutive day of work",
      values: { "California": "1.5x for the first 8 hours, 2x after 8 hours", "New York": "No seventh-day rule — same weekly 40-hour rule" },
    },
    {
      criterion: "Spread-of-hours pay (workday spanning 10+ hours)",
      values: { "California": "None", "New York": "One extra hour at the applicable minimum wage (12 NYCRR 142-2.4)" },
      note: "Measured from the start to the end of the workday, including unpaid breaks. It is not hours worked and does not go into the regular rate. See the Spread of Hours glossary (/glossary/spread-of-hours).",
    },
    {
      criterion: "Minimum wage (2026)",
      values: { "California": "$16.90 per hour, statewide", "New York": "$17.00 downstate (NYC, Long Island, Westchester), $16.00 rest of state" },
    },
    {
      criterion: "Exempt salary threshold (executive / administrative)",
      values: { "California": "$70,304 a year ($1,352 a week)", "New York": "$66,300 a year ($1,275 a week) downstate; $62,353.20 a year ($1,199.10 a week) upstate" },
      note: "New York sets no salary threshold for the professional exemption — the federal $684 a week applies there. From January 1, 2027 California's threshold rises to $72,384; no 2027 New York figures are stated here because they were not confirmed at build time.",
    },
    {
      criterion: "Double time",
      values: { "California": "Yes — 2x after 12 hours in a day, and after 8 hours on the seventh consecutive day", "New York": "No — 1.5x is the maximum under state or federal law" },
    },
  ],
  sections: [
    {
      heading: "The 13-hour day",
      paragraphs: [
        "Take one 13-hour day at $24 an hour, in a week that stays at or under 40 hours in total. In California the day splits three ways: 8 hours at straight time, 8 x $24 = $192; 4 hours at 1.5x, 4 x $36 = $144; and 1 hour at double time, 1 x $48 = $48. The day is worth $192 + $144 + $48 = $384.",
        "In New York the same 13 hours are paid at straight time, because New York has no daily overtime rule and the week has not passed 40 hours: 13 x $24 = $312. The gap for a single day is $384 - $312 = $72, and it comes entirely from California's daily rule — the four 1.5x hours add $48 over straight time, and the double-time hour adds another $24.",
        "New York's only answer on a long day is spread-of-hours pay, covered in its own section below. On a 13-hour day it adds one hour at the minimum wage — $17.00 downstate, $16.00 upstate — which narrows the gap but does not close it: $312 + $17 = $329 downstate, still $55 short of California's $384.",
      ],
    },
    {
      heading: "A 37-hour week with one long day",
      paragraphs: [
        "Put that 13-hour day into a full week: a 13-hour Monday plus three 8-hour days, Tuesday to Thursday, for 37 hours in total. In California, Monday pays $384 as worked out above, and the three 8-hour days pay 3 x 8 x $24 = $576, for $960 in total.",
        "In New York the week is 37 hours at straight time, 37 x $24 = $888, because the week never passes 40 hours and there is no daily rule. The gap is $960 - $888 = $72 — the same $72 as the single day, because the other three days pay identically in both states.",
        "Add spread-of-hours pay and the New York total rises by one hour at the minimum wage for the 13-hour Monday: $888 + $17.00 = $905 downstate, or $888 + $16.00 = $904 upstate. Even with it, California is ahead by $55 downstate. The spread payment is real money, but one hour at the minimum wage cannot match five hours of overtime premium.",
      ],
    },
    {
      heading: "Spread of hours: New York's extra hour",
      paragraphs: [
        "Spread of hours is the rule most people miss in New York. If a workday spans more than 10 hours from start to finish — including unpaid meal breaks and gaps between split shifts — the worker is owed one extra hour of pay at the applicable minimum wage, under 12 NYCRR 142-2.4. It applies in the industries covered by the state's wage orders, including hospitality and miscellaneous industries, so check whether your job is covered before assuming it applies.",
        "The extra hour is paid at the minimum wage, not at the worker's own rate: $17.00 downstate or $16.00 upstate in 2026. It is also not counted as hours worked and does not go into the regular rate used to calculate overtime, so it never triggers overtime itself. See the Spread of Hours glossary (/glossary/spread-of-hours) for the full definition.",
        "The practical effect is that New York pays a small premium for long days, just a much smaller one than California. A 13-hour day earns one extra hour at $17.00 in New York against $72 of overtime premium in California. And on a day that spans more than 10 hours but involves few actual hours of work — a split shift with a long unpaid gap, for example — spread pay can be the only premium New York pays at all.",
      ],
    },
    {
      heading: "Minimum wage and the exempt line",
      paragraphs: [
        "New York's minimum wage is the higher of the two in 2026, but only downstate: $17.00 an hour in New York City, Long Island and Westchester, against $16.00 in the rest of the state. California's statewide rate of $16.90 sits between the two New York rates — ten cents below the downstate rate and ninety cents above the upstate one.",
        "The exempt salary lines tell a different story. California requires $70,304 a year ($1,352 a week) for the executive, administrative and professional exemptions in 2026. New York requires $66,300 a year ($1,275 a week) downstate and $62,353.20 a year ($1,199.10 a week) upstate, and only for the executive and administrative exemptions — New York sets no salary threshold for the professional exemption, so the federal $684 a week applies there instead.",
        "California's figures are already set for 2027: the minimum wage rises to $17.40 an hour and the exempt threshold to $72,384 a year on January 1, 2027, and this page is built on the 2026 figures. No 2027 New York figures are stated here, because they were not confirmed at build time — New York's rates are indexed to inflation from 2027, so check the current figure with the Department of Labor before relying on it.",
      ],
    },
  ],
  verdict: "California pays more whenever hours bunch into long days — $72 more for a single 13-hour day at $24 an hour, and $55 more even after New York's spread-of-hours pay. New York only matches California when hours are spread evenly across the week, so the same 40 hours cost the employer the same in both states.",
  faqs: [
    { q: "Does New York have daily overtime like California?", a: "No. New York pays overtime at 1.5x only after 40 hours worked in a workweek (44 hours for live-in residential employees). A 13-hour day in a week under 40 hours is paid at straight time in New York — 13 x $24 = $312 — while California pays $384 for the same day: 8 x $24 ($192) plus 4 x $36 ($144) plus 1 x $48 ($48) of double time." },
    { q: "What is spread-of-hours pay in New York?", a: "If your workday spans more than 10 hours from start to finish, including unpaid breaks, you are owed one extra hour of pay at the applicable minimum wage — $17.00 downstate or $16.00 upstate in 2026 — under 12 NYCRR 142-2.4. It is not hours worked and does not go into your regular rate. On a 37-hour week with a 13-hour Monday, it takes New York pay from $888 to $905 downstate." },
    { q: "How much is a 37-hour week with a 13-hour day worth in each state?", a: "At $24 an hour: California pays $960 — $384 for the 13-hour Monday plus 3 x 8 x $24 = $576 for the other three days. New York pays $888 — 37 x $24 at straight time. The gap is $72, or $55 after New York's $17.00 spread-of-hours payment downstate ($905)." },
    { q: "Do live-in employees get overtime after 40 hours in New York?", a: "No — residential (live-in) employees earn overtime only after 44 hours in a workweek under 12 NYCRR 142-2.2. A live-in worker who puts in 42 hours gets no overtime premium in New York, while a non-residential worker gets 2 hours at 1.5x. California has no equivalent 44-hour rule." },
    { q: "What salary makes someone exempt from overtime in each state?", a: "California: $70,304 a year ($1,352 a week) in 2026, rising to $72,384 on January 1, 2027. New York: $66,300 a year ($1,275 a week) downstate and $62,353.20 a year ($1,199.10 a week) upstate, for the executive and administrative exemptions only — New York sets no threshold for the professional exemption, so the federal $684 a week applies. The duties test must also be met in both states." },
    { q: "What are the 2027 figures for New York?", a: "They are not stated on this page because they were not confirmed at build time. New York's minimum wage and exempt thresholds are indexed to inflation from 2027, so they will move — check the current figures with the New York Department of Labor before relying on them. California's 2027 figures are confirmed: $17.40 an hour minimum wage and a $72,384 exempt threshold." },
  ],
  relatedTools: ["california-overtime-calculator", "new-york-overtime-calculator", "overtime-calculator"],
};
