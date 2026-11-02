import { Tool } from "../types";
import { overtimeAtRate } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

export const overtimeCalculator: Tool = {
  type: "tool",
  slug: "overtime-calculator",
  path: "/tools/overtime-calculator",
  title: "Overtime Calculator — Time-and-a-Half Pay Calculator",
  description: "Calculate overtime pay at a single hourly rate — regular pay, overtime pay, and total gross pay for the week. Adjustable overtime threshold and multiplier.",
  category: "time",
  subcategory: "Payroll & Operations",
  accentColor: "blue",
  keywords: ["overtime calculator", "time and a half calculator", "overtime pay calculator"],
  concepts: ["overtime"],
  tags: ["time", "payroll"],
  journeyStage: "action",
  complementaryTo: ["weighted-overtime-calculator"],
  hero: {
    badge: "Payroll & Operations",
    titleMain: "Overtime",
    titleHighlight: "Calculator",
    subtitle: "Calculate overtime pay at a single hourly rate — regular pay, overtime pay, and total gross pay.",
  },
  intro:
    "For most hourly employees, overtime is straightforward: hours worked beyond a set weekly threshold, usually 40, get paid at a higher rate, usually time-and-a-half. This calculator handles that standard case directly — enter your hourly rate and hours worked, and it splits your pay into regular and overtime portions using an adjustable threshold and multiplier, so it also works for states with a different weekly threshold or for modeling double-time. If you work multiple jobs at different pay rates in the same week, the FLSA blended-rate rules apply instead — use the Weighted Overtime Calculator for that case.",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Your regular, non-overtime hourly pay rate." },
    { step: "2. Enter hours worked this week", detail: "Total hours for the week, including any overtime hours." },
    { step: "3. Set the overtime threshold", detail: "Defaults to 40 hours/week under federal FLSA rules — adjust if your state sets a lower threshold." },
    { step: "4. Set the overtime multiplier", detail: "1.5 for standard time-and-a-half, or 2.0 to model double-time pay." },
  ],
  formulas: [
    { label: "How It Works", expression: "total_pay = (min(hours, threshold) × rate) + (max(0, hours − threshold) × rate × multiplier)", example: "46 hours at $22/hour, 40-hour threshold, 1.5x multiplier: (40 × $22) + (6 × $22 × 1.5) = $880 + $198 = $1,078 total." },
  ],
  commonMistakes: [
    { mistake: "Applying overtime to a daily total instead of the weekly total", detail: "Federal FLSA overtime is based on total hours in a workweek, not hours in a single day. Some states (California is the best-known example) add daily overtime rules on top — check your specific state's rules if you're working long single shifts." },
    { mistake: "Using this for an employee with multiple pay rates in one week", detail: "If someone works different roles at different hourly rates within the same week, federal rules require a weighted average \"regular rate\" calculation, not a simple single-rate overtime split. Use the Weighted Overtime Calculator for that case instead." },
    { mistake: "Forgetting that salaried non-exempt employees can also owe overtime", detail: "Overtime eligibility depends on exemption status under FLSA, not just whether someone is paid hourly or salaried. A misclassified salaried employee can still be legally owed overtime pay." },
  ],
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-02",
  workedExamples: {
    heading: "Overtime Pay Examples",
    intro: "Weekly gross pay at $20 an hour, with overtime at time and a half after 40 hours.",
    columns: ["Hours worked", "Regular hours", "Overtime hours", "Regular pay", "Overtime pay", "Total gross pay"],
    rows: [40, 42, 45, 50, 55, 60].map((h) => {
      const r = overtimeAtRate(20, h);
      return [num(h), num(r.regularHours), num(r.overtimeHours), usd(r.regularPay), usd(r.overtimePay), usd(r.totalPay)];
    }),
    note: "Gross pay before taxes. If you were paid more than one hourly rate in the week, use the weighted overtime calculator instead.",
  },
  faqs: [
    {
      q: "How is overtime pay calculated?",
      a: `Hours up to the overtime threshold, 40 a week under federal rules, are paid at your regular rate. Hours beyond it are paid at your regular rate times the overtime multiplier, usually 1.5 for time and a half. Add the two amounts for gross pay. For example, 46 hours at ${usd(22)} an hour pays ${usd(overtimeAtRate(22, 46).totalPay, 0)}.`,
    },
    {
      q: "Is overtime always 40 hours a week?",
      a: "Forty hours a week is the federal default under the Fair Labor Standards Act, but some states set a different threshold or add daily overtime rules for long single shifts. California, Alaska, and Nevada are examples of states with daily overtime. Change the threshold field if your state's rules differ from the federal default.",
    },
    {
      q: "How do I calculate overtime for a 45-hour week?",
      a: `Pay the first 40 hours at your regular rate and the last 5 at time and a half. At ${usd(20)} an hour that is 40 × ${usd(20)} = ${usd(overtimeAtRate(20, 45).regularPay, 0)} plus 5 × ${usd(30)} = ${usd(overtimeAtRate(20, 45).overtimePay, 0)}, for ${usd(overtimeAtRate(20, 45).totalPay, 0)} in gross pay. Change the hours, rate, or multiplier above to match your own week.`,
    },
    {
      q: "Do salaried employees get overtime?",
      a: "Only if they are non-exempt. Overtime eligibility depends on exemption status under the Fair Labor Standards Act, not on whether you are paid hourly or by salary. To be exempt, an employee generally must earn above a minimum salary and perform exempt executive, administrative, or professional duties. A misclassified salaried worker can still be owed back overtime.",
      affiliate: "payroll",
    },
    {
      q: "Is overtime taxed at a higher rate?",
      a: "Overtime is taxed as ordinary income at the same rates as your other pay, and there is no separate overtime tax rate. Your paycheck can look more heavily taxed in an overtime week because withholding assumes that larger amount continues all year. The difference is settled when you file, and your real rate depends on your total income for the year.",
    },
    {
      q: "Is overtime required on weekends or holidays?",
      a: "Not under federal law. The Fair Labor Standards Act requires overtime only for hours over 40 in a workweek, so weekend and holiday hours earn a premium only if your employer's policy, contract, or state law says so. If those hours push your week past 40, overtime applies to the hours over 40 regardless of which day they fell on.",
    },
    {
      q: "What is the difference between this and the Weighted Overtime Calculator?",
      a: "This tool assumes one hourly rate for the whole week. The Weighted Overtime Calculator handles employees who work several roles at different rates in the same week, which requires a blended regular rate under the FLSA instead of a simple multiplier. Use it whenever you have more than one rate or a non-discretionary bonus.",
    },
  ],
  relatedToolsHeading: "Related Pay & Overtime Calculators",
  relatedTools: ["paycheck-calculator", "weighted-overtime-calculator", "time-and-a-half-calculator", "california-overtime-calculator", "holiday-pay-calculator", "timesheet-calculator"],
};
