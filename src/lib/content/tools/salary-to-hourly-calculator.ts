import { Tool } from "../types";
import { salaryToHourly, hourlyToSalary } from "@/lib/calculators/salary";
import { usd } from "@/lib/calculators/money";

const ex = salaryToHourly(50000, 40, 52);

const SALARIES = [35000, 50000, 65000, 80000, 100000];
const rows = SALARIES.map((s) => {
  const r = salaryToHourly(s, 40, 52);
  return [usd(s, 0), usd(r.hourly), usd(r.weekly), usd(r.biweekly), usd(r.monthly), usd(r.overtimeRate)];
});

export const salaryToHourlyCalculator: Tool = {
  type: "tool",
  slug: "salary-to-hourly-calculator",
  path: "/tools/salary-to-hourly-calculator",
  title: "Salary to Hourly Calculator – Convert Annual Pay",
  description:
    "Convert an annual salary to hourly, weekly, biweekly, and monthly pay. Free salary to hourly calculator with your overtime rate, for US workers.",
  category: "tax",
  subcategory: "Payroll & Take-Home Pay",
  accentColor: "sky",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-08",
  keywords: ["salary to hourly calculator", "annual salary to hourly", "hourly to salary calculator", "salary hourly converter"],
  aliases: ["salary to hourly converter", "annual to hourly calculator", "hourly to salary calculator"],
  tags: ["payroll", "salary", "hourly", "pay-periods"],
  concepts: ["salary-to-hourly", "hourly-rate", "pay-periods", "overtime-rate"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "Payroll & Take-Home Pay",
    titleMain: "Salary to Hourly",
    titleHighlight: "Calculator",
    subtitle:
      "Convert an annual salary to an hourly rate for US jobs. See weekly, biweekly, and monthly pay, plus the overtime rate you would earn at time and a half.",
  },
  intro:
    "A salary is quoted per year, but hourly rates are how most people compare jobs, price freelance work, and check overtime. This salary to hourly calculator divides your annual salary by the hours you actually work: hours per week multiplied by paid weeks per year. The standard full-time year is 40 hours for 52 weeks, or 2,080 hours. Change either number to match a shorter schedule or unpaid time off. Switch to hourly mode to go the other way and see what an hourly wage adds up to over a year.",
  howToUseHeading: "How to Use the Salary to Hourly Calculator",
  howToUse: [
    { step: "1. Choose a direction", detail: "Use Salary to hourly to convert an annual salary, or Hourly to salary to see what a wage pays over a year." },
    { step: "2. Enter your pay", detail: "Type your annual salary or your hourly wage." },
    { step: "3. Adjust your schedule", detail: "Change hours per week and paid weeks per year if you don't work the standard 40 hours for 52 weeks." },
    { step: "4. Read the pay periods", detail: "See hourly, daily, weekly, biweekly, semimonthly, and monthly pay, plus your time-and-a-half and double-time rates." },
  ],
  formulas: [
    {
      id: "salary-to-hourly",
      label: "Salary to Hourly Formula",
      title: "Hourly rate",
      expression: "Hourly rate = Annual salary ÷ (Hours per week × Paid weeks per year)",
      example: `Example: ${usd(50000, 0)} ÷ (40 × 52) = ${usd(50000, 0)} ÷ 2,080 = ${usd(ex.hourly)} an hour.`,
    },
    {
      label: "Salary to Hourly Formula",
      title: "Pay per period",
      expression: "Per paycheck = Annual salary ÷ Pay periods per year",
      example: `Example: ${usd(50000, 0)} paid every two weeks is ${usd(50000, 0)} ÷ 26 = ${usd(ex.biweekly)} per paycheck before tax.`,
    },
    {
      label: "Salary to Hourly Formula",
      title: "Overtime rate",
      expression: "Time and a half = Hourly rate × 1.5",
      example: `Example: ${usd(ex.hourly)} × 1.5 = ${usd(ex.overtimeRate)} for each overtime hour.`,
    },
  ],
  workedExamples: {
    heading: "Salary to Hourly Examples",
    intro: "Common salaries converted at the standard 40 hours a week for 52 weeks. Pay-period amounts are before tax.",
    columns: ["Annual salary", "Hourly", "Weekly", "Every two weeks", "Monthly", "Overtime rate (1.5×)"],
    rows,
    note: `For the reverse, a $25 hourly wage at 40 hours for 52 weeks is ${usd(hourlyToSalary(25, 40, 52), 0)} a year.`,
  },
  faqs: [
    {
      q: "How do I convert a salary to an hourly rate?",
      a: `Divide your annual salary by the number of hours you work in a year. A full-time schedule is 40 hours a week for 52 weeks, which is 2,080 hours, so ${usd(50000, 0)} a year works out to ${usd(ex.hourly)} an hour. If you work fewer hours or have unpaid weeks, use your real hours so the hourly figure is accurate.`,
    },
    {
      q: "How many working hours are in a year?",
      a: "A standard full-time year has 2,080 hours: 40 hours a week for 52 weeks. Paid holidays and vacation are part of those hours because you are still paid for them. If you want the rate for time actually spent working, subtract the hours you are off, which raises the effective hourly rate slightly.",
    },
    {
      q: "What is $50,000 a year per hour?",
      a: `At 40 hours a week for 52 weeks, ${usd(50000, 0)} a year is ${usd(ex.hourly)} an hour before taxes. That is ${usd(ex.weekly)} a week, ${usd(ex.biweekly)} every two weeks, and ${usd(ex.monthly)} a month. Take-home pay is lower once federal tax, Social Security, Medicare, and state tax are withheld.`,
    },
    {
      q: "Is a salaried employee entitled to overtime?",
      a: "It depends on whether the job is exempt. Salaried non-exempt employees must be paid overtime for hours over 40 in a week. Exempt employees generally need to be paid a minimum salary and perform exempt duties; the federal minimum has been $684 a week, or $35,568 a year. Confirm the current threshold with the Department of Labor.",
      affiliate: "payroll",
    },
    {
      q: "How do I calculate an overtime rate from a salary?",
      a: `First convert the salary to an hourly rate, then multiply by 1.5 for time and a half. For ${usd(50000, 0)} a year the hourly rate is ${usd(ex.hourly)}, so the overtime rate is ${usd(ex.overtimeRate)}. This only applies if the salaried employee is non-exempt and owed overtime under the Fair Labor Standards Act.`,
    },
    {
      q: "How do I convert an hourly wage to an annual salary?",
      a: `Multiply the hourly rate by hours per week and by weeks per year. At 40 hours for 52 weeks, a $25 wage becomes ${usd(hourlyToSalary(25, 40, 52), 0)} a year. Switch this calculator to hourly mode to do it instantly, and adjust the hours if your schedule is part time or you have unpaid weeks.`,
    },
  ],
  relatedToolsHeading: "Related Pay Calculators",
  relatedTools: ["paycheck-calculator", "overtime-calculator", "time-and-a-half-calculator", "bonus-tax-calculator", "work-hours-calculator", "timesheet-calculator"],
};
