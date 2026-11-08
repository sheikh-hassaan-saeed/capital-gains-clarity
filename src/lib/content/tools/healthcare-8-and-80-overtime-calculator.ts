import { Tool } from "../types";
import { healthcare8And80Overtime } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 35;
const SCENARIOS = [
  { label: "Six 12-hour shifts", hours: [12, 12, 12, 0, 0, 0, 0, 12, 12, 12, 0, 0, 0, 0] },
  { label: "Ten 8-hour shifts", hours: [8, 8, 8, 8, 8, 0, 0, 8, 8, 8, 8, 8, 0, 0] },
  { label: "Seven 12-hour shifts", hours: [12, 12, 12, 12, 0, 0, 0, 12, 12, 12, 0, 0, 0, 0] },
];

const exampleRows = SCENARIOS.map((s) => {
  const r = healthcare8And80Overtime(s.hours, RATE);
  return [s.label, num(r.totalHours), num(r.dailyOvertimeHours), num(r.periodOvertimeHours), usd(r.totalPay)];
});

export const healthcare8And80OvertimeCalculator: Tool = {
  type: "tool",
  slug: "healthcare-8-and-80-overtime-calculator",
  path: "/tools/healthcare-8-and-80-overtime-calculator",
  title: "Healthcare 8-and-80 Overtime Calculator — Hospitals",
  description:
    "Free 8-and-80 overtime calculator for hospital workers. FLSA Section 207(j): overtime after 8 hours a day or 80 hours in 14 days, by prior agreement.",
  category: "time",
  subcategory: "HOSPITALS • FLSA 207(j) • 14-DAY PERIOD",
  accentColor: "rose",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-08",
  keywords: [
    "healthcare 8 and 80 overtime calculator",
    "8 and 80 overtime rule",
    "hospital overtime calculator",
    "flsa 207 j overtime",
    "8 and 80 hospital pay",
  ],
  aliases: ["8 and 80 calculator", "hospital 8 and 80 overtime", "nurse 8 and 80 calculator"],
  tags: ["healthcare", "8-and-80", "hospitals", "flsa-207j", "overtime"],
  concepts: ["8-and-80-overtime", "flsa-section-207j", "hospital-pay", "14-day-work-period"],
  searchIntent: ["transactional"],
  difficulty: "intermediate",
  hero: {
    badge: "HOSPITALS • FLSA 207(j) • 14-DAY PERIOD",
    titleMain: "Healthcare 8-and-80",
    titleHighlight: "Overtime Calculator",
    subtitle:
      "Free 8-and-80 overtime calculator for hospital and residential care workers. Under FLSA Section 207(j), by prior agreement, a hospital can use a fixed 14-day period instead of a 7-day workweek. Overtime is then 1.5 times after 8 hours in a day or 80 hours in 14 days.",
  },
  intro:
    "Under Section 207(j) of the Fair Labor Standards Act, hospitals and residential care establishments may enter into an agreement with employees to establish a fixed 14-consecutive-day work period instead of the standard 7-day workweek. Under this '8 and 80' overtime exemption, employers must pay overtime at 1.5 times the regular rate for (1) any hours worked over 8 in any single workday, and (2) any hours worked over 80 within the 14-day period. Crucially, the FLSA prohibits double-counting: hours already paid as daily overtime are credited so they do not count again toward the 80-hour threshold. Because every 12-hour shift automatically produces 4 hours of daily overtime under 8-and-80, most hospital units operating on 12-hour schedules utilize the standard 40-hour weekly rule instead.",
  howToUseHeading: "How to Use the 8-and-80 Overtime Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your standard regular hourly pay (default: $35.00)." },
    { step: "2. Enter hours for all 14 days", detail: "Enter daily hours worked across Day 1 through Day 14 of your hospital's fixed biweekly pay cycle." },
    { step: "3. Review daily and period overtime", detail: "The calculator checks both the 8-hour daily limit and the 80-hour period limit without double-counting hours." },
    { step: "4. Read your total paycheck", detail: "See regular straight-time pay, total overtime premium pay, and gross compensation." },
  ],
  formulas: [
    {
      id: "healthcare-daily-ot",
      label: "How Healthcare 8-and-80 Overtime Works",
      title: "Daily overtime trigger (>8 hours)",
      expression: "Daily Overtime = Sum of max(0, Daily Hours − 8) across all 14 days",
      example: "Example: Six 12-hour shifts = 6 × 4 daily overtime hours = 24 daily overtime hours.",
    },
    {
      label: "How Healthcare 8-and-80 Overtime Works",
      title: "14-Day period overtime trigger (>80 hours)",
      expression: "Period Overtime = max(0, Sum of min(Daily Hours, 8) − 80)",
      example: "Example: 48 straight-time hours does not exceed 80, so period overtime is 0 hours.",
    },
    {
      label: "How Healthcare 8-and-80 Overtime Works",
      title: "Gross compensation",
      expression: "Pay = Regular Hours × Rate + Total Overtime Hours × Rate × 1.5",
      example: "Example: 48 regular hours ($1,680.00) + 24 overtime hours ($1,260.00) at $35/hr = $2,940.00 total pay.",
    },
  ],
  workedExamples: {
    heading: "Healthcare 8-and-80 Schedule Examples ($35/hr)",
    intro: "Sample 14-day schedules calculated under FLSA Section 207(j) at $35.00 per hour.",
    columns: ["Schedule in 14 days", "Total", "Daily OT", "Period OT", "Total pay at $35/hr"],
    rows: exampleRows,
    note: "Daily overtime is hours over 8 in a day. Period overtime is hours over 80 in 14 days, not counting hours already paid as daily overtime. The calculator pays the full overtime amount without double-counting the same hour.",
  },
  commonMistakes: [
    {
      mistake: "Applying 8-and-80 without a prior agreement",
      detail: "Without an advance agreement or understanding before work is performed, hospital workers default to the standard FLSA 40-hour weekly rule.",
    },
    {
      mistake: "Using it for a clinic or home health job",
      detail: "Section 207(j) applies exclusively to hospitals and residential care facilities; outpatient clinics, physician offices, and home health do not qualify.",
    },
    {
      mistake: "Double-counting the same hour as both daily and period overtime",
      detail: "Hours already compensated at time and a half as daily overtime (>8 hrs) cannot be pyramided to trigger period overtime (>80 hrs).",
    },
  ],
  faqs: [
    {
      q: "What is the 8-and-80 rule?",
      a: "A hospital overtime system under FLSA Section 207(j). Overtime is 1.5 times after 8 hours in a day or 80 hours in a fixed 14-day period.",
    },
    {
      q: "Who can use 8-and-80?",
      a: "Only hospitals and residential care facilities, by prior agreement with employees before the work is done. Not clinics or home health.",
    },
    {
      q: "Do I need an agreement for 8-and-80?",
      a: "Yes. Without a prior agreement, the standard 40-hour workweek rule applies.",
    },
    {
      q: "Why do 12-hour shifts earn so much overtime under 8-and-80?",
      a: "Every 12-hour shift is 4 hours over 8, so each shift generates 4 overtime hours, even if the 14-day total is under 80.",
    },
    {
      q: "Is 8-and-80 better or worse than the weekly rule?",
      a: "It depends on your schedule. It helps uneven 8-hour schedules, and hurts 12-hour schedules. Most 12-hour units use the standard workweek.",
    },
    {
      q: "Does daily overtime count twice toward the 80 hours?",
      a: "No. Hours already paid as daily overtime are not double-counted toward period overtime.",
    },
  ],
  relatedToolsHeading: "Related Healthcare & Overtime Calculators",
  relatedTools: [
    "nurse-overtime-calculator",
    "weighted-overtime-calculator",
    "overtime-calculator",
    "night-shift-differential-calculator-nurses",
    "shift-differential-calculator",
  ],
};
