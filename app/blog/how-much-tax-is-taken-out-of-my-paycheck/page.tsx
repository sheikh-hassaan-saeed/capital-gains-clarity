import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-much-tax-is-taken-out-of-my-paycheck")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "How much tax is taken out of a $60,000 paycheck?",
    a: "On a $60,000 salary paid biweekly in Texas, a $2,308 gross paycheck loses about $193 in federal income tax, $143 in Social Security, and $33 in Medicare, leaving about $1,938 take-home — roughly 16% in total deductions. That assumes a single filer using the 2026 standard deduction of $16,100 and no state income tax. Your own figure will differ if your filing status, pay frequency, or state is different.",
  },
  {
    q: "What percentage of my paycheck goes to taxes?",
    a: "There is no single percentage, because federal income tax depends on your income, filing status, and deductions. For a single filer earning $60,000 in a state with no income tax, total deductions are about 16% of gross pay. The FICA portion alone is a flat 7.65% (Social Security 6.2% plus Medicare 1.45%) on almost every paycheck, and federal income tax adds a percentage that rises with income.",
  },
  {
    q: "How much is Social Security taken out of each paycheck?",
    a: "Social Security is 6.2% of your gross pay, up to the 2026 wage base of $184,500. On a $2,308 biweekly gross paycheck that is $2,308 x 0.062 = $143.08. Once your year-to-date wages pass $184,500, Social Security withholding stops for the rest of the year, so high earners see a bump in take-home pay late in the year.",
  },
  {
    q: "How much is Medicare taken out of each paycheck?",
    a: "Medicare is a flat 1.45% of your gross pay, with no wage cap. On a $2,308 biweekly gross paycheck that is $2,308 x 0.0145 = $33.46. There is also an additional 0.9% Medicare tax on wages over $200,000 for single filers, which your employer withholds once your wages pass that threshold.",
  },
  {
    q: "Why is so much tax taken out of my first paycheck?",
    a: "A first paycheck often looks heavily taxed because withholding is calculated as if you will earn the same amount all year, and because some deductions — such as a full pay period of health insurance premiums or a retirement contribution — are taken from the first check in full. Compare your gross pay against your salary divided by your number of pay periods first; if the gross is right, check each deduction line against the rates in this guide before assuming something is wrong.",
  },
  {
    q: "Do all states take tax out of your paycheck?",
    a: "No. Nine states take no tax on wage income at all, so a worker there has no state income tax line on their pay stub. Every other state withholds state income tax at its own rates, which is why two people with the same salary and the same federal withholding can take home different amounts. The Paycheck Calculator accounts for your state when it estimates your take-home pay.",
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
          Your salary is $60,000, so your paycheck should be $2,308 — and then it arrives at $1,938, and $370 has gone somewhere. This guide shows exactly where it went, line by line, with every calculation shown, so you can check your own pay stub against the same arithmetic. The headline example is a single filer in Texas paid biweekly, and then a table below works the same calculation out for four other salaries, so you can find the one closest to yours.
        </p>
        <p>
          The short answer: <strong>on a $60,000 salary paid biweekly in Texas, a $2,308 gross paycheck loses about $193 federal tax, $143 Social Security, and $33 Medicare — about $1,938 take-home, or roughly 16% in total deductions</strong>. The exact amount depends on your filing status and your state, which is why no article can give you one universal percentage.
        </p>

        <h2>The Headline Example: $60,000, Single, Texas, Biweekly</h2>
        <p>
          Start with the gross pay. A $60,000 salary paid biweekly means 26 paychecks a year, so each gross paycheck is $60,000 ÷ 26 = <strong>$2,307.69</strong>, rounded to $2,308 on the stub. Texas has no state income tax, so there is no state line to deduct, and the example uses a single filer taking the 2026 standard deduction of $16,100.
        </p>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Gross Pay = Annual Salary ÷ Pay Periods per Year</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Take-Home Pay = Gross Pay − Federal Tax − Social Security − Medicare − State Tax</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">FICA = Gross Pay × 7.65% (Social Security 6.2% + Medicare 1.45%)</p>
        </div>

        <h3>Step 1: Federal income tax — $193.08</h3>
        <p>
          Federal income tax is the only deduction in this list that is not a flat percentage, so it takes the most working out. First, taxable income: $60,000 − $16,100 standard deduction = <strong>$43,900</strong>. Then apply the 2026 federal tax brackets for a single filer. The first $12,400 is taxed at 10%, which is 10% × $12,400 = <strong>$1,240</strong>. The remaining $43,900 − $12,400 = $31,500 falls in the 12% bracket, which is 12% × $31,500 = <strong>$3,780</strong>. Annual federal tax is $1,240 + $3,780 = <strong>$5,020</strong>, and per biweekly paycheck that is $5,020 ÷ 26 = <strong>$193.08</strong>.
        </p>
        <h3>Step 2: Social Security — $143.08</h3>
        <p>
          Social Security is a flat 6.2% of gross pay, up to the 2026 wage base of $184,500. On this paycheck, $2,307.69 × 0.062 = <strong>$143.08</strong>. Because $60,000 is well under the wage base, Social Security comes out of every paycheck all year.
        </p>
        <h3>Step 3: Medicare — $33.46</h3>
        <p>
          Medicare is a flat 1.45% of gross pay with no wage cap. On this paycheck, $2,307.69 × 0.0145 = <strong>$33.46</strong>. Together, Social Security and Medicare — FICA — total $143.08 + $33.46 = <strong>$176.54</strong>, which is 7.65% of gross pay.
        </p>
        <h3>Step 4: Take-home pay — $1,938.07</h3>
        <p>
          Subtract everything: $2,307.69 − $193.08 − $143.08 − $33.46 = <strong>$1,938.07</strong>, or about $1,938 per paycheck. Total deductions are $369.62, which is $369.62 ÷ $2,307.69 = about 16% of gross pay. Over the year, that is $1,938.07 × 26 = about $50,390 in take-home pay from a $60,000 salary.
        </p>
        <table>
          <thead>
            <tr>
              <th>Deduction</th>
              <th>Rate / basis</th>
              <th>Per biweekly paycheck</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Gross pay</td>
              <td>$60,000 ÷ 26</td>
              <td>$2,307.69</td>
            </tr>
            <tr>
              <td>Federal income tax</td>
              <td>2026 brackets, single, $16,100 standard deduction</td>
              <td>−$193.08</td>
            </tr>
            <tr>
              <td>Social Security</td>
              <td>6.2% up to $184,500</td>
              <td>−$143.08</td>
            </tr>
            <tr>
              <td>Medicare</td>
              <td>1.45%, no cap</td>
              <td>−$33.46</td>
            </tr>
            <tr>
              <td>State income tax (Texas)</td>
              <td>None</td>
              <td>$0.00</td>
            </tr>
            <tr>
              <td><strong>Take-home pay</strong></td>
              <td><strong>About 84% of gross</strong></td>
              <td><strong>$1,938.07</strong></td>
            </tr>
          </tbody>
        </table>

        <h2>What Comes Out at Other Salaries</h2>
        <p>
          The same arithmetic works at any salary — only the federal tax step changes, because the brackets are progressive. The table below repeats the calculation for four other salaries, all single filers in Texas paid biweekly, with federal tax worked out from the 2026 brackets and the $16,100 standard deduction. Each figure was computed from the brackets, not copied from another site, and the method is the same as the $60,000 example above: taxable income is salary minus $16,100, the first $12,400 of it is taxed at 10%, the next slice up to $50,400 at 12%, and anything above that at 22%.
        </p>
        <table>
          <thead>
            <tr>
              <th>Salary</th>
              <th>Gross / paycheck</th>
              <th>Federal tax</th>
              <th>Social Security</th>
              <th>Medicare</th>
              <th>Take-home / paycheck</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>$40,000</td>
              <td>$1,538.46</td>
              <td>$100.77</td>
              <td>$95.38</td>
              <td>$22.31</td>
              <td>$1,320.00</td>
            </tr>
            <tr>
              <td>$50,000</td>
              <td>$1,923.08</td>
              <td>$146.92</td>
              <td>$119.23</td>
              <td>$27.88</td>
              <td>$1,629.05</td>
            </tr>
            <tr>
              <td>$60,000</td>
              <td>$2,307.69</td>
              <td>$193.08</td>
              <td>$143.08</td>
              <td>$33.46</td>
              <td>$1,938.07</td>
            </tr>
            <tr>
              <td>$80,000</td>
              <td>$3,076.92</td>
              <td>$337.31</td>
              <td>$190.77</td>
              <td>$44.62</td>
              <td>$2,504.22</td>
            </tr>
            <tr>
              <td>$100,000</td>
              <td>$3,846.15</td>
              <td>$506.54</td>
              <td>$238.46</td>
              <td>$55.77</td>
              <td>$3,045.38</td>
            </tr>
          </tbody>
        </table>
        <p>
          Notice how the federal tax column grows faster than the salary column: going from $40,000 to $100,000 is a 2.5× salary increase, but federal tax per paycheck goes from $100.77 to $506.54, a 5× increase. That is the progressive brackets at work — more of your income falls into the 12% and then the 22% bracket as your salary rises. Social Security and Medicare, by contrast, grow in exact proportion to pay, because they are flat percentages. To check one row yourself: at $80,000, taxable income is $80,000 − $16,100 = $63,900; tax is $1,240 + 12% × $38,000 = $4,560 + 22% × $13,500 = $2,970, for $8,770 a year, or $8,770 ÷ 26 = $337.31 per paycheck.
        </p>

        <BlogToolCTA
          toolName="Paycheck Calculator"
          toolPath="/tools/paycheck-calculator"
          blurb="Enter your salary, filing status, state, and pay frequency to see exactly how much tax is taken out of your paycheck — federal, Social Security, Medicare, and state — and your take-home pay."
        />

        <h2>Why There Is No Single Percentage for Everyone</h2>
        <p>
          Three things change the answer, and they are the reason two people earning the same salary can take home different amounts. First, filing status: a married couple filing jointly gets a $32,200 standard deduction in 2026 and wider brackets, so their federal withholding is lower than a single filer's on the same pay. Second, state: nine states take no tax on wage income, while the rest withhold state income tax at their own rates, so your state alone can move your take-home by hundreds of dollars a month. Third, your W-4: extra withholding, additional income, or dependents all change what your employer withholds. See our guide on{" "}
          <Link href="/blog/how-does-federal-tax-withholding-work">how federal tax withholding works</Link>{" "}
          for how your employer decides the federal figure in the first place.
        </p>

        <h2>The Other Lines on Your Pay Stub</h2>
        <p>
          Taxes are usually the biggest deductions, but they are rarely the only ones. Health insurance premiums, dental and vision coverage, retirement plan contributions such as a 401(k), and flexible spending account contributions can all come out before or after tax, and they depend entirely on your employer's plans and your own elections — there is no standard figure for them. One useful distinction: pre-tax deductions such as a traditional 401(k) contribution lower your taxable income, so they reduce your federal withholding as well as your take-home pay; post-tax deductions do not. If your take-home is lower than the table above suggests, these lines are the first place to look, not the tax lines.
        </p>

        <h2>How to Check Your Own Pay Stub</h2>
        <p>
          Take your gross pay and divide your salary by your number of pay periods — 26 for biweekly, 24 for semimonthly, 12 for monthly, 52 for weekly. If the gross matches, the salary side is right. Then check Social Security: it should be exactly 6.2% of gross, and Medicare exactly 1.45% — if either is off, that is a payroll error worth raising. Federal withholding is the line you cannot check with a flat percentage, because it depends on your W-4 and the bracket arithmetic; run your salary, filing status, and state through the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>{" "}
          and compare its federal figure with your stub. A small difference of a few dollars is normal rounding in the IRS tables; a large one means your W-4 may not reflect your situation.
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
          The short version: on a $60,000 salary paid biweekly in Texas, a $2,308 gross paycheck loses about $193 in federal tax, $143 in Social Security, and $33 in Medicare, leaving about $1,938 take-home — roughly 16% in total deductions. FICA is a flat 7.65% you can check exactly; federal tax is progressive, so it rises faster than your salary; and your state and filing status decide the rest.
        </p>
        <p>
          To get your exact numbers for your salary, filing status, state, and pay frequency, use the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>.{" "}
          And if you want to understand how your employer arrives at the federal figure in the first place, see{" "}
          <Link href="/blog/how-does-federal-tax-withholding-work">how federal tax withholding works</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
