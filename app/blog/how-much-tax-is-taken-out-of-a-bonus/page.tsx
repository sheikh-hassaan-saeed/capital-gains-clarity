import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-much-tax-is-taken-out-of-a-bonus")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "How much tax is taken out of a $5,000 bonus?",
    a: "With the flat-rate method, $1,482.50 is withheld from a $5,000 bonus: federal income tax at 22% is $1,100, Social Security at 6.2% is $310, and Medicare at 1.45% is $72.50, leaving $3,517.50 net. That assumes your wages for the year are below the Social Security wage base of $184,500 and that the bonus is paid separately from your regular pay.",
  },
  {
    q: "How much tax is taken out of a $10,000 bonus?",
    a: "With the flat-rate method, $2,965 is withheld from a $10,000 bonus: federal income tax at 22% is $2,200, Social Security at 6.2% is $620, and Medicare at 1.45% is $145, leaving $7,035 net. That assumes your wages for the year are below the Social Security wage base of $184,500 and that the bonus is paid separately from your regular pay.",
  },
  {
    q: "Are bonuses taxed at 22%?",
    a: "For withholding, yes — bonuses are supplemental wages, and employers withhold federal income tax at a flat 22% on supplemental wages up to $1 million in a year, and 37% on supplemental wages above $1 million. That is the withholding rate, not necessarily your final tax rate: when you file your return, the bonus is taxed at your ordinary marginal rate, and any over-withholding comes back as a refund.",
  },
  {
    q: "Is Social Security taken out of a bonus?",
    a: "Yes, at 6.2%, unless your wages for the year have already passed the Social Security wage base of $184,500 in 2026. If your salary alone is already above the wage base, no Social Security is withheld from the bonus at all. Medicare at 1.45% is withheld from the whole bonus with no wage-base cap, plus an additional 0.9% on wages over $200,000 for a single filer.",
  },
  {
    q: "Why is my bonus taxed more than my regular paycheck?",
    a: "Because of the flat 22% withholding rate. Your regular paycheck is withheld using the IRS withholding tables, which spread your income across the tax brackets and the standard deduction, so the effective withholding rate is usually well below 22%. A bonus paid separately is withheld at a flat 22% with no allowance for the standard deduction or the lower brackets, so a bigger slice disappears up front — but the extra is not lost, it is credited against your tax bill when you file, and any excess comes back as a refund.",
  },
  {
    q: "What is the aggregate method for bonus withholding?",
    a: "The aggregate method is the alternative to the flat 22% rate. The employer adds the bonus to your regular pay for that pay period and calculates withholding on the combined amount using the IRS withholding tables and your W-4. It is used when the bonus is combined with a regular paycheck rather than paid separately, and it can withhold more or less than the flat-rate method depending on your pay and W-4.",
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
          A bonus feels like free money until the pay stub arrives and nearly a third of it is gone. That is not a mistake, and it is not a special bonus tax — it is the way supplemental wages are withheld. Bonuses are taxed as ordinary income, but they are withheld at a flat 22% federal rate instead of the graduated rates your regular paycheck uses, and that single difference explains almost the whole surprise.
        </p>
        <p>
          The headline answer: <strong>a bonus is withheld at a flat 22% federal rate</strong> (37% on supplemental wages above $1 million a year), <strong>plus Social Security at 6.2%</strong> up to the 2026 wage base of $184,500 <strong>and Medicare at 1.45%</strong>. On a $5,000 bonus that is $1,482.50 withheld and $3,517.50 net; on a $10,000 bonus it is $2,965 withheld and $7,035 net.
        </p>

        <h2>The Short Answer: Bonuses Are Supplemental Wages</h2>
        <p>
          The IRS treats bonuses as supplemental wages — pay that is separate from your regular wages, in the same category as commissions, overtime pay, severance pay, and payouts of unused vacation. Supplemental wages are withheld differently from regular wages: instead of running the payment through the withholding tables with your W-4 allowances, standard deduction, and graduated brackets, the employer applies a flat percentage. That flat rate is 22% for supplemental wages up to $1 million in a year, and 37% on the portion above $1 million.
        </p>
        <p>
          Social Security and Medicare are withheld on top of the federal income tax, at the same rates as your regular pay: Social Security 6.2% up to the 2026 wage base of $184,500, and Medicare 1.45% on all wages, with an additional 0.9% on wages over $200,000 for a single filer. State income tax, if your state has one, is withheld as well, at your state&apos;s rate for supplemental wages.
        </p>

        <h2>The Withholding Rates at a Glance</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">Bonus withholding, 2026</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Federal income tax: 22% flat (37% above $1M supplemental wages)</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Social Security: 6.2% up to $184,500 wage base</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Medicare: 1.45% (plus 0.9% over $200,000 single)</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Combined withholding before state tax: 29.65%</p>
        </div>
        <p>
          The combined 29.65% figure is 22% + 6.2% + 1.45%. That is the share of a typical bonus that disappears before state tax, which is why a $10,000 bonus nets $7,035 rather than something close to $10,000. One rate to be careful about: a few sources quote Social Security at 6.5% on bonuses. That is wrong — the correct rate is 6.2%, the same as on regular wages, and every worked example below uses 6.2%.
        </p>

        <h2>Worked Example 1: A $5,000 Bonus</h2>
        <p>
          A $5,000 bonus paid separately from regular pay, for a worker whose wages for the year are below the Social Security wage base:
        </p>
        <table>
          <thead>
            <tr>
              <th>Withholding</th>
              <th>Rate</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Federal income tax</td>
              <td>22%</td>
              <td>$1,100.00</td>
            </tr>
            <tr>
              <td>Social Security</td>
              <td>6.2%</td>
              <td>$310.00</td>
            </tr>
            <tr>
              <td>Medicare</td>
              <td>1.45%</td>
              <td>$72.50</td>
            </tr>
            <tr>
              <td>Total withheld</td>
              <td>29.65%</td>
              <td><strong>$1,482.50</strong></td>
            </tr>
            <tr>
              <td>Net bonus</td>
              <td>—</td>
              <td><strong>$3,517.50</strong></td>
            </tr>
          </tbody>
        </table>
        <p>
          The arithmetic: federal tax is $5,000 × 0.22 = $1,100; Social Security is $5,000 × 0.062 = $310; Medicare is $5,000 × 0.0145 = $72.50. Total withholding is $1,100 + $310 + $72.50 = $1,482.50, and the net is $5,000 − $1,482.50 = <strong>$3,517.50</strong>.
        </p>

        <h2>Worked Example 2: A $10,000 Bonus</h2>
        <p>
          The same method on a $10,000 bonus, again assuming wages for the year are below the Social Security wage base:
        </p>
        <table>
          <thead>
            <tr>
              <th>Withholding</th>
              <th>Rate</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Federal income tax</td>
              <td>22%</td>
              <td>$2,200.00</td>
            </tr>
            <tr>
              <td>Social Security</td>
              <td>6.2%</td>
              <td>$620.00</td>
            </tr>
            <tr>
              <td>Medicare</td>
              <td>1.45%</td>
              <td>$145.00</td>
            </tr>
            <tr>
              <td>Total withheld</td>
              <td>29.65%</td>
              <td><strong>$2,965.00</strong></td>
            </tr>
            <tr>
              <td>Net bonus</td>
              <td>—</td>
              <td><strong>$7,035.00</strong></td>
            </tr>
          </tbody>
        </table>
        <p>
          Federal tax is $10,000 × 0.22 = $2,200; Social Security is $10,000 × 0.062 = $620; Medicare is $10,000 × 0.0145 = $145. Total withholding is $2,200 + $620 + $145 = $2,965, and the net is $10,000 − $2,965 = <strong>$7,035</strong>. Because every rate is flat, the pattern scales exactly: a $2,500 bonus has $741.25 withheld and nets $1,758.75, and a $20,000 bonus has $5,930 withheld and nets $14,070.
        </p>

        <BlogToolCTA
          toolName="Bonus Tax Calculator"
          toolPath="/tools/bonus-tax-calculator"
          blurb="Enter your bonus and your filing details to see exactly how much federal tax, Social Security, and Medicare will be withheld — and what you will actually take home."
        />

        <h2>Worked Example 3: A Bonus When You Are Already Above the Wage Base</h2>
        <p>
          Social Security stops at the wage base, and that changes the bonus calculation for high earners. Take a worker whose salary for the year is already $200,000 — above the 2026 Social Security wage base of $184,500 — who receives a $10,000 bonus. No Social Security is withheld from the bonus at all, because the wage base has already been reached. Federal income tax is still $10,000 × 22% = $2,200, and Medicare is still $10,000 × 1.45% = $145, so total withholding is $2,200 + $145 = <strong>$2,345</strong>, and the net is $10,000 − $2,345 = <strong>$7,655</strong> — $620 more than the same bonus for a worker below the wage base, exactly the Social Security that was not withheld.
        </p>
        <p>
          The same worker is also past the $200,000 threshold for the additional Medicare tax, so in practice a further 0.9% would apply to the bonus on top of the 1.45% — the example above shows the base calculation, and the additional Medicare tax is the reason the net can be slightly lower once that threshold is crossed. The point stands either way: whether Social Security comes out of your bonus depends entirely on where your year-to-date wages sit against the $184,500 wage base.
        </p>

        <h2>The Aggregate Method: When the Bonus Is Combined With Regular Pay</h2>
        <p>
          The flat 22% rate applies when the bonus is paid separately from regular wages, or when the employer elects the flat-rate method. The alternative is the aggregate method, used when the bonus is combined with a regular paycheck: the employer adds the bonus to the regular pay for that pay period and calculates withholding on the combined amount using the IRS withholding tables and your W-4. The result can be higher or lower than the flat-rate method, depending on your pay, your filing status, and your W-4 — a worker in the 12% bracket may see less withheld under the aggregate method, while a worker whose combined paycheck pushes into a higher bracket may see more.
        </p>
        <p>
          You cannot usually choose the method — your employer does — but knowing which one was used explains why two bonuses of the same size can net different amounts at different employers, or even at the same employer in different months.
        </p>

        <h2>Withholding Is Not Your Final Tax Bill</h2>
        <p>
          This is the part that turns the surprise into something manageable. The 22% is a withholding rate, not a tax rate. When you file your return, the bonus is added to your other income and taxed at your ordinary marginal rate, with the standard deduction and the lower brackets applied to your total income. If your marginal rate is 12%, the bonus was over-withheld by 10 percentage points, and the excess comes back as a refund — on a $10,000 bonus, that is roughly $1,000 back. If your marginal rate is 22% or higher, the withholding was about right. Either way, the money withheld is credited against your tax bill; it is not lost.
        </p>
        <p>
          The same logic applies to other supplemental wages. Severance pay, for example, is withheld at the same flat 22% federal rate — see our guide on{" "}
          <Link href="/blog/how-is-severance-pay-calculated">how severance pay is calculated</Link>{" "}
          for the worked examples. And if the bonus pushes your total pay into overtime territory in the same period, see our guide on{" "}
          <Link href="/blog/how-to-calculate-overtime-pay">how to calculate overtime pay</Link>{" "}
          for how the extra hours are valued. To check the effect of a bonus on your whole paycheck, use the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>{" "}
          with your filing status and state.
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
          The short version: bonuses are supplemental wages, withheld at a flat 22% federal rate up to $1 million in supplemental wages a year (37% above), plus Social Security at 6.2% up to the $184,500 wage base and Medicare at 1.45%. A $5,000 bonus nets $3,517.50 after $1,482.50 withheld, and a $10,000 bonus nets $7,035 after $2,965 withheld. The withholding is not your final tax — the bonus is taxed at your ordinary marginal rate when you file, and any over-withholding comes back as a refund.
        </p>
        <p>
          To run your own numbers, use the{" "}
          <Link href="/tools/bonus-tax-calculator">Bonus Tax Calculator</Link>{" "}
          for the bonus itself, and the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>{" "}
          to see how it affects your whole paycheck. For the same flat-rate rules applied to a different kind of supplemental pay, see{" "}
          <Link href="/blog/how-is-severance-pay-calculated">how severance pay is calculated</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
