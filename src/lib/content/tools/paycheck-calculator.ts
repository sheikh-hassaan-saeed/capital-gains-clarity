import { Tool } from "../types";
import { calculatePaycheck, PaycheckInput } from "@/lib/calculators/payroll";
import { STATE_TAX } from "@/lib/calculators/state-tax";
import { usd, num } from "@/lib/calculators/money";

const base: PaycheckInput = {
  payType: "salary",
  amount: 60000,
  hoursPerWeek: 40,
  frequency: "biweekly",
  filingStatus: "single",
  state: "TX",
  k401Percent: 0,
  hsaPerPaycheck: 0,
  postTaxPerPaycheck: 0,
};

// Every number quoted in the copy below is computed from the same engine the calculator uses.
const ex = calculatePaycheck(base);
const exFica = ex.annual.socialSecurity + ex.annual.medicare;
const exTaxes = ex.annual.federal + exFica + ex.annual.state;

const SALARIES = [50000, 75000, 100000];
const STATES = ["TX", "CA", "NY"];
const exampleRows = SALARIES.flatMap((salary) =>
  STATES.map((state) => {
    const r = calculatePaycheck({ ...base, amount: salary, state });
    return [
      usd(salary, 0),
      STATE_TAX[state].name,
      usd(r.perPaycheck.gross),
      usd(r.perPaycheck.federal),
      usd(r.perPaycheck.socialSecurity + r.perPaycheck.medicare),
      usd(r.perPaycheck.state),
      usd(r.perPaycheck.net),
      usd(r.annual.net, 0),
    ];
  }),
);

