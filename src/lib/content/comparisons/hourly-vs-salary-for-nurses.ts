import { Comparison } from "../types";

export const hourlyVsSalaryForNurses: Comparison = {
  type: "comparison",
  slug: "hourly-vs-salary-for-nurses",
  path: "/comparisons/hourly-vs-salary-for-nurses",
  title: "Hourly vs Salary Pay for Nurses: Which Pays More? (2026)",
  description: "Hourly vs salaried nursing pay compared with worked examples: a $48/hr nurse against a $98,000 salary, plus blended overtime rates, 8-and-80 rules and exempt status.",
  category: "tax",
  subjects: ["Hourly nurse", "Salaried nurse"],
  intro: "The same nurse, on the same unit, can earn a very different amount depending on whether the job is structured hourly or salaried — and the gap comes from overtime, shift differentials and extra shifts, not from skill. Worked through honestly, the hourly structure usually wins when extra shifts are available, because every extra hour is paid, and most of them at time-and-a-half.",
  rows: [
    {
      criterion: "Worked example: base schedule",
      values: { "Hourly nurse": "$48/hr × 36 hrs/wk × 52 wks = $89,856 a year before extra shifts", "Salaried nurse": "$98,000 a year for the same 36-hour schedule" },
      note: "On base hours alone the salary is ahead by $8,144 — the hourly nurse only pulls ahead once extra shifts enter the picture.",
    },
    {
      criterion: "Two extra 12-hour shifts a month",
      values: { "Hourly nurse": "24 shifts a year × $768 = $18,432 extra, for a $108,288 total", "Salaried nurse": "Usually $0 extra — extra shifts are often absorbed into the salary" },
      note: "Each extra shift lands in a 36-hour week, so 4 hours are straight time ($48) and 8 hours are overtime ($72): 4 × $48 + 8 × $72 = $768 per shift.",
    },
    {
      criterion: "Overtime rate",
      values: { "Hourly nurse": "1.5× the blended regular rate — differentials count, so $75/hr here, not $72", "Salaried nurse": "No overtime premium unless the salary fails the exempt tests, in which case overtime is owed anyway" },
    },
    {
      criterion: "Shift differentials and call-back pay",
      values: { "Hourly nurse": "Paid per shift worked and folded into the regular rate for overtime", "Salaried nurse": "Often built into the salary figure or paid as a flat add-on, not per hour" },
    },
    {
      criterion: "8-and-80 hospital scheduling",
      values: { "Hourly nurse": "Overtime after 8 hours in a day or 80 hours in 14 days, if the hospital elects it", "Salaried nurse": "Schedule pattern does not change pay unless exempt status fails" },
    },
    {
      criterion: "Exempt status",
      values: { "Hourly nurse": "Non-exempt by definition — overtime is owed", "Salaried nurse": "Exempt only if the duties and salary tests are met; RNs can qualify as learned professionals, LPNs/LVNs generally cannot" },
    },
    {
      criterion: "Benefits and paid time off",
      values: { "Hourly nurse": "Usually full benefits for a 0.9 FTE (36-hour) schedule; PTO accrues per hour worked", "Salaried nurse": "Usually the stronger package — set PTO bank, and pay continues during sick leave and holidays" },
    },
    {
      criterion: "Income predictability",
      values: { "Hourly nurse": "Varies with the schedule — fewer shifts or cancelled shifts cut pay", "Salaried nurse": "Same cheque every pay period regardless of census or call-offs" },
    },
    {
      criterion: "Best for",
      values: { "Hourly nurse": "Nurses who pick up extra shifts and want every hour paid at a premium", "Salaried nurse": "Nurses who want predictable pay, stronger benefits and no shift-counting" },
    },
  ],
  sections: [
    {
      heading: "The worked example: $48 an hour against a $98,000 salary",
      paragraphs: [
        "Take a staff nurse on three 12-hour shifts a week — 36 hours — at $48 an hour, compared with a salaried post on the same unit at $98,000 a year. On base hours alone the salary wins: 36 × 52 × $48 = $89,856, which is $8,144 less than the $98,000 salary. If neither nurse ever works an extra shift, the salaried nurse is better paid, and the comparison ends there.",
        "But nurses do work extra shifts, and that is where the structures diverge. Add two extra 12-hour shifts a month — 24 a year. Each one lands in a week the nurse is already scheduled for 36 hours, so the first 4 hours of the shift bring the week to 40 (straight time at $48) and the remaining 8 hours are overtime at $72. That is 4 × $48 + 8 × $72 = $192 + $576 = $768 per extra shift, or 24 × $768 = $18,432 a year. The hourly total becomes $89,856 + $18,432 = $108,288 — $10,288 more than the $98,000 salary.",
        "One caution on that figure: a competitor page claims the gap is $11,000, but that number does not reproduce from these inputs — the arithmetic above gives $10,288, and we use our own figure. The result is also sensitive to the assumption that extra shifts fall in scheduled weeks. If the extra shifts instead fell in weeks off, paid entirely at straight time, they would be worth 24 × 12 × $48 = $13,824, for a $103,680 total and a $5,680 gap. Either way the hourly nurse comes out ahead once extra shifts are in play; the size of the lead depends on how many of those hours attract the overtime premium.",
      ],
    },
    {
      heading: "The blended regular rate: differentials raise your overtime rate",
      paragraphs: [
        "The most commonly underpaid piece of nursing overtime is the regular rate itself. Overtime is 1.5× the regular rate, and the regular rate is not your base rate — it is total straight-time earnings divided by total hours, and it includes shift differentials, weekend premiums and call-back pay. Nurses who calculate overtime as 1.5× their base rate are short-changing themselves.",
        "Work it through for a 36-hour week: 24 day hours at $48 and 12 night hours at $48 plus a $6 night differential, so $54. Straight-time earnings are 24 × $48 + 12 × $54 = $1,152 + $648 = $1,800. Divide by 36 hours and the regular rate is $1,800 ÷ 36 = $50.00 an hour — not $48. The overtime rate is therefore 1.5 × $50 = $75.00 an hour, $3 more per overtime hour than the $72 you get from the base rate alone. Over a year of regular extra shifts that $3 an hour adds up to hundreds of dollars.",
        "The same rule catches call-back pay. If you are called back for a four-hour block at a call-back premium, those premium dollars go into the regular-rate calculation for that week. The Nurse Overtime Calculator (/tools/nurse-overtime-calculator) and the shift-differential guide (/blog/how-is-shift-differential-pay-calculated) walk through the same calculation step by step.",
      ],
    },
    {
      heading: "8-and-80 scheduling and who can be exempt",
      paragraphs: [
        "Hospitals have a scheduling option most other employers do not. Under the FLSA's 8-and-80 system, a hospital or residential care facility can use a 14-day work period instead of a 7-day week: overtime is owed for hours over 8 in a day, or over 80 in the 14-day period. The daily rule is the one that bites for 12-hour shifts — every shift carries 4 hours of daily overtime (12 − 8), so three 12-hour shifts a week still produce 12 overtime hours a week under 8-and-80. Where 8-and-80 changes the answer is with 8-hour shifts: a nurse working 44 hours in week one and 36 in week two totals 80 hours in 14 days and earns no overtime under 8-and-80, while the standard 40-hour week would have paid 4 overtime hours in week one.",
        "Exempt status is the other structural question, and it turns on the job, not the pay label. Under the Department of Labor's learned-professional exemption, registered nurses are generally treated as exempt professionals because the role requires advanced knowledge acquired through a prolonged course of specialized instruction — but only if the salary test is met too. Licensed practical and vocational nurses (LPNs/LVNs) generally cannot be exempt under that exemption, so an LPN paid a salary is usually still owed overtime. A job title that says salaried does not settle it; the duties test and the salary test both have to pass.",
        "The salary test has a hard number, and it is a place where stale figures circulate. A competitor page says California's exempt threshold sits above $68,000 for 2026 — that is wrong. The correct 2026 figure is $70,304 a year (2 × the $16.90 state minimum wage × 2,080 hours, under Labor Code section 515), rising to $72,384 in 2027. A California nurse on a $69,000 salary cannot be exempt, whatever the job description says, and is owed overtime.",
      ],
    },
    {
      heading: "Second case: a $142,000 salary against $68 an hour per-diem",
      paragraphs: [
        "The second comparison is the one that fools people, because the salary looks like the winner on paper and loses badly in practice. On paper, a $142,000 salary against per-diem work at $68 an hour: a per-diem nurse with no paid time off works about 50 paid weeks, so 40 × 50 × $68 = $136,000, and the salary is ahead by $142,000 − $136,000 = $6,000. That $6,000 gap is real, but only on the assumption of a 40-hour week — and salaried nursing jobs rarely stay at 40 hours.",
        "Now put both nurses on 52-hour weeks, which is common on short-staffed units. The salaried nurse's real hourly rate collapses: 52 hours × 52 weeks = 2,704 hours, and $142,000 ÷ 2,704 = $52.51 an hour — barely above the $52 figure the original comparison quoted, and far below the $68 the per-diem nurse earns. The per-diem nurse at the same 52 hours earns 40 hours at $68 plus 12 overtime hours at $102: 40 × $68 + 12 × $102 = $2,720 + $1,224 = $3,944 a week, or $3,944 × 52 = $205,088 a year. That is $63,088 more than the salary for the same hours.",
        "We changed one figure from the competitor version of this case: it claimed the per-diem nurse cleared $171,000, but that number does not reproduce under overtime law — $171,000 ÷ $68 ÷ 52 weeks implies about 48.4 hours a week at a flat rate with no overtime premium at all, and even a flat 48 hours a week for 52 weeks is only $169,728. The honest recomputed figure with the legally required 1.5× premium is $205,088. The lesson survives the correction and gets stronger: a salary is a fixed price for an unfixed number of hours, and every hour over 40 dilutes it, while hourly pay scales with the hours actually worked.",
      ],
    },
  ],
  verdict: "For most bedside nurses, hourly pay wins on money whenever extra shifts are available: the worked example puts the hourly nurse $10,288 ahead, and the gap widens with differentials and overtime. Salary wins on predictability and usually on benefits. Take the salary only if the hours are genuinely capped near 40 and the benefits are worth more than the overtime you would otherwise earn.",
  faqs: [
    { q: "How much does a nurse make hourly vs salary in 2026?", a: "At $48 an hour on a 36-hour week, base pay is 36 × 52 × $48 = $89,856 a year. A $98,000 salary beats that by $8,144 on base hours alone — but add two extra 12-hour shifts a month at $768 each ($18,432 a year) and the hourly nurse totals $108,288, which is $10,288 ahead of the salary." },
    { q: "Do nurses get overtime on 12-hour shifts?", a: "Usually yes. Under the standard 40-hour week, hours over 40 in a week are overtime, and under a hospital's 8-and-80 system every 12-hour shift carries 4 hours of daily overtime (12 − 8). Either way, a nurse working three 12-hour shifts plus one extra shift earns overtime on the extra hours — the only question is which rule the hospital elected." },
    { q: "How is a nurse's overtime rate actually calculated?", a: "Overtime is 1.5× the blended regular rate, not 1.5× the base rate. For a 36-hour week with 24 day hours at $48 and 12 night hours at $54 (base plus a $6 differential), straight-time pay is $1,800, the regular rate is $1,800 ÷ 36 = $50.00, and the overtime rate is $75.00 an hour — $3 more than the $72 you get from the base rate alone." },
    { q: "Can a salaried nurse be exempt from overtime?", a: "Only if both the duties test and the salary test are met. Registered nurses can generally qualify as exempt learned professionals; LPNs and LVNs generally cannot. The salary test has a hard floor — in California it is $70,304 in 2026 (2 × the $16.90 minimum wage × 2,080 hours). A salary below the threshold, or a role that fails the duties test, means overtime is still owed." },
    { q: "Is per-diem nursing better paid than a staff salary?", a: "Per hour, usually yes; per year, it depends on hours. At $68 an hour and 40 hours a week for 50 paid weeks (per-diem has no PTO), annual pay is $136,000 against a $142,000 salary — the salary leads by $6,000. But at 52-hour weeks the salary's real rate falls to $142,000 ÷ 2,704 hours = $52.51 an hour, while the per-diem nurse earns $3,944 a week, or $205,088 a year." },
    { q: "What is the 8-and-80 rule for nurses?", a: "It is a hospital-only FLSA option using a 14-day work period: overtime is owed for hours over 8 in a day or over 80 in the 14 days. A 44-hour week followed by a 36-hour week totals 80 hours and earns no overtime under 8-and-80, where the standard 40-hour rule would have paid 4 overtime hours in the first week. But 12-hour shifts still earn 4 hours of daily overtime each under either system." },
  ],
  relatedTools: ["nurse-overtime-calculator", "overtime-calculator", "salary-to-hourly-calculator"],
};
