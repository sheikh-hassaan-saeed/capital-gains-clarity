import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "30-an-hour-is-how-much-a-year-after-taxes")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Is $30 an hour $62,400 a year?",
    a: "Yes, before taxes. At $30 an hour working 40 hours a week for 52 weeks, you work 2,080 hours a year, and 2,080 x $30 = $62,400 in gross annual pay. That is your pay before any taxes or deductions are taken out, not your take-home pay.",
  },
  {
    q: "How much is $30 an hour per month after taxes?",
    a: "For a single filer in 2026 with no state income tax, $30 an hour takes home $52,318 a year, which is $52,318 ÷ 12 = $4,360 a month. That figure assumes a full-time 40-hour week worked all 52 weeks. Your own monthly take-home will differ if your filing status or state is different, or if you have other deductions such as health insurance or retirement contributions.",
  },
  {
    q: "How much is $30 an hour biweekly?",
    a: "$2,400 gross per biweekly paycheck. A biweekly pay period covers 80 hours (2 weeks x 40 hours), and 80 x $30 = $2,400, before taxes and deductions.",
  },
  {
    q: "How much is $30 an hour part time?",
    a: "It depends on your hours. At 20 hours a week, $30 an hour is $31,200 a year gross (20 x 52 x $30). At 35 hours a week, it is $54,600 a year gross (35 x 52 x $30). Both figures assume you work all 52 weeks of the year.",
  },
  {
    q: "Does $30 an hour include overtime pay?",
    a: "No. The $62,400 figure assumes a straight 40-hour week at $30 an hour with no overtime. If you work overtime, those extra hours are normally paid at time and a half, $45 an hour, which adds to your annual pay on top of the $62,400.",
  },
  {
    q: "What is $30 an hour after taxes per hour?",
    a: "For a single filer in 2026 with no state income tax, $30 an hour takes home $52,318 a year over 2,080 hours, which is $52,318 ÷ 2,080 = $25.15 an hour after federal income tax and FICA. With a state income tax, or a different filing status, the after-tax hourly figure will be different.",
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
          $30 an hour sounds like a solid wage, but the number that actually matters is what lands in your bank account after taxes. The gross figure is simple to work out, and this guide starts there, then walks through the monthly, weekly, and biweekly breakdowns, part-time variants, overtime on top, and exactly which deductions come out of your paycheck — and which ones nobody can quote you a single number for, because they depend on your filing status and your state.
        </p>
        <p>
          The headline answer: <strong>$30 an hour is $62,400 a year gross</strong> for a full-time, 40-hour week worked all 52 weeks of the year. For a single filer in 2026 with no state income tax, that works out to <strong>$52,318 a year take-home</strong> — $4,360 a month, or $25.15 an hour after federal income tax and FICA.
        </p>

        <h2>The Short Answer: $62,400 a Year Gross, $52,318 Take-Home</h2>
        <p>
          A full-time year is normally counted as 2,080 working hours: 40 hours a week multiplied by 52 weeks. At $30 an hour, that is 2,080 x $30 = <strong>$62,400 a year gross</strong>. Gross means before taxes and before any other deductions, such as health insurance premiums or retirement contributions.
        </p>
        <p>
          The take-home figure needs your filing status and state, so this guide works it out for one clearly stated situation — a single filer in 2026 with no state income tax — and shows every step of the arithmetic, so you can see exactly where each dollar goes. If your situation is different, the gross figures in this guide still apply; only the tax lines change.
        </p>

        <h2>The Formula and the Full Breakdown</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Annual Pay = Hourly Rate × Hours per Week × 52 Weeks</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">$62,400 = $30 × 40 × 52</p>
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
              <td>$30.00</td>
            </tr>
            <tr>
              <td>Per day (8 hours)</td>
              <td>8</td>
              <td>$240.00</td>
            </tr>
            <tr>
              <td>Per week</td>
              <td>40</td>
              <td>$1,200.00</td>
            </tr>
            <tr>
              <td>Biweekly (every 2 weeks)</td>
              <td>80</td>
              <td>$2,400.00</td>
            </tr>
            <tr>
              <td>Per month</td>
              <td>173.33 (average)</td>
              <td>$5,200.00</td>
            </tr>
            <tr>
              <td>Per year</td>
              <td>2,080</td>
              <td>$62,400.00</td>
            </tr>
          </tbody>
        </table>
        <p>
          The monthly figure deserves a note, because it trips people up. A month is not exactly four weeks, so you cannot just multiply the weekly pay by four — that would give $4,800 and understate your monthly pay. The correct monthly gross is $62,400 ÷ 12 = <strong>$5,200.00</strong>.
        </p>

        <h3>Worked example: two weeks of unpaid time off</h3>
        <p>
          The $62,400 figure assumes you are paid for all 52 weeks. If you take two weeks unpaid, you are paid for 2,000 hours instead of 2,080, and your annual gross drops to 2,000 x $30 = <strong>$60,000</strong>. Paid vacation and paid holidays do not reduce your annual pay, because you are still paid for those hours — only unpaid time off lowers the total.
        </p>

        <h2>Part-Time at $30 an Hour</h2>
        <p>
          Not everyone works a 40-hour week, and the annual figure changes in direct proportion to your hours. The formula is the same — hourly rate times hours per week times 52 — just with fewer hours plugged in.
        </p>
        <h3>20 hours a week</h3>
        <p>
          At 20 hours a week, $30 an hour is 20 x 52 x $30 = <strong>$31,200 a year gross</strong>, or $600 a week. That is exactly half of the full-time figure, because 20 hours is half of a 40-hour week.
        </p>
        <h3>35 hours a week</h3>
        <p>
          At 35 hours a week, $30 an hour is 35 x 52 x $30 = <strong>$54,600 a year gross</strong>, or $1,050 a week. This is a common schedule for workers who are just under full-time hours, and it is worth checking whether your employer treats 35 hours as full-time for benefits purposes, since that varies by employer.
        </p>

        <h2>Overtime on Top of $30 an Hour</h2>
        <p>
          The $62,400 figure assumes no overtime at all. Under federal law, non-exempt employees are generally paid time and a half — 1.5 times their regular rate — for hours worked over 40 in a workweek. At $30 an hour, the overtime rate is $30 x 1.5 = <strong>$45 an hour</strong>.
        </p>
        <h3>Worked example: 5 overtime hours a week</h3>
        <p>
          If you work 5 overtime hours every week, those hours pay 5 x $45 = <strong>$225 extra per week</strong>. If you kept that pace up for all 52 weeks, that is $225 x 52 = <strong>$11,700 extra per year</strong>, taking your annual gross from $62,400 to $74,100. In practice most people do not work overtime every single week of the year, so treat $11,700 as the upper end for a steady 5-hours-a-week overtime schedule, not a guaranteed figure.
        </p>
        <p>
          Overtime rules are not identical everywhere — California, for example, also requires daily overtime — so check the rules for your state before assuming every extra hour pays time and a half. See our guide on{" "}
          <Link href="/blog/how-to-calculate-overtime-pay">how to calculate overtime pay</Link>{" "}
          for the full formula and worked examples.
        </p>

        <BlogToolCTA
          toolName="Salary to Hourly Calculator"
          toolPath="/tools/salary-to-hourly-calculator"
          blurb="Convert between an hourly wage and an annual salary in either direction, with overtime included, and see the weekly, biweekly, and monthly breakdowns for your exact hours."
        />

        <h2>What Comes Out of Your Paycheck: FICA</h2>
        <p>
          Before federal or state income tax is even considered, two payroll taxes come out of almost every paycheck in the US: Social Security and Medicare, together known as FICA. Unlike income tax, these are flat percentages, so they can be calculated exactly for a $30-an-hour wage.
        </p>
        <p>
          On a monthly gross paycheck of $5,200, Social Security at 6.2% is $5,200 x 0.062 = <strong>$322.40</strong>, and Medicare at 1.45% is $5,200 x 0.0145 = <strong>$75.40</strong>. Together, FICA is $322.40 + $75.40 = <strong>$397.80 a month</strong>, leaving <strong>$4,802.20</strong> before federal and state income tax are deducted. Over the full year, FICA on $62,400 is Social Security $3,869 and Medicare $905, for a total of <strong>$4,774</strong>.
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
              <td>$30 × 40 × 52</td>
              <td>$62,400</td>
            </tr>
            <tr>
              <td>Standard deduction (single, 2026)</td>
              <td>− $16,100</td>
              <td>− $16,100</td>
            </tr>
            <tr>
              <td>Taxable income</td>
              <td>$62,400 − $16,100</td>
              <td>$46,300</td>
            </tr>
            <tr>
              <td>Federal tax at 10%</td>
              <td>10% × $12,400</td>
              <td>$1,240</td>
            </tr>
            <tr>
              <td>Federal tax at 12%</td>
              <td>12% × $33,900</td>
              <td>$4,068</td>
            </tr>
            <tr>
              <td>Total federal income tax</td>
              <td>$1,240 + $4,068</td>
              <td>$5,308</td>
            </tr>
            <tr>
              <td>FICA (Social Security + Medicare)</td>
              <td>$62,400 × 7.65%</td>
              <td>$4,774</td>
            </tr>
            <tr>
              <td>Take-home pay</td>
              <td>$62,400 − $5,308 − $4,774</td>
              <td><strong>$52,318</strong></td>
            </tr>
          </tbody>
        </table>
        <p>
          That $52,318 a year is <strong>$4,360 a month</strong> ($52,318 ÷ 12), <strong>$2,012 biweekly</strong> ($52,318 ÷ 26), and <strong>$25.15 an hour</strong> after tax ($52,318 ÷ 2,080). The federal tax uses the 2026 brackets: the 10% bracket covers taxable income up to $12,400, and the 12% bracket covers the next portion up to $50,400 — so $33,900 of this taxable income ($46,300 − $12,400) falls in the 12% bracket.
        </p>

        <h2>Why There Is No Single After-Tax Number for $30 an Hour</h2>
        <p>
          The $52,318 figure above is exact, but only for the situation stated: single filer, 2026, no state income tax, no other deductions. Change any of those and the take-home changes. Your federal income tax depends on your filing status (single, married filing jointly, head of household, and so on), your deductions, and any tax credits you claim. Your state income tax depends on where you live — and some states have no state income tax at all. Two people both earning $30 an hour can legitimately take home different amounts.
        </p>
        <p>
          That is why this guide shows the full working for one stated situation instead of presenting a single unexplained number. Any article that quotes one exact after-tax number without saying whose filing status and state it assumes is either assuming a specific situation without telling you, or guessing. To get your real take-home pay, run your own numbers through the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>, which accounts for your filing status, state, and pay frequency.
        </p>

        <h2>How to Estimate Your Actual Take-Home Pay</h2>
        <p>
          Start with the gross figures from this guide: $1,200 a week, $2,400 biweekly, $5,200 a month, or $62,400 a year. Subtract the FICA amounts above, which are fixed percentages, then subtract your federal and state income tax withholding, which the Paycheck Calculator will estimate for your filing status and state. Finally, subtract any other deductions from your pay stub, such as health insurance or retirement contributions.
        </p>
        <p>
          The most useful check is your first real pay stub. Compare its gross pay against the figures here — a full-time biweekly stub should show $2,400 gross — and then look at each deduction line by line. If a line does not match what you expected, that is the line to ask your payroll department about, not the gross pay.
        </p>

        <h2>Is $30 an Hour a Good Wage in 2026?</h2>
        <p>
          Whether $30 an hour is a good wage depends on where you live, your household size, and what the job offers beyond the hourly rate. $62,400 a year gross is a solid income in many parts of the US, but rent, transport, and everyday costs vary enormously between cities and states, and a job that pays $30 an hour with health insurance and paid time off is worth more in total than the same wage with no benefits. For the comparison that matters most, see our guide on{" "}
          <Link href="/blog/salary-vs-hourly-which-pays-more">salary vs hourly: which pays more</Link>{" "}
          — at 40 hours a week, $30 an hour and a $62,400 salary take home the same amount, and the difference only appears when overtime or benefits enter the picture.
        </p>
        <p>
          The practical way to judge an offer is to work out the take-home pay for your own situation, list your fixed monthly costs, and see what is left. Use the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>{" "}
          for the take-home figure and the{" "}
          <Link href="/tools/salary-to-hourly-calculator">Salary to Hourly Calculator</Link>{" "}
          to compare the hourly offer against a salaried alternative on equal terms.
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
          The short version: $30 an hour is $62,400 a year gross, $5,200 a month, $2,400 biweekly, and $1,200 a week for a full-time schedule. For a single filer in 2026 with no state income tax, federal tax of $5,308 and FICA of $4,774 leave $52,318 a year take-home — $4,360 a month, or $25.15 an hour after tax. Your own take-home depends on your filing status and your state.
        </p>
        <p>
          To get your exact numbers, use the{" "}
          <Link href="/tools/salary-to-hourly-calculator">Salary to Hourly Calculator</Link>{" "}
          to convert between hourly and annual pay, and the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>{" "}
          to work out your take-home pay after tax. If you regularly work extra hours, see{" "}
          <Link href="/blog/how-to-calculate-overtime-pay">how to calculate overtime pay</Link>{" "}
          to work out what those hours are worth. For the next step up, see{" "}
          <Link href="/blog/40-an-hour-is-how-much-a-year-after-taxes">$40 an hour after taxes</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
