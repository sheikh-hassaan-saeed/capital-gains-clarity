import { Comparison } from "../types";

export const ptoPayoutVsUsingPto: Comparison = {
  type: "comparison",
  slug: "pto-payout-vs-using-pto",
  path: "/comparisons/pto-payout-vs-using-pto",
  title: "PTO Payout vs Using PTO: Cash Out or Take the Time Off? (2026)",
  description: "PTO payout vs using your time off, decided with arithmetic: an hour is worth the same gross either way, so the choice turns on expiry, raises and your state's payout law.",
  category: "tax",
  subjects: ["Cash out (payout)", "Use the time off"],
  intro: "An hour of PTO is worth the same gross dollars whether you use it or cash it — the decision is not about the formula, it is about what happens if you do nothing. If the hours would expire, take the cash. If a raise is coming, the cash gets bigger. If you are about to quit in a state with no payout law, take the time first. Three rules, one multiplication.",
  rows: [
    {
      criterion: "Gross value of 40 unused hours at $25/hr",
      values: { "Cash out (payout)": "$1,000 (40 × $25)", "Use the time off": "$1,000 of paid time — 40 hours of wages for hours not worked" },
      note: "X unused hours × $Y an hour = $Z either way. The gross is identical; everything below is about what changes the value.",
    },
    {
      criterion: "What if the balance would expire?",
      values: { "Cash out (payout)": "You keep the money — the classic reason to cash out under use-it-or-lose-it", "Use the time off": "You keep the value too, as long as you actually take the days before the deadline" },
    },
    {
      criterion: "Effect of a coming raise",
      values: { "Cash out (payout)": "Payout is at your final rate, so 40 hours at $30 after a raise = $1,200, not $1,000", "Use the time off": "Time taken after the raise is also paid at $30/hr — same $1,200 of value" },
      note: "The raise helps both options equally. The mistake is cashing out before the raise takes effect.",
    },
    {
      criterion: "If you resign",
      values: { "Cash out (payout)": "Paid automatically in 10 states (see below); elsewhere only if the handbook promises it", "Use the time off": "Always available before you resign — the safe move in a no-payout state" },
    },
    {
      criterion: "Tax withholding",
      values: { "Cash out (payout)": "Usually supplemental wages — flat 22% federal withholding, plus state tax", "Use the time off": "Withheld at your normal rate, spread across regular cheques" },
      note: "Withholding is not the tax bill: a flat 22% may over-withhold at lower incomes, and the difference comes back at tax time. Net on a $1,000 payout is roughly $780 after federal withholding alone.",
    },
    {
      criterion: "Rest and burnout value",
      values: { "Cash out (payout)": "$0 of rest — you worked the hours and sold the recovery", "Use the time off": "The actual point of PTO — time away that cash cannot replace" },
    },
    {
      criterion: "Effect on the employer",
      values: { "Cash out (payout)": "Removes a balance-sheet liability; some employers cap or refuse cash-outs", "Use the time off": "Needs cover and scheduling, but costs the employer the same gross" },
    },
    {
      criterion: "Best for",
      values: { "Cash out (payout)": "Balances that would expire, and workers who cannot take the time before leaving", "Use the time off": "Anyone who can take the days, and anyone resigning in a state without a payout law" },
    },
  ],
  sections: [
    {
      heading: "The decision math: one multiplication, then three rules",
      paragraphs: [
        "Start with the multiplication, because it removes the most common confusion. Forty unused hours at $25 an hour are worth 40 × $25 = $1,000 whether you cash them out or take five days off — the gross is the same, and the PTO Payout Calculator (/tools/pto-payout-calculator) will give you the same $1,000 either way. The formula is not the decision. The decision is about the three things that can change the value of those hours between now and when you use them: expiry, your pay rate, and whether you are still employed.",
        "Rule one is expiry. Under a use-it-or-lose-it policy, hours that are not used by the deadline are worth $0. Both options rescue the value — cash it and you get $1,000, take the days and you get $1,000 of paid time — so the only wrong move is doing nothing. If you cannot get the days approved before the deadline, cash out; the money is better than a forfeited balance. Note that a few states ban forfeiture outright (California, Colorado and Montana treat earned vacation as wages that cannot be taken away), so in those states the expiry threat does not exist in the first place.",
        "Rule two is the raise. Payouts are made at your final rate of pay, not the rate when the hours were earned — the same rule the Illinois guide on this site applies under 820 ILCS 115/5, and it holds generally where payout is owed. Forty hours banked at $25 an hour are worth $1,000 today, but $30 an hour after a raise makes them 40 × $30 = $1,200. Cashing out the week before a raise takes effect throws away $200. The same is true of using the time: days taken after the raise are paid at $30 too, so the raise does not pick a winner between cash and time — it only punishes cashing out early.",
        "Rule three is resignation, and it is the one that costs people real money. If you are about to quit in a state with no payout law and the handbook promises nothing, unused hours are worth $0 the day you leave. The safe move is to use the time before resigning: five days of paid leave taken before your last day are five days of wages you would otherwise lose. This is the single most valuable sentence on the page for anyone planning an exit.",
      ],
    },
    {
      heading: "Which states require a payout when you leave?",
      paragraphs: [
        "Ten states generally require payout of earned, unused vacation at separation: California, Colorado, Illinois, Louisiana, Maine, Massachusetts, Montana, Nebraska, North Dakota and Rhode Island. We re-verified this list against current state-by-state surveys at build time, and it holds — but three of the ten come with conditions that matter. Maine's duty applies only to private employers with 11 or more employees, and only to vacation accrued since January 1, 2023. Rhode Island's attaches only after a completed year of service. North Dakota's is the softest of the ten: forfeiture is permitted only where four conditions are all true — the employee quit voluntarily, was given written notice at hire, had worked under a year, and gave under five days' notice.",
        "Illinois is worth a closer look because this site already covers it in depth (/blog/illinois-pto-payout-when-you-quit and the PTO Payout Calculator for Illinois, /tools/pto-payout-calculator-illinois). Under the Illinois Wage Payment and Collection Act (820 ILCS 115/5), earned vacation must be paid at separation at the employee's final rate of pay, and no agreement can impose forfeiture of earned vacation on separation. But Illinois still allows in-service use-it-or-lose-it with fair notice and a genuine chance to use the time — the ban is on forfeiture at separation, not on deadlines while you are employed. That distinction is exactly why the expiry rule above still matters in Illinois.",
        "Two cautions. First, the list above is about earned vacation. Sick leave is usually treated differently and is rarely payable at separation unless the policy says so, and a unified PTO bank that merges vacation and sick leave can change the answer — in Illinois, leave merged into one bank must be paid out in full. Second, sources disagree at the edges: a few more states (Maryland, New York and North Carolina among them) require payout as a default unless a written policy says otherwise, and some broad surveys list up to 20 states by counting those defaults. We present the ten-state list as the states where payout is required regardless of policy, and the wording above softens North Dakota accordingly. Check your own state's labor department before relying on this for a resignation decision.",
      ],
    },
    {
      heading: "What cashing out actually costs you in tax",
      paragraphs: [
        "A payout is usually treated as supplemental wages, which means flat 22% federal withholding rather than your normal withholding rate. On a $1,000 payout that is $220 of federal tax withheld, leaving about $780 before state tax and any other deductions — and on the $1,200 post-raise example it is $264 withheld, leaving about $936. Using the time instead spreads the same $1,000 across ordinary cheques at your normal withholding rate, so the cash-in-hand timing looks different even though the gross is identical.",
        "Withholding is not the tax bill, and the difference matters most at lower incomes. If your marginal rate is below 22%, the flat withholding over-withholds and the excess comes back when you file; if your marginal rate is above 22%, you will owe the balance. Either way the payout is taxed as ordinary income in the year you receive it. Two practical consequences: a large payout late in December can push you into a higher bracket for that year, and a payout received after a raise is taxed at the higher amount — 40 hours at $30 is $1,200 of taxable income, not $1,000.",
        "There is also a non-tax cost that never shows up in the calculator: the rest. Cashing out means you worked the hours and sold the recovery time. If the balance is small — a day or two — the cash is usually the rational choice. If it is three weeks you have been carrying for two years, the burnout cost of never taking it is likely larger than the $1,000–$1,200 it pays out. The financially optimal answer and the humanly optimal answer diverge here, and the page's honest verdict is that the human answer should usually win unless the money is about to vanish.",
      ],
    },
  ],
  verdict: "If the hours would expire, cash them out or take them — never let them lapse. If a raise is coming, wait until it lands before cashing out. If you are resigning in a state with no payout law, use the time before you leave. Otherwise, take the time off: the gross is identical, and rest is the one thing the payout cannot buy back.",
  faqs: [
    { q: "Is a PTO payout worth the same as using the time off?", a: "In gross dollars, yes: 40 unused hours at $25 an hour are worth 40 × $25 = $1,000 either way. The difference is what can change that value — expiry under use-it-or-lose-it, a raise (payout is at your final rate, so 40 × $30 = $1,200 after a raise), and whether your state requires payout when you quit." },
    { q: "Should I cash out PTO before a raise?", a: "No — wait. Payouts are made at your final rate of pay, not the rate when the hours were earned. Forty hours banked at $25 are worth $1,000 today and 40 × $30 = $1,200 after a raise to $30 an hour. Cashing out the week before the raise takes effect throws away $200." },
    { q: "What happens to unused PTO when I quit?", a: "It depends on your state. Ten states generally require payout of earned, unused vacation: California, Colorado, Illinois, Louisiana, Maine (11+ employees, since 2023), Massachusetts, Montana, Nebraska, North Dakota (with conditions) and Rhode Island (after one year). Everywhere else, payout depends on what the handbook promises — and if it promises nothing, the safe move is to use the time before you resign." },
    { q: "How much tax is taken from a PTO payout?", a: "PTO payouts are usually supplemental wages, so federal withholding is a flat 22%. On a $1,000 payout that is $220 withheld, leaving about $780 before state tax. That is withholding, not the final tax: if your marginal rate is below 22% the excess comes back at filing time, and if it is above 22% you owe the balance." },
    { q: "Can my employer refuse to pay out my PTO?", a: "In the ten payout states, no — earned vacation is wages and must be paid at separation whatever the policy says, subject to each state's conditions. Elsewhere, yes, unless the handbook, contract or past practice promises payout, in which case that promise is generally enforceable. Some employers also cap cash-outs or allow them only once a year, which is usually lawful outside the payout states." },
    { q: "Does use-it-or-lose-it mean I lose my PTO if I do not use it?", a: "Under a lawful use-it-or-lose-it policy, yes — unused hours expire at the deadline and are worth $0. But three states (California, Colorado and Montana) ban forfeiture of earned vacation outright, and Illinois bans forfeiture at separation even though it allows in-service deadlines with notice. Either cash the hours out or take the days before the deadline; doing nothing is the only move that loses the full value." },
  ],
  relatedTools: ["pto-payout-calculator", "pto-payout-calculator-illinois", "pto-calculator"],
};
