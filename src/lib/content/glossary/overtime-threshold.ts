import { Glossary } from "../types";

export const overtimeThreshold: Glossary = {
  type: "glossary",
  slug: "overtime-threshold",
  path: "/glossary/overtime-threshold",
  title: "Overtime Threshold — Hours Threshold and Salary Threshold Explained",
  term: "Overtime Threshold",
  definition:
    "\"Overtime threshold\" means two different things, and they must not be confused. The first is the hours threshold: under the Fair Labor Standards Act (FLSA), the workweek threshold is 40 hours — hours worked beyond 40 in a workweek are overtime and must be paid at 1.5 times the regular rate of pay. The second is the salary threshold for exempt status: in 2026, an employee paid a salary of at least $684 per week ($35,568 per year) may be classified as exempt from overtime if the job also passes the duties test for executive, administrative, or professional work. An employee earning below $684 per week is generally non-exempt and overtime-eligible regardless of job title.",
  description:
    "The overtime threshold has two meanings: the 40-hour workweek threshold under the FLSA, and the $684/week salary threshold for exempt status. Both explained, with worked examples and state differences.",
  category: "time",
  keywords: ["overtime threshold", "overtime threshold 2026", "flsa overtime threshold", "salary threshold exempt", "40 hour overtime threshold"],
  relatedTools: ["overtime-calculator", "weighted-overtime-calculator"],
  formulas: [
    {
      label: "Meaning 1 — The Hours Threshold (FLSA)",
      expression: "overtime_pay = hours_over_40 × regular_rate × 1.5",
      example:
        "An employee works 45 hours in a week at $20 per hour. The first 40 hours are regular time: 40 × $20 = $800. The 5 hours over the 40-hour threshold are overtime at 1.5 times the rate: 5 × $30 = $150. Total pay for the week is $800 + $150 = $950. The threshold is per workweek, not per pay period — a 45-hour week followed by a 35-hour week still earns 5 overtime hours in the first week.",
    },
    {
      label: "Meaning 2 — The Salary Threshold for Exempt Status",
      expression: "salary_threshold = $684 per week = $35,568 per year",
      example:
        "In 2026, the salary threshold is $684 per week, which is $684 × 52 = $35,568 per year. A salaried employee earning $600 per week is below the threshold and is generally non-exempt, so overtime rules apply. A salaried employee earning $700 per week is above the threshold, but that alone does not make them exempt — the job must also meet the FLSA duties test. The 2024 Department of Labor rule that would have raised the threshold was vacated by a court, so $684 per week stands in 2026.",
    },
  ],
  workedExamples: {
    heading: "Overtime Threshold Example: 45 Hours at $20/Hour",
    intro: "One workweek, 45 hours at $20 per hour. The 40-hour threshold splits the week into regular time and overtime.",
    columns: ["Part of week", "Hours", "Rate", "Pay"],
    rows: [
      ["Regular time (first 40 hours)", "40", "$20.00", "$800.00"],
      ["Overtime (hours over 40)", "5", "$30.00 (1.5x)", "$150.00"],
      ["Total", "45", "—", "$950.00"],
    ],
    note: "Gross pay before taxes. This is the federal rule. Some states add a daily threshold on top of the weekly one — for example, California requires overtime after 8 hours in a day.",
  },
  faqs: [
    {
      q: "Is the overtime threshold the same in every state?",
      a: "No. The federal threshold is 40 hours in a workweek, but several states add a daily threshold. California requires overtime after 8 hours in a day and double time after 12 hours, and Alaska, Nevada, and Colorado have their own daily overtime rules. When state law is more generous than federal law, the state rule applies.",
    },
    {
      q: "Does the salary threshold apply to hourly workers?",
      a: "No. The $684-per-week salary threshold only matters for salaried employees who might be classified as exempt. Hourly workers are paid by the hour and are non-exempt by definition, so the 40-hour weekly threshold applies to them directly. An hourly worker is overtime-eligible no matter how much they earn per week.",
    },
    {
      q: "What happens if I am paid $700 per week but fail the duties test?",
      a: "You are still non-exempt and overtime-eligible. Exempt status requires both parts: a salary at or above $684 per week and a job that passes the FLSA duties test for executive, administrative, or professional work. Failing either part means the employee is non-exempt, no matter what the job title says.",
    },
    {
      q: "Does the 40-hour threshold reset every week?",
      a: "Yes. Overtime is calculated per workweek, not per pay period or per month. A 45-hour week and a 35-hour week in the same biweekly pay period do not average out to 40 — the first week still earns 5 overtime hours. The workweek is a fixed, recurring 7-day period set by the employer.",
    },
  ],
};
