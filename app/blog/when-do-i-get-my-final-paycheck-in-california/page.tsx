import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "when-do-i-get-my-final-paycheck-in-california")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "When do I get my final paycheck in California if I am fired?",
    a: "Immediately, on the day you are terminated. Under California Labor Code section 201, an employer must pay all wages owed at the time of discharge. If you are fired or laid off and do not receive your final paycheck that day, the employer is late and the waiting-time penalty may apply.",
  },
  {
    q: "I quit without giving notice. When is my final paycheck due in California?",
    a: "Within 72 hours of your last day. Under Labor Code section 202, an employee who quits without giving at least 72 hours of notice must be paid within 72 hours of quitting. If you gave 72 hours or more of notice, your final paycheck is due on your last day.",
  },
  {
    q: "What is the waiting-time penalty in California?",
    a: "If your employer willfully fails to pay your final paycheck on time, you are owed a penalty of one day's wages for each calendar day the payment is late, up to a maximum of 30 days, under Labor Code section 203. At $25 an hour for an 8-hour day, the daily rate is $200, so 10 days late is a $2,000 penalty and the 30-day maximum is $6,000.",
  },
  {
    q: "Does my final paycheck in California include unused vacation time?",
    a: "Yes. Under Labor Code section 227.3, unused vacation and PTO must be paid out as part of your final paycheck, at your final rate of pay. Vacation is treated as wages in California, so your employer cannot have a use-it-or-lose-it policy that takes away vacation you have already earned.",
  },
  {
    q: "What should I do if my employer is late paying my final paycheck in California?",
    a: "First, ask your employer in writing for the payment and keep a copy of the request. If that does not work, you can file a wage claim with the California Labor Commissioner, also known as the DLSE, which can pursue the unpaid wages and the waiting-time penalty on your behalf. You can also consult an employment lawyer, particularly if the amount is large.",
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
          California has some of the strictest final-paycheck laws in the United States, and they work in your favor: in most cases your employer owes you everything on your last day, not on the next regular payday. This guide covers the exact deadlines, what has to be included in the check, the penalty your employer owes if it is late, and what to do if the money does not arrive.
        </p>
        <p>
          This is a guide, not a calculator. To work out the actual dollar amount of your final paycheck — including unused vacation and any overtime — use the{" "}
          <Link href="/tools/california-final-paycheck-calculator">California Final Paycheck Calculator</Link>.
        </p>

        <h2>The Deadlines at a Glance</h2>
        <p>
          The deadline depends on how your employment ended. California Labor Code sections 201 and 202 set three different deadlines, and the table below covers all of them.
        </p>
        <table>
          <thead>
            <tr>
              <th>How your job ended</th>
              <th>Deadline</th>
              <th>Labor Code</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Fired or laid off</td>
              <td>Immediately, on the day of termination</td>
              <td>201</td>
            </tr>
            <tr>
              <td>Quit with 72+ hours of notice</td>
              <td>On your last day</td>
              <td>202</td>
            </tr>
            <tr>
              <td>Quit without notice (less than 72 hours)</td>
              <td>Within 72 hours of quitting</td>
              <td>202</td>
            </tr>
          </tbody>
        </table>
        <p>
          The key point is that your final paycheck is <strong>not</strong> due on the next regular payday. An employer who tells a fired employee to wait until the next pay cycle is not following California law. The only situation in which the employer gets extra time is when you quit without giving at least 72 hours of notice — and even then the limit is 72 hours, not the next payday.
        </p>

        <h2>Fired or Laid Off: Paid Immediately</h2>
        <p>
          Under Labor Code section 201, if you are discharged — fired or laid off — your employer must pay all wages owed immediately, at the time of termination. That means the check, or direct deposit, should be ready on your last day. If your employer needs time to calculate the amount, that is their problem, not yours: the law does not give them a grace period for a termination.
        </p>
        <p>
          This applies whether the termination was for cause or part of a layoff. A layoff is a discharge for these purposes, so the same immediate deadline applies.
        </p>

        <h2>Quitting: The 72-Hour Rule</h2>
        <p>
          Under Labor Code section 202, the deadline for an employee who quits depends on how much notice they gave. If you gave your employer at least 72 hours of notice before your last day, your final paycheck is due on your last day — the same as if you had been terminated. If you quit with less than 72 hours of notice, or with no notice at all, your employer has 72 hours from the time you quit to pay you.
        </p>
        <p>
          The practical lesson is simple: if you are planning to quit, give at least 72 hours of written notice. It costs you nothing, and it moves your payday up to your last day instead of up to three days later. Keep a copy of the notice and a record of when you gave it, in case the timing is ever disputed.
        </p>

        <BlogToolCTA
          toolName="California Final Paycheck Calculator"
          toolPath="/tools/california-final-paycheck-calculator"
          blurb="Work out the exact amount of your California final paycheck, including unused vacation and PTO payout, overtime, and the waiting-time penalty if your employer paid late."
        />

        <h2>What Must Be Included in Your Final Paycheck</h2>
        <p>
          Your final paycheck is not just your wages for the last few days. Under California law it must include everything you have earned and not yet been paid, including all earned wages, overtime, commissions that are due, and unused vacation or PTO paid out at your final rate of pay under Labor Code section 227.3.
        </p>
        <p>
          The vacation payout surprises many people. In California, vacation time is treated as wages once it is earned, which means your employer cannot have a use-it-or-lose-it policy that takes away vacation you have already earned, and it must be paid out when you leave. If you have 40 hours of unused vacation at $25 an hour, that is $1,000 that belongs in your final paycheck. Sick leave is different: unused sick leave is generally not required to be paid out, unless your employer's policy says otherwise.
        </p>
        <p>
          Also check for any bonuses or commissions that were already earned. If a commission was earned before your last day, it is owed as part of your final pay, even if the employer would normally have paid it later.
        </p>

        <h2>The Waiting-Time Penalty</h2>
        <p>
          California law has teeth. Under Labor Code section 203, if your employer willfully fails to pay your final paycheck on time, you are owed a waiting-time penalty of <strong>one day's wages for each calendar day the payment is late, up to a maximum of 30 days</strong>. Calendar days, not business days — weekends count.
        </p>
        <h3>Worked example: $25 an hour, 10 days late</h3>
        <p>
          At $25 an hour for an 8-hour day, your daily rate is $25 x 8 = <strong>$200 a day</strong>. If your final paycheck is 10 days late, the penalty is $200 x 10 = <strong>$2,000</strong>, on top of the wages themselves. If the delay reached the 30-day maximum, the penalty would be $200 x 30 = <strong>$6,000</strong>.
        </p>
        <p>
          The penalty only applies if the failure to pay was willful. An honest mistake, such as a genuine dispute over the amount owed, may not count as willful — but an employer who simply does not get around to paying, or who deliberately waits until the next pay cycle, is on much weaker ground. The penalty continues to run until the wages are paid, or until the 30-day cap is reached, whichever comes first.
        </p>

        <h2>What to Do If Your Employer Is Late</h2>
        <p>
          Start by asking in writing. Send a short written request — email is fine — stating your last day, the amount you believe you are owed, and the deadline that applies. Keep a copy, and keep any reply. A written request creates a record, and it sometimes produces the payment without any further steps.
        </p>
        <p>
          If the employer still does not pay, file a wage claim with the <strong>California Labor Commissioner</strong>, also known as the <strong>Division of Labor Standards Enforcement (DLSE)</strong>. You can file a wage claim online or in person at a Labor Commissioner's office, and the DLSE can pursue the unpaid wages and the waiting-time penalty on your behalf. You do not need a lawyer to file a wage claim, although consulting an employment lawyer is sensible if the amount is large or the situation is complicated, for example if a non-compete or a severance agreement is involved.
        </p>
        <p>
          Keep your pay stubs, your notice of resignation or termination letter, and any written communication about your final pay. Those documents are the evidence for your claim, and they are much harder to reconstruct months later.
        </p>

        <h2>How a Final Paycheck Differs from a Regular Paycheck</h2>
        <p>
          A final paycheck is not just a regular paycheck with a different date. It covers a partial pay period, so it will usually be smaller than a full paycheck — unless the vacation payout makes it larger. It also includes items that never appear on a regular paycheck, such as the payout of unused vacation, and it may include commissions or bonuses that were earned but not yet paid.
        </p>
        <p>
          Tax withholding works the same way as on a regular paycheck, and the same deductions can apply, but the timing is different: the final paycheck is due on the deadlines in this guide, not on the employer's normal pay schedule. If your employer tries to fold your final pay into the next regular payroll run, that delay can trigger the waiting-time penalty described above.
        </p>
        <p>
          To work out what your final paycheck should actually add up to, use the{" "}
          <Link href="/tools/california-final-paycheck-calculator">California Final Paycheck Calculator</Link>{" "}
          and compare its result with what your employer paid you. If the numbers do not match, the difference — and the deadline that applied — is what your wage claim is about.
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
          In California, a fired or laid-off employee must be paid immediately on termination, an employee who quits with 72 or more hours of notice must be paid on their last day, and an employee who quits without that notice must be paid within 72 hours. Unused vacation is paid out at your final rate, and a willfully late payment carries a penalty of one day's wages per calendar day, up to 30 days — $2,000 for 10 days late at $25 an hour, and $6,000 at the 30-day maximum.
        </p>
        <p>
          Work out the exact amount you are owed with the{" "}
          <Link href="/tools/california-final-paycheck-calculator">California Final Paycheck Calculator</Link>, and if your employer is late, ask in writing first and then file a wage claim with the California Labor Commissioner (DLSE). For the overtime that may be included in your final pay, see{" "}
          <Link href="/blog/how-to-calculate-overtime-pay">how to calculate overtime pay</Link>, and for what unused time off is worth, see our{" "}
          <Link href="/tools/pto-payout-calculator">PTO Payout Calculator</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
