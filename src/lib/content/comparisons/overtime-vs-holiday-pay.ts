import { Comparison } from "../types";

export const overtimeVsHolidayPay: Comparison = {
  type: "comparison",
  slug: "overtime-vs-holiday-pay",
  path: "/comparisons/overtime-vs-holiday-pay",
  title: "Overtime vs Holiday Pay: Which Bucket Is Which? (2026)",
  description: "Overtime is required by federal law; holiday pay is not. Paid holiday hours are not hours worked, so 32 hours worked plus an 8-hour paid holiday earns no overtime.",
  category: "tax",
  subjects: ["Overtime pay", "Holiday pay"],
  intro: "Overtime and holiday pay are two different buckets, and mixing them up is how paycheques go wrong. Overtime is required by federal law: 1.5x for hours actually worked over 40 in a week. Holiday pay is not required by federal law at all — it exists only because an employer's policy says so. A paid holiday is not hours worked, so it cannot push you into overtime, and it cannot be used to cover overtime you are owed.",
  rows: [
    {
      criterion: "Required by federal law (FLSA)",
      values: { "Overtime pay": "Yes — 1.5x for hours worked over 40 in a workweek (non-exempt employees)", "Holiday pay": "No — the FLSA does not require payment for holidays, vacations or any time not worked" },
    },
    {
      criterion: "What counts toward the 40-hour threshold",
      values: { "Overtime pay": "Hours actually worked", "Holiday pay": "Paid holiday hours are NOT hours worked (29 CFR 778.218)" },
      note: "Only work counts. A paid day off adds to your pay, not to your hours worked.",
    },
    {
      criterion: "32 hours worked + 8 paid holiday hours",
      values: { "Overtime pay": "No overtime due — only 32 hours were worked", "Holiday pay": "8 hours paid at straight time: $160 at $20/hr" },
      note: "40 hours paid, 32 hours worked. Total for the week: 32 x $20 + 8 x $20 = $800, with no overtime premium.",
    },
    {
      criterion: "Rate",
      values: { "Overtime pay": "1.5x the regular rate, fixed by law", "Holiday pay": "Whatever the handbook says — usually straight time for the day off, sometimes a 1.5x or 2x premium for working the holiday" },
    },
    {
      criterion: "Can it be credited toward overtime owed?",
      values: { "Overtime pay": "It IS the overtime owed", "Holiday pay": "Idle holiday pay: no (29 CFR 778.218). A premium of at least 1.5x for hours actually worked on the holiday: yes (29 CFR 778.203)" },
      note: "Only the premium portion of pay for work actually performed can offset overtime. Pay for a holiday you took off can never be credited.",
    },
    {
      criterion: "48-hour week including a holiday, at $20/hr",
      values: { "Overtime pay": "FLSA floor: 40 x $20 + 8 x $30 = $1,040", "Holiday pay": "Any holiday premium is policy, not law — if the handbook stacks it on top of overtime, add the $80 premium portion (8 x $10)" },
      note: "If the 8 holiday hours were worked at 1.5x, that $80 premium counts toward the $240 overtime premium owed, so $1,040 already satisfies the law. Stacking on top would make $1,120.",
    },
    {
      criterion: "Who decides the terms",
      values: { "Overtime pay": "Federal law (and state law where it adds more)", "Holiday pay": "Employer policy, employment contract, or union agreement" },
    },
  ],
  sections: [
    {
      heading: "Two different buckets",
      paragraphs: [
        "Overtime is a legal entitlement. The Fair Labor Standards Act requires non-exempt employees to be paid 1.5x their regular rate for hours worked over 40 in a workweek, and no employer policy can waive that. Holiday pay is a benefit. The FLSA does not require payment for time not worked — holidays, vacations, sick days — and the Department of Labor says so plainly: those are a matter of agreement between employer and employee.",
        "That distinction decides almost every argument about the two. If your employer offers no paid holidays, federal law does not make them add any. If your employer offers eight paid holidays a year, the terms — which days, how much, what happens if you work the day — come from the handbook or your contract, not from the statute. State law can add rules on top, and union agreements often do, but the federal floor for holiday pay is zero.",
        "The confusion starts because both show up as extra money on a holiday week, and because some employers call a holiday premium 'overtime'. It is not overtime unless the hours actually worked pass 40 in the week. Keep the buckets separate and the maths follows.",
      ],
    },
    {
      heading: "The 32-plus-8 example",
      paragraphs: [
        "Take a $20-an-hour worker in a week with a Monday holiday. She works Tuesday to Friday, 8 hours a day — 32 hours worked — and is paid 8 hours of holiday pay for Monday. She is paid for 40 hours, and her pay is 32 x $20 = $640 for the work plus 8 x $20 = $160 of holiday pay, $800 in total.",
        "No overtime is due. The regulation is explicit: under 29 CFR 778.218, pay for occasional periods when an employee is not at work because of a holiday is 'not made as compensation for his hours of employment', so it is excluded from the regular rate and no part of it can be credited toward overtime. Her hours worked are 32, not 40, and 32 is below the threshold.",
        "The common mistake is to look at the 40 paid hours and assume the week crossed into overtime. It did not — paid hours and worked hours are different numbers, and only worked hours count. The same logic applies to paid vacation and sick leave: they add to your pay, never to your overtime count, unless your employer's policy or a state law says otherwise.",
      ],
    },
    {
      heading: "The 48-hour holiday week at $20 an hour",
      paragraphs: [
        "Now suppose the same worker works 48 hours in a holiday week — 40 ordinary hours plus 8 hours on the holiday itself. Federal law requires 40 hours at straight time plus 8 overtime hours at 1.5x: 40 x $20 = $800, plus 8 x $30 = $240, for $1,040. That $1,040 is the FLSA floor, and it is the same whether or not the week contains a holiday.",
        "The holiday premium then interacts with the overtime in a way that surprises people. If those 8 holiday hours were paid at 1.5x — 8 x $30 = $240 — the premium portion of that is 8 x $10 = $80. Under 29 CFR 778.203, a premium of at least 1.5x for work on a holiday can be treated as an overtime premium, so that $80 counts toward the $240 overtime premium the law requires. The employer has already paid $1,040 in total and owes nothing more.",
        "Some handbooks go further and stack the premium on top of overtime: the worker gets the $1,040 and the $80 holiday premium as well, for $1,120. That is a policy choice, not a legal requirement — and it is worth checking, because the difference between crediting and stacking is $80 a week on this example. Use the Overtime Calculator (/tools/overtime-calculator) to run the hours, and the Holiday Pay Calculator (/tools/holiday-pay-calculator) for the holiday side.",
      ],
    },
    {
      heading: "When a premium below 1.5x does not count",
      paragraphs: [
        "The crediting rule has a hard edge: the premium has to be at least 1.5x. If an employer pays a 1.25x holiday rate — $25 an hour on a $20 base — that premium cannot be credited toward overtime owed. Under 29 CFR 778.203 it must be included in the regular rate instead, which raises the rate on which overtime itself is calculated.",
        "On 8 holiday hours at 1.25x, the worker gets 8 x $25 = $200 instead of 8 x $20 = $160 — $40 extra — but none of that $40 offsets the overtime premium, and the higher regular rate can push the overtime rate up too. A smaller premium can therefore cost the employer more than a full 1.5x premium, which is counterintuitive until you see the regulation.",
        "The practical rule is simple to remember: only hours actually worked count toward 40, and only a genuine premium of at least 1.5x for work performed can offset overtime owed. Everything else — idle holiday pay, vacation pay, a below-1.5x premium — stays out of the overtime maths. This page is the side-by-side comparison of the two buckets; for how holiday pay itself is calculated, see the Week 2 guide How Is Holiday Pay Calculated (/blog/how-is-holiday-pay-calculated).",
      ],
    },
  ],
  faqs: [
    { q: "Do paid holiday hours count toward overtime?", a: "No. Under 29 CFR 778.218, pay for a holiday you did not work is not compensation for hours of employment, so it does not count toward the 40-hour threshold and cannot be credited toward overtime. Only hours actually worked count. A week of 32 hours worked plus 8 paid holiday hours is 32 hours worked — no overtime is due." },
    { q: "How much is a 32-hour week with an 8-hour paid holiday worth at $20 an hour?", a: "32 x $20 = $640 for the hours worked, plus 8 x $20 = $160 of holiday pay, for $800 in total. The worker is paid for 40 hours but worked 32, so no overtime premium applies." },
    { q: "I worked 48 hours in a holiday week at $20 an hour. What am I owed?", a: "The FLSA floor is 40 x $20 = $800 plus 8 x $30 = $240, for $1,040. If the 8 holiday hours were paid at 1.5x, the $80 premium portion of that pay (8 x $10) counts toward the $240 overtime premium owed under 29 CFR 778.203, so $1,040 already satisfies the law. If your handbook stacks the holiday premium on top of overtime instead, the week is worth $1,040 + $80 = $1,120." },
    { q: "Can holiday pay be used to cover overtime I am owed?", a: "Pay for a holiday you took off: never — 29 CFR 778.218 says no part of it can be credited toward overtime. A premium of at least 1.5x for hours you actually worked on the holiday: yes — 29 CFR 778.203 lets the employer treat it as an overtime premium and credit it. A premium below 1.5x cannot be credited at all." },
    { q: "Does my employer have to pay me for holidays?", a: "No, not under federal law. The FLSA does not require payment for time not worked, including holidays. Paid holidays come from employer policy, an employment contract, or a union agreement. State law can add requirements, so check your state's rules — but the federal answer is that holiday pay is a benefit, not a right." },
    { q: "What if my employer pays a 1.25x rate for working a holiday?", a: "That premium cannot be credited toward overtime, because 29 CFR 778.203 only allows premiums of at least 1.5x to count as overtime premiums. The 1.25x premium must be included in your regular rate instead, which can raise your overtime rate. On 8 hours at $25 against a $20 base, the extra $40 does not offset any overtime owed." },
  ],
  relatedTools: ["overtime-calculator", "holiday-pay-calculator", "timesheet-calculator"],
};
