import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "when-do-i-get-my-final-paycheck-in-texas")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "When do I get my final paycheck in Texas if I am fired?",
    a: "If you are fired or laid off in Texas, your employer must pay you everything you are owed in full within 6 calendar days of your last day of work, under Texas Labor Code §61.014(a). The 6 days are calendar days, not business days, so weekends count.",
  },
  {
    q: "When do I get my final paycheck in Texas if I quit?",
    a: "If you quit or resign, your employer must pay your final paycheck on the next regularly scheduled payday, under Texas Labor Code §61.014(b). There is no 6-day deadline for voluntary resignations — the deadline is simply your next normal payday.",
  },
  {
    q: "Does Texas have a waiting time penalty for a late final paycheck?",
    a: "No. Unlike California, Texas has no daily waiting-time penalty for a late final paycheck. Your remedy is to file a wage claim with the Texas Workforce Commission, which can order the employer to pay the wages owed, and in some cases can assess a penalty against the employer under the Texas Payday Law.",
  },
  {
    q: "How long do I have to file a wage claim in Texas?",
    a: "You must file a wage claim with the Texas Workforce Commission within 180 days of the date the wages were due. If your final paycheck was due on January 8, 2026, the 180-day deadline to file is July 7, 2026. Do not wait — the deadline is strict.",
  },
  {
    q: "Does my Texas final paycheck have to include unused vacation or PTO?",
    a: "Only if your employer's written policy promises it. Texas law does not require employers to pay out unused vacation or PTO on its own — but if the employer's policy says unused vacation is paid out at separation, that promise is enforceable as wages under the Texas Payday Law, and the payout must be included in your final paycheck.",
  },
  {
    q: "What if my employer says my final paycheck will come with the next payroll run?",
    a: "That is only lawful if you quit and the next payroll run is your next regularly scheduled payday. If you were fired or laid off, the employer cannot wait for the next payroll run — the law gives them 6 calendar days from your last day, even if that falls before the next scheduled payday.",
  },
  {
    q: "Can my employer deduct anything from my final paycheck in Texas?",
    a: "Only deductions authorized by law or by your written agreement, such as tax withholding. An employer cannot deduct for things like a broken uniform, a cash-register shortage, or unreturned equipment unless you agreed in writing — and even then, the deduction cannot take your pay below the minimum wage for the hours worked.",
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
          Your last day at a Texas job is behind you, and now the only question that matters is when the money arrives. Texas answers that question with a clear rule — but the deadline depends entirely on how your job ended. If you were fired or laid off, your employer has 6 calendar days. If you quit, the deadline is your next regular payday. This guide works out both deadlines, shows you how to calculate your exact due date, explains what must be included in the check, and tells you what to do if it does not arrive on time.
        </p>
        <p>
          The short version: <strong>fired or laid off means your final paycheck is due in full within 6 calendar days of your last day</strong> (Texas Labor Code §61.014(a)), and <strong>quitting means it is due on the next regularly scheduled payday</strong> (§61.014(b)). Texas has no daily waiting-time penalty like California, so if the deadline passes, your remedy is a wage claim with the Texas Workforce Commission — and you have 180 days from the due date to file it.
        </p>

        <h2>The Texas Final Paycheck Deadlines</h2>
        <p>
          The Texas Payday Law sets two different deadlines, and which one applies to you turns on a single fact: did you leave voluntarily or not? Everything else — the amount owed, what must be included, and where to complain — follows from that.
        </p>
        <table>
          <thead>
            <tr>
              <th>How the job ended</th>
              <th>Deadline</th>
              <th>Law</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Fired or laid off (involuntary)</td>
              <td>In full within 6 calendar days of the last day worked</td>
              <td>Tex. Lab. Code §61.014(a)</td>
            </tr>
            <tr>
              <td>Quit or resigned (voluntary)</td>
              <td>Next regularly scheduled payday</td>
              <td>Tex. Lab. Code §61.014(b)</td>
            </tr>
          </tbody>
        </table>
        <p>
          Notice the word "calendar" in the 6-day rule. Those are calendar days, not business days — Saturdays and Sundays count. An employer cannot stretch the deadline by arguing that two of the six days fell on a weekend.
        </p>

        <h2>Worked Example 1: Fired on a Friday</h2>
        <p>
          Suppose your last day of work is Friday, January 2, 2026, and you are fired that day. Count forward 6 calendar days from January 2: January 3 is day 1, January 4 is day 2, January 5 is day 3, January 6 is day 4, January 7 is day 5, and January 8 is day 6. Your final paycheck is due in full by <strong>Thursday, January 8, 2026</strong>.
        </p>
        <p>
          It does not matter that January 3 and 4 are a Saturday and Sunday, and it does not matter when your employer's next payroll run is scheduled. If the next payroll run is January 16, that is too late — the law gives the employer 6 days, not until the next pay cycle.
        </p>

        <h2>Worked Example 2: Quitting Before Payday</h2>
        <p>
          Suppose instead that you resign, your last day is Friday, March 6, 2026, and you are paid biweekly on Fridays. Your next regularly scheduled payday after your last day is Friday, March 13, 2026. Your final paycheck is due on <strong>March 13, 2026</strong> — a full week after your last day, and that is lawful, because the quit rule points to the next payday rather than a fixed number of days.
        </p>
        <p>
          Now change one fact: suppose you are paid semimonthly, on the 15th and the last day of the month, and you quit on March 6. Your next regularly scheduled payday is March 15, 2026, so your final paycheck is due March 15. The deadline follows your employer's actual pay schedule, whatever it is — weekly, biweekly, semimonthly, or monthly.
        </p>

        <h2>Worked Example 3: How Much Is in the Final Check?</h2>
        <p>
          The deadline is only half the question; the amount matters just as much. Your final paycheck must include all wages you earned through your last day. Suppose you earn $20 an hour, you worked 32 hours in your final partial week, and you are owed 8 hours of unused vacation that your employer's written policy promises to pay out. The calculation is 32 x $20 = $640 in wages, plus 8 x $20 = $160 in vacation payout, for a total gross final paycheck of <strong>$800</strong>, before tax withholding.
        </p>
        <p>
          Tax withholding still applies to a final paycheck, just as it does to a regular one. Social Security at 6.2% and Medicare at 1.45% come out of the gross, and federal income tax withholding depends on your filing status and the W-4 on file — so do not expect the full $800 to land in your account. To work out your exact take-home, run the gross figure through the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>.
        </p>

        <BlogToolCTA
          toolName="Paycheck Calculator"
          toolPath="/tools/paycheck-calculator"
          blurb="Work out exactly what your final paycheck should be after taxes — enter your gross pay, filing status, and state to see your take-home figure."
        />

        <h2>What Must Be Included in Your Final Paycheck</h2>
        <p>
          A Texas final paycheck must include every wage you have earned and not yet been paid: your regular hours through your last day, any overtime you worked in that final period, earned commissions, and any bonuses that are already due under the employer's plan. What it does not automatically include is unused vacation or PTO — Texas law does not require a payout of unused leave on its own.
        </p>
        <p>
          The vacation exception is important, because it catches people out. If your employer's written policy, employee handbook, or employment agreement says unused vacation is paid out when you leave, that promise becomes enforceable as wages under the Texas Payday Law, and the payout must be in your final paycheck by the same deadline. If there is no such written promise, the employer can lawfully keep the unused time. Before your last day, check the handbook and keep a copy of the relevant page.
        </p>

        <h2>Texas vs. California: No Waiting-Time Penalty</h2>
        <p>
          If you have worked in California, you may expect a daily penalty when a final paycheck is late. Texas has nothing like that. California's waiting-time penalty is one day's wages for each day the check is late, up to 30 days — a rule explained in detail in our guide on{" "}
          <Link href="/blog/california-waiting-time-penalty">California's waiting time penalty</Link>. In Texas, a late final paycheck does not grow by the day. Your remedy is to file a wage claim, and the Texas Workforce Commission can order the employer to pay the wages owed.
        </p>
        <p>
          The contrast matters for timing. In California, every day of delay adds money to the claim, so the employer has a strong incentive to pay quickly. In Texas, the incentive is weaker, which is why knowing the 180-day filing deadline — and acting on it — matters more. For the California deadlines themselves, see our guide on{" "}
          <Link href="/blog/when-do-i-get-my-final-paycheck-in-california">when you get your final paycheck in California</Link>.
        </p>

        <h2>What to Do If Your Final Paycheck Is Late</h2>
        <p>
          First, work out your exact due date using the rules above, and put the request in writing — an email to your former employer's payroll department or HR, stating your last day, how the job ended, and the date the check was due. Keep a copy. Many late final paychecks are payroll errors, and a written request with the statute cited resolves them quickly.
        </p>
        <p>
          If that does not work, file a wage claim with the Texas Workforce Commission (TWC). You have <strong>180 days from the date the wages were due</strong> to file. Using the first worked example above, if your final paycheck was due January 8, 2026, your filing deadline is July 7, 2026 — that is 180 days after January 8. The claim can be filed online through the TWC, and there is no fee. The TWC investigates, and if it finds wages are owed, it can order the employer to pay them.
        </p>
        <p>
          Do not wait until the deadline is near. Gather your evidence now: your last pay stubs, your work schedule for the final period, the employer's written vacation policy if you are claiming a payout, and any emails about your last day or your pay. A claim filed with documents attached moves faster than one filed from memory.
        </p>

        <h2>Can Your Employer Deduct From Your Final Paycheck?</h2>
        <p>
          Only in limited circumstances. Tax withholding is always deducted. Beyond that, an employer may deduct only amounts authorized by law or by your written agreement — for example, a health insurance premium you agreed to, or a court-ordered garnishment. An employer cannot deduct for a broken tool, a cash-register shortage, unreturned equipment, or training costs unless you agreed to that deduction in writing, and even a written agreement cannot take your pay below the minimum wage for the hours you worked. If your final paycheck arrives short because of a deduction you never agreed to, that shortfall is itself an unpaid-wage claim.
        </p>
        <p>
          This guide is general information about Texas law, not legal advice. If your situation involves a disputed deduction, a large amount of unpaid wages, or an employer that refuses to pay after a TWC claim, consider speaking with a Texas employment attorney — many offer a free initial consultation for wage claims.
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
          The short version: if you were fired or laid off in Texas, your final paycheck is due in full within 6 calendar days of your last day; if you quit, it is due on your next regularly scheduled payday. The check must include all wages earned through your last day, plus any unused vacation your employer's written policy promises to pay out. Texas has no daily waiting-time penalty, so if the check is late, file a wage claim with the Texas Workforce Commission within 180 days of the due date.
        </p>
        <p>
          To work out what your final check should be after tax, use the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>. If you also worked overtime in your final weeks, see{" "}
          <Link href="/blog/how-is-overtime-calculated-in-texas">how overtime is calculated in Texas</Link>{" "}
          to check that those hours were paid at the right rate.
        </p>
      </BlogArticleLayout>
    </>
  );
}
