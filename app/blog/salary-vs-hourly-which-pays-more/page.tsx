import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "salary-vs-hourly-which-pays-more")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Is salary or hourly pay better?",
    a: "Neither is automatically better — it depends on your hours. At the same yearly pay and a straight 40-hour week, salary and hourly pay take home exactly the same amount, because both are wages taxed the same way. The difference appears when you work more than 40 hours a week: a nonexempt hourly worker is paid time and a half for the extra hours, while an exempt salaried worker is usually paid the same flat amount no matter how many hours they work.",
  },
  {
    q: "How do I convert a salary to an hourly rate?",
    a: "Divide the annual salary by 2,080, which is the number of hours in a full-time year (40 hours a week × 52 weeks). A $60,000 salary is $60,000 ÷ 2,080 = $28.85 an hour. A $52,000 salary is $52,000 ÷ 2,080 = $25.00 an hour. If the salaried job regularly expects more than 40 hours a week, divide by the hours you will actually work instead, because the effective hourly rate falls as the hours rise.",
  },
  {
    q: "How do I convert an hourly wage to a salary?",
    a: "Multiply the hourly rate by 2,080 for a full-time year. At $25 an hour, that is $25 × 2,080 = $52,000 a year. At $35 an hour, it is $35 × 2,080 = $72,800 a year. That is the gross annual pay before taxes, assuming a 40-hour week worked all 52 weeks with no overtime.",
  },
  {
    q: "Does a salaried employee get overtime pay?",
    a: "It depends on whether the employee is exempt or nonexempt under the FLSA, not on the word salary alone. Exempt salaried employees generally do not get overtime. Nonexempt salaried employees do — their regular rate is usually the weekly salary divided by the hours the salary is meant to cover (normally 40), and overtime is paid at 1.5 times that rate. If you are salaried and regularly work over 40 hours a week, it is worth checking whether you are actually exempt.",
  },
  {
    q: "Do salary and hourly pay get taxed differently?",
    a: "No. Salary and hourly wages are both wages for tax purposes, and the same federal income tax brackets, the same standard deduction, and the same FICA rates (Social Security 6.2% and Medicare 1.45%) apply to both. Two workers with the same yearly gross pay, the same filing status, and the same state take home the same amount — the tax bill does not care how the pay was structured.",
  },
  {
    q: "Are benefits worth more than a higher hourly wage?",
    a: "Often, yes. Health insurance, a 401(k) match, and paid time off can add $10,000 to $18,000 a year in value to a salary offer, which can easily outweigh a small hourly pay gap. A $25-an-hour job with no benefits and a $52,000 salary with full benefits are not equal offers, even though the gross pay is identical — always add up the benefits before you compare the headline numbers.",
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
          A $52,000 salary and a $25-an-hour job sound like two different offers, but at 40 hours a week they are the same pay — $25 times 2,080 hours a year is exactly $52,000. The real question is not which number is bigger on paper, it is what happens when the week runs longer than 40 hours, and what else comes with the offer besides the pay. This guide works through the comparison with real numbers, so you can judge two offers on equal terms instead of guessing.
        </p>
        <p>
          The headline answer: <strong>at 40 hours a week, $25 an hour and a $52,000 salary take home the same $43,962</strong> for a single filer in Texas in 2026 — but at 45 hours a week the hourly worker takes home <strong>$7,834 more</strong>, because the extra hours are paid at time and a half while the salary stays flat.
        </p>

        <h2>The Short Answer: Same Pay at 40 Hours, Different Pay Above 40</h2>
        <p>
          Salary and hourly pay are both wages, and the tax system treats them identically. The same yearly gross pay, the same filing status, and the same state mean the same federal income tax, the same FICA, and the same take-home pay. The gap between salary and hourly is not a tax gap — it is an hours gap. An hourly nonexempt worker is paid 1.5 times their regular rate for hours over 40 in a workweek. An exempt salaried worker is paid the same flat amount whether the week is 40 hours or 55.
        </p>
        <p>
          That is why the comparison has to be done at the hours you will actually work, not at the hours in the job description. A salary that looks equal at 40 hours a week can be worth considerably less per hour at 50 hours a week, and a salary that looks lower can be worth more once health insurance, a 401(k) match, and paid time off are added in.
        </p>

        <h2>The Conversion Formula</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Hourly Rate = Annual Salary ÷ 2,080</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Annual Salary = Hourly Rate × 2,080</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">$60,000 ÷ 2,080 = $28.85 an hour</p>
        </div>
        <p>
          The 2,080 figure is the standard full-time year: 40 hours a week multiplied by 52 weeks. It is the denominator every salary-to-hourly conversion uses, and it is also the number to adjust when the job is not a standard 40-hour week. If a salaried role regularly expects 50 hours a week, the honest denominator is 50 × 52 = 2,600 hours, and a $60,000 salary is really $60,000 ÷ 2,600 = $23.08 an hour — a very different number from $28.85.
        </p>

        <h2>Worked Example 1: $25 an Hour vs a $52,000 Salary at 40 Hours a Week</h2>
        <p>
          Take a single filer in Texas in 2026, with no state income tax. Both offers pay $52,000 gross a year, so the tax calculation is identical for both.
        </p>
        <table>
          <thead>
            <tr>
              <th>Step</th>
              <th>$25 an hour</th>
              <th>$52,000 salary</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Gross annual pay</td>
              <td>$25 × 2,080 = $52,000</td>
              <td>$52,000</td>
            </tr>
            <tr>
              <td>Standard deduction (single, 2026)</td>
              <td>− $16,100</td>
              <td>− $16,100</td>
            </tr>
            <tr>
              <td>Taxable income</td>
              <td>$35,900</td>
              <td>$35,900</td>
            </tr>
            <tr>
              <td>Federal income tax</td>
              <td>$4,060</td>
              <td>$4,060</td>
            </tr>
            <tr>
              <td>FICA (7.65%)</td>
              <td>$3,978</td>
              <td>$3,978</td>
            </tr>
            <tr>
              <td>Take-home pay</td>
              <td><strong>$43,962</strong></td>
              <td><strong>$43,962</strong></td>
            </tr>
          </tbody>
        </table>
        <p>
          The federal tax arithmetic: 10% on the first $12,400 of taxable income is $1,240, and 12% on the remaining $23,500 ($35,900 − $12,400) is $2,820, for a total of $1,240 + $2,820 = <strong>$4,060</strong>. FICA is $52,000 × 7.65% = <strong>$3,978</strong> (Social Security 6.2% is $3,224 and Medicare 1.45% is $754). Take-home is $52,000 − $4,060 − $3,978 = <strong>$43,962 a year</strong>, or about $3,664 a month. Both offers land in exactly the same place, because the tax code does not distinguish between them.
        </p>

        <h2>Worked Example 2: The Same Two Offers at 45 Hours a Week</h2>
        <p>
          Now stretch the week to 45 hours. The salaried worker still earns $52,000 and still takes home $43,962. The hourly worker earns overtime on the 5 extra hours at time and a half: $25 × 1.5 = $37.50 an hour.
        </p>
        <p>
          Weekly hourly pay becomes 40 × $25 = $1,000, plus 5 × $37.50 = $187.50, for a total of <strong>$1,187.50 a week</strong>. Over 52 weeks that is $1,187.50 × 52 = <strong>$61,750 gross a year</strong>. The tax on that higher income, for the same single filer in Texas in 2026: taxable income is $61,750 − $16,100 = $45,650; federal tax is 10% × $12,400 = $1,240 plus 12% × $33,250 = $3,990, for a total of <strong>$5,230</strong>; FICA is $61,750 × 7.65% = <strong>$4,724</strong>. Take-home is $61,750 − $5,230 − $4,724 = <strong>$51,796 a year</strong>.
        </p>
        <p>
          That is <strong>$51,796 − $43,962 = $7,834 more take-home pay</strong> than the salary at the same 45-hour week. The gap grows with every extra hour: at a steady 45-hour week the hourly worker is effectively paid for the extra time, and the salaried worker is not. If the salaried role is exempt, that is the deal — the flat salary is the pay no matter how long the week runs.
        </p>

        <h2>Worked Example 3: Converting Offers in Either Direction</h2>
        <p>
          Most real comparisons are not as tidy as $25 versus $52,000, so here is how to put any two offers on the same footing.
        </p>
        <h3>Salary to hourly: a $60,000 offer</h3>
        <p>
          A $60,000 salary is $60,000 ÷ 2,080 = <strong>$28.85 an hour</strong> at a 40-hour week. If the job actually takes 50 hours a week, divide by 2,600 instead: $60,000 ÷ 2,600 = <strong>$23.08 an hour</strong>. Ask the hiring manager how many hours the role typically takes before you accept the $28.85 figure — the answer changes the comparison completely.
        </p>
        <h3>Hourly to salary: a $35-an-hour offer</h3>
        <p>
          A $35-an-hour offer is $35 × 2,080 = <strong>$72,800 a year gross</strong> at 40 hours a week with no overtime. If that job regularly runs 45 hours a week, add the overtime: 5 hours a week at $52.50 an hour ($35 × 1.5) is $262.50 extra a week, or $13,650 a year, taking the gross to $86,450. That is the number to compare against a salaried offer, not $72,800.
        </p>

        <BlogToolCTA
          toolName="Salary to Hourly Calculator"
          toolPath="/tools/salary-to-hourly-calculator"
          blurb="Convert between an hourly wage and an annual salary in either direction, with overtime included, and see the weekly, biweekly, and monthly breakdowns for your exact hours."
        />

        <h2>Salary Does Not Automatically Mean No Overtime</h2>
        <p>
          A common mistake is assuming that being paid a salary means no overtime, full stop. Under the FLSA, overtime depends on whether the employee is exempt or nonexempt, and exemption depends on three tests: the salary level, the salary basis, and the duties of the job. A salaried worker who fails any of those tests is nonexempt and is owed overtime, with the regular rate usually worked out as the weekly salary divided by the hours the salary is meant to cover — normally 40 — and overtime at 1.5 times that rate.
        </p>
        <p>
          If you are salaried and regularly work over 40 hours a week, check your classification rather than assuming the flat salary is all you are owed. See our guide on{" "}
          <Link href="/blog/how-to-calculate-overtime-pay">how to calculate overtime pay</Link>{" "}
          for the formula and worked examples, including the regular-rate calculation.
        </p>

        <h2>Benefits Can Be Worth $10,000 to $18,000 a Year</h2>
        <p>
          Pay is only part of an offer. Employer-paid health insurance, a 401(k) match, and paid time off can add $10,000 to $18,000 a year in value to a salary offer, and those benefits are often thinner — or absent — in hourly roles. A $52,000 salary with health insurance, a 5% 401(k) match, and three weeks of paid time off is worth materially more than a $25-an-hour job with none of those, even though the gross pay is identical.
        </p>
        <p>
          The honest comparison adds everything up: gross pay at your real hours, plus the cash value of health insurance premiums the employer pays, plus the 401(k) match, plus the value of paid days off. Only then can you say which offer pays more. A small hourly pay advantage can disappear entirely against a strong benefits package, and a salary that looks low can be the better offer once benefits are counted.
        </p>

        <h2>How to Compare Two Offers, Step by Step</h2>
        <p>
          First, convert both offers to the same unit — annual gross pay at the hours you will actually work, using the 2,080-hour year and adding overtime at 1.5 times the rate for the hourly offer. Second, work out the take-home pay for your own filing status and state with the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>, because the same gross pay can take home differently in different states. Third, add the value of the benefits package to each offer. Fourth, check the exempt or nonexempt status of the salaried role, and whether the hourly role guarantees the hours it promises. Fifth, look at the less obvious terms: schedule predictability, paid time off, and how often overtime is actually available rather than just possible.
        </p>
        <p>
          If you already know your hourly rate and want the annual figure, see our guide on{" "}
          <Link href="/blog/25-an-hour-is-how-much-a-year-after-taxes">$25 an hour after taxes</Link>{" "}
          for the same breakdown at that wage, including the FICA figures and the part-time variants.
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
          The short version: at 40 hours a week, $25 an hour and a $52,000 salary are the same offer — both take home $43,962 for a single filer in Texas in 2026. At 45 hours a week, the hourly worker takes home $51,796, which is $7,834 more. Convert any salary by dividing by 2,080, add overtime at 1.5 times the rate for hourly work, and add $10,000 to $18,000 of benefits value to a salaried offer before you decide which one pays more.
        </p>
        <p>
          To run your own numbers, use the{" "}
          <Link href="/tools/salary-to-hourly-calculator">Salary to Hourly Calculator</Link>{" "}
          to convert either offer, and the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>{" "}
          to work out your take-home pay after tax. If overtime is part of the picture, see{" "}
          <Link href="/blog/how-to-calculate-overtime-pay">how to calculate overtime pay</Link>{" "}
          for the full formula.
        </p>
      </BlogArticleLayout>
    </>
  );
}
