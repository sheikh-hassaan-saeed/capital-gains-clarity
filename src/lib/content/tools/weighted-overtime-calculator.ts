import { Tool } from "../types";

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
  howToUse: [],
  faqs: [
    { q: "What is weighted overtime?", a: "Weighted overtime (also known as blended overtime) is a method of calculating overtime pay for employees who work at two or more different job rates during a single workweek. Under the Fair Labor Standards Act (FLSA), you must determine the employee's regular rate as a weighted average of all rates paid before calculating the overtime premium." },
    { q: "How is the regular rate of pay calculated for multiple rates?", a: "To calculate the regular rate of pay, add the straight-time earnings from all jobs worked during the week plus any non-discretionary bonuses. Then, divide this total straight-time earnings by the total number of hours worked across all jobs." },
    { q: "Do you pay overtime based on the job worked during the overtime hours?", a: "Under the standard FLSA rules, overtime is based on the blended regular rate of pay for the week. However, FLSA Section 207(g)(2) allows an alternative method where overtime is paid based on the rate in effect during the overtime hours, provided there is an advance agreement with the employee and it meets specific conditions." },
    { q: "Must bonuses and commissions be included in the weighted overtime calculation?", a: "Yes. Under the FLSA, all non-discretionary bonuses, commissions, and performance incentives must be included in the straight-time earnings when calculating the regular rate of pay. Discretionary bonuses (e.g., spontaneous holiday gifts) are excluded." },
    { q: "How does California calculate weighted overtime differently?", a: "For multiple hourly rates, California generally aligns with the federal weighted average method. However, for flat-sum bonuses, California requires the bonus to be divided by straight-time hours only (not total hours) and multiplies the overtime rate by 1.5 instead of 0.5. California also mandates daily overtime (over 8 hours in a day) and double-time premiums." },
  ],
  relatedToolsHeading: "Related Calculators",
  relatedTools: ["overtime-calculator", "work-hours-calculator", "timesheet-calculator"],
};
