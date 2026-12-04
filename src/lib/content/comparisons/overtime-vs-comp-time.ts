import { Comparison } from "../types";

export const overtimeVsCompTime: Comparison = {
  type: "comparison",
  slug: "overtime-vs-comp-time",
  path: "/comparisons/overtime-vs-comp-time",
  title: "Overtime vs Comp Time: Can Your Employer Give You Time Off Instead? (2026)",
  description: "Overtime vs comp time under the FLSA: only public agencies may offer time off instead of cash, at 1.5 hours per overtime hour, with a prior agreement and a 240-hour cap.",
  category: "tax",
  subjects: ["Overtime pay (cash)", "Compensatory time off"],
  intro: "There is a bright line here, and most employers who cross it do not know it exists. Under the Fair Labor Standards Act, only a public agency — a state, local or interstate government body — may give a non-exempt worker time off instead of cash overtime. A private employer cannot, no matter how much the worker prefers the time off. If you work for a private company, comp time is not an option on the table; the cash is owed.",
  rows: [
    {
      criterion: "Who can offer it",
      values: { "Overtime pay (cash)": "Every employer, for every non-exempt worker", "Compensatory time off": "Only public agencies (state, local or interstate government) — 29 U.S.C. 207(o)" },
      note: "Private-sector employers cannot substitute time off for cash overtime, even with the worker's agreement.",
    },
    {
      criterion: "Rate",
      values: { "Overtime pay (cash)": "1.5× the regular rate for hours over 40 in a week", "Compensatory time off": "1.5 hours of leave per overtime hour worked (29 CFR 553.22)" },
      note: "Hour-for-hour comp time is a violation — the 1.5× premium applies to time off exactly as it does to cash.",
    },
    {
      criterion: "Worked example: 10 overtime hours",
      values: { "Overtime pay (cash)": "10 × 1.5 × regular rate — at a $30 regular rate, $450", "Compensatory time off": "10 × 1.5 = 15 hours of paid leave banked" },
    },
    {
      criterion: "Accrual cap",
      values: { "Overtime pay (cash)": "No cap — every overtime hour is paid", "Compensatory time off": "240 hours banked (480 for public safety, emergency and seasonal work)" },
      note: "The caps equal 160 and 320 hours of actual overtime respectively. Past the cap, further overtime must be paid in cash.",
    },
    {
      criterion: "Prior agreement required?",
      values: { "Overtime pay (cash)": "No — the right to cash overtime is automatic", "Compensatory time off": "Yes — a collective agreement, or an individual agreement reached before the work (29 CFR 553.23)" },
    },
    {
      criterion: "Using the banked time",
      values: { "Overtime pay (cash)": "Nothing to use — the money is already paid", "Compensatory time off": "Must be allowed within a reasonable period unless it would unduly disrupt operations" },
    },
    {
      criterion: "What happens at separation",
      values: { "Overtime pay (cash)": "Already paid, nothing outstanding", "Compensatory time off": "Unused balance cashed out at the higher of the 3-year average regular rate or the final regular rate" },
    },
    {
      criterion: "Exempt salaried workers",
      values: { "Overtime pay (cash)": "Not owed — exempt workers have no FLSA overtime right", "Compensatory time off": "Outside the rule entirely — informal extra days off for exempt staff are not comp time in the legal sense" },
    },
    {
      criterion: "Best for",
      values: { "Overtime pay (cash)": "Every private-sector non-exempt worker, and any public worker who wants the money", "Compensatory time off": "Public-agency workers who value time over cash and can actually use the banked hours" },
    },
  ],
  sections: [
    {
      heading: "The bright-line rule: public agencies only",
      paragraphs: [
        "The rule comes from FLSA section 7(o), 29 U.S.C. 207(o), and the Department of Labor's regulations at 29 CFR 553.20–553.28 — both verified against the current Code of Federal Regulations at build time. The statute says employees of a public agency — a State, a political subdivision of a State, or an interstate governmental agency — may receive compensatory time off in lieu of overtime compensation at a rate of not less than one and one-half hours for each hour of overtime work. The key word is public agency. A private company, a nonprofit and a federal agency are all outside section 7(o): federal employees have their own separate comp-time rules under 5 U.S.C. 5543, and private employers have no comp-time option at all.",
        "That surprises people, because informal time-off-in-lieu is common in private workplaces — stay late to finish a project, take Friday morning off. For non-exempt workers that arrangement is unlawful if it replaces overtime pay: the employer still owes the cash, and a worker who complains can recover the unpaid overtime plus liquidated damages. The employer's good intentions and the worker's preference do not cure it. The only lawful private-sector version is for exempt salaried workers, where there is no overtime entitlement to replace — and even then it is not comp time in the legal sense, just an employer choosing to be flexible.",
        "Three conditions attach even for public agencies. First, there must be an agreement before the work is done — a collective bargaining agreement, a memorandum of understanding, or an individual agreement reached before the overtime is performed (29 CFR 553.23). An after-the-fact decision to bank hours instead of paying them does not count. Second, the credit must be at least 1.5 hours per overtime hour; hour-for-hour comp time is expressly a violation. Third, the accrual caps below apply, and once they are hit the agency must pay cash for further overtime.",
      ],
    },
    {
      heading: "How comp time accrues, and the caps",
      paragraphs: [
        "The accrual math is simple and mirrors the cash calculation. Ten overtime hours bank 15 hours of paid leave (10 × 1.5), and the banked hours are paid at the worker's regular rate when used — they do not count as hours worked for overtime purposes in the week they are taken. A public-agency worker who banks 200 hours is under the standard cap: the general limit is 240 hours of comp time, and 200 is 40 hours short of it. Because of the 1.5× rate, that 240-hour cap represents 160 hours of actual overtime worked (240 ÷ 1.5).",
        "The higher cap is 480 hours, and it applies only to employees engaged in public safety, emergency response or seasonal activities as a regular part of their work — law enforcement officers, firefighters, emergency medical personnel, 911 dispatchers and telecommunicators. That cap represents 320 hours of actual overtime (480 ÷ 1.5). The distinction is about the employee's regular duties, not the occasion: a clerk who helps out during an emergency stays under the 240-hour cap, while a firefighter is under the 480-hour cap. For police and firefighters on a section 207(k) 28-day cycle, the 480-hour cap still applies, and comp time accrues for hours worked over 171 and 212 respectively in that cycle.",
        "Caps are ceilings, not targets, and agencies may set lower ones. Once a worker hits the cap, the agency has two lawful choices for further overtime: pay it in cash, or send the worker home to use banked time. In an emergency neither is practical, which is why agencies that run near the cap usually pay cash overtime as a matter of policy rather than letting balances accumulate to the limit.",
      ],
    },
    {
      heading: "Using banked comp time — and cashing it out",
      paragraphs: [
        "Banked comp time is the worker's to use, with one qualification: the agency must allow use within a reasonable period after the request unless doing so would unduly disrupt operations (29 U.S.C. 207(o)(5), 29 CFR 553.25). Unduly disrupt is a high bar — it means more than mere inconvenience or the cost of a replacement. An agency that routinely denies comp-time requests because it is short-staffed is likely violating the statute, and the worker's remedy is the cash value of the time.",
        "At separation, unused comp time is cashed out — it does not vanish. The payout rate is the higher of the average regular rate over the last three years or the final regular rate, which protects workers whose pay rose late in their career. Take a worker leaving with 100 banked hours, a final regular rate of $32 and a three-year average of $28: the payout is 100 × $32 = $3,200, not $2,800. Conversely, a worker whose rate fell would be paid at the three-year average. Either way the banked time has a definite cash value, which is worth remembering when weighing time off against cash in the first place.",
        "One more comparison matters for the decision. Cash overtime is taxed as ordinary wages in the pay period it is earned, and it is spent or saved immediately. Comp time defers both the money and the tax until the time is used or cashed out — but it also carries the risk that the time never gets used, which is why the reasonable-period rule and the separation cash-out exist. A public worker choosing comp time should treat the bank like a savings account with an expiry risk: use it regularly, keep the balance well under the cap, and never let it accumulate past the point where the agency can plausibly grant the time off.",
      ],
    },
    {
      heading: "Exempt workers, and the informal flexibility that is not comp time",
      paragraphs: [
        "Exempt salaried workers sit entirely outside section 7(o). They have no FLSA right to overtime pay, so there is nothing for comp time to replace, and an employer that gives an exempt manager a Friday off after a hard week is not operating a comp-time system — it is exercising discretion. That informality cuts both ways: the time off is not an entitlement, it is not banked at 1.5×, it is not subject to the 240-hour cap, and it is not cashed out at separation. Calling it comp time does not make it comp time.",
        "The confusion is most common in two places. The first is small private employers who believe they can offer time off instead of overtime to hourly staff as a perk — they cannot, and the exposure is the unpaid cash plus liquidated damages, which can double the amount owed. The second is public agencies that run an informal system without the prior agreement section 7(o) requires; without that agreement the banked time may not be valid comp time at all, and the agency may owe cash for the underlying overtime.",
        "If you are a non-exempt worker in the private sector and your employer offers comp time, the correct response is to ask for the cash — politely, and in writing if the practice continues. If you are a public-agency worker, check three things before accepting comp time: that there is a written agreement predating the work, that the credit is 1.5 hours per overtime hour, and that your balance is well under the 240- or 480-hour cap. The Overtime Calculator (/tools/overtime-calculator) gives the cash value of any overtime hours, which is the number to compare against the time off being offered.",
      ],
    },
  ],
  verdict: "If you work for a private employer and are non-exempt, comp time is not a real choice — the law requires cash overtime, and time off instead is unlawful. If you work for a state or local agency with a proper prior agreement, comp time at 1.5 hours per overtime hour is a genuine option, and it is worth taking when you will actually use the time; otherwise take the cash.",
  faqs: [
    { q: "Can my employer give me comp time instead of overtime pay?", a: "Only if your employer is a public agency — a state, local or interstate government body — under FLSA section 7(o), 29 U.S.C. 207(o). Private-sector employers cannot offer comp time to non-exempt workers, even if the worker prefers it; they owe cash overtime, and substituting time off leaves the cash still owed plus possible liquidated damages." },
    { q: "How much comp time do I earn per overtime hour?", a: "One and one-half hours of leave for each hour of overtime (29 CFR 553.22). Ten overtime hours bank 15 hours of comp time. Hour-for-hour comp time is a violation of the FLSA — the 1.5× premium applies to time off exactly as it applies to cash." },
    { q: "What is the maximum comp time I can bank?", a: "240 hours for most public-agency workers, and 480 hours for employees in public safety, emergency response or seasonal work. Those caps equal 160 and 320 hours of actual overtime respectively (240 ÷ 1.5 = 160; 480 ÷ 1.5 = 320). A worker with 200 banked hours is under the 240 cap; once the cap is hit, further overtime must be paid in cash." },
    { q: "Does comp time need an agreement in advance?", a: "Yes. Section 7(o) allows comp time only under a collective bargaining agreement, a memorandum of understanding, or an individual agreement reached before the work is performed (29 CFR 553.23). An employer cannot decide after the overtime is worked to bank the hours instead of paying them." },
    { q: "What happens to unused comp time when I leave my job?", a: "It is cashed out at the higher of your average regular rate over the last three years or your final regular rate. For example, 100 banked hours with a final rate of $32 and a three-year average of $28 pays out 100 × $32 = $3,200. Unused comp time does not vanish at separation." },
    { q: "Do exempt salaried workers get comp time?", a: "Not in the legal sense. Exempt workers have no FLSA overtime right, so there is nothing for comp time to replace. Extra days off for exempt staff are informal employer flexibility — not banked at 1.5×, not capped at 240 hours, and not cashed out at separation. Federal employees are a separate case, with their own comp-time rules under 5 U.S.C. 5543." },
  ],
  relatedTools: ["overtime-calculator", "timesheet-calculator"],
};
