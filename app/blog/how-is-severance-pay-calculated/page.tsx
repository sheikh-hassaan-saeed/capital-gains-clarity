import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-is-severance-pay-calculated")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "How is severance pay calculated?",
    a: "Severance pay is usually calculated as weekly pay x years of service x weeks of severance per year of service, commonly 1 to 2 weeks per year. For example, weekly pay of $1,000 with 5 years of service at 2 weeks per year is $1,000 x 5 x 2 = $10,000. The exact number of weeks per year depends on your employer's policy or your agreement.",
  },
  {
    q: "Is severance pay required by law?",
    a: "No, there is no federal legal requirement for severance pay under the FLSA. Severance comes from company policy, an employment contract, a collective bargaining agreement, or a negotiated agreement when you leave. Some states have their own rules in specific situations, such as mass layoffs, but there is no general federal right to severance.",
  },
  {
    q: "How much tax is taken out of severance pay?",
    a: "Severance is taxed as supplemental wages, and federal withholding is a flat 22% on amounts up to $1,000,000 in a year (37% on amounts over $1,000,000). On a $10,000 severance payment, federal withholding is $10,000 x 22% = $2,200, before state tax and FICA. That withholding is not necessarily your final tax on the payment — your actual tax depends on your total income for the year.",
  },
  {
    q: "Is severance paid as a lump sum or in installments?",
    a: "It can be either, depending on your agreement. A lump sum pays the full amount at once, while installments spread it over your regular pay periods, sometimes until the severance period runs out. Installments can keep benefits such as health coverage running longer, while a lump sum gives you the money immediately. Check what your agreement says before you sign.",
  },
  {
    q: "Can I negotiate my severance package?",
    a: "Often, yes. Severance is frequently negotiable, especially when you are asked to sign a release of claims in return. Common things to ask for include more weeks of pay, extended health coverage, a longer period before benefits end, outplacement help, and a later last day of employment. Get any agreed changes in writing before you sign.",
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
          Severance pay is the money an employer pays when your job ends, and the amount is rarely a round number pulled out of thin air. It usually follows a formula based on your weekly pay and how long you worked there. This guide explains that formula, works through two full examples, covers how severance is taxed, what else is usually included in a package, and what to check — and negotiate — before you sign anything.
        </p>
        <p>
          One important fact first: there is <strong>no federal legal requirement for severance pay under the FLSA</strong>. Severance comes from company policy, an employment contract, a collective bargaining agreement, or a negotiated agreement. If none of those promises severance, your employer is generally not required to pay it — which is exactly why the terms are worth reading carefully when a package is offered.
        </p>

        <h2>The Severance Pay Formula</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Severance Pay = Weekly Pay × Years of Service × Weeks of Severance per Year of Service</p>
        </div>
        <p>
          The most common arrangement is 1 to 2 weeks of pay per year of service, but the exact number varies by employer. Some companies offer a flat number of weeks regardless of tenure, some scale up for longer service, and some add extra weeks for senior roles. Your weekly pay is normally your regular gross weekly pay before taxes — for an hourly worker, that is your hourly rate times your usual weekly hours; for a salaried worker, it is your annual salary divided by 52.
        </p>
        <p>
          Before doing the arithmetic, find the actual terms that apply to you. Check your offer letter, your employment contract, the employee handbook, and any severance policy or plan document. Those documents, not a general rule of thumb, decide how many weeks per year you are owed.
        </p>

        <h2>Worked Examples</h2>
        <h3>Example 1: $1,000 a week, 5 years, 2 weeks per year</h3>
        <p>
          Your weekly pay is $1,000, you worked there for 5 years, and the policy gives 2 weeks of severance per year of service. The calculation is $1,000 x 5 x 2 = <strong>$10,000</strong> in severance pay. That is 10 weeks of pay in total — 5 years times 2 weeks per year.
        </p>
        <h3>Example 2: $1,200 a week, 8 years, 1 week per year</h3>
        <p>
          Your weekly pay is $1,200, you worked there for 8 years, and the policy gives 1 week of severance per year of service. The calculation is $1,200 x 8 x 1 = <strong>$9,600</strong> in severance pay. That is 8 weeks of pay in total. Notice that the second worker earned more per week and worked longer, yet receives slightly less severance than the first worker — the weeks-per-year multiplier is the part of the formula that makes the biggest difference.
        </p>
        <p>
          If your employer offers a flat package instead — say, 4 weeks of pay regardless of tenure — the formula simplifies to weekly pay times 4. The same principle applies: find your weekly pay, find the number of weeks, and multiply.
        </p>

        <BlogToolCTA
          toolName="Paycheck Calculator"
          toolPath="/tools/paycheck-calculator"
          blurb="Work out what a severance payment, or any paycheck, is worth after tax for your filing status and state, so you can plan around the amount that actually lands in your account."
        />

        <h2>What Severance Usually Includes</h2>
        <p>
          Severance pay itself is only one part of a typical package. A complete severance package often includes several other items, and their value can be substantial — sometimes worth as much as the cash payment itself.
        </p>
        <ul>
          <li><strong>Severance pay,</strong> the cash payment calculated by the formula above, paid as a lump sum or in installments.</li>
          <li><strong>Unused PTO payout,</strong> payment for vacation or paid time off you earned but did not use. In some states this payout is required by law; in others it depends on company policy. Use the{" "}
          <Link href="/tools/pto-payout-calculator">PTO Payout Calculator</Link>{" "}
          to work out what your unused days are worth.</li>
          <li><strong>Continued health coverage,</strong> either employer-paid COBRA premiums for a set period or a lump sum to cover them. Health coverage is often the most expensive item in a package after the cash payment itself.</li>
          <li><strong>Outplacement services,</strong> help with your job search, such as career coaching, resume help, or access to a recruiting service, usually for a fixed number of months.</li>
          <li><strong>Other benefits,</strong> which can include extended use of a company laptop or phone, a positive reference, or an agreed end date that gives you more time on the payroll.</li>
        </ul>
        <p>
          When you are comparing a severance offer against what you expected, add up all of these items, not just the cash. A package with a smaller cash payment but six months of paid health coverage may be worth more than a larger cash payment with no coverage at all.
        </p>

        <h2>How Severance Pay Is Taxed</h2>
        <p>
          Severance is taxed as supplemental wages, which means it is withheld at a flat federal rate rather than at the rate from your normal withholding tables. The federal withholding rate is <strong>22% on amounts up to $1,000,000 in a year</strong>, and <strong>37% on amounts over $1,000,000</strong> in a year.
        </p>
        <h3>Worked example: tax withholding on $10,000 of severance</h3>
        <p>
          On the $10,000 severance payment from Example 1, federal withholding is $10,000 x 22% = <strong>$2,200</strong>, before state tax and FICA are taken out. That leaves $7,800 before those further deductions — and that is withholding, not necessarily your final tax. Your actual tax on the severance depends on your total income for the year, so you may owe more or get some of it back when you file your return.
        </p>
        <p>
          Because a severance payment can push your income into a higher bracket for the year, it is worth checking the tax impact before you spend it. Use the{" "}
          <Link href="/tools/bonus-tax-calculator">Bonus Tax Calculator</Link>{" "}
          to estimate the withholding on a supplemental payment, and the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>{" "}
          to see the after-tax figure for your filing status and state.
        </p>

        <h2>When Severance Is Paid: Lump Sum vs Installments</h2>
        <p>
          Severance is usually paid in one of two ways. A <strong>lump sum</strong> pays the full amount at once, typically on or shortly after your last day. That gives you the money immediately, which is useful if you need it to cover expenses while you look for work, but it also means the full amount is taxed in a single year and a single pay period.
        </p>
        <p>
          <strong>Installments</strong> spread the payment over your regular pay periods, sometimes until the severance period runs out. This can keep benefits such as health coverage running longer, since you may remain on the payroll for longer, and it spreads the income — and the tax — across more pay periods. The trade-off is that you are relying on your former employer to keep paying over time, so check what happens to the remaining installments if the company is sold or goes out of business.
        </p>

        <h2>How to Negotiate Your Severance Package</h2>
        <p>
          Severance is often negotiable, particularly when you are asked to sign a release of claims in exchange for the payment. That release is valuable to the employer, and it gives you leverage. Reasonable things to ask for include more weeks of pay, a longer period of paid health coverage, outplacement services, a later last day of employment so you stay on the payroll longer, and a written positive reference or an agreed reference statement.
        </p>
        <p>
          Negotiate with numbers, not feelings. Work out what the package is worth using the formula in this guide, compare it with what the policy or your contract promises, and ask for the specific changes you want in writing. Get any agreed changes written into the severance agreement itself before you sign — a verbal promise from a manager is not part of the agreement.
        </p>

        <h2>What to Check Before You Sign</h2>
        <p>
          A severance agreement is a legal document, and signing it usually means giving up something in return for the payment. Read it fully before you sign, and pay particular attention to the <strong>release of claims</strong>, which usually means you agree not to sue the employer over your employment or its ending; the <strong>non-compete and non-solicitation clauses</strong>, which can restrict where you work next and who you can contact; the <strong>confidentiality clause</strong>, which may limit what you can say about the agreement and your departure; and the <strong>deadline to sign</strong>, which is often 21 or 45 days, with a short revocation period after you sign.
        </p>
        <p>
          If the agreement contains a non-compete, check how long it lasts, what it covers, and whether it is enforceable in your state — several states restrict or ban non-competes for most workers. If anything in the agreement is unclear, or if the amount at stake is large, consider having an employment lawyer review it before you sign. The review usually costs far less than the value of a single clause you might otherwise miss.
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
          Severance pay is usually weekly pay times years of service times weeks of severance per year — $10,000 for a $1,000-a-week worker with 5 years of service at 2 weeks per year, or $9,600 for a $1,200-a-week worker with 8 years at 1 week per year. Federal withholding on severance is a flat 22% up to $1,000,000 in a year, so $2,200 is withheld from a $10,000 payment before state tax and FICA.
        </p>
        <p>
          Before you accept an offer, add up the whole package — cash, unused PTO, health coverage, and outplacement — and check the agreement for a release of claims and any non-compete. Use the{" "}
          <Link href="/tools/pto-payout-calculator">PTO Payout Calculator</Link>{" "}
          to value your unused time off, the{" "}
          <Link href="/tools/bonus-tax-calculator">Bonus Tax Calculator</Link>{" "}
          to estimate withholding on the payment, and the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>{" "}
          to work out what the severance is worth after tax.
        </p>
      </BlogArticleLayout>
    </>
  );
}
