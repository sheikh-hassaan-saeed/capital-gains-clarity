import { Tool } from "../types";
import { nightShiftDifferential } from "@/lib/calculators/overtime";
import { usd, num } from "@/lib/calculators/money";

const SCENARIOS = [
  { base: 30, type: "flat" as const, amt: 3, diffHrs: 24, totalHrs: 40, label: "+$3.00/hr" },
  { base: 35, type: "flat" as const, amt: 5, diffHrs: 16, totalHrs: 40, label: "+$5.00/hr" },
  { base: 40, type: "percent" as const, amt: 10, diffHrs: 24, totalHrs: 40, label: "+10%" },
];

const exampleRows = SCENARIOS.map((s) => {
  const r = nightShiftDifferential(s.base, s.type, s.amt, s.diffHrs, s.totalHrs);
  return [usd(s.base), s.label, num(s.diffHrs), usd(r.differentialPay), usd(r.totalPay), usd(r.blendedRate)];
});

export const nightShiftDifferentialCalculatorNurses: Tool = {
  type: "tool",
  slug: "night-shift-differential-calculator-nurses",
  path: "/tools/night-shift-differential-calculator-nurses",
  title: "Night Shift Differential Calculator for Nurses 2026",
  description:
    "Free night shift differential calculator for nurses. Add your night premium, flat or percent, see differential pay, total pay, and blended hourly rate for overtime.",
  category: "time",
  subcategory: "NURSES • NIGHT SHIFT • DIFFERENTIAL PAY",
  accentColor: "violet",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-08",
  keywords: [
    "night shift differential calculator for nurses",
    "nurse night shift differential",
    "shift differential calculator nurses",
    "night differential overtime nurses",
    "blended rate night shift",
  ],
  aliases: ["nurse night differential calculator", "night shift pay calculator nurses", "nurse differential calculator"],
  tags: ["nurses", "night-shift", "differential", "overtime", "healthcare"],
  concepts: ["night-shift-differential", "blended-rate", "nurse-pay", "flsa-healthcare"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "NURSES • NIGHT SHIFT • DIFFERENTIAL PAY",
    titleMain: "Night Shift Differential",
    titleHighlight: "Calculator for Nurses",
    subtitle:
      "Free night shift differential calculator for nurses and other shift workers. Enter your base rate and your night differential, flat dollars per hour or a percent, and see what the premium adds to your week and your blended hourly rate.",
  },
  intro:
    "A shift differential is premium compensation paid to nurses and hospital staff for working less desirable hours, such as night shifts, evening rotations, weekends, or holidays. Differentials are commonly structured as either a flat dollar addition (typically $2.00 to $6.00 extra per hour) or a percentage of the base hourly wage (typically 10% to 15%), governed by hospital policy, union collective bargaining agreements, or employment offers. While federal law does not mandate shift differentials, once promised they must be paid. Under the Fair Labor Standards Act (FLSA), shift differentials must be included in your regular rate of pay for overtime calculation purposes, resulting in a higher blended rate rather than computing overtime solely on base pay.",
  howToUseHeading: "How to Use the Night Shift Differential Calculator",
  howToUse: [
    { step: "1. Enter your base hourly wage", detail: "Type your regular daytime nursing wage before any differentials (default: $35.00)." },
    { step: "2. Select differential type and amount", detail: "Choose between flat dollars per hour (e.g., $5.00) or a percentage of your base rate (e.g., 10%)." },
    { step: "3. Enter night differential hours", detail: "Enter the number of hours you worked during the qualifying night differential window (default: 16)." },
    { step: "4. Read total pay and blended rate", detail: "See differential pay, gross paycheck total, and your blended hourly rate for overtime calculations." },
  ],
  formulas: [
    {
      id: "differential-pay-formula",
      label: "How Shift Differentials Are Calculated",
      title: "Differential pay",
      expression: "Differential Pay = Differential Per Hour × Differential Hours",
      example: "Example: $5.00 differential × 16 night hours = $80.00 differential pay.",
    },
    {
      label: "How Shift Differentials Are Calculated",
      title: "Total gross pay",
      expression: "Total Pay = (Base Rate × Total Hours) + Differential Pay",
      example: "Example: ($35.00 × 40 = $1,400.00) + $80.00 = $1,480.00 total gross pay.",
    },
    {
      label: "How Shift Differentials Are Calculated",
      title: "Blended hourly rate (for FLSA overtime)",
      expression: "Blended Rate = Total Pay ÷ Total Hours Worked",
      example: "Example: $1,480.00 ÷ 40 total hours = $37.00 per hour blended regular rate.",
    },
  ],
  workedExamples: {
    heading: "Nurse Night Shift Differential Examples (40 Hours)",
    intro: "Sample 40-hour weeks comparing flat dollar and percentage night differentials on nurse compensation.",
    columns: ["Base", "Differential", "Differential hours", "Differential pay", "Total", "Blended"],
    rows: exampleRows,
    note: "If your weekly hours exceed 40, your FLSA overtime premium must be computed using the blended rate, not your base rate alone.",
  },
  commonMistakes: [
    {
      mistake: "Forgetting to include the differential in the overtime regular rate",
      detail: "Under the FLSA, shift differentials are part of your regular rate of pay; overtime must be calculated on the higher blended rate.",
    },
    {
      mistake: "Applying the differential to all hours when only night hours qualify",
      detail: "Shift premiums apply only to the hours actually worked during qualifying night or evening windows.",
    },
    {
      mistake: "Comparing jobs on base rate alone without the differential",
      detail: "A job with a lower base wage but a strong night or weekend differential often pays significantly higher gross weekly compensation.",
    },
  ],
  faqs: [
    {
      q: "What is a night shift differential for nurses?",
      a: "Extra pay per hour for working nights, usually $2-$5 an hour or 10%-15%, set by your hospital or contract.",
    },
    {
      q: "How do I calculate night differential pay?",
      a: "Multiply the differential per hour by the hours that qualify. At $35.00 with a $5.00 differential for 16 hours, that is $80.00 extra.",
    },
    {
      q: "Is night differential required by law?",
      a: "No. Federal law does not require it. It is set by employer policy or contract. If promised, it must be paid.",
    },
    {
      q: "Does night differential count toward overtime?",
      a: "Yes. It is part of your regular rate under the FLSA, so overtime is based on the blended rate.",
    },
    {
      q: "Is a flat differential better than a percent?",
      a: "It depends on your base wage. At $20 an hour, 10% equals $2. At $40 an hour, 10% is $4, which beats a $2 flat amount.",
    },
    {
      q: "What is a typical night differential for nurses?",
      a: "It varies by hospital and state. Many hospitals pay $3-$6 an hour or 10%-15% for nights, more for weekends. Check your offer letter or contract.",
    },
  ],
  relatedToolsHeading: "Related Healthcare & Overtime Calculators",
  relatedTools: [
    "shift-differential-calculator",
    "weighted-overtime-calculator",
    "healthcare-8-and-80-overtime-calculator",
    "nurse-overtime-calculator",
    "overtime-calculator",
  ],
};
