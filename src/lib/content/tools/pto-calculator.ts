import { Tool } from "../types";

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
  faqs: [
    { q: "How is PTO accrual calculated?", a: "Divide your annual PTO allotment by the number of pay periods in a year to get your accrual rate per period, then multiply by how many pay periods have elapsed to get your total accrued PTO. Subtract any days already used to get your current balance." },
    { q: "Does this work for sick leave or only vacation time?", a: "It works for any accrual-based leave bank — vacation, sick time, or a combined PTO pool — as long as it accrues at a fixed rate per pay period. Just use the annual allotment for whichever leave type you're calculating." },
    { q: "Why is my accrual rate a fraction of a day?", a: "Most accrual rates don't divide evenly. 15 days over 26 biweekly pay periods is about 0.577 days per period — a fraction that's normal and matches how most payroll systems actually track PTO internally, even if your pay stub rounds the displayed number." },
  ],
  relatedTools: ["work-hours-calculator", "timesheet-calculator"],
};
