import { Tool } from "../types";
import { weightedOvertime } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

export const weightedOvertimeCalculator: Tool = {
  type: "tool",
  slug: "weighted-overtime-calculator",
  path: "/tools/weighted-overtime-calculator",
  title: "Weighted Overtime Calculator – FLSA Blended Pay Rate",
  description: "Calculate weighted overtime (blended rate) under FLSA rules for employees working multiple jobs at different pay rates. Free payroll calculator.",
  category: "time",
  subcategory: "Payroll & Operations",
  accentColor: "blue",
  hero: {
    badge: "Payroll & Operations",
    titleMain: "Weighted Overtime",
    titleHighlight: "Calculator",
    subtitle: "Calculate FLSA-compliant blended regular rates, straight-time earnings, and overtime premiums for employees working multiple job rates.",
  },
  // FLAGGED: the original intro paragraph wraps "weighted average method" in
  // a real JSX <strong> tag, not literal ** markers like the other tools in
  // this batch. ToolIntro only accepts a plain string (no rich text), so the
  // bold emphasis on that phrase is lost here — the words themselves are
  // preserved verbatim. Flagging for review in case that emphasis matters.
  intro:
    "When an employee works multiple roles at different hourly rates within the same workweek, calculating overtime pay isn't as simple as multiplying the overtime hours by 1.5 times their current rate. Under Fair Labor Standards Act (FLSA) regulations, employers must use the weighted average method (often called the blended rate method) to determine the employee's \"regular rate of pay\". This regular rate is computed by dividing the total straight-time earnings across all jobs (plus bonuses) by the total hours worked. Overtime hours are then compensated with an additional half-time (0.5) premium based on this blended rate. Failing to calculate overtime this way is one of the most common payroll compliance errors and can lead to costly Department of Labor audits and back-pay penalties. Use this calculator to generate instant, audit-ready weighted overtime breakdowns.",
  // No section titled "How to Use This Calculator". The "FLSA Weighted
  // Overtime Formula" section is a 5-step bespoke formula walkthrough (not a
  // single clean Formula card), and the worked example, bonus callout,
  // California nuances, and common-mistakes sections are all bespoke too —
  // all stay as JSX in `extraContent`, same approach as s-corp-tax-calculator.
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-08",
  howToUse: [
    { step: "1. Add each job or shift", detail: "Enter a shift name, the hourly rate, and the hours worked for every role you were paid for during the week." },
    { step: "2. Add any non-discretionary bonus", detail: "Include attendance, production, or commission bonuses that were promised in advance, because they raise the regular rate." },
    { step: "3. Read the blended rate", detail: "The calculator divides total straight-time earnings by total hours to get the FLSA regular rate of pay." },
    { step: "4. Review the premium and gross pay", detail: "See the half-time premium on your overtime hours and the full gross paycheck breakdown." },
  ],
  workedExamples: (() => {
    const scenarios = [
      { label: "32 hrs at $16 + 12 hrs at $12", jobs: [{ hours: 32, rate: 16 }, { hours: 12, rate: 12 }], bonus: 0 },
      { label: "25 hrs at $18 + 20 hrs at $24", jobs: [{ hours: 25, rate: 18 }, { hours: 20, rate: 24 }], bonus: 0 },
      { label: "40 hrs at $15 + 8 hrs at $22.50", jobs: [{ hours: 40, rate: 15 }, { hours: 8, rate: 22.5 }], bonus: 0 },
      { label: "20 hrs at $25 + 22 hrs at $35", jobs: [{ hours: 20, rate: 25 }, { hours: 22, rate: 35 }], bonus: 0 },
      { label: "36 hrs at $14 + 10 hrs at $20 + $50 bonus", jobs: [{ hours: 36, rate: 14 }, { hours: 10, rate: 20 }], bonus: 50 },
    ];
    return {
      heading: "Weighted Overtime Examples",
      intro: "Five common multi-rate weeks, calculated with the FLSA blended-rate method. Amounts are rounded to the cent at each step, as payroll systems commonly do.",
      columns: ["Week", "Total hours", "Straight-time pay", "Blended rate", "Overtime premium", "Gross pay"],
      rows: scenarios.map((s) => {
        const r = weightedOvertime(s.jobs, s.bonus);
        return [s.label, num(r.totalHours), usd(r.straightTimePay), usd(r.regularRate), usd(r.premiumPay), usd(r.totalPay)];
      }),
      note: "The premium is half of the blended rate times the overtime hours, because straight time for every hour is already in the straight-time pay.",
    };
  })(),
  faqs: [
    {
      q: "What is weighted overtime?",
      a: "Weighted overtime, also called blended overtime, is a way to calculate overtime pay for employees who work at two or more pay rates in the same workweek. Under the Fair Labor Standards Act, you determine the regular rate as a weighted average of all rates paid before working out the overtime premium.",
    },
    {
      q: "How is the regular rate of pay calculated for multiple rates?",
      a: "Add the straight-time earnings from every job worked during the week, plus any non-discretionary bonuses, then divide that total by the total hours worked across all jobs. The result is the regular rate. The overtime premium is half of that rate for each hour over 40.",
    },
    {
      q: "How do I calculate weighted overtime for two jobs?",
      a: `Multiply each job's hours by its rate and add the results to get straight-time earnings, then divide by total hours for the blended rate. Multiply the overtime hours by half that rate for the premium and add it back. For 32 hours at ${usd(16)} and 12 hours at ${usd(12)}, gross pay is ${usd(weightedOvertime([{ hours: 32, rate: 16 }, { hours: 12, rate: 12 }]).totalPay)}.`,
    },
    {
      q: "Why is only half-time added to the overtime hours?",
      a: "Straight time for every hour, including the overtime hours, is already part of the straight-time earnings. The law only requires the extra half of the 1.5 multiplier on top. Paying 1.5 times the blended rate again on overtime hours would pay the straight-time portion twice, which is why the premium is just 0.5 times the regular rate.",
    },
    {
      q: "Do you pay overtime based on the job worked during the overtime hours?",
      a: "Under the standard FLSA rule, overtime is based on the blended regular rate for the week. Section 207(g)(2) allows an alternative method, paying overtime at the rate for the work done during the overtime hours, but only with an advance agreement with the employee and when specific conditions are met.",
    },
    {
      q: "Must bonuses and commissions be included in the weighted overtime calculation?",
      a: "Yes. Non-discretionary bonuses, commissions, and performance incentives must be included in straight-time earnings when calculating the regular rate. Discretionary bonuses, such as a spontaneous holiday gift, are excluded. Leaving a non-discretionary bonus out understates both the regular rate and the overtime premium, which is a common payroll error.",
      affiliate: "payroll",
    },
    {
      q: "Does a shift differential change my weighted overtime rate?",
      a: "Yes. A shift differential is part of your regular rate under the FLSA, so include it in straight-time earnings before dividing by total hours. Leaving it out understates the overtime premium.",
    },
    {
      q: "Do shift differentials count toward the weighted overtime rate?",
      a: "Yes. Shift differentials, such as extra pay for nights or weekends, are part of your regular rate, so they belong in the straight-time earnings before dividing by total hours. Leaving them out understates the overtime premium. Add the differential hours as a shift at the higher rate, or work them out first with the shift differential calculator.",
    },
    {
      q: "How does California calculate weighted overtime differently?",
      a: "For multiple hourly rates, California generally uses the same weighted average method as federal law. Flat-sum bonuses are treated differently: they are divided by straight-time hours only, and the overtime multiplier is 1.5 rather than 0.5. California also requires daily overtime after 8 hours and double time after 12.",
    },
  ],
  relatedToolsHeading: "Related Pay & Overtime Calculators",
  relatedTools: [
    "paycheck-calculator",
    "overtime-calculator",
    "night-shift-differential-calculator-nurses",
    "healthcare-8-and-80-overtime-calculator",
    "nurse-overtime-calculator",
    "shift-differential-calculator",
    "time-and-a-half-calculator",
    "california-overtime-calculator",
    "holiday-pay-calculator",
  ],
};
