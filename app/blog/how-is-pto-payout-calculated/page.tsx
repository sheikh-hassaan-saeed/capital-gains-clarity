import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-is-pto-payout-calculated")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "How is PTO payout calculated?",
    a: "Multiply your unused accrued PTO hours by your hourly rate. If you are salaried, your hourly rate is your annual salary divided by 2,080 (40 hours a week x 52 weeks). For example, 80 unused hours at $25 an hour is 80 x $25 = $2,000 gross, before withholding.",
  },
  {
    q: "How is PTO payout taxed?",
    a: "PTO payout is treated as supplemental wages, so federal income tax is withheld at a flat 22% (IRS Publication 15, 2026), plus Social Security at 6.2% and Medicare at 1.45%, for a combined FICA withholding of 7.65%. The 22% is withholding, not your final tax — your actual tax on the payout depends on your total annual income and filing status, and the difference is settled when you file your return.",
  },
  {
    q: "Which states require employers to pay out unused PTO?",
    a: "Seven states require payout of earned, unused vacation/PTO regardless of employer policy: California, Colorado, Illinois, Massachusetts, Montana, Nebraska, and North Dakota. In most other states, payout depends on the employer's policy — a use-it-or-lose-it policy is generally enforceable if it was communicated to you.",
  },
  {
    q: "Is PTO payout paid at my final rate or the rate when I earned it?",
    a: "In the states that require payout, it is generally paid at your final rate of pay at separation. Illinois, for example, requires earned unused vacation to be paid as final compensation at the employee's final rate. Where payout is voluntary under company policy, the policy itself usually sets the rate — most use the final rate as well.",
  },
  {
    q: "Does unused sick leave get paid out?",
    a: "Usually not. Payout requirements generally cover earned vacation or general PTO, not sick leave. Illinois, for instance, requires payout of earned vacation but not of sick leave or of leave granted under its Paid Leave for All Workers Act. Check your state law and your employer's policy for the exact split.",
  },
  {
    q: "When do I get my PTO payout after leaving a job?",
    a: "It depends on your state. Illinois requires it by the next regularly scheduled payday. California requires all final wages, including accrued vacation, to be paid immediately if you are fired, or within 72 hours if you quit without notice. In states without a specific deadline, your employer's policy and the state's general final-paycheck law control.",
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
          When you leave a job, the unused paid time off sitting in your balance can be worth a meaningful sum — or nothing at all, depending on your state and your employer's policy. The calculation itself is simple: unused hours times your hourly rate. The hard parts are knowing whether your employer has to pay it, and how much of it survives withholding. This guide works through the formula with hourly and salaried examples, the 22% supplemental-wage withholding, and the seven states where payout is required by law.
        </p>
        <p>
          The short answer: <strong>PTO payout is your unused accrued hours times your hourly rate</strong>, taxed as supplemental wages at a flat <strong>22% federal withholding</strong> plus 7.65% FICA. Eighty unused hours at $25 an hour is $2,000 gross — and about $1,407 after the standard withholding.
        </p>

        <h2>The Formula</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">PTO Payout = Unused Accrued Hours × Hourly Rate</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Salaried Hourly Rate = Annual Salary ÷ 2,080</p>
        </div>
        <p>
          Two details in that formula trip people up. First, it is <em>accrued</em> hours that count — time you have actually earned under your employer's accrual schedule, not your total annual allowance. If your employer grants 120 hours a year but you have only accrued 80 by the time you leave, the payout is based on 80. Second, for salaried employees the hourly rate is the annual salary divided by 2,080, the standard full-time year of 40 hours a week for 52 weeks. How your PTO balance accrues in the first place is covered in our glossary entry on{" "}
          <Link href="/glossary/pto-accrual">PTO accrual</Link>.
        </p>

        <h3>Worked example 1: hourly employee</h3>
        <p>
          You earn $25 an hour and leave with 80 hours of unused PTO. Your gross payout is 80 × $25 = <strong>$2,000</strong>. Now the withholding. Federal income tax on supplemental wages is withheld at a flat 22%, so $2,000 × 0.22 = <strong>$440</strong>. Social Security at 6.2% is $2,000 × 0.062 = <strong>$124</strong>, and Medicare at 1.45% is $2,000 × 0.0145 = <strong>$29</strong>, for a combined FICA withholding of $124 + $29 = <strong>$153</strong>. Your payout after withholding is $2,000 − $440 − $153 = <strong>$1,407</strong>. State income tax withholding, if your state has one, comes out on top of that.
        </p>

        <h3>Worked example 2: salaried employee</h3>
        <p>
          You earn $78,000 a year and leave with 40 hours of unused PTO. First, your hourly rate: $78,000 ÷ 2,080 = <strong>$37.50 an hour</strong>. Your gross payout is 40 × $37.50 = <strong>$1,500</strong>. Federal withholding at 22% is $1,500 × 0.22 = <strong>$330</strong>. FICA at 7.65% is $1,500 × 0.0765 = <strong>$114.75</strong>. After withholding, you receive $1,500 − $330 − $114.75 = <strong>$1,055.25</strong>.
        </p>

        <h3>Worked example 3: Illinois — payout at the final rate</h3>
        <p>
          Illinois is one of the states that requires payout, and it also sets the rate: earned, unused vacation must be paid at your final rate of pay. Suppose you earn $30 an hour at the time you quit, with 40 unused hours. Your gross payout is 40 × $30 = <strong>$1,200</strong>, regardless of what your rate was when the hours accrued. Federal withholding at 22% is $264, FICA at 7.65% is $91.80, leaving $1,200 − $264 − $91.80 = <strong>$844.20</strong> after withholding.
        </p>

        <BlogToolCTA
          toolName="PTO Payout Calculator"
          toolPath="/tools/pto-payout-calculator"
          blurb="Enter your unused PTO hours and your hourly rate — or your salary — and see your gross payout and the withholding that comes out of it."
        />

        <h2>How PTO Payout Is Taxed</h2>
        <p>
          A PTO payout is treated as supplemental wages, the same category as a bonus. That means your employer withholds federal income tax at a flat <strong>22%</strong> (IRS Publication 15, 2026), rather than running it through the normal withholding tables. Social Security and Medicare apply at the normal rates — 6.2% and 1.45%, for a combined 7.65% — up to the Social Security wage base of $184,500 in 2026.
        </p>
        <p>
          The 22% is withholding, not your final tax bill. If your actual marginal tax rate is lower than 22%, you will get some of it back when you file your return; if it is higher, you will owe more. Either way, do not judge the payout by the withheld figure alone. And note that a PTO payout is usually paid as a separate check or a separate line on your final paycheck, which is why it is withheld at the flat supplemental rate instead of being folded into your regular pay.
        </p>
        <table>
          <thead>
            <tr>
              <th>Gross payout</th>
              <th>Federal withholding (22%)</th>
              <th>FICA (7.65%)</th>
              <th>After withholding</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>$1,000</td>
              <td>$220.00</td>
              <td>$76.50</td>
              <td>$703.50</td>
            </tr>
            <tr>
              <td>$1,500</td>
              <td>$330.00</td>
              <td>$114.75</td>
              <td>$1,055.25</td>
            </tr>
            <tr>
              <td>$2,000</td>
              <td>$440.00</td>
              <td>$153.00</td>
              <td>$1,407.00</td>
            </tr>
            <tr>
              <td>$3,000</td>
              <td>$660.00</td>
              <td>$229.50</td>
              <td>$2,110.50</td>
            </tr>
          </tbody>
        </table>
        <p>
          These figures are before state income tax withholding, which depends on your state. To work out what a payout means for your actual take-home pay, run your numbers through the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>, which accounts for your filing status and state.
        </p>

        <h2>Which States Require PTO Payout?</h2>
        <p>
          Federal law does not require employers to pay out unused PTO. Whether you get paid depends first on your state, and then on your employer's policy. Only seven states require payout of earned, unused vacation or PTO regardless of what the employer's policy says:
        </p>
        <table>
          <thead>
            <tr>
              <th>State</th>
              <th>What is required</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>California</td>
              <td>Accrued vacation is earned wages and must be paid out at separation; use-it-or-lose-it policies are banned.</td>
            </tr>
            <tr>
              <td>Colorado</td>
              <td>Earned, unused vacation must be paid out at separation.</td>
            </tr>
            <tr>
              <td>Illinois</td>
              <td>Earned, unused vacation is final compensation under the Wage Payment and Collection Act and must be paid by the next regularly scheduled payday.</td>
            </tr>
            <tr>
              <td>Massachusetts</td>
              <td>Earned, unused vacation must be paid out at separation.</td>
            </tr>
            <tr>
              <td>Montana</td>
              <td>Earned, unused vacation must be paid out at separation.</td>
            </tr>
            <tr>
              <td>Nebraska</td>
              <td>Earned, unused vacation must be paid out at separation.</td>
            </tr>
            <tr>
              <td>North Dakota</td>
              <td>Earned, unused vacation must be paid out at separation.</td>
            </tr>
          </tbody>
        </table>
        <p>
          In every other state, payout is governed by the employer's policy. If the policy says unused PTO is paid out, it must be paid; if the policy says it is forfeited, it usually is — provided the policy was communicated to you. That is why the handbook matters: in a non-mandatory state, the written policy is effectively the law for your payout.
        </p>

        <h2>Vacation vs Sick Leave vs Statutory Leave</h2>
        <p>
          Payout rules generally cover earned vacation or general PTO, not sick leave. Most states that require payout do not require sick leave to be paid out, and most employer policies do not pay it out voluntarily either. Illinois draws the distinction sharply: traditional earned vacation must be paid out, but leave granted under the Paid Leave for All Workers Act — one hour of paid leave per 40 hours worked, up to 40 hours a year — does <strong>not</strong> have to be paid out at separation. The same split usually applies to personal days. Before you leave, find out how your balance is split between vacation, sick leave, and statutory leave, because only some of those buckets convert to cash.
        </p>

        <h2>Use-It-or-Lose-It and Forfeiture</h2>
        <p>
          In states that do not require payout, a use-it-or-lose-it policy is generally enforceable — but it has limits. In Illinois, for example, an employer may apply use-it-or-lose-it during employment only if you were given a reasonable opportunity to use the time and proper notice of the policy. You cannot lose earned time at separation in Illinois, no matter what the policy says. In California, use-it-or-lose-it is banned outright: accrued vacation can be capped, but it can never be forfeited. If you are planning to leave, the cheapest move is usually to use the time before you go — a week of paid vacation is worth the same as the payout, and it does not depend on your state's payout law at all.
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
          The short version: PTO payout is your unused accrued hours times your hourly rate — $2,000 gross for 80 hours at $25 an hour — withheld as supplemental wages at a flat 22% federal rate plus 7.65% FICA. Only seven states require payout regardless of policy (California, Colorado, Illinois, Massachusetts, Montana, Nebraska, and North Dakota); everywhere else, your employer's written policy decides. Sick leave and statutory leave usually do not get paid out at all.
        </p>
        <p>
          To work out your own payout, use the{" "}
          <Link href="/tools/pto-payout-calculator">PTO Payout Calculator</Link>{" "}
          with your unused hours and your rate. If you are leaving a job in California, also read our guide on{" "}
          <Link href="/blog/when-do-i-get-my-final-paycheck-in-california">when you get your final paycheck in California</Link>, since your accrued vacation must be included in it.
        </p>
      </BlogArticleLayout>
    </>
  );
}
