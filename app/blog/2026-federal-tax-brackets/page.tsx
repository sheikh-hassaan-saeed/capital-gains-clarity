import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "2026-federal-tax-brackets")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "What are the 2026 federal tax brackets?",
    a: "The 2026 federal tax brackets run from 10% to 37% across seven brackets. For single filers: 10% up to $12,400, 12% up to $50,400, 22% up to $105,700, 24% up to $201,775, 32% up to $256,225, 35% up to $640,600, and 37% above that. For married couples filing jointly: 10% up to $24,800, 12% up to $100,800, 22% up to $211,400, 24% up to $403,550, 32% up to $512,450, 35% up to $768,700, and 37% above that. The figures are from IRS Revenue Procedure 2025-32.",
  },
  {
    q: "What is the standard deduction for 2026?",
    a: "The 2026 standard deduction is $16,100 for single filers, $32,200 for married couples filing jointly, and $24,150 for heads of household. You subtract the standard deduction from your income before the brackets apply, so it is the first slice of your income that is taxed at 0%.",
  },
  {
    q: "What is the difference between marginal and effective tax rate?",
    a: "Your marginal rate is the rate on your last dollar of income — the bracket your top slice of income falls in. Your effective rate is your total tax divided by your total income, and it is always lower than your marginal rate, because the lower brackets tax your earlier dollars at lower rates. For example, a single filer earning $75,000 in 2026 has a 22% marginal rate but an effective rate of 10.2%, because most of their taxable income was taxed at 10% and 12%.",
  },
  {
    q: "If I move into a higher tax bracket, is all my income taxed at that rate?",
    a: "No. Only the income inside each bracket is taxed at that bracket's rate. If you are a single filer with $60,000 of taxable income, the first $12,400 is taxed at 10%, the next slice up to $50,400 at 12%, and only the remaining $9,600 at 22%. Moving into a higher bracket never makes your earlier dollars more expensive, and a raise never leaves you with less after-tax pay.",
  },
  {
    q: "What tax bracket am I in on $75,000?",
    a: "If you are a single filer earning $75,000 in 2026, your taxable income after the $16,100 standard deduction is $58,900, and your marginal bracket is 22%, because $58,900 falls between $50,400 and $105,700. Your total federal tax is $7,670 and your effective rate is $7,670 / $75,000 = 10.2%. Use the Paycheck Calculator to work out the bracket and the withholding for your own salary and filing status.",
  },
  {
    q: "Do tax brackets apply to Social Security and Medicare?",
    a: "No. Social Security and Medicare (FICA) are flat payroll taxes, not bracket taxes: Social Security is 6.2% of pay up to the 2026 wage base of $184,500, and Medicare is 1.45% of all pay. The brackets apply only to federal income tax, which is why your pay stub shows FICA and federal withholding as separate lines.",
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
          &quot;I&apos;m in the 22% bracket&quot; is one of the most misunderstood sentences in personal finance. It sounds like 22% of your whole income goes to federal tax. It does not. The 2026 federal tax brackets run from 10% to 37% across seven brackets, and only the income inside each bracket is taxed at that rate — the dollars below it are taxed at the lower rates. This guide gives you the full 2026 tables, explains the difference between your marginal rate and your effective rate, and works through two complete examples so you can find your own bracket and your own real tax rate.
        </p>
        <p>
          The short answer: <strong>the 2026 federal tax brackets run from 10% to 37%, the single standard deduction is $16,100, and your marginal rate is the rate on your last dollar — not on your whole income</strong>. A single filer earning $75,000 is in the 22% bracket but pays an effective rate of just 10.2%.
        </p>

        <h2>The 2026 Federal Tax Brackets: Single Filers</h2>
        <p>
          The figures below are the 2026 brackets for single filers, from IRS Revenue Procedure 2025-32. They apply to taxable income — your income after the standard deduction (or itemized deductions) has been subtracted — not to your gross salary.
        </p>
        <table>
          <thead>
            <tr>
              <th>Tax rate</th>
              <th>Taxable income from</th>
              <th>Taxable income up to</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>10%</td>
              <td>$0</td>
              <td>$12,400</td>
            </tr>
            <tr>
              <td>12%</td>
              <td>$12,400</td>
              <td>$50,400</td>
            </tr>
            <tr>
              <td>22%</td>
              <td>$50,400</td>
              <td>$105,700</td>
            </tr>
            <tr>
              <td>24%</td>
              <td>$105,700</td>
              <td>$201,775</td>
            </tr>
            <tr>
              <td>32%</td>
              <td>$201,775</td>
              <td>$256,225</td>
            </tr>
            <tr>
              <td>35%</td>
              <td>$256,225</td>
              <td>$640,600</td>
            </tr>
            <tr>
              <td>37%</td>
              <td>$640,600</td>
              <td>No limit</td>
            </tr>
          </tbody>
        </table>

        <h2>The 2026 Federal Tax Brackets: Married Filing Jointly</h2>
        <p>
          Married couples filing jointly get brackets that are twice as wide at the bottom, reflecting the combined income of two people, and a standard deduction of $32,200. The top brackets are not exactly double the single ones, which is why the joint table is worth reading on its own rather than doubling the single figures.
        </p>
        <table>
          <thead>
            <tr>
              <th>Tax rate</th>
              <th>Taxable income from</th>
              <th>Taxable income up to</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>10%</td>
              <td>$0</td>
              <td>$24,800</td>
            </tr>
            <tr>
              <td>12%</td>
              <td>$24,800</td>
              <td>$100,800</td>
            </tr>
            <tr>
              <td>22%</td>
              <td>$100,800</td>
              <td>$211,400</td>
            </tr>
            <tr>
              <td>24%</td>
              <td>$211,400</td>
              <td>$403,550</td>
            </tr>
            <tr>
              <td>32%</td>
              <td>$403,550</td>
              <td>$512,450</td>
            </tr>
            <tr>
              <td>35%</td>
              <td>$512,450</td>
              <td>$768,700</td>
            </tr>
            <tr>
              <td>37%</td>
              <td>$768,700</td>
              <td>No limit</td>
            </tr>
          </tbody>
        </table>

        <h2>The 2026 Standard Deduction</h2>
        <p>
          Before the brackets apply at all, you subtract the standard deduction from your income. For 2026 it is <strong>$16,100 for single filers, $32,200 for married couples filing jointly, and $24,150 for heads of household</strong>. This is the slice of your income taxed at 0% — a single filer earning $60,000 has taxable income of $60,000 − $16,100 = $43,900, and only that $43,900 ever meets a bracket. If your itemized deductions are larger than the standard deduction, you use those instead, but for most people the standard deduction is the right figure.
        </p>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Taxable Income = Gross Income − Standard Deduction</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Tax = Sum of (Income Inside Each Bracket × That Bracket&apos;s Rate)</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Effective Rate = Total Tax ÷ Gross Income</p>
        </div>

        <h2>Marginal Rate vs Effective Rate</h2>
        <p>
          Your <strong>marginal rate</strong> is the rate on your last dollar of income — the bracket your top slice falls in. Your <strong>effective rate</strong> is your total tax divided by your total income, and it is always lower than your marginal rate, because your earlier dollars were taxed at the lower brackets. Confusing the two is the single most common tax mistake: someone in the 22% bracket who believes they pay 22% on everything overstates their tax by roughly double. The two worked examples below show the gap in real numbers.
        </p>

        <h2>Worked Example 1: $75,000 Single Filer</h2>
        <p>
          A single filer earning $75,000 in 2026 first subtracts the $16,100 standard deduction, giving taxable income of $75,000 − $16,100 = <strong>$58,900</strong>. That falls in the 22% bracket, so the marginal rate is 22% — but the tax is built up slice by slice. The first $12,400 is taxed at 10%: 10% × $12,400 = <strong>$1,240</strong>. The next slice, from $12,400 to $50,400, is $38,000 wide and taxed at 12%: 12% × $38,000 = <strong>$4,560</strong>. The remaining $58,900 − $50,400 = $8,500 is taxed at 22%: 22% × $8,500 = <strong>$1,870</strong>. Total federal tax is $1,240 + $4,560 + $1,870 = <strong>$7,670</strong>. The effective rate is $7,670 ÷ $75,000 = <strong>10.2%</strong> — less than half the 22% marginal rate, because $50,400 of the taxable income was taxed at 10% and 12% before the 22% rate ever touched a dollar.
        </p>

        <h2>Worked Example 2: $120,000 Single Filer</h2>
        <p>
          A single filer earning $120,000 in 2026 has taxable income of $120,000 − $16,100 = <strong>$103,900</strong>. This is still in the 22% bracket — the 24% bracket does not start until $105,700 of taxable income — so the marginal rate is 22% again. The tax builds up the same way: 10% × $12,400 = <strong>$1,240</strong>, plus 12% × $38,000 = <strong>$4,560</strong>, plus 22% on the remaining $103,900 − $50,400 = $53,500, which is 22% × $53,500 = <strong>$11,770</strong>. Total federal tax is $1,240 + $4,560 + $11,770 = <strong>$17,570</strong>. The effective rate is $17,570 ÷ $120,000 = <strong>14.6%</strong>. Comparing the two examples shows the progressive system working: the $120,000 earner makes 60% more than the $75,000 earner, pays about 129% more tax, and still keeps an effective rate well below their 22% marginal rate.
        </p>

        <BlogToolCTA
          toolName="Paycheck Calculator"
          toolPath="/tools/paycheck-calculator"
          blurb="Find your bracket and your take-home pay in one place — enter your salary and filing status to see your federal tax, your FICA deductions, and what lands in your bank account each payday."
        />

        <h2>How to Find Your Bracket in 3 Steps</h2>
        <p>
          First, take your gross annual income and subtract your standard deduction — $16,100 single, $32,200 joint, $24,150 head of household — to get your taxable income. Second, find that number in the table above for your filing status: the row it falls in is your marginal bracket. Third, remember that your effective rate is lower — roughly 10–15% for most middle-income single filers — because only your top slice is taxed at the marginal rate. If your income sits close to a bracket boundary, a small raise can push your marginal rate up a step without changing your effective rate much at all, because only the dollars above the boundary are taxed at the new rate.
        </p>

        <h2>What the Brackets Do Not Cover</h2>
        <p>
          The brackets apply only to federal income tax. They do not set your Social Security or Medicare deductions, which are flat payroll taxes — Social Security at 6.2% of pay up to the 2026 wage base of $184,500, and Medicare at 1.45% of all pay — and they do not set your state income tax, which depends on where you live. Nine states take no tax on wage income at all, while the rest have their own rates and brackets. And the brackets do not decide how much is withheld from each paycheck: that is your employer's job, using your W-4 and the IRS withholding tables, as explained in our guide on{" "}
          <Link href="/blog/how-does-federal-tax-withholding-work">how federal tax withholding works</Link>.{" "}
          To see all of these pieces together on a real paycheck, read{" "}
          <Link href="/blog/how-much-tax-is-taken-out-of-my-paycheck">how much tax is taken out of your paycheck</Link>.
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
          The short version: the 2026 federal tax brackets run from 10% to 37%, and only the income inside each bracket is taxed at that rate. The single standard deduction is $16,100. A single filer on $75,000 owes $7,670 in federal tax — a 22% marginal rate but a 10.2% effective rate — and a single filer on $120,000 owes $17,570, a 22% marginal rate with a 14.6% effective rate.
        </p>
        <p>
          To work out your own bracket, your tax, and your take-home pay, use the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>{" "}
          with your salary and filing status. And if you want to understand how your employer turns these brackets into the federal line on your pay stub, see{" "}
          <Link href="/blog/how-does-federal-tax-withholding-work">how federal tax withholding works</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
