import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "illinois-pto-payout-when-you-quit")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Does Illinois require PTO payout when you quit?",
    a: "Yes — for earned, unused vacation. Under the Illinois Wage Payment and Collection Act (820 ILCS 115/5), earned vacation is final compensation and must be paid out at your final rate of pay when you leave, whether you quit, are fired, or are laid off. It must be paid by the next regularly scheduled payday.",
  },
  {
    q: "How is an Illinois PTO payout calculated?",
    a: "Multiply your unused earned vacation hours by your final hourly rate. At $30 an hour with 40 unused hours, the gross payout is $30 x 40 = $1,200 before taxes. If you are salaried, divide your annual salary by 2,080 to get your hourly rate first.",
  },
  {
    q: "Does Illinois require payout of Paid Leave for All Workers Act leave?",
    a: "No. Leave under the Paid Leave for All Workers Act (820 ILCS 192) — 1 hour of leave per 40 hours worked, up to 40 hours a year — does not have to be paid out at separation if it is tracked separately from vacation. The exception is when an employer merges PLAWA leave into a single general PTO bank: then the whole balance may have to be paid out as vacation.",
  },
  {
    q: "Is unused sick leave paid out in Illinois when you quit?",
    a: "Generally no. Illinois law protects earned vacation, not sick leave. Sick leave and personal days are usually not paid out at separation unless your employer's written policy specifically promises a payout for them.",
  },
  {
    q: "Can my employer refuse to pay out my vacation because of a use-it-or-lose-it policy?",
    a: "Not at separation. A use-by date during employment is allowed if you were given a reasonable opportunity to use the time and fair notice of the deadline — but once you leave, any earned vacation you have not used must be paid out. An employment agreement cannot provide for forfeiture of earned vacation upon separation.",
  },
  {
    q: "When must my Illinois PTO payout be paid?",
    a: "By the next regularly scheduled payday after you leave, at the latest — and at separation if possible. The payout is part of your final compensation, so it follows the same deadline as your final paycheck.",
  },
  {
    q: "Is my Illinois PTO payout taxed?",
    a: "Yes. A PTO payout is taxable wages. When it is paid separately from regular wages, federal withholding can use the 22% flat supplemental-wage method, plus Social Security at 6.2% and Medicare at 1.45%. Illinois state income tax applies on top of that.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.description,
    "datePublished": post.publishedAt,
    "dateModified": post.publishedAt,
    "author": { "@type": "Person", "name": "Sheikh Hassaan", "url": "https://www.sheikhhassaan.com" },
    "publisher": { "@type": "Organization", "name": "Utilitymania", "url": BASE_URL },
    "mainEntityOfPage": `${BASE_URL}${post.path}`,
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
      { "@type": "ListItem", "position": 2, "name": "Guides", "item": `${BASE_URL}/blog` },
      { "@type": "ListItem", "position": 3, "name": post.title, "item": `${BASE_URL}${post.path}` },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  },
];

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <BlogArticleLayout post={post}>
        <p>
          You are quitting your Illinois job with vacation hours still on the books, and the question is simple: does your employer have to pay you for them? In Illinois, the answer is yes — for earned, unused vacation. Illinois is one of only a handful of states where a vacation payout at separation is not a courtesy or a policy choice but a legal requirement. The catch is that not all paid time off counts as "vacation" under the law, and the distinction between vacation and the state's newer paid-leave program is exactly where most people — and some employers — get it wrong.
        </p>
        <p>
          The short version: <strong>under the Illinois Wage Payment and Collection Act (820 ILCS 115/5), earned, unused vacation must be paid out at your final rate of pay by the next regularly scheduled payday</strong>, whether you quit, are fired, or are laid off. But leave under the Paid Leave for All Workers Act does <strong>not</strong> have to be paid out if it is tracked separately — the opposite of traditional vacation. This guide works out the calculation, explains the distinction, and shows you what to do if your employer refuses.
        </p>

        <h2>The Law: Earned Vacation Is Final Compensation</h2>
        <p>
          Section 5 of the Illinois Wage Payment and Collection Act (820 ILCS 115/5) says that whenever an employment contract or employer policy provides for paid vacation, and an employee resigns, is discharged, or is laid off without having taken all earned vacation, the employer must pay the monetary equivalent of all unused vacation as final compensation, at the employee's final rate of pay. The law also says an employment agreement cannot provide for forfeiture of earned vacation upon separation — a "you lose it if you quit" clause is unenforceable in Illinois.
        </p>
        <p>
          Three words in that rule do the heavy lifting. "Earned" means the vacation has already accrued — hours you have not yet earned do not count. "Unused" means you did not take the time off. And "final rate of pay" means the payout is calculated at the hourly rate you were earning when you left, even if you accrued the hours when your rate was lower. If you earned 40 hours at $25 an hour and were later raised to $30, the payout is 40 x $30, not 40 x $25.
        </p>

        <h2>The Formula</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Gross Payout = Final Hourly Rate × Unused Earned Vacation Hours</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Salaried: Hourly Rate = Annual Salary ÷ 2,080</p>
        </div>
        <p>
          If you are paid hourly, the formula is one multiplication. If you are salaried, convert your salary to an hourly rate first by dividing by 2,080 — the standard number of working hours in a year (40 hours a week x 52 weeks) — and then multiply by your unused hours.
        </p>

        <h2>Worked Example 1: $30 an Hour, 40 Unused Hours</h2>
        <p>
          You earn $30 an hour and have 40 hours of unused earned vacation when you quit — one full workweek. The gross payout is $30 x 40 = <strong>$1,200 before taxes</strong>. That $1,200 is added to your final compensation and must be paid by your next regularly scheduled payday.
        </p>
        <p>
          The payout is taxable wages, so the amount that lands in your account will be less than $1,200. When a payout is made separately from regular wages, federal withholding can use the flat 22% supplemental-wage method. On $1,200, that is $1,200 x 0.22 = $264.00 in federal withholding. Social Security at 6.2% is $1,200 x 0.062 = $74.40, and Medicare at 1.45% is $1,200 x 0.0145 = $17.40. Total withholding before state tax is $264.00 + $74.40 + $17.40 = $355.80, leaving $1,200 − $355.80 = <strong>$844.20</strong> before Illinois state income tax. Your exact federal income tax depends on your filing status, so use the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>{" "}
          for a figure matched to your situation.
        </p>

        <h2>Worked Example 2: Salaried Worker, 80 Unused Hours</h2>
        <p>
          Suppose you earn $62,400 a year and have 80 hours of unused vacation — two full weeks. First convert the salary to an hourly rate: $62,400 ÷ 2,080 = <strong>$30 an hour</strong>. Then the gross payout is $30 x 80 = <strong>$2,400</strong>.
        </p>
        <p>
          On a $2,400 payout, the same withholding math applies: federal at 22% is $2,400 x 0.22 = $528.00, Social Security at 6.2% is $2,400 x 0.062 = $148.80, and Medicare at 1.45% is $2,400 x 0.0145 = $34.80. That is $528.00 + $148.80 + $34.80 = $711.60 withheld, leaving $2,400 − $711.60 = <strong>$1,688.40</strong> before Illinois state tax. Note that the payout uses your final rate — if you received a raise mid-year, the hours are paid at the new rate, not the rate in effect when they were earned.
        </p>

        <h2>Worked Example 3: A Raise Changes the Payout</h2>
        <p>
          This example shows why the "final rate of pay" rule matters. You earned 60 hours of vacation while making $25 an hour, then were raised to $32 an hour two months before quitting. A payout at the old rate would be 60 x $25 = $1,500. The correct payout under Illinois law is 60 x $32 = <strong>$1,920</strong> — a $420 difference in your favor. If your employer's payout letter uses your old rate, that is a shortfall you can challenge.
        </p>

        <BlogToolCTA
          toolName="Illinois PTO Payout Calculator"
          toolPath="/tools/pto-payout-calculator-illinois"
          blurb="Enter your final hourly rate and unused vacation hours to get your Illinois gross payout and an estimated net after federal withholding and FICA."
        />

        <h2>The Key Distinction: Vacation vs. Paid Leave for All Workers Act Leave</h2>
        <p>
          This is the part of Illinois law that causes the most confusion, and it is the reason this guide exists. Since January 2024, Illinois employers must provide paid leave under the Paid Leave for All Workers Act (PLAWA, 820 ILCS 192): employees earn 1 hour of paid leave for every 40 hours worked, up to 40 hours a year. That leave can be used for any reason. But unlike traditional vacation, <strong>PLAWA leave does not have to be paid out at separation</strong> — as long as the employer tracks it separately from vacation.
        </p>
        <table>
          <thead>
            <tr>
              <th>Type of leave</th>
              <th>Paid out when you quit?</th>
              <th>Why</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Earned, unused vacation</td>
              <td>Yes — at final rate of pay</td>
              <td>820 ILCS 115/5 — final compensation</td>
            </tr>
            <tr>
              <td>PLAWA leave, tracked separately</td>
              <td>No</td>
              <td>820 ILCS 192 — payout not required</td>
            </tr>
            <tr>
              <td>PLAWA leave merged into one PTO bank</td>
              <td>Yes — the whole balance</td>
              <td>Merged leave is treated as vacation</td>
            </tr>
            <tr>
              <td>Sick leave / personal days</td>
              <td>Generally no</td>
              <td>Not vacation, unless policy promises it</td>
            </tr>
          </tbody>
        </table>
        <p>
          The merged-bank row is the trap — in your favor. Many employers combine vacation and PLAWA leave into a single "PTO bank" for simplicity. When they do that, the law treats the combined balance as vacation, and the whole balance must be paid out at separation. So the first thing to check is not how many hours you have, but how your employer labels them: separate vacation and PLAWA buckets, or one combined PTO balance? Your pay stub or HR portal usually shows the breakdown. If it shows a single PTO balance, ask HR in writing whether the PLAWA leave is tracked separately — the answer decides whether those hours are payable.
        </p>
        <p>
          Sick leave follows the same logic as PLAWA leave: it is generally not paid out at separation unless your employer's written policy specifically promises a payout. The same goes for personal days and floating holidays. Only earned vacation carries the statutory payout right.
        </p>

        <h2>Use-It-or-Lose-It: Allowed During Employment, Not at Separation</h2>
        <p>
          Illinois employers may run a use-it-or-lose-it policy while you are employed — vacation that is not used by a deadline can expire — but only if you were given a reasonable opportunity to use the time and fair notice of the deadline. What they may not do is use that policy to forfeit your earned vacation at separation. If you quit with 30 unused hours on the books, those 30 hours must be paid out, even if the employer's policy says unused vacation is forfeited at year-end. The forfeiture rule applies to timing during employment, not to the payout obligation when you leave.
        </p>

        <h2>When the Payout Is Due, and What to Do If It Does Not Arrive</h2>
        <p>
          Your PTO payout is part of your final compensation, so it follows the final-paycheck deadline: at separation if possible, but no later than the next regularly scheduled payday. If your final paycheck arrives without the payout, or the payout is short, put the request in writing — an email to HR or payroll stating your unused hours, your final hourly rate, and the calculation. Attach your most recent pay stub showing the balance.
        </p>
        <p>
          If that does not resolve it, you can file a wage claim with the Illinois Department of Labor. The claim is free, and the Department can order the employer to pay the wages owed. For the general rules on how PTO payouts are calculated in any state, see our guide on{" "}
          <Link href="/blog/how-is-pto-payout-calculated">how PTO payout is calculated</Link>. Only seven states require a vacation payout regardless of employer policy — California, Colorado, Illinois, Massachusetts, Montana, Nebraska, and North Dakota — so if you are moving to a job in another state, check its rule before assuming the same protection applies.
        </p>
        <p>
          This guide is general information about Illinois law, not legal advice. If your employer disputes the number of hours, claims your leave was PLAWA leave rather than vacation, or refuses to pay after a Department of Labor claim, consider speaking with an Illinois employment attorney.
        </p>

        <h2>Frequently asked questions</h2>
        <div className="space-y-6">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="!mt-0">{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>

        <p>
          The short version: in Illinois, earned unused vacation must be paid out at your final rate of pay by the next regularly scheduled payday, whether you quit, are fired, or are laid off. At $30 an hour with 40 unused hours, that is $1,200 gross. But Paid Leave for All Workers Act leave does not have to be paid out if it is tracked separately — unless your employer merged it into one PTO bank, in which case the whole balance is payable. Check how your hours are labeled before you accept a payout figure.
        </p>
        <p>
          To run your own numbers, use the{" "}
          <Link href="/tools/pto-payout-calculator-illinois">Illinois PTO Payout Calculator</Link>, and see{" "}
          <Link href="/blog/how-is-pto-payout-calculated">how PTO payout is calculated</Link>{" "}
          for the general rules that apply in other states.
        </p>
      </BlogArticleLayout>
    </>
  );
}
