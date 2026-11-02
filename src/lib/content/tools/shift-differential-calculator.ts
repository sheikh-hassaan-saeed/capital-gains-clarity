import { Tool } from "../types";
import { shiftDifferential, DifferentialType } from "@/lib/calculators/pay";
import { usd, pct } from "@/lib/calculators/money";

const CASES: { base: number; type: DifferentialType; amount: number; hours: number }[] = [
  { base: 15, type: "flat", amount: 1.5, hours: 16 },
  { base: 20, type: "percent", amount: 10, hours: 16 },
  { base: 25, type: "flat", amount: 3, hours: 24 },
  { base: 30, type: "percent", amount: 15, hours: 20 },
  { base: 18, type: "flat", amount: 2, hours: 40 },
  { base: 40, type: "percent", amount: 12, hours: 12 },
];
const rows = CASES.map((c) => {
  const r = shiftDifferential(c.base, c.type, c.amount, c.hours, 40);
  return [usd(c.base), c.type === "flat" ? `+${usd(c.amount)}/hr` : `+${pct(c.amount, 0)}`, String(c.hours), usd(r.differentialPay), usd(r.totalPay), usd(r.blendedRate)];
});

const flat = shiftDifferential(20, "flat", 2, 16, 40);
const percent = shiftDifferential(20, "percent", 10, 16, 40);

export const shiftDifferentialCalculator: Tool = {
  type: "tool",
  slug: "shift-differential-calculator",
  path: "/tools/shift-differential-calculator",
  title: "Shift Differential Calculator – Night & Weekend Pay",
  description:
    "Free shift differential calculator. Enter your base rate and differential to see night or weekend premium pay, total pay, and your blended hourly rate.",
  category: "time",
  subcategory: "Overtime & Work Hours",
  accentColor: "violet",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-02",
  keywords: ["shift differential calculator", "night shift pay calculator", "weekend differential pay", "shift differential pay"],
  aliases: ["night differential calculator", "weekend pay differential calculator", "shift premium calculator"],
  tags: ["shift-differential", "night-shift", "premium-pay"],
  concepts: ["shift-differential", "blended-rate", "premium-pay", "regular-rate"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "Overtime & Work Hours",
    titleMain: "Shift Differential",
    titleHighlight: "Calculator",
    subtitle: "Free shift differential calculator for US workers. See what night, evening, or weekend premium pay adds to your week and your blended hourly rate.",
  },
  intro:
    "A shift differential is extra pay for working less desirable hours, such as nights, evenings, weekends, or holidays. It is usually a flat amount added to every hour, like $2 an hour, or a percentage of your base rate, like 10%. This shift differential calculator adds the premium to the hours that qualify, totals your pay for the week, and shows your blended hourly rate, which is total pay divided by all hours worked. That blended rate matters for overtime: under the FLSA, shift differentials are part of your regular rate when overtime is calculated.",
  howToUseHeading: "How to Use the Shift Differential Calculator",
  howToUse: [
    { step: "1. Enter your base rate", detail: "Type your regular hourly wage on a standard shift." },
    { step: "2. Choose the differential type", detail: "Select a flat dollar amount per hour or a percentage of your base rate, then enter the amount." },
    { step: "3. Enter your hours", detail: "Add the hours that earn the differential and your total hours worked for the week." },
    { step: "4. Read your pay", detail: "See the differential pay, total pay, and blended hourly rate. Use the weighted overtime calculator if you went over 40 hours." },
  ],
  formulas: [
    {
      id: "shift-differential",
      label: "Shift Differential Formula",
      title: "Differential pay",
      expression: "Differential pay = Differential per hour × Differential hours",
      example: `Example: a flat ${usd(2)} an hour for 16 hours is ${usd(2)} × 16 = ${usd(flat.differentialPay)}. A 10% differential on a ${usd(20)} base is ${usd(percent.differentialPerHour)} an hour, the same ${usd(percent.differentialPay)} over 16 hours.`,
    },
    {
      label: "Shift Differential Formula",
      title: "Total pay",
      expression: "Total pay = Base rate × Total hours + Differential pay",
      example: `Example: ${usd(20)} × 40 hours = ${usd(flat.basePay)} plus ${usd(flat.differentialPay)} differential = ${usd(flat.totalPay)}.`,
    },
    {
      label: "Shift Differential Formula",
      title: "Blended hourly rate",
      expression: "Blended rate = Total pay ÷ Total hours",
      example: `Example: ${usd(flat.totalPay)} ÷ 40 hours = ${usd(flat.blendedRate)} an hour.`,
    },
  ],
  workedExamples: {
    heading: "Shift Differential Examples",
    intro: "Weekly pay for 40 hours worked, with the differential applying to only some of those hours.",
    columns: ["Base rate", "Differential", "Differential hours", "Differential pay", "Total pay (40 hrs)", "Blended rate"],
    rows,
    note: "Differentials vary widely by employer, industry, and shift. These examples are illustrations, not typical figures for any one job.",
  },
  faqs: [
    {
      q: "What is a shift differential?",
      a: "A shift differential is extra pay added to your base wage for working hours employers find harder to staff, such as night shifts, evenings, weekends, or holidays. It is either a flat dollar amount per hour or a percentage of your base rate. It is common in healthcare, manufacturing, hospitality, and other round-the-clock jobs.",
    },
    {
      q: "How do I calculate shift differential pay?",
      a: `Find the extra pay per hour, which is the flat amount or your base rate times the percentage, then multiply by the hours that qualify. At ${usd(20)} an hour with a ${usd(2)} differential for 16 hours, you earn ${usd(flat.differentialPay)} extra, so a 40-hour week pays ${usd(flat.totalPay)} instead of ${usd(flat.basePay)}.`,
    },
    {
      q: "Is a shift differential required by law?",
      a: "No. Federal law does not require employers to pay a shift differential, and most states do not either. It is set by employer policy, a union contract, or an employment agreement. If your employer does promise one, it has to be paid, and it must be included in your regular rate when overtime is calculated.",
    },
    {
      q: "Does shift differential count toward overtime?",
      a: "Yes. Under the Fair Labor Standards Act, shift differentials are part of your regular rate of pay. If you work overtime, your overtime premium is based on a blended rate that includes the differential, not just your base wage. The weighted overtime calculator on this site handles that calculation for employees paid more than one rate.",
      affiliate: "payroll",
    },
    {
      q: "What is a typical shift differential?",
      a: "It varies widely. Many employers pay roughly 5% to 15% more, or a flat amount of about $1 to $5 an hour, for evening, night, or weekend shifts. Hospitals and manufacturers often pay more for nights, and some employers pay a larger premium for weekends or holidays. Your offer letter or handbook states your exact amount.",
    },
    {
      q: "Is a flat differential better than a percentage?",
      a: "It depends on your base wage. A flat amount like $2 an hour is worth more to lower-paid workers, while a percentage grows with your pay. On a $20 wage, 10% equals $2, so they match. At $40 an hour, 10% is $4, which beats a $2 flat amount. Compare them at your actual rate.",
    },
  ],
  relatedToolsHeading: "Related Pay Calculators",
  relatedTools: ["paycheck-calculator", "weighted-overtime-calculator", "overtime-calculator", "holiday-pay-calculator", "time-and-a-half-calculator", "timesheet-calculator"],
};
