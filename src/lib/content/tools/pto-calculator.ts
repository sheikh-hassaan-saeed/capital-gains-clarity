import { Tool } from "../types";
import { usd, num } from "@/lib/calculators/money";

export const ptoCalculator: Tool = {
  type: "tool",
  slug: "pto-calculator",
  path: "/tools/pto-calculator",
  title: "PTO Calculator — Paid Time Off Accrual & Balance",
  description: "Calculate your accrued PTO balance from your annual allotment, pay period frequency, and days already used. Covers vacation, sick, and combined PTO plans.",
  category: "time",
  subcategory: "Payroll & Operations",
  accentColor: "blue",
  keywords: ["pto calculator", "vacation calculator", "pto accrual calculator", "paid time off calculator"],
  concepts: ["pto-accrual"],
  tags: ["time", "payroll"],
  journeyStage: "action",
  hero: {
    badge: "Payroll & Operations",
    titleMain: "PTO",
    titleHighlight: "Calculator",
    subtitle: "Calculate your accrued paid time off balance from your annual allotment, pay period frequency, and days already used.",
  },
  intro:
    "Most employers grant PTO gradually over the year rather than all at once — a set number of days accrue each pay period, and your actual available balance at any given moment is whatever has accrued so far minus whatever you've already taken. This calculator works out your per-period accrual rate from your annual allotment and pay schedule, then applies it across however many pay periods have passed to show your real current balance. It works the same way whether your employer calls it PTO, vacation time, or a combined leave bank.",
  howToUse: [
    { step: "1. Enter your annual PTO allotment", detail: "The total number of days you're granted per year, per your employer's policy." },
    { step: "2. Select your pay period frequency", detail: "Weekly, biweekly, semimonthly, or monthly — matches how often you're paid." },
    { step: "3. Enter pay periods elapsed this year", detail: "How many pay periods have completed since your accrual year began." },
    { step: "4. Enter PTO days already used", detail: "Subtracted from your accrued total to show your real current balance." },
  ],
  formulas: [
    { label: "How It Works", expression: "balance = (annual_days ÷ periods_per_year × periods_elapsed) − days_used", example: "15 annual days, biweekly pay (26 periods/year), 13 periods elapsed, 3 days used: (15 ÷ 26 × 13) − 3 = 7.5 − 3 = 4.5 days available." },
  ],
  commonMistakes: [
    { mistake: "Assuming the full annual allotment is available on day one", detail: "Most accrual-based PTO policies grant days gradually across the year, not as a lump sum in January. Spending against the full annual number before it has actually accrued is how people end up with a negative PTO balance." },
    { mistake: "Forgetting employer-specific accrual caps", detail: "Many employers cap how much unused PTO can carry over or accumulate beyond a maximum balance. This calculator shows straight-line accrual; check your specific policy for caps that might apply once your balance grows large." },
    { mistake: "Mixing up calendar year and accrual year", detail: "Some employers start PTO accrual on your hire date anniversary rather than the calendar year. Count pay periods elapsed from your actual accrual year start, not January 1st, if your employer uses an anniversary-based policy." },
  ],
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-02",
  workedExamples: (() => {
    const annualDays = [10, 12, 15, 20, 25];
    return {
      heading: "PTO Accrual Examples",
      intro: "How much PTO accrues for common annual allotments on a biweekly pay schedule (26 pay periods), with 8-hour days and no PTO used.",
      columns: ["Annual PTO", "Annual hours", "Days per pay period", "Hours per pay period", "After 13 pay periods", "Full year"],
      rows: annualDays.map((d) => [`${d} days`, `${d * 8} hrs`, num(d / 26, 3), num((d * 8) / 26, 2), `${num((d / 26) * 13, 1)} days`, `${d} days`]),
      note: "Accrual here is straight-line. Your employer's policy may accrue by hours worked, front-load the full amount, or cap your balance.",
    };
  })(),
  faqs: [
    {
      q: "How is PTO accrual calculated?",
      a: "Divide your annual PTO allotment by the number of pay periods in a year to get your accrual per period, then multiply by the pay periods that have passed. Subtract any days already used to get your current balance. For 15 days on a biweekly schedule, that is 15 ÷ 26 = 0.577 days per paycheck.",
    },
    {
      q: "How many PTO hours do I earn per pay period?",
      a: `Multiply your annual days by the hours in your workday, then divide by your pay periods. Fifteen days of 8 hours is 120 hours a year, so you earn ${num(120 / 26, 2)} hours per biweekly paycheck, ${num(120 / 24, 2)} hours on a twice-a-month schedule, and ${num(120 / 12, 0)} hours on a monthly one.`,
    },
    {
      q: "Does this work for sick leave or only vacation time?",
      a: "It works for any accrual-based leave bank, whether vacation, sick time, or a combined PTO pool, as long as it accrues at a fixed rate per pay period. Use the annual allotment for whichever leave type you are calculating. If sick leave accrues per hours worked instead, such as one hour per 30, your policy needs a different formula.",
    },
    {
      q: "Why is my PTO accrual rate a fraction of a day?",
      a: "Most accrual rates don't divide evenly. Fifteen days over 26 biweekly pay periods is about 0.577 days per period, which is normal and matches how payroll systems track PTO internally, even if your pay stub rounds the number it displays. Over a full year the fractions add back up to your exact annual allotment.",
    },
    {
      q: "How many PTO days do employees usually get?",
      a: "There is no federal minimum: private employers in the US are not required to provide paid vacation. Many offer around 10 days after a year of service, increasing with tenure to 15 or 20 days. Your offer letter or employee handbook sets your exact allotment, and some employers offer unlimited PTO instead of an accrued balance.",
    },
    {
      q: "What happens to unused PTO at the end of the year?",
      a: "It depends on your employer's policy and your state. Some employers let unused days roll over, some cap your total balance, and some use a use-it-or-lose-it rule. California prohibits forfeiting vested vacation, and other states restrict forfeiture in specific cases. Check your handbook before assuming your balance carries over.",
    },
    {
      q: "Do I get paid for unused PTO when I leave my job?",
      a: "It depends on your state and your employer's policy. California, Colorado, Illinois, and Montana require payout of earned, unused vacation when employment ends, while most other states follow the employer's written policy. Use the PTO payout calculator to turn your remaining hours into a pay estimate and see your state's rule.",
      affiliate: "payroll",
    },
  ],
  relatedToolsHeading: "Related Pay & Leave Calculators",
  relatedTools: ["paycheck-calculator", "overtime-calculator", "pto-payout-calculator", "holiday-pay-calculator", "work-hours-calculator", "bonus-tax-calculator"],
};
