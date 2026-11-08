import { Tool } from "../types";
import { timeAndAHalf } from "@/lib/calculators/pay";
import { usd } from "@/lib/calculators/money";

const RATES = [10, 12, 15, 18, 20, 25, 30, 35, 40, 50];
const rows = RATES.map((r) => {
  const t = timeAndAHalf(r, 1);
  return [usd(r), usd(t.overtimeRate), usd(r * 2), usd(timeAndAHalf(r, 5).overtimePay), usd(timeAndAHalf(r, 10).overtimePay)];
});

const at15 = timeAndAHalf(15, 1);
const week = timeAndAHalf(20, 5, 40);

export const timeAndAHalfCalculator: Tool = {
  type: "tool",
  slug: "time-and-a-half-calculator",
  path: "/tools/time-and-a-half-calculator",
  title: "Time and a Half Calculator – Overtime Rate in Seconds",
  description:
    "Free time and a half calculator. Enter your hourly rate to get your overtime rate, overtime pay, and total pay instantly, plus a rate table from $10 to $50.",
  category: "time",
  subcategory: "Overtime & Work Hours",
  accentColor: "indigo",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-08",
  keywords: ["time and a half calculator", "time and a half pay", "overtime rate calculator", "1.5 times hourly rate"],
  aliases: ["overtime rate calculator", "time and half calculator", "1.5x pay calculator"],
  tags: ["overtime", "time-and-a-half", "hourly-rate"],
  concepts: ["time-and-a-half", "overtime-rate", "double-time", "flsa-overtime"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "Overtime & Work Hours",
    titleMain: "Time and a Half",
    titleHighlight: "Calculator",
    subtitle: "Free time and a half calculator for US workers. Enter your hourly rate and overtime hours to get your overtime rate and pay in seconds.",
  },
  intro:
    "Time and a half means being paid 1.5 times your regular hourly rate. Under the Fair Labor Standards Act, most hourly workers earn it for every hour past 40 in a workweek, and some states and employers add daily or holiday premiums. This calculator multiplies your hourly rate by 1.5 to show your overtime rate, prices your overtime hours, and adds regular hours if you want a full week's total. Switch the multiplier to 2 for double time. The table below lists the time-and-a-half rate for common wages from $10 to $50 an hour.",
  howToUseHeading: "How to Use the Time and a Half Calculator",
  howToUse: [
    { step: "1. Enter your hourly rate", detail: "Type your regular hourly wage before overtime." },
    { step: "2. Enter overtime hours", detail: "Add the hours you worked over the overtime threshold, usually 40 in a week." },
    { step: "3. Add regular hours (optional)", detail: "Enter the hours paid at your base rate to see the full week's gross pay." },
    { step: "4. Read the result", detail: "See your time-and-a-half rate, overtime pay, and total gross pay. Choose 2× for double time." },
  ],
  formulas: [
    {
      id: "time-and-a-half",
      label: "Time and a Half Formula",
      title: "Overtime rate",
      expression: "Time and a half rate = Hourly rate × 1.5",
      example: `Example: at ${usd(15)} an hour, time and a half is ${usd(15)} × 1.5 = ${usd(at15.overtimeRate)} an hour.`,
    },
    {
      label: "Time and a Half Formula",
      title: "Overtime pay",
      expression: "Overtime pay = Overtime hours × Hourly rate × 1.5",
      example: `Example: 5 overtime hours at ${usd(20)} an hour is 5 × ${usd(20)} × 1.5 = ${usd(week.overtimePay)}.`,
    },
    {
      label: "Time and a Half Formula",
      title: "Total weekly pay",
      expression: "Total = Regular hours × Rate + Overtime hours × Rate × 1.5",
      example: `Example: 45 hours at ${usd(20)} is 40 regular hours (${usd(week.regularPay)}) plus 5 overtime hours (${usd(week.overtimePay)}) = ${usd(week.totalPay)}.`,
    },
  ],
  workedExamples: {
    heading: "Time and a Half Rate Table",
    intro: "The time-and-a-half and double-time rate for common hourly wages, with the pay for 5 and 10 overtime hours.",
    columns: ["Hourly rate", "Time and a half", "Double time", "5 overtime hours", "10 overtime hours"],
    rows,
  },
  faqs: [
    {
      q: "What does time and a half mean?",
      a: "Time and a half means you are paid 1.5 times your regular hourly rate for certain hours, most often overtime. If you normally earn $20 an hour, you would earn $30 for each hour paid at time and a half. It is the standard overtime rate under the Fair Labor Standards Act for hours worked over 40 in a week.",
    },
    {
      q: "How do I calculate time and a half?",
      a: `Multiply your regular hourly rate by 1.5. For ${usd(15)} an hour the time-and-a-half rate is ${usd(at15.overtimeRate)}. Then multiply that rate by your overtime hours to get overtime pay. Another way is to add half of your hourly rate to the rate itself: ${usd(15)} plus ${usd(7.5)} equals ${usd(at15.overtimeRate)}.`,
    },
    {
      q: "Is time and a half required by law?",
      a: "Federal law requires time and a half for non-exempt employees on hours worked over 40 in a workweek. It does not require it for weekends or holidays, though employers may offer it. Some states, such as California, also require overtime after 8 hours in a day. Exempt salaried employees generally do not qualify.",
      affiliate: "payroll",
    },
    {
      q: "What is the difference between time and a half and double time?",
      a: "Time and a half pays 1.5 times your hourly rate and double time pays 2 times. Time and a half is the usual overtime rate. Double time is not required by federal law, but some states and employers pay it for very long days, seventh consecutive days, or certain holidays. At $20 an hour, they pay $30 and $40.",
    },
    {
      q: "How many hours do I have to work to get time and a half?",
      a: "Under federal law, time and a half starts after 40 hours in one workweek. Your workweek is a fixed period of 168 hours set by your employer, and hours are not averaged across weeks. Some states, such as California, Alaska, and Nevada, require overtime on daily hours as well, so check your state rules.",
    },
    {
      q: "Is time and a half the same in every state?",
      a: "The 1.5 times rate is the federal standard after 40 hours, but some states add daily overtime. California pays 1.5 times after 8 hours in a day and double time after 12. Colorado pays 1.5 times after 12 hours in a day. Texas, New York, and Florida follow the federal weekly rule only.",
    },
    {
      q: "How do I calculate time and a half for a full week?",
      a: `Pay the first 40 hours at your normal rate and every hour after at 1.5 times. For ${usd(20)} an hour and 45 hours, that is 40 × ${usd(20)} = ${usd(week.regularPay)} plus 5 × ${usd(30)} = ${usd(week.overtimePay)}, for ${usd(week.totalPay)}. If you worked more than one pay rate, use the weighted overtime calculator.`,
    },
  ],
  relatedToolsHeading: "Related Overtime Calculators",
  relatedTools: [
    "overtime-calculator",
    "texas-overtime-calculator",
    "new-york-overtime-calculator",
    "florida-overtime-calculator",
    "colorado-overtime-calculator",
    "california-overtime-calculator",
    "weighted-overtime-calculator",
    "paycheck-calculator",
  ],
};
