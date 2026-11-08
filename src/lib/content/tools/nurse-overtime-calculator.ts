import { Tool } from "../types";
import { nurse12HourOvertime } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const RATE = 38;
const SCENARIOS = [
  { label: "3x12", shifts: 3, extra: 0 },
  { label: "3x12 + 4 extra", shifts: 3, extra: 4 },
  { label: "4x12", shifts: 4, extra: 0 },
  { label: "5x12", shifts: 5, extra: 0 },
];

const exampleRows = SCENARIOS.map((s) => {
  const r = nurse12HourOvertime(s.shifts, s.extra, RATE);
  return [s.label, num(r.totalHours), num(r.overtimeHours), usd(r.totalPay)];
});

export const nurseOvertimeCalculator: Tool = {
  type: "tool",
  slug: "nurse-overtime-calculator",
  path: "/tools/nurse-overtime-calculator",
  title: "Nurse Overtime Calculator — 12-Hour Shifts, 3x12",
  description:
    "Free nurse overtime calculator for 12-hour shifts. 3x12 is usually 36 hours, no weekly overtime. 4x12 is 48 hours, 8 overtime hours at 1.5 times.",
  category: "time",
  subcategory: "NURSES • 12-HOUR SHIFTS • 3x12 / 4x12",
  accentColor: "sky",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-08",
  keywords: [
    "nurse overtime calculator",
    "12 hour shift overtime",
    "3x12 nurse overtime",
    "4x12 nurse overtime pay",
    "nursing overtime calculator",
  ],
  aliases: ["nurse shift overtime calculator", "3 12 overtime calculator", "12 hour shift overtime calculator"],
  tags: ["nurses", "12-hour-shifts", "3x12", "overtime", "healthcare"],
  concepts: ["nurse-overtime", "12-hour-shifts", "3x12-schedule", "flsa-nursing"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "NURSES • 12-HOUR SHIFTS • 3x12 / 4x12",
    titleMain: "Nurse Overtime",
    titleHighlight: "Calculator",
    subtitle:
      "Free nurse overtime calculator for 12-hour shifts. A standard 3x12 schedule is 36 hours a week, usually no weekly overtime under federal law. A 4x12 week is 48 hours, with 8 overtime hours at 1.5 times your rate. State daily-overtime rules and hospital 8-and-80 agreements can change this.",
  },
  intro:
    "For hospital nurses, 12-hour shifts are standard practice across emergency, ICU, and inpatient floors. Under the federal Fair Labor Standards Act (FLSA), overtime is based on weekly hours, not daily hours. A standard 3x12 schedule totals 36 hours in a workweek, generating 0 overtime hours under federal law. However, picking up a fourth 12-hour shift turns the week into 48 hours, triggering 8 hours of overtime pay at 1.5 times your regular rate. If your facility operates in a daily-overtime state (such as California or Colorado) or utilizes an FLSA Section 207(j) '8-and-80' agreement, daily hours over 8 or 12 trigger premium pay even if your weekly total remains under 40.",
  howToUseHeading: "How to Use the Nurse Overtime Calculator",
  howToUse: [
    { step: "1. Enter your base hourly wage", detail: "Type your standard hourly rate before overtime or shift differentials (default: $38.00)." },
    { step: "2. Select number of 12-hour shifts", detail: "Choose how many 12-hour shifts you worked during your employer's fixed 7-day workweek (1 to 7 shifts)." },
    { step: "3. Add extra hours (optional)", detail: "Enter any extra hours worked outside your standard 12-hour shifts (e.g., staying late for report or charting)." },
    { step: "4. Read regular, overtime, and total pay", detail: "See total hours worked, overtime hours past 40, overtime pay at time and a half, and gross weekly earnings." },
  ],
  formulas: [
    {
      id: "nurse-total-hours",
      label: "How Nurse 12-Hour Overtime Works",
      title: "Weekly hours and overtime threshold",
      expression: "Total Hours = (Shifts × 12) + Extra Hours · Overtime Hours = max(0, Total Hours − 40)",
      example: "Example: 4 shifts of 12 hours = 48 hours. Overtime hours = 48 − 40 = 8 overtime hours.",
    },
    {
      label: "How Nurse 12-Hour Overtime Works",
      title: "Gross compensation",
      expression: "Total Pay = (min(Total Hours, 40) × Rate) + (Overtime Hours × Rate × 1.5)",
      example: "Example: (40 × $38.00 = $1,520.00) + (8 × $57.00 = $456.00) = $1,976.00 gross pay.",
    },
  ],
  workedExamples: {
    heading: "Nurse 12-Hour Shift Overtime Examples ($38/hr)",
    intro: "Sample weekly schedules calculated under the federal 40-hour workweek standard at $38.00 per hour.",
    columns: ["Shifts", "Hours", "Overtime", "Total pay"],
    rows: exampleRows,
    note: "This uses the federal weekly rule. If your state has daily overtime (California, Colorado, Alaska) or your hospital uses 8-and-80, use those calculators instead.",
  },
  commonMistakes: [
    {
      mistake: "Assuming every 12-hour shift earns overtime",
      detail: "Under standard federal FLSA weekly rules, overtime triggers only after 40 total hours in a workweek, not because a single shift is 12 hours.",
    },
    {
      mistake: "Forgetting state daily-overtime rules",
      detail: "Nurses in California, Colorado, or Alaska earn daily overtime after 8 or 12 hours regardless of weekly hours.",
    },
    {
      mistake: "Not including shift differential in the regular rate",
      detail: "If you earn a night, weekend, or charge nurse differential, federal law requires your overtime rate to be 1.5× your blended regular rate, not your base wage.",
    },
  ],
  faqs: [
    {
      q: "Do nurses get overtime for 12-hour shifts?",
      a: "Not automatically. Overtime is usually after 40 hours a week. A 3x12 week is 36 hours, so no weekly overtime.",
    },
    {
      q: "How many hours is 3x12?",
      a: "36 hours a week. 4x12 is 48 hours, with 8 overtime hours.",
    },
    {
      q: "What is the overtime rate for nurses?",
      a: "1.5 times your regular rate. At $38.00 an hour, overtime is $57.00 an hour.",
    },
    {
      q: "Does California pay nurses daily overtime?",
      a: "Yes. California pays 1.5 times after 8 hours in a day and double time after 12. Use the California overtime calculator for that.",
    },
    {
      q: "What is 8-and-80 for nurses?",
      a: "A hospital system where overtime is after 8 hours a day or 80 hours in 14 days. See the healthcare 8-and-80 calculator.",
    },
    {
      q: "Are salaried nurses exempt from overtime?",
      a: "Only if they meet the salary and duties test. Most hourly nurses are non-exempt and earn overtime.",
    },
  ],
  relatedToolsHeading: "Related Healthcare & Overtime Calculators",
  relatedTools: [
    "healthcare-8-and-80-overtime-calculator",
    "night-shift-differential-calculator-nurses",
    "weighted-overtime-calculator",
    "overtime-calculator",
    "california-overtime-calculator",
    "colorado-overtime-calculator",
  ],
};
