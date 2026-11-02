import { Tool } from "../types";
import { holidayPay } from "@/lib/calculators/pay";
import { usd } from "@/lib/calculators/money";

const RATES = [15, 18, 22, 28, 35, 45];
const rows = RATES.map((r) => {
  const one = holidayPay(r, 8, 1, 0);
  const half = holidayPay(r, 8, 1.5, 0);
  const dbl = holidayPay(r, 8, 2, 0);
  return [usd(r), "8", usd(one.holidayPay), usd(half.holidayPay), usd(dbl.holidayPay), usd(half.premiumEarned)];
});

const ex = holidayPay(18, 8, 1.5, 32);

export const holidayPayCalculator: Tool = {
  type: "tool",
  slug: "holiday-pay-calculator",
  path: "/tools/holiday-pay-calculator",
  title: "Holiday Pay Calculator – Time and a Half for Holidays",
  description:
    "Free holiday pay calculator. Enter your hourly rate and holiday hours to see pay at time and a half, double time, or your employer's multiplier.",
  category: "time",
  subcategory: "Overtime & Work Hours",
  accentColor: "amber",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-02",
  keywords: ["holiday pay calculator", "holiday pay time and a half", "working on a holiday pay", "holiday premium pay"],
  aliases: ["holiday pay time and a half calculator", "holiday premium pay calculator"],
  tags: ["holiday-pay", "premium-pay", "overtime"],
  concepts: ["holiday-pay", "premium-pay", "time-and-a-half", "double-time"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "Overtime & Work Hours",
    titleMain: "Holiday Pay",
    titleHighlight: "Calculator",
    subtitle: "Free holiday pay calculator for US workers. See what an hour worked on a holiday pays at time and a half, double time, or your employer's own multiplier.",
  },
  intro:
    "Many employers pay extra for working on a holiday, most often time and a half or double time. This holiday pay calculator multiplies your hourly rate by your employer's holiday multiplier, applies it to the hours you worked that day, and adds the rest of your week so you can see the full effect. Federal law does not require holiday premium pay or pay for holidays you don't work, so what you earn depends on your employer's policy, a union contract, or an employment agreement. Enter the multiplier your policy uses.",
  howToUseHeading: "How to Use the Holiday Pay Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your regular hourly wage." },
    { step: "2. Enter holiday hours worked", detail: "Add the hours you worked on the holiday itself." },
    { step: "3. Pick the multiplier", detail: "Choose 1× (no premium), 1.5×, 2×, or enter your employer's own holiday multiplier." },
    { step: "4. Add the rest of your week", detail: "Enter the other hours you worked that week at your regular rate to see your full week's pay and the premium you earned." },
  ],
  formulas: [
    {
      id: "holiday-pay",
      label: "Holiday Pay Formula",
      title: "Holiday pay",
      expression: "Holiday pay = Hourly rate × Holiday multiplier × Holiday hours",
      example: `Example: ${usd(18)} × 1.5 × 8 hours = ${usd(ex.holidayPay)} for an 8-hour holiday shift.`,
    },
    {
      label: "Holiday Pay Formula",
      title: "Premium earned",
      expression: "Premium = Holiday pay − (Hourly rate × Holiday hours)",
      example: `Example: ${usd(ex.holidayPay)} − ${usd(18 * 8)} = ${usd(ex.premiumEarned)} more than the same hours at your regular rate.`,
    },
    {
      label: "Holiday Pay Formula",
      title: "Week total",
      expression: "Week total = Holiday pay + Hourly rate × Other hours",
      example: `Example: ${usd(ex.holidayPay)} + ${usd(18)} × 32 = ${usd(ex.weekTotal)} for the week.`,
    },
  ],
  workedExamples: {
    heading: "Holiday Pay Examples",
    intro: "Pay for an 8-hour holiday shift at common hourly rates, at no premium, time and a half, and double time.",
    columns: ["Hourly rate", "Holiday hours", "At regular rate (1×)", "At time and a half", "At double time", "Extra earned at 1.5×"],
    rows,
    note: "Holiday premium pay is set by your employer's policy or contract, not by federal law. If a holiday pushes your week past 40 hours, overtime may apply on top. Use the overtime calculator for that.",
  },
  faqs: [
    {
      q: "Is holiday pay required by law?",
      a: "No federal law requires employers to pay extra for working on a holiday, or to pay employees for holidays they don't work. Holiday pay is set by employer policy, a union contract, or an employment agreement. A few states regulate specific cases, but time and a half on holidays is a benefit employers choose to offer, not a legal minimum.",
    },
    {
      q: "How do I calculate holiday pay?",
      a: `Multiply your hourly rate by your employer's holiday multiplier and by the hours you worked on the holiday. At ${usd(18)} an hour with time and a half over 8 hours, that is ${usd(18)} × 1.5 × 8 = ${usd(ex.holidayPay)}. If your employer pays double time, change the multiplier to 2.`,
    },
    {
      q: "What is the difference between holiday pay and holiday premium pay?",
      a: "Holiday pay usually means being paid for a holiday you did not work, such as a paid day off. Holiday premium pay is the extra amount, often time and a half or double, for hours you actually work on the holiday. Many employers offer one, both, or neither, so check your handbook or contract for which applies.",
    },
    {
      q: "Does holiday pay count toward overtime?",
      a: "Hours worked on a holiday count toward the 40-hour weekly threshold like any other hours. Under the Fair Labor Standards Act, a premium of at least time and a half for holiday work is generally excluded from the regular rate and can be credited toward overtime owed. Hours over 40 are still paid overtime.",
      affiliate: "payroll",
    },
    {
      q: "Do part-time employees get holiday pay?",
      a: "It depends on your employer's policy. Some companies give paid holidays only to full-time staff, others prorate by hours, and some give part-time workers the same holiday premium as everyone else when they work the day. Because federal law sets no requirement, ask your employer or read your handbook for the exact rule.",
    },
    {
      q: "Can my employer require me to work on a holiday?",
      a: "In most cases yes. Federal law does not give employees the right to a day off on a holiday, and employers can schedule work on any day unless a contract or policy says otherwise. If you work, your employer decides whether to pay a premium. Some union agreements guarantee premium pay or the right to refuse holiday shifts.",
    },
  ],
  relatedToolsHeading: "Related Pay Calculators",
  relatedTools: ["paycheck-calculator", "overtime-calculator", "time-and-a-half-calculator", "california-overtime-calculator", "shift-differential-calculator", "pto-calculator"],
};
