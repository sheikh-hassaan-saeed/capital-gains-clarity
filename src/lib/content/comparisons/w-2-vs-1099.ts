import { Comparison } from "../types";

export const w2Vs1099: Comparison = {
  type: "comparison",
  slug: "w-2-vs-1099",
  path: "/comparisons/w-2-vs-1099",
  title: "W-2 vs 1099: Which Pays More After Taxes? (2026 Comparison)",
  description: "Same $60,000, single filer, federal tax only: the W-2 worker pays $9,610, the 1099 contractor $12,037. Full working inside, and why the gap shrinks as income rises.",
  category: "tax",
  subjects: ["W-2 employee", "1099 independent contractor"],
  intro: "At the same $60,000 of gross income, the W-2 employee keeps more after federal tax than the 1099 contractor — $2,427 more, in fact. The contractor's federal income tax is actually lower, thanks to the self-employment tax deduction and the qualified business income deduction, but the 15.3% self-employment tax swamps both savings. The gap narrows as income rises, and it says nothing about benefits, which usually widen the W-2 side's advantage further.",
  rows: [
    {
      criterion: "Total federal tax at $60,000 (single filer, 2026)",
      values: { "W-2 employee": "$9,610", "1099 independent contractor": "$12,037" },
      note: "Gap: $2,427. Federal income tax plus payroll/self-employment tax; standard deduction $16,100 in both cases.",
    },
    {
      criterion: "Federal income tax at $60,000",
      values: { "W-2 employee": "$5,020", "1099 independent contractor": "$3,559" },
      note: "The contractor's income tax is lower — the self-employment tax deduction and the QBI deduction both cut taxable income.",
    },
    {
      criterion: "Payroll / self-employment tax at $60,000",
      values: { "W-2 employee": "$4,590 (employee FICA, 7.65%)", "1099 independent contractor": "$8,478 (15.3% on 92.35% of profit)" },
      note: "The W-2 employer pays another $4,590 of FICA on top of the wage; the contractor pays both halves.",
    },
    {
      criterion: "Total federal tax at $40,000",
      values: { "W-2 employee": "$5,680", "1099 independent contractor": "$7,427" },
      note: "Gap: $1,747 — the widest gap in percentage terms.",
    },
    {
      criterion: "Total federal tax at $100,000",
      values: { "W-2 employee": "$20,820", "1099 independent contractor": "$22,365" },
      note: "Gap: $1,545.",
    },
    {
      criterion: "Total federal tax at $150,000",
      values: { "W-2 employee": "$36,209", "1099 independent contractor": "$37,608" },
      note: "Gap: $1,399 — the gap shrinks as income rises, because the QBI deduction grows with profit.",
    },
    {
      criterion: "Overtime protection (FLSA)",
      values: { "W-2 employee": "Yes — 1.5x over 40 hours worked per week (if non-exempt)", "1099 independent contractor": "No — the FLSA does not cover independent contractors" },
    },
    {
      criterion: "1099-NEC reporting threshold (2026)",
      values: { "W-2 employee": "Employer issues a W-2 whatever the amount", "1099 independent contractor": "Form 1099-NEC once a payer pays $2,000 or more in the year" },
      note: "The threshold was $600 for decades; the One Big Beautiful Bill Act (P.L. 119-21) raised it to $2,000 for payments made after December 31, 2025. The payee still reports the income with or without a form.",
    },
  ],
  sections: [
    {
      heading: "The $60,000 worked example, line by line",
      paragraphs: [
        "Take a single filer earning $60,000 in 2026, federal tax only, with the $16,100 standard deduction. The W-2 employee's federal income tax is worked on taxable income of $60,000 - $16,100 = $43,900. At the 2026 single rates that is 10% of the first $12,400 ($1,240) plus 12% of the remaining $31,500 ($3,780), for $5,020. Add employee FICA of 7.65% x $60,000 = $4,590, and the total is $9,610.",
        "The 1099 contractor starts from the same $60,000 of profit and pays self-employment tax of 15.3% on 92.35% of it: $60,000 x 0.9235 x 0.153 = $8,478. Half of that, $4,239, is deductible from income. The qualified business income (QBI) deduction is then 20% of the business profit after that half — $11,152 on paper — but it is capped at 20% of taxable income before the QBI deduction, which is $60,000 - $4,239 - $16,100 = $39,661, so the deduction actually allowed is 20% x $39,661 = $7,932. Taxable income is therefore $60,000 - $4,239 - $7,932 - $16,100 = $31,729, and federal income tax is 10% x $12,400 ($1,240) plus 12% x $19,329 ($2,319), for $3,559.",
        "Add the two contractor taxes together — $8,478 of self-employment tax plus $3,559 of income tax — and the total is $12,037, against the employee's $9,610. The gap is $12,037 - $9,610 = $2,427. And that is before benefits: the W-2 employer also pays $4,590 of employer FICA on top of the wage, and typically contributes to health insurance, retirement and paid leave that the contractor buys out of pocket. Use the Paycheck Calculator (/tools/paycheck-calculator) to run your own salary through the same steps.",
      ],
    },
    {
      heading: "Why the contractor pays less income tax but more tax overall",
      paragraphs: [
        "The contractor's federal income tax is $1,461 lower than the employee's ($3,559 against $5,020), which surprises people who assume 1099 work is taxed more heavily at every step. Two deductions do that work. First, half of the self-employment tax is deductible, which takes $4,239 off the top. Second, the QBI deduction takes off up to 20% of the business profit — but the cap matters, and it is the detail most summaries skip.",
        "The QBI deduction cannot exceed 20% of your taxable income before the QBI deduction itself. At $60,000 that cap bites: 20% of the raw business profit would be $11,152, but 20% of taxable income before QBI ($39,661) is only $7,932, so $7,932 is what you actually get. The assumption behind every figure on this page is that the full QBI deduction is available — no wage or income limits apply at these income levels for a straightforward service business — and that the cap, not the raw 20%, sets the deduction. If your business is a specified service trade or business above the income thresholds, the QBI deduction can shrink or disappear, and the contractor's disadvantage grows.",
        "Even with both deductions, the contractor loses overall because self-employment tax is 15.3% on 92.35% of profit — effectively 14.13% of gross — while the employee pays only the 7.65% employee half of FICA. The contractor's extra payroll tax is $8,478 - $4,590 = $3,888, which is bigger than the $1,461 saved on income tax. That $3,888 minus $1,461 is exactly the $2,427 gap.",
      ],
    },
    {
      heading: "The gap shrinks as income rises",
      paragraphs: [
        "The same comparison at $40,000 gives a gap of $1,747: the W-2 worker pays $2,620 of income tax plus $3,060 of FICA ($5,680 total), while the contractor pays $5,652 of self-employment tax plus $1,775 of income tax ($7,427 total). At this level the QBI cap bites hardest in percentage terms, because the standard deduction eats a bigger share of income before the cap is computed.",
        "At $100,000 the gap is $1,545: the employee pays $13,170 of income tax plus $7,650 of FICA ($20,820), and the contractor pays $14,130 of self-employment tax plus $8,235 of income tax ($22,365). At $150,000 the gap is $1,399: the employee pays $24,734 plus $11,475 of FICA ($36,209), and the contractor pays $21,194 of self-employment tax plus $16,413 of income tax ($37,608).",
        "The pattern is consistent: the higher the income, the more the QBI deduction is worth in dollars, so the contractor closes some of the distance — but never all of it at these levels. The contractor only comes out ahead on tax alone if the contract rate is higher than the salary, which is the normal market answer: a contractor charging $65,000 for work an employee does for $60,000 is roughly $2,500 ahead after tax, before benefits are counted.",
      ],
    },
    {
      heading: "Classification: the tests that decide which one you are",
      paragraphs: [
        "You do not get to choose your status by preference — the facts decide it. For federal tax purposes the IRS applies a common-law test in three categories: behavioral control (does the business control what you do and how you do it), financial control (are you paid by the job, do you invest in your own equipment, can you profit or lose), and the type of relationship (written contracts, benefits, permanency). No single factor decides it; the whole picture does.",
        "For wage and hour law the Department of Labor published a final independent-contractor rule on November 23, 2026 (91 FR 75646), effective January 22, 2027. It restores an economic-reality test with two core factors carrying the most weight: the nature and degree of control over the work, and the worker's opportunity for profit or loss through initiative or investment. This page is built on the 2026 position, since the rule takes effect in 2027 — and the DOL rule governs wage and hour law, not tax classification, so the IRS three-category test still decides the tax side.",
        "State tests can be stricter than either federal test, and misclassification is expensive: back taxes, unpaid overtime, and penalties. If a business controls your schedule, requires exclusivity, and supplies the tools, you are likely an employee whatever the contract calls you. If you set your own hours, work for several clients, and can lose money on a job, you look like a contractor. When in doubt, the facts — not the label — win.",
      ],
    },
  ],
  faqs: [
    { q: "Which pays more after taxes at $60,000, W-2 or 1099?", a: "The W-2 employee keeps more. On $60,000 as a single filer in 2026, federal tax only, the employee pays $5,020 of income tax plus $4,590 of FICA, $9,610 in total. The contractor pays $8,478 of self-employment tax plus $3,559 of income tax, $12,037 in total. The gap is $12,037 - $9,610 = $2,427, before benefits." },
    { q: "Why is the contractor's federal income tax lower?", a: "Two deductions cut the contractor's taxable income. Half the self-employment tax ($4,239) is deductible, and the QBI deduction allows a further $7,932. Taxable income falls to $31,729, against the employee's $43,900, so income tax is $3,559 instead of $5,020. The contractor still loses overall because the $8,478 self-employment tax is $3,888 more than the employee's $4,590 of FICA." },
    { q: "How is the QBI deduction actually worked out?", a: "QBI is 20% of business profit after half the self-employment tax — 20% x $55,761 = $11,152 at $60,000 — but the deduction is capped at 20% of taxable income before QBI, which is 20% x $39,661 = $7,932. The cap is what applies here, so the deduction allowed is $7,932. That cap is the assumption behind every figure on this page; if QBI limits apply to your business, the contractor's tax bill is higher than shown." },
    { q: "Does a 1099 contractor get overtime pay?", a: "No. The FLSA overtime rule — 1.5x over 40 hours worked a week — covers employees, not independent contractors. A contractor's only protection is the contract: if it pays by the hour with no overtime clause, extra hours are paid at the same rate. This is one of the biggest non-tax differences between the two." },
    { q: "When does 1099 work come out ahead?", a: "When the rate is higher. At $60,000 the contractor is $2,427 behind on tax alone, so the contract rate has to beat the salary by at least that much before benefits are even counted — and the W-2 side usually also carries employer-paid health insurance, retirement contributions and paid leave. A contractor charging $65,000 for work an employee does for $60,000 is roughly $2,500 ahead after tax, before benefits." },
    { q: "What is the 1099-NEC threshold for 2026?", a: "A payer must issue Form 1099-NEC once it has paid a contractor $2,000 or more in the year — confirmed for 2026 payments under the One Big Beautiful Bill Act (P.L. 119-21), which raised the threshold from $600 for payments made after December 31, 2025. The threshold is indexed for inflation from 2027 (Rev. Proc. 2026-35 sets it at $2,100 for 2027). The threshold only governs the payer's paperwork: the contractor reports the income whether or not a form arrives." },
  ],
  relatedTools: ["paycheck-calculator", "salary-to-hourly-calculator"],
};