export const paycheckCalculator: Tool = {
  type: "tool",
  slug: "paycheck-calculator",
  path: "/tools/paycheck-calculator",
  title: "Paycheck Calculator – Take-Home Pay After Taxes (2026)",
  description:
    "Free 2026 paycheck calculator. Enter your salary or hourly wage to see take-home pay after federal tax, FICA, and state tax, per paycheck and per year.",
  category: "tax",
  subcategory: "Payroll & Take-Home Pay",
  accentColor: "emerald",
  niche: "paycheck",
  affiliate: "payroll",
  lastUpdated: "2026-11-02",
  keywords: ["paycheck calculator", "take home pay calculator", "salary after tax calculator", "net pay calculator", "paycheck calculator 2026"],
  aliases: ["take home pay calculator", "net pay calculator", "salary paycheck calculator"],
  tags: ["payroll", "paycheck", "taxes", "fica", "withholding"],
  concepts: ["take-home-pay", "federal-income-tax", "fica", "state-income-tax", "pre-tax-deductions"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "Paycheck & Take-Home Pay",
    titleMain: "Paycheck",
    titleHighlight: "Calculator",
    subtitle:
      "Free 2026 paycheck calculator for US workers. Enter a salary or hourly wage to see your take-home pay after federal income tax, Social Security, Medicare, and state tax.",
  },
  intro:
    "This paycheck calculator turns a gross salary or hourly wage into the amount that actually lands in your bank account. It applies the 2026 federal income tax brackets and standard deduction, Social Security at 6.2% up to the $184,500 wage base, Medicare at 1.45% (plus 0.9% above $200,000), and an estimate of your state income tax. Add traditional 401(k) and HSA contributions and after-tax deductions to see how they change each paycheck. Results show per paycheck, per month, and per year so you can compare job offers or plan a budget.",
  howToUseHeading: "How to Use the Paycheck Calculator",
  howToUse: [
    { step: "1. Choose salary or hourly", detail: "Enter your annual salary, or switch to hourly and enter your wage and the hours you work in a typical week." },
    { step: "2. Pick your pay frequency", detail: "Select weekly, every two weeks, twice a month, or monthly so each paycheck is sized correctly." },
    { step: "3. Set filing status and state", detail: "Choose single, married filing jointly, or head of household, then your state to estimate state income tax." },
    { step: "4. Add deductions", detail: "Enter a 401(k) percentage, an HSA amount per paycheck, and any after-tax deductions to see their effect on take-home pay." },
    { step: "5. Read your results", detail: "See gross pay, each tax, and net pay per paycheck, per month, and per year, plus your effective tax rate." },
  ],
  formulas: [
    {
      id: "take-home-pay",
      label: "How Your Paycheck Is Calculated",
      title: "Take-home pay",
      expression: "Net = Gross − Pre-tax deductions − Federal tax − Social Security − Medicare − State tax − After-tax deductions",
      example: `Example: a ${usd(base.amount, 0)} salary, single, in a state with no income tax: ${usd(ex.annual.gross, 0)} − ${usd(ex.annual.federal, 0)} − ${usd(ex.annual.socialSecurity, 0)} − ${usd(ex.annual.medicare, 0)} = ${usd(ex.annual.net, 0)} a year, or ${usd(ex.perPaycheck.net)} every two weeks.`,
    },
    {
      label: "How Your Paycheck Is Calculated",
      title: "Federal income tax",
      expression: "Tax = Σ (income inside each bracket × that bracket's rate), after the standard deduction",
      example: `Example: ${usd(base.amount, 0)} − ${usd(16100, 0)} standard deduction = ${usd(ex.federalTaxableIncome, 0)} taxable. The first $12,400 is taxed at 10% and the rest at 12%, for ${usd(ex.annual.federal, 0)}.`,
    },
    {
      label: "How Your Paycheck Is Calculated",
      title: "Social Security and Medicare (FICA)",
      expression: "FICA = 6.2% × wages up to $184,500 + 1.45% × all wages (+ 0.9% over $200,000)",
      example: `Example: on ${usd(base.amount, 0)}, Social Security is ${usd(ex.annual.socialSecurity, 0)} and Medicare is ${usd(ex.annual.medicare, 0)}, a combined ${usd(exFica, 0)}.`,
    },
  ],
  workedExamples: {
    heading: "Paycheck Examples: Three Salaries in Three States",
    intro: "Take-home pay for a single filer paid every two weeks (26 paychecks a year), using 2026 federal brackets and no 401(k) or other deductions. Texas has no state income tax, so the gap to California and New York shows how much state tax matters.",
    columns: ["Salary", "State", "Gross per paycheck", "Federal tax", "FICA", "State tax", "Net per paycheck", "Net per year"],
    rows: exampleRows,
    note: "State tax is an estimate based on 2026 single-filer brackets, the state standard deduction, and personal exemption or credit. Local taxes and state disability or paid-leave payroll taxes are not included.",
  },
  commonMistakes: [
    { mistake: "Comparing salary offers by gross pay alone", detail: "Two offers with the same salary can leave very different take-home pay once state income tax and benefit deductions are included. Compare net pay per paycheck in each state." },
    { mistake: "Assuming a higher bracket cuts your pay", detail: "Federal brackets are marginal. Only the dollars above a bracket threshold are taxed at the higher rate, so a raise never lowers your take-home pay." },
    { mistake: "Forgetting that 401(k) contributions don't lower FICA", detail: "A traditional 401(k) reduces income tax wages but not Social Security and Medicare wages, so FICA is still taken on the full amount." },
  ],
  faqs: [
    {
      q: "How do I calculate my take-home pay?",
      a: "Start with gross pay for the period, subtract pre-tax deductions such as 401(k) and HSA contributions, then subtract federal income tax, Social Security, Medicare, and your state income tax. Subtract any after-tax deductions last. What remains is your net pay. This calculator performs each step and shows how much came out for every item.",
    },
    {
      q: "Why is my paycheck less than my salary divided by pay periods?",
      a: `Your salary is gross pay. Employers withhold federal income tax, Social Security, Medicare, and usually state tax before paying you, and benefits you elect come out too. On a ${usd(base.amount, 0)} salary in a state without income tax, about ${num((exTaxes / ex.annual.gross) * 100, 0)}% goes to taxes, so a biweekly check is about ${usd(ex.perPaycheck.net, 0)} instead of ${usd(ex.perPaycheck.gross, 0)}.`,
    },
    {
      q: "How is federal income tax withheld from my paycheck?",
      a: "Withholding estimates your annual tax from your pay and your W-4: wages minus the standard deduction are taxed in brackets from 10% to 37%. Only the dollars inside each bracket are taxed at that rate, so entering a higher bracket never reduces take-home pay on earlier dollars. Your real tax bill is settled when you file your return.",
    },
    {
      q: "What are Social Security and Medicare taxes?",
      a: "FICA taxes fund Social Security and Medicare. In 2026 you pay 6.2% Social Security on wages up to $184,500 and 1.45% Medicare on all wages. Employers withhold an extra 0.9% Medicare tax on wages above $200,000. Your employer pays a matching share of FICA, and that match does not come out of your paycheck.",
    },
    {
      q: "Do 401(k) contributions reduce the taxes taken from my paycheck?",
      a: "Traditional 401(k) contributions reduce the wages used for federal and most state income tax, so they lower income tax withholding. They do not reduce Social Security or Medicare tax. The 2026 employee contribution limit is $24,500. Roth 401(k) contributions come out after tax and do not lower your current withholding.",
    },
    {
      q: "Which states have no income tax on wages?",
      a: "Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, and Wyoming do not tax wages. Washington taxes only capital gains, so wages are untaxed there as well. Everywhere else the results include a state income tax estimate, and some cities and counties add a local income tax on top.",
    },
    {
      q: "How accurate is this paycheck calculator?",
      a: "It is a good estimate for a typical single-job paycheck using 2026 federal brackets, FICA limits, and state rates. It leaves out local taxes, state disability and paid-leave taxes, health insurance premiums, dependents, tax credits, and extra W-4 withholding, so your actual paycheck can differ. Check your pay stub for exact figures.",
      affiliate: "payroll",
    },
    {
      q: "How do I convert an hourly wage into a paycheck?",
      a: "Multiply your hourly rate by the hours you work each week and by 52 to get annual pay, then divide by the number of pay periods for each check. Hourly mode in this calculator does that automatically. It assumes no overtime, so use the overtime calculator if you regularly work more than 40 hours in a week.",
    },
  ],
  relatedToolsHeading: "Related Pay Calculators",
  relatedTools: ["salary-to-hourly-calculator", "bonus-tax-calculator", "pto-payout-calculator", "overtime-calculator", "timesheet-calculator", "work-hours-calculator"],
};
