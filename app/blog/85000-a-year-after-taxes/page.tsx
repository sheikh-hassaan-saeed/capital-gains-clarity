import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "85000-a-year-after-taxes")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Is $85,000 a year $7,083 a month?",
    a: "Yes, before taxes. $85,000 ÷ 12 = $7,083.33 a month gross. That is your pay before federal income tax, FICA, and any other deductions are taken out, not your take-home pay.",
  },
  {
    q: "How much is $85,000 a year after taxes per month?",
    a: "For a single filer in 2026 with no state income tax, $85,000 a year takes home $68,627.50 a year, which is $68,627.50 ÷ 12 = $5,718.96 a month. Your own monthly take-home will differ if your filing status or state is different, or if you have other deductions such as health insurance or retirement contributions.",
  },
  {
    q: "How much is $85,000 a year biweekly?",
    a: "$3,269.23 gross per biweekly paycheck. There are 26 biweekly pay periods in a year, and $85,000 ÷ 26 = $3,269.23, before taxes and deductions. After federal income tax and FICA, the biweekly take-home for a single filer in 2026 with no state income tax is $68,627.50 ÷ 26 = $2,639.52.",
  },
  {
    q: "What is $85,000 a year per hour?",
    a: "For a full-time schedule of 40 hours a week for 52 weeks, that is 2,080 hours a year, and $85,000 ÷ 2,080 = $40.87 an hour gross. After federal income tax and FICA, a single filer in 2026 with no state income tax takes home $68,627.50 ÷ 2,080 = $32.99 an hour.",
  },
  {
    q: "How much tax is taken out of $85,000 a year?",
    a: "For a single filer in 2026 with no state income tax, federal income tax is $9,870 and FICA is $6,502.50, for a total of $9,870 + $6,502.50 = $16,372.50 taken out of $85,000. That is an effective rate of $16,372.50 ÷ $85,000 = 19.26% of gross pay, before any state income tax or other deductions.",
  },
  {
    q: "Is $85,000 a year a good salary?",
    a: "In most of the US, yes — $85,000 a year is a solid middle-to-upper-middle income, well above the national median, and it takes home $68,628 a year, or $5,718.96 a month, for a single filer in 2026 with no state income tax. Whether it feels comfortable depends mostly on where you live: housing costs in a high-cost city can absorb far more of that $5,718.96 a month than the same pay in a lower-cost area. The practical test is to list your fixed monthly costs against the take-home figure and see what is left.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.description,
    "datePublished": "2026-12-04",
    "dateModified": "2026-12-04",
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
          An $85,000 salary sounds like a strong number, but the figure that decides what you can actually afford is what lands in your bank account after taxes. The gross figure is simple to work out, and this guide starts there, then walks through the monthly, weekly, and biweekly breakdowns, worked examples, and exactly which deductions come out of your paycheck — and which ones nobody can quote you a single number for, because they depend on your filing status and your state.
        </p>
        <p>
          The headline answer: <strong>$85,000 a year is $7,083.33 a month gross</strong>. For a single filer in 2026 with no state income tax, that works out to <strong>$68,628 a year take-home</strong> — $5,718.96 a month, or $32.99 an hour after federal income tax and FICA.
        </p>

        <h2>The Short Answer: $85,000 a Year Gross, $68,628 Take-Home</h2>
        <p>
          A full-time year is normally counted as 2,080 working hours: 40 hours a week multiplied by 52 weeks. At $85,000 a year, that is $85,000 ÷ 2,080 = <strong>$40.87 an hour gross</strong>. Gross means before taxes and before any other deductions, such as health insurance premiums or retirement contributions.
        </p>
        <p>
          The take-home figure needs your filing status and state, so this guide works it out for one clearly stated situation — a single filer in 2026 with no state income tax — and shows every step of the arithmetic, so you can see exactly where each dollar goes. If your situation is different, the gross figures in this guide still apply; only the tax lines change.
        </p>

        <h2>The Formula and the Full Breakdown</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Hourly Rate = Annual Salary ÷ 2,080 Hours</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">$40.87 = $85,000 ÷ 2,080</p>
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
              <td>$40.87</td>
            </tr>
            <tr>
              <td>Per day (8 hours)</td>
              <td>8</td>
              <td>$326.92</td>
            </tr>
            <tr>
              <td>Per week</td>
              <td>40</td>
              <td>$1,634.62</td>
            </tr>
            <tr>
              <td>Biweekly (every 2 weeks)</td>
              <td>80</td>
              <td>$3,269.23</td>
            </tr>
            <tr>
              <td>Per month</td>
              <td>173.33 (average)</td>
              <td>$7,083.33</td>
            </tr>
            <tr>
              <td>Per year</td>
              <td>2,080</td>
              <td>$85,000.00</td>
            </tr>
          </tbody>
        </table>
        <p>
          The monthly figure deserves a note, because it trips people up. A month is not exactly four weeks, so you cannot just multiply the weekly pay by four — that would give $6,538.48 and understate your monthly pay. The correct monthly gross is $85,000 ÷ 12 = <strong>$7,083.33</strong>.
        </p>

        <h3>Worked example: two weeks of unpaid time off</h3>
        <p>
          The $85,000 figure assumes you are paid for all 52 weeks. If you take two weeks unpaid, you are paid for 50 weeks instead of 52, and your annual gross drops to $85,000 × 50 ÷ 52 = <strong>$81,730.77</strong>. Paid vacation and paid holidays do not reduce your annual pay, because you are still paid for those weeks — only unpaid time off lowers the total.
        </p>

        <h3>Worked example: a $5,000 raise to $90,000</h3>
        <p>
          A raise is worth less than its headline amount, because the extra pay is taxed at your marginal rate. At $85,000, your marginal federal bracket is 22%, so a $5,000 raise adds $5,000 × 22% = <strong>$1,100</strong> of federal income tax and $5,000 × 7.65% = <strong>$382.50</strong> of FICA. Your take-home rises by $5,000 − $1,100 − $382.50 = <strong>$3,517.50 a year</strong>, taking you from $68,627.50 to $72,145. See our guide on{" "}
          <Link href="/blog/90000-a-year-after-taxes">$90,000 a year after taxes</Link>{" "}
          for the full breakdown at that salary.
        </p>

        <BlogToolCTA
          toolName="Salary to Hourly Calculator"
          toolPath="/tools/salary-to-hourly-calculator"
          blurb="Convert between an annual salary and an hourly wage in either direction, with overtime included, and see the weekly, biweekly, and monthly breakdowns for your exact hours."
        />

        <h2>What Comes Out of Your Paycheck: FICA</h2>
        <p>
          Before federal or state income tax is even considered, two payroll taxes come out of almost every paycheck in the US: Social Security and Medicare, together known as FICA. Unlike income tax, these are flat percentages, so they can be calculated exactly for an $85,000 salary.
        </p>
        <p>
          On a monthly gross paycheck of $7,083.33, Social Security at 6.2% is $7,083.33 x 0.062 = <strong>$439.17</strong>, and Medicare at 1.45% is $7,083.33 x 0.0145 = <strong>$102.71</strong>. Together, FICA is $439.17 + $102.71 = <strong>$541.88 a month</strong>, leaving <strong>$6,541.45</strong> before federal and state income tax are deducted. Over the full year, FICA on $85,000 is Social Security $5,270 and Medicare $1,232.50, for a total of <strong>$6,502.50</strong>.
        </p>
        <p>
          Social Security tax only applies up to the 2026 wage base of $184,500, but $85,000 is well below that, so the full 6.2% applies to every dollar of this salary all year. Other deductions can also come out of your pay — health insurance premiums, retirement plan contributions, and similar items — but those depend on your employer&apos;s plans and your own choices, so there is no standard figure for them.
        </p>

        <h2>Worked Example: The Full Take-Home Calculation</h2>
        <p>
          Here is the complete calculation for a single filer in 2026 with no state income tax, worked out step by step from the 2026 federal tax brackets and the 2026 standard deduction of $16,100 for a single filer (IRS Rev. Proc. 2025-32).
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
              <td>$85,000</td>
              <td>$85,000</td>
            </tr>
            <tr>
              <td>Standard deduction (single, 2026)</td>
              <td>− $16,100</td>
              <td>− $16,100</td>
            </tr>
            <tr>
              <td>Taxable income</td>
              <td>$85,000 − $16,100</td>
              <td>$68,900</td>
            </tr>
            <tr>
              <td>Federal tax at 10%</td>
              <td>10% × $12,400</td>
              <td>$1,240</td>
            </tr>
            <tr>
              <td>Federal tax at 12%</td>
              <td>12% × $38,000</td>
              <td>$4,560</td>
            </tr>
            <tr>
              <td>Federal tax at 22%</td>
              <td>22% × $18,500</td>
              <td>$4,070</td>
            </tr>
            <tr>
              <td>Total federal income tax</td>
              <td>$1,240 + $4,560 + $4,070</td>
              <td>$9,870</td>
            </tr>
            <tr>
              <td>FICA (Social Security + Medicare)</td>
              <td>$5,270 + $1,232.50</td>
              <td>$6,502.50</td>
            </tr>
            <tr>
              <td>Take-home pay</td>
              <td>$85,000 − $9,870 − $6,502.50</td>
              <td><strong>$68,628</strong></td>
            </tr>
          </tbody>
        </table>
        <p>
          That $68,628 a year is <strong>$5,718.96 a month</strong> ($68,627.50 ÷ 12), <strong>$2,639.52 biweekly</strong> ($68,627.50 ÷ 26), <strong>$1,319.76 a week</strong> ($68,627.50 ÷ 52), and <strong>$32.99 an hour</strong> after tax ($68,627.50 ÷ 2,080). The federal tax uses the 2026 brackets: the 10% bracket covers taxable income up to $12,400, the 12% bracket covers the next portion up to $50,400, and the 22% bracket covers the rest up to $105,700 — so $18,500 of this taxable income ($68,900 − $50,400) falls in the 22% bracket.
        </p>
        <p>
          A note on rounding: the exact take-home is $68,627.50, which rounds to $68,628. The monthly, biweekly, weekly, and hourly figures above are worked out from the exact $68,627.50, so they may differ by a few cents from figures worked out from the rounded $68,628.
        </p>

        <h2>Why There Is No Single After-Tax Number for $85,000</h2>
        <p>
          The $68,628 figure above is exact, but only for the situation stated: single filer, 2026, no state income tax, no other deductions. Change any of those and the take-home changes. Your federal income tax depends on your filing status (single, married filing jointly, head of household, and so on), your deductions, and any tax credits you claim. Your state income tax depends on where you live — and some states have no state income tax at all. Two people both earning $85,000 can legitimately take home different amounts.
        </p>
        <p>
          That is why this guide shows the full working for one stated situation instead of presenting a single unexplained number. Any article that quotes one exact after-tax number without saying whose filing status and state it assumes is either assuming a specific situation without telling you, or guessing. To get your real take-home pay, run your own numbers through the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>, which accounts for your filing status, state, and pay frequency.
        </p>

        <h2>How to Estimate Your Actual Take-Home Pay</h2>
        <p>
          Start with the gross figures from this guide: $1,634.62 a week, $3,269.23 biweekly, $7,083.33 a month, or $85,000 a year. Subtract the FICA amounts above, which are fixed percentages, then subtract your federal and state income tax withholding, which the Paycheck Calculator will estimate for your filing status and state. Finally, subtract any other deductions from your pay stub, such as health insurance or retirement contributions.
        </p>
        <p>
          The most useful check is your first real pay stub. Compare its gross pay against the figures here — a full-time biweekly stub should show $3,269.23 gross — and then look at each deduction line by line. If a line does not match what you expected, that is the line to ask your payroll department about, not the gross pay.
        </p>

        <h2>Is $85,000 a Year a Good Salary in 2026?</h2>
        <p>
          Whether $85,000 a year is a good salary depends on where you live, your household size, and what the job offers beyond the salary. $85,000 a year gross is a solid income in many parts of the US, but rent, transport, and everyday costs vary enormously between cities and states, and a job that pays $85,000 with health insurance and paid time off is worth more in total than the same salary with no benefits. For the comparison that matters most, see our guide on{" "}
          <Link href="/blog/salary-vs-hourly-which-pays-more">salary vs hourly: which pays more</Link>{" "}
          — at 40 hours a week, an $85,000 salary and a $40.87 hourly wage take home the same amount, and the difference only appears when overtime or benefits enter the picture.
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
          The short version: $85,000 a year is $7,083.33 a month, $3,269.23 biweekly, and $1,634.62 a week gross for a full-time schedule, or $40.87 an hour. For a single filer in 2026 with no state income tax, federal tax of $9,870 and FICA of $6,502.50 leave $68,628 a year take-home — $5,718.96 a month, or $32.99 an hour after tax. Your own take-home depends on your filing status and your state.
        </p>
        <p>
          To get your exact numbers, use the{" "}
          <Link href="/tools/salary-to-hourly-calculator">Salary to Hourly Calculator</Link>{" "}
          to convert between annual and hourly pay, and the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>{" "}
          to work out your take-home pay after tax. For the next step up, see{" "}
          <Link href="/blog/90000-a-year-after-taxes">$90,000 a year after taxes</Link>, or compare with{" "}
          <Link href="/blog/40-an-hour-is-how-much-a-year-after-taxes">$40 an hour after taxes</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
