import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "california-waiting-time-penalty")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "How much is the California waiting time penalty?",
    a: "One day's wages for each day your final paycheck is late, up to a maximum of 30 days. If your daily rate is $200, a 30-day delay means a $6,000 penalty on top of the wages you are already owed. The penalty is calculated at your daily rate of pay at the time of separation.",
  },
  {
    q: "When does the waiting time penalty start?",
    a: "It starts the day after your final paycheck was legally due and unpaid. If you were fired, your check was due immediately on your last day, so the penalty starts the next day. If you quit without notice, your check was due within 72 hours, so the penalty starts on day 4.",
  },
  {
    q: "Is the waiting time penalty automatic if my check is late?",
    a: "No. The penalty applies only when the employer's failure to pay on time was willful — meaning the employer knew the wages were due and chose not to pay, or had no good-faith reason for the delay. An honest mistake that the employer fixes promptly is much harder to penalize than a deliberate refusal to pay.",
  },
  {
    q: "Does the penalty include unused vacation pay?",
    a: "Yes. In California, accrued unused vacation is wages, and it must be included in your final paycheck by the same deadline. If your employer pays your regular wages on time but leaves out your vacation payout, the waiting-time penalty can apply to the unpaid vacation amount.",
  },
  {
    q: "Can I get the waiting time penalty if I quit?",
    a: "Yes, if you quit and your employer misses your deadline. If you gave at least 72 hours' notice, your check was due on your last day; if you quit without notice, it was due within 72 hours. Either way, a late payment after that deadline can trigger the penalty, up to 30 days' wages.",
  },
  {
    q: "How long do I have to claim a waiting time penalty in California?",
    a: "You generally have up to 3 years to bring a claim for unpaid wages and the waiting-time penalty under California law. But do not wait — file a wage claim with the California Labor Commissioner's Office as soon as you can, while pay records and witnesses are still available.",
  },
  {
    q: "Is the waiting time penalty taxed?",
    a: "Yes. The penalty is taxable income, like wages. It is not a reimbursement of an expense, so you should expect it to be reported as income and taxed accordingly. The exact tax treatment depends on your filing status and state, so run the figure through the Paycheck Calculator once you know the amount.",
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
          California has the strongest final-paycheck law in the country, and the waiting-time penalty is the reason employers take it seriously. If your employer pays your final paycheck late — and the delay was willful — you are owed one day's wages for every day the check is late, up to 30 days. For a worker earning $25 an hour, that can be $6,000 on top of the wages already owed. This guide explains when the penalty applies, how to calculate it step by step, and what to do if your employer misses the deadline.
        </p>
        <p>
          The short version: <strong>the penalty is your daily rate of pay multiplied by the number of days your final paycheck was late, capped at 30 days</strong>, under California Labor Code §§201–203. It applies only when the delay was willful, and it covers your full final paycheck — including accrued unused vacation, which California treats as wages.
        </p>

        <h2>First: When Was Your Final Paycheck Due?</h2>
        <p>
          You cannot work out a penalty until you know the deadline your employer missed. California sets three deadlines, depending on how the job ended:
        </p>
        <table>
          <thead>
            <tr>
              <th>How the job ended</th>
              <th>Final paycheck due</th>
              <th>Law</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Fired or laid off</td>
              <td>Immediately, on the last day</td>
              <td>Lab. Code §201</td>
            </tr>
            <tr>
              <td>Quit with 72 hours' notice or more</td>
              <td>On the last day</td>
              <td>Lab. Code §202(a)</td>
            </tr>
            <tr>
              <td>Quit without 72 hours' notice</td>
              <td>Within 72 hours of quitting</td>
              <td>Lab. Code §202(a)</td>
            </tr>
          </tbody>
        </table>
        <p>
          The penalty clock starts the day after the deadline passes. If you were fired on a Monday and the check was due that day, day 1 of the penalty is Tuesday. If you quit without notice on a Monday, your check was due within 72 hours — by Thursday — and day 1 of the penalty is Friday. For the full deadline rules, see our guide on{" "}
          <Link href="/blog/when-do-i-get-my-final-paycheck-in-california">when you get your final paycheck in California</Link>.
        </p>

        <h2>The Formula</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Daily Rate = Hourly Rate × Hours in a Normal Workday</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Penalty = Daily Rate × Days Late (capped at 30)</p>
        </div>
        <p>
          Your daily rate is your hourly rate multiplied by the hours in your normal workday — usually 8. If you are salaried, divide your salary by the number of workdays it covers to get the daily rate. The penalty then runs at that daily rate for each calendar day the payment is late, stopping at 30 days. Calendar days, not business days: weekends count.
        </p>

        <h2>Worked Example 1: $25 an Hour, 30 Days Late</h2>
        <p>
          This is the headline example, and the arithmetic is simple. You earn $25 an hour and work an 8-hour day. Your daily rate is $25 x 8 = <strong>$200 a day</strong>. You are fired, your final paycheck is due immediately, and your employer does not pay you for 30 days. The penalty is $200 x 30 = <strong>$6,000</strong> — on top of the wages you were already owed.
        </p>
        <p>
          Suppose your unpaid final wages were $1,600 (two weeks at $25 an hour for 40 hours a week: 80 x $25 = $2,000 gross, less a week already paid — the exact figure depends on your pay period, but take $1,600 as the unpaid balance). Your total claim would be $1,600 in wages plus $6,000 in penalty, or <strong>$7,600</strong>. The penalty is nearly four times the wages themselves, which is exactly why the law works as a deterrent.
        </p>

        <h2>Worked Example 2: $20 an Hour, 10 Days Late</h2>
        <p>
          Not every case runs to the 30-day cap. Suppose you earn $20 an hour, work 8-hour days, and quit without giving notice. Your daily rate is $20 x 8 = <strong>$160 a day</strong>. Your check was due within 72 hours of quitting, but it arrives 10 days after that deadline. The penalty is $160 x 10 = <strong>$1,600</strong>, again on top of the wages owed.
        </p>
        <p>
          Now suppose the employer had paid after only 3 days. The penalty would be $160 x 3 = $480. The penalty grows by one full day's wages for every day of delay, so even a short delay is worth claiming — a week late at $20 an hour is over $1,000.
        </p>

        <h2>Worked Example 3: Salaried Worker, $30 an Hour Equivalent</h2>
        <p>
          Salaried workers qualify too; the daily rate just takes one extra step. Suppose you earn $62,400 a year, which is $30 an hour on a 2,080-hour year ($62,400 ÷ 2,080 = $30). Your daily rate is $30 x 8 = <strong>$240 a day</strong>. If your final paycheck is 7 days late, the penalty is $240 x 7 = <strong>$1,680</strong>.
        </p>
        <p>
          If your schedule is not a standard 8-hour day, use your actual normal workday. A nurse working 12-hour shifts, for example, has a daily rate of hourly rate x 12 — which makes the penalty larger per day, because a "day's wages" means a full day's pay for that worker, not a generic 8 hours.
        </p>

        <BlogToolCTA
          toolName="California Final Paycheck Calculator"
          toolPath="/tools/california-final-paycheck-calculator"
          blurb="Work out what your California final paycheck should be — including unused vacation — then check the waiting-time penalty on top of it."
        />

        <h2>When the Penalty Applies — and When It Does Not</h2>
        <p>
          The penalty is not automatic. Under Labor Code §203, it applies only when the employer's failure to pay on time was <strong>willful</strong>. In practice, "willful" means the employer knew the wages were due and did not pay, or acted without a good-faith reason. An employer that deliberately withholds a final paycheck to pressure you, or that ignores your written request for weeks, is willful. An employer that made an honest payroll error and fixed it as soon as it was pointed out has a much stronger argument that the delay was not willful.
        </p>
        <p>
          A genuine dispute can also defeat the penalty. If the employer has a good-faith belief that some of the wages are not owed — for example, a real disagreement over whether a bonus had been earned — the Labor Commissioner may find the delay was not willful, even if the employer ultimately loses on the wages themselves. That is why documentation matters: a written demand for payment, sent by email, makes it very hard for an employer to claim later that it did not know the wages were due.
        </p>
        <p>
          Two more points matter. First, the penalty covers your entire final paycheck, including accrued unused vacation — California treats vacation as wages, so leaving the vacation payout out of the check is the same as leaving wages out. Second, the penalty stops at 30 days. A check that is 60 days late still produces a 30-day penalty, not a 60-day one. The wages themselves, of course, are still owed in full no matter how late they are.
        </p>

        <h2>What Counts Toward Your Daily Rate?</h2>
        <p>
          Your daily rate is based on your rate of pay at the time of separation, including the regular rate that applies to your hours. If you regularly earned shift differentials or other additions that are part of your regular rate, they can be part of the daily-rate calculation — the question is what a day's wages meant for you in practice. Overtime premiums are generally not part of the daily rate, since the penalty is measured in days of ordinary pay, not days of overtime pay.
        </p>
        <p>
          If your hours varied, the Labor Commissioner looks at your normal schedule. A part-time worker who normally works 6-hour days has a daily rate of hourly rate x 6, not x 8. Keep your recent pay stubs: they are the simplest proof of both your hourly rate and your normal daily hours.
        </p>

        <h2>How to Claim the Penalty</h2>
        <p>
          Start with a written demand. Email your former employer's payroll department or HR, state your last day, how the job ended, the date your final paycheck was due, and the number of days it is late. Attach your calculation: daily rate x days late. Many employers pay once the penalty is spelled out in writing, because the amount only grows while they wait.
        </p>
        <p>
          If that does not work, file a wage claim with the California Labor Commissioner's Office (the Division of Labor Standards Enforcement). You can claim both the unpaid wages and the waiting-time penalty in the same claim, and you generally have up to 3 years to bring it. The claim is free to file. The Labor Commissioner can order the employer to pay the wages plus the penalty, and can also assess additional amounts if the employer acted in bad faith.
        </p>
        <p>
          Gather your evidence before you file: your last pay stubs, your final schedule, any written notice you gave when quitting, the employer's vacation policy, and every email you sent or received about your final pay. The penalty calculation itself is simple arithmetic — the evidence is what proves the dates and the rate.
        </p>
        <p>
          This guide is general information about California law, not legal advice. If your claim is large, your employer is disputing the wages themselves, or the Labor Commissioner's process stalls, consider speaking with a California employment attorney — many take wage claims on contingency, meaning they are paid from what you recover.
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
          The short version: California's waiting-time penalty is one day's wages for each day your final paycheck is late, up to 30 days, and only when the delay was willful. At $25 an hour on an 8-hour day, that is $200 a day — and a 30-day delay means $6,000 on top of the wages owed. Work out your daily rate, count the days from the day after your check was due, and put the demand in writing before you file a claim.
        </p>
        <p>
          To work out the wages themselves, use the{" "}
          <Link href="/tools/california-final-paycheck-calculator">California Final Paycheck Calculator</Link>, and see{" "}
          <Link href="/blog/when-do-i-get-my-final-paycheck-in-california">when your final paycheck is due in California</Link>{" "}
          for the deadlines. If you work in Texas instead, the rules are very different — see{" "}
          <Link href="/blog/when-do-i-get-my-final-paycheck-in-texas">when you get your final paycheck in Texas</Link>, where there is no daily waiting-time penalty at all.
        </p>
      </BlogArticleLayout>
    </>
  );
}
