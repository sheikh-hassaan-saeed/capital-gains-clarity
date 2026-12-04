import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "60000-a-year-after-taxes")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Is $60,000 a year $5,000 a month?",
    a: "Yes, before taxes. $60,000 ÷ 12 = $5,000 a month gross. After federal income tax and FICA, a single filer in 2026 with no state income tax takes home $50,390 a year, which is $50,390 ÷ 12 = $4,199.17 a month.",
  },
  {
    q: "How much is $60,000 a year after taxes per month?",
    a: "$4,199.17 a month. $60,000 a year leaves $50,390 after $5,020 of federal income tax and $4,590 of FICA for a single filer in 2026 with no state income tax, and $50,390 ÷ 12 = $4,199.17.",
  },
  {
    q: "How much is $60,000 a year biweekly after taxes?",
    a: "$1,938.08 per biweekly paycheck after tax. $50,390 ÷ 26 = $1,938.08, or about $1,938 rounded to the nearest dollar. The gross biweekly paycheck is $60,000 ÷ 26 = $2,307.69, before tax.",
  },
  {
    q: "What is $60,000 a year hourly?",
    a: "$28.85 an hour gross, and $24.23 an hour after tax. $60,000 ÷ 2,080 hours = $28.85 an hour, and $50,390 ÷ 2,080 = $24.23 an hour after federal income tax and FICA, for a single filer in 2026 with no state income tax.",
  },
  {
    q: "How much tax is taken out of a $60,000 salary?",
    a: "$9,610 in total for a single filer in 2026 with no state income tax: $5,020 of federal income tax plus $4,590 of FICA. That is $9,610 ÷ $60,000 = 16.02% of gross pay. State income tax, if any, comes on top of that.",
  },
  {
    q: "Is $60,000 a year a good salary?",
    a: "It depends on where you live and your household. $60,000 a year is $4,199.17 a month after tax for a single filer in 2026 with no state income tax, which is a solid middle income in most of the US and comfortable in lower-cost areas, though tighter in expensive cities. The next step up, $70,000 a year, takes home $58,075 a year, or $4,839.58 a month.",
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
          $60,000 a year is one of the most common salary figures in the US — a typical mid-career professional salary, and a frequent target for anyone negotiating a raise from $50,000. But the figure on the offer letter is gross pay, and the number that matters for your budget is what lands in your bank account after taxes. This guide works out both, step by step, for a single filer in 2026 with no state income tax, and shows the monthly, biweekly, weekly, and hourly breakdowns along the way.
        </p>
        <p>
          The headline answer: <strong>$60,000 a year is $5,000 a month gross</strong>, and <strong>$50,390 a year take-home</strong> after $5,020 of federal income tax and $4,590 of FICA — $4,199.17 a month, $1,938.08 biweekly, or $24.23 an hour after tax.
        </p>

        <h2>The Short Answer: $60,000 a Year Gross, $50,390 Take-Home</h2>
        <p>
          A $60,000 salary is normally paid over 2,080 working hours: 40 hours a week multiplied by 52 weeks. That makes the gross hourly equivalent $60,000 ÷ 2,080 = <strong>$28.85 an hour</strong>. Gross means before taxes and before any other deductions, such as health insurance premiums or retirement contributions.
        </p>
        <p>
          The take-home figure needs your filing status and state, so this guide works it out for one clearly stated situation — a single filer in 2026 with no state income tax — and shows every step of the arithmetic, so you can see exactly where each dollar goes. If your situation is different, the gross figures in this guide still apply; only the tax lines change.
        </p>

        <h2>The Formula and the Full Breakdown</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Hourly Rate = Annual Salary ÷ 2,080 Hours</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">$28.85 = $60,000 ÷ 2,080</p>
        </div>
        <p>
          The same formula gives you every shorter pay period. Divide the annual figure, or multiply the hourly rate by the hours in the period, and you get the same answer either way.
        </p>
        <table>
          <thead>
            <tr>
              <th>Pay period</th>
              <th>Hours</th>
              <th>Gross pay</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Per hour</td>
              <td>1</td>
              <td>$28.85</td>
            </tr>
            <tr>
              <td>Per day (8 hours)</td>
              <td>8</td>
              <td>$230.77</td>
            </tr>
            <tr>
              <td>Per week</td>
              <td>40</td>
              <td>$1,153.85</td>
            </tr>
            <tr>
              <td>Biweekly (every 2 weeks)</td>
              <td>80</td>
              <td>$2,307.69</td>
            </tr>
            <tr>
              <td>Per month</td>
              <td>173.33 (average)</td>
              <td>$5,000.00</td>
            </tr>
            <tr>
              <td>Per year</td>
              <td>2,080</td>
              <td>$60,000.00</td>
            </tr>
          </tbody>
        </table>
        <p>
          The monthly figure deserves a note, because it trips people up. A month is not exactly four weeks, so you cannot just multiply the weekly pay by four — that would give $4,615.38 and understate your monthly pay. The correct monthly gross is $60,000 ÷ 12 = <strong>$5,000.00</strong>.
        </p>

        <h3>Worked example: two weeks of unpaid time off</h3>
        <p>
          The $60,000 figure assumes you are paid for all 52 weeks. If you take two weeks unpaid, you are paid for 50 weeks instead of 52, and your annual gross drops to $60,000 x 50 ÷ 52 = <strong>$57,692.31</strong>. Paid vacation and paid holidays do not reduce your annual pay, because you are still paid for those hours — only unpaid time off lowers the total.
        </p>

        <h3>Worked example: overtime on top, if you are non-exempt</h3>
        <p>
          Salaried employees who are non-exempt are generally paid time and a half — 1.5 times their regular rate — for hours worked over 40 in a workweek. At a $60,000 salary, the hourly equivalent is $28.85, so the overtime rate is $28.85 x 1.5 = <strong>$43.27 an hour</strong>. If you worked 5 overtime hours every week, those hours pay 5 x $43.27 = <strong>$216.35 extra per week</strong>, and over 52 weeks that is $216.35 x 52 = <strong>$11,250 extra a year</strong>, taking your annual gross from $60,000 to $71,250. Exempt salaried employees generally do not get overtime pay at all — see our guide on{" "}
          <Link href="/blog/do-salaried-employees-get-overtime">do salaried employees get overtime</Link>{" "}
          and{" "}
          <Link href="/blog/exempt-vs-non-exempt-employee">exempt vs non-exempt employees</Link>{" "}
          to check which side of the line a job falls on.
        </p>

        <h2>What $60,000 a Year Is Per Hour</h2>
        <p>
          The hourly equivalent is the easiest way to compare a $60,000 salary against an hourly offer. Gross, it is $60,000 ÷ 2,080 = <strong>$28.85 an hour</strong>, or $230.77 for an 8-hour day. After federal income tax and FICA, for a single filer in 2026 with no state income tax, it is $50,390 ÷ 2,080 = <strong>$24.23 an hour</strong> — so roughly $4.62 of every gross hourly dollar goes to federal tax and FICA. For the comparison that matters most, see our guide on{" "}
          <Link href="/blog/salary-vs-hourly-which-pays-more">salary vs hourly: which pays more</Link>{" "}
          — at 40 hours a week, a $60,000 salary and a $28.85-an-hour wage take home the same amount, and the difference only appears when overtime or benefits enter the picture. It is also close to{" "}
          <Link href="/blog/30-an-hour-is-how-much-a-year-after-taxes">$30 an hour after taxes</Link>, which is $62,400 a year gross.
        </p>

        <BlogToolCTA
          toolName="Salary to Hourly Calculator"
          toolPath="/tools/salary-to-hourly-calculator"
          blurb="Convert between an hourly wage and an annual salary in either direction, with overtime included, and see the weekly, biweekly, and monthly breakdowns for your exact hours."
        />

        <h2>What Comes Out of Your Paycheck: FICA</h2>
        <p>
          Before federal or state income tax is even considered, two payroll taxes come out of almost every paycheck in the US: Social Security and Medicare, together known as FICA. Unlike income tax, these are flat percentages, so they can be calculated exactly for a $60,000 salary.
        </p>
        <p>
          On a monthly gross paycheck of $5,000, Social Security at 6.2% is $5,000 x 0.062 = <strong>$310.00</strong>, and Medicare at 1.45% is $5,000 x 0.0145 = <strong>$72.50</strong>. Together, FICA is $310.00 + $72.50 = <strong>$382.50 a month</strong>, leaving <strong>$4,617.50</strong> before federal and state income tax are deducted. Over the full year, FICA on $60,000 is Social Security $3,720 and Medicare $870, for a total of <strong>$4,590</strong>. Social Security only applies up to the 2026 wage base of $184,500, which is well above a $60,000 salary, so the full 6.2% applies to every paycheck all year.
        </p>
        <p>
          Other deductions can also come out of your pay — health insurance premiums, retirement plan contributions, and similar items — but those depend on your employer&apos;s plans and your own choices, so there is no standard figure for them.
        </p>

        <h2>Worked Example: The Full Take-Home Calculation</h2>
        <p>
          Here is the complete calculation for a single filer in 2026 with no state income tax, worked out step by step from the 2026 federal tax brackets and the 2026 standard deduction of $16,100 for a single filer.
        </p>
        <table>
          <thead>
            <tr>
              <th>Step</th>
              <th>Calculation</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Gross annual pay</td>
              <td>$60,000 salary</td>
              <td>$60,000</td>
            </tr>
            <tr>
              <td>Standard deduction (single, 2026)</td>
              <td>− $16,100</td>
              <td>− $16,100</td>
            </tr>
            <tr>
              <td>Taxable income</td>
              <td>$60,000 − $16,100</td>
              <td>$43,900</td>
            </tr>
            <tr>
              <td>Federal tax at 10%</td>
              <td>10% × $12,400</td>
              <td>$1,240</td>
            </tr>
            <tr>
              <td>Federal tax at 12%</td>
              <td>12% × $31,500</td>
              <td>$3,780</td>
            </tr>
            <tr>
              <td>Total federal income tax</td>
              <td>$1,240 + $3,780</td>
              <td>$5,020</td>
            </tr>
            <tr>
              <td>FICA (Social Security + Medicare)</td>
              <td>$60,000 × 7.65%</td>
              <td>$4,590</td>
            </tr>
            <tr>
              <td>Take-home pay</td>
              <td>$60,000 − $5,020 − $4,590</td>
              <td><strong>$50,390</strong></td>
            </tr>
          </tbody>
        </table>
        <p>
          That $50,390 a year is <strong>$4,199.17 a month</strong> ($50,390 ÷ 12), <strong>$1,938.08 biweekly</strong> ($50,390 ÷ 26), <strong>$969.04 a week</strong> ($50,390 ÷ 52), and <strong>$24.23 an hour</strong> after tax ($50,390 ÷ 2,080). The federal tax uses the 2026 brackets: the 10% bracket covers taxable income up to $12,400, and the 12% bracket covers the next portion up to $50,400 — so $31,500 of this taxable income ($43,900 − $12,400) falls in the 12% bracket. In total, federal income tax takes 8.37% of the $60,000 gross, and federal tax plus FICA together take 16.02%. Your marginal rate is 12% federal plus 7.65% FICA, so the next dollar you earn loses 19.65 cents to those two taxes.
        </p>
        <p>
          This matches our guide on{" "}
          <Link href="/blog/how-much-tax-is-taken-out-of-my-paycheck">how much tax is taken out of my paycheck</Link>, which works the same $60,000 salary out to about $1,938 per biweekly paycheck after tax.
        </p>

        <h2>Why There Is No Single After-Tax Number for $60,000 a Year</h2>
        <p>
          The $50,390 figure above is exact, but only for the situation stated: single filer, 2026, no state income tax, no other deductions. Change any of those and the take-home changes. Your federal income tax depends on your filing status (single, married filing jointly, head of household, and so on), your deductions, and any tax credits you claim. Your state income tax depends on where you live — and some states have no state income tax at all. Two people both earning $60,000 a year can legitimately take home different amounts.
        </p>
        <p>
          That is why this guide shows the full working for one stated situation instead of presenting a single unexplained number. Any article that quotes one exact after-tax number without saying whose filing status and state it assumes is either assuming a specific situation without telling you, or guessing. To get your real take-home pay, run your own numbers through the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>, which accounts for your filing status, state, and pay frequency.
        </p>

        <h2>How to Estimate Your Actual Take-Home Pay</h2>
        <p>
          Start with the gross figures from this guide: $1,153.85 a week, $2,307.69 biweekly, $5,000 a month, or $60,000 a year. Subtract the FICA amounts above, which are fixed percentages, then subtract your federal and state income tax withholding, which the Paycheck Calculator will estimate for your filing status and state. Finally, subtract any other deductions from your pay stub, such as health insurance or retirement contributions.
        </p>
        <p>
          The most useful check is your first real pay stub. Compare its gross pay against the figures here — a full-time biweekly stub should show $2,307.69 gross — and then look at each deduction line by line. If a line does not match what you expected, that is the line to ask your payroll department about, not the gross pay.
        </p>

        <h2>Is $60,000 a Year a Good Salary in 2026?</h2>
        <p>
          Whether $60,000 a year is a good salary depends on where you live, your household size, and what the job offers beyond the salary. $4,199.17 a month after tax is a solid middle income in most of the US — comfortable in lower-cost areas, and workable but tighter in expensive cities, where rent, transport, and everyday costs vary enormously. A job that pays $60,000 with health insurance and paid time off is also worth more in total than the same salary with no benefits. For the comparison that matters most, see our guide on{" "}
          <Link href="/blog/salary-vs-hourly-which-pays-more">salary vs hourly: which pays more</Link>{" "}
          — at 40 hours a week, a $60,000 salary and a $28.85-an-hour wage take home the same amount, and the difference only appears when overtime or benefits enter the picture.
        </p>
        <p>
          The practical way to judge an offer is to work out the take-home pay for your own situation, list your fixed monthly costs, and see what is left. Use the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>{" "}
          for the take-home figure and the{" "}
          <Link href="/tools/salary-to-hourly-calculator">Salary to Hourly Calculator</Link>{" "}
          to compare the salary against an hourly alternative on equal terms.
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
          The short version: $60,000 a year is $5,000 a month, $2,307.69 biweekly, and $1,153.85 a week gross, or $28.85 an hour for a full-time schedule. For a single filer in 2026 with no state income tax, federal tax of $5,020 and FICA of $4,590 leave $50,390 a year take-home — $4,199.17 a month, or $24.23 an hour after tax. Your own take-home depends on your filing status and your state.
        </p>
        <p>
          To get your exact numbers, use the{" "}
          <Link href="/tools/salary-to-hourly-calculator">Salary to Hourly Calculator</Link>{" "}
          to convert between hourly and annual pay, and the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>{" "}
          to work out your take-home pay after tax. If you regularly work extra hours, see{" "}
          <Link href="/blog/how-to-calculate-overtime-pay">how to calculate overtime pay</Link>{" "}
          to work out what those hours are worth. For the next step up, see{" "}
          <Link href="/blog/70000-a-year-after-taxes">$70,000 a year after taxes</Link>, or step back to{" "}
          <Link href="/blog/50000-a-year-after-taxes">$50,000 a year after taxes</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
