import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "120000-a-year-after-taxes")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Is $120,000 a year $10,000 a month?",
    a: "Yes, before taxes. $120,000 ÷ 12 = $10,000.00 a month gross. That is your pay before federal income tax, FICA, and any other deductions are taken out, not your take-home pay.",
  },
  {
    q: "How much is $120,000 a year after taxes per month?",
    a: "For a single filer in 2026 with no state income tax, $120,000 a year takes home $93,250 a year, which is $93,250 ÷ 12 = $7,770.83 a month. Your own monthly take-home will differ if your filing status or state is different, or if you have other deductions such as health insurance or retirement contributions.",
  },
  {
    q: "How much is $120,000 a year biweekly?",
    a: "$4,615.38 gross per biweekly paycheck. There are 26 biweekly pay periods in a year, and $120,000 ÷ 26 = $4,615.38, before taxes and deductions. After federal income tax and FICA, the biweekly take-home for a single filer in 2026 with no state income tax is $93,250 ÷ 26 = $3,586.54.",
  },
  {
    q: "What is $120,000 a year per hour?",
    a: "For a full-time schedule of 40 hours a week for 52 weeks, that is 2,080 hours a year, and $120,000 ÷ 2,080 = $57.69 an hour gross. After federal income tax and FICA, a single filer in 2026 with no state income tax takes home $93,250 ÷ 2,080 = $44.83 an hour.",
  },
  {
    q: "How much tax is taken out of $120,000 a year?",
    a: "For a single filer in 2026 with no state income tax, federal income tax is $17,570 and FICA is $9,180, for a total of $17,570 + $9,180 = $26,750 taken out of $120,000. That is an effective rate of $26,750 ÷ $120,000 = 22.29% of gross pay, before any state income tax or other deductions.",
  },
  {
    q: "Is $120,000 a year a good salary?",
    a: "In most of the US, yes — $120,000 a year is a strong salary, roughly double the national median household income, and it takes home $93,250 a year, or $7,770.83 a month, for a single filer in 2026 with no state income tax. Whether it feels comfortable depends mostly on where you live: housing costs in a high-cost city can absorb far more of that $7,770.83 a month than the same pay in a lower-cost area. The practical test is to list your fixed monthly costs against the take-home figure and see what is left.",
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
          A $120,000 salary puts you well into the upper-middle range of US incomes, but the figure that decides what you can actually afford is what lands in your bank account after taxes. The gross figure is simple to work out, and this guide starts there, then walks through the monthly, weekly, and biweekly breakdowns, worked examples, and exactly which deductions come out of your paycheck — and which ones nobody can quote you a single number for, because they depend on your filing status and your state.
        </p>
        <p>
          The headline answer: <strong>$120,000 a year is $10,000 a month gross</strong>. For a single filer in 2026 with no state income tax, that works out to <strong>$93,250 a year take-home</strong> — $7,770.83 a month, or $44.83 an hour after federal income tax and FICA.
        </p>

        <h2>The Short Answer: $120,000 a Year Gross, $93,250 Take-Home</h2>
        <p>
          A full-time year is normally counted as 2,080 working hours: 40 hours a week multiplied by 52 weeks. At $120,000 a year, that is $120,000 ÷ 2,080 = <strong>$57.69 an hour gross</strong>. Gross means before taxes and before any other deductions, such as health insurance premiums or retirement contributions.
        </p>
        <p>
          The take-home figure needs your filing status and state, so this guide works it out for one clearly stated situation — a single filer in 2026 with no state income tax — and shows every step of the arithmetic, so you can see exactly where each dollar goes. If your situation is different, the gross figures in this guide still apply; only the tax lines change.
        </p>

        <h2>The Formula and the Full Breakdown</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Hourly Rate = Annual Salary ÷ 2,080 Hours</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">$57.69 = $120,000 ÷ 2,080</p>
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
              <td>$57.69</td>
            </tr>
            <tr>
              <td>Per day (8 hours)</td>
              <td>8</td>
              <td>$461.54</td>
            </tr>
            <tr>
              <td>Per week</td>
              <td>40</td>
              <td>$2,307.69</td>
            </tr>
            <tr>
              <td>Biweekly (every 2 weeks)</td>
              <td>80</td>
              <td>$4,615.38</td>
            </tr>
            <tr>
              <td>Per month</td>
              <td>173.33 (average)</td>
              <td>$10,000.00</td>
            </tr>
            <tr>
              <td>Per year</td>
              <td>2,080</td>
              <td>$120,000.00</td>
            </tr>
          </tbody>
        </table>
        <p>
          The monthly figure deserves a note, because it trips people up. A month is not exactly four weeks, so you cannot just multiply the weekly pay by four — that would give $9,230.76 and understate your monthly pay. The correct monthly gross is $120,000 ÷ 12 = <strong>$10,000.00</strong>.
        </p>

        <h3>Worked example: two weeks of unpaid time off</h3>
        <p>
          The $120,000 figure assumes you are paid for all 52 weeks. If you take two weeks unpaid, you are paid for 50 weeks instead of 52, and your annual gross drops to $120,000 × 50 ÷ 52 = <strong>$115,384.62</strong>. Paid vacation and paid holidays do not reduce your annual pay, because you are still paid for those weeks — only unpaid time off lowers the total.
        </p>

        <h3>Worked example: a $10,000 raise to $130,000</h3>
        <p>
          A raise is worth less than its headline amount, because the extra pay is taxed at your marginal rate — and at $120,000 you are right on the edge of the next bracket. Your taxable income of $103,900 is only $1,800 below the top of the 22% bracket ($105,700), so a $10,000 raise is split: the first $1,800 is taxed at 22% ($396) and the remaining $8,200 at 24% ($1,968), for $396 + $1,968 = <strong>$2,364</strong> of extra federal income tax, plus $10,000 × 7.65% = <strong>$765</strong> of FICA. Your take-home rises by $10,000 − $2,364 − $765 = <strong>$6,871 a year</strong>, taking you from $93,250 to $100,121. See our guide on{" "}
          <Link href="/blog/150000-a-year-after-taxes">$150,000 a year after taxes</Link>{" "}
          for the full breakdown at the next big step up.
        </p>

        <BlogToolCTA
          toolName="Paycheck Calculator"
          toolPath="/tools/paycheck-calculator"
          blurb="Work out your exact take-home pay from any salary, with your filing status, state, and pay frequency factored in — no more guessing from a single national average."
        />

        <h2>What Comes Out of Your Paycheck: FICA</h2>
        <p>
          Before federal or state income tax is even considered, two payroll taxes come out of almost every paycheck in the US: Social Security and Medicare, together known as FICA. Unlike income tax, these are flat percentages, so they can be calculated exactly for a $120,000 salary.
        </p>
        <p>
          On a monthly gross paycheck of $10,000, Social Security at 6.2% is $10,000 x 0.062 = <strong>$620.00</strong>, and Medicare at 1.45% is $10,000 x 0.0145 = <strong>$145.00</strong>. Together, FICA is $620.00 + $145.00 = <strong>$765.00 a month</strong>, leaving <strong>$9,235.00</strong> before federal and state income tax are deducted. Over the full year, FICA on $120,000 is Social Security $7,440 and Medicare $1,740, for a total of <strong>$9,180</strong>.
        </p>
        <p>
          Social Security tax only applies up to the 2026 wage base of $184,500, but $120,000 is well below that, so the full 6.2% applies to every dollar of this salary all year. Other deductions can also come out of your pay — health insurance premiums, retirement plan contributions, and similar items — but those depend on your employer&apos;s plans and your own choices, so there is no standard figure for them.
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
              <td>$120,000</td>
              <td>$120,000</td>
            </tr>
            <tr>
              <td>Standard deduction (single, 2026)</td>
              <td>− $16,100</td>
              <td>− $16,100</td>
            </tr>
            <tr>
              <td>Taxable income</td>
              <td>$120,000 − $16,100</td>
              <td>$103,900</td>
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
              <td>22% × $53,500</td>
              <td>$11,770</td>
            </tr>
            <tr>
              <td>Total federal income tax</td>
              <td>$1,240 + $4,560 + $11,770</td>
              <td>$17,570</td>
            </tr>
            <tr>
              <td>FICA (Social Security + Medicare)</td>
              <td>$7,440 + $1,740</td>
              <td>$9,180</td>
            </tr>
            <tr>
              <td>Take-home pay</td>
              <td>$120,000 − $17,570 − $9,180</td>
              <td><strong>$93,250</strong></td>
            </tr>
          </tbody>
        </table>
        <p>
          That $93,250 a year is <strong>$7,770.83 a month</strong> ($93,250 ÷ 12), <strong>$3,586.54 biweekly</strong> ($93,250 ÷ 26), <strong>$1,793.27 a week</strong> ($93,250 ÷ 52), and <strong>$44.83 an hour</strong> after tax ($93,250 ÷ 2,080). The federal tax uses the 2026 brackets: the 10% bracket covers taxable income up to $12,400, the 12% bracket covers the next portion up to $50,400, and the 22% bracket covers the rest up to $105,700 — so $53,500 of this taxable income ($103,900 − $50,400) falls in the 22% bracket, and none of it reaches the 24% bracket, which starts at $105,700.
        </p>

        <h2>Why There Is No Single After-Tax Number for $120,000</h2>
        <p>
          The $93,250 figure above is exact, but only for the situation stated: single filer, 2026, no state income tax, no other deductions. Change any of those and the take-home changes. Your federal income tax depends on your filing status (single, married filing jointly, head of household, and so on), your deductions, and any tax credits you claim. Your state income tax depends on where you live — and some states have no state income tax at all. Two people both earning $120,000 can legitimately take home different amounts.
        </p>
        <p>
          That is why this guide shows the full working for one stated situation instead of presenting a single unexplained number. Any article that quotes one exact after-tax number without saying whose filing status and state it assumes is either assuming a specific situation without telling you, or guessing. To get your real take-home pay, run your own numbers through the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>, which accounts for your filing status, state, and pay frequency.
        </p>

        <h2>How to Estimate Your Actual Take-Home Pay</h2>
        <p>
          Start with the gross figures from this guide: $2,307.69 a week, $4,615.38 biweekly, $10,000 a month, or $120,000 a year. Subtract the FICA amounts above, which are fixed percentages, then subtract your federal and state income tax withholding, which the Paycheck Calculator will estimate for your filing status and state. Finally, subtract any other deductions from your pay stub, such as health insurance or retirement contributions.
        </p>
        <p>
          The most useful check is your first real pay stub. Compare its gross pay against the figures here — a full-time biweekly stub should show $4,615.38 gross — and then look at each deduction line by line. If a line does not match what you expected, that is the line to ask your payroll department about, not the gross pay.
        </p>

        <h2>Is $120,000 a Year a Good Salary in 2026?</h2>
        <p>
          Whether $120,000 a year is a good salary depends on where you live, your household size, and what the job offers beyond the salary. $120,000 a year gross is a strong income in many parts of the US, but rent, transport, and everyday costs vary enormously between cities and states, and a job that pays $120,000 with health insurance and paid time off is worth more in total than the same salary with no benefits. For the comparison that matters most, see our guide on{" "}
          <Link href="/blog/salary-vs-hourly-which-pays-more">salary vs hourly: which pays more</Link>{" "}
          — at 40 hours a week, a $120,000 salary and a $57.69 hourly wage take home the same amount, and the difference only appears when overtime or benefits enter the picture.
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
          The short version: $120,000 a year is $10,000 a month, $4,615.38 biweekly, and $2,307.69 a week gross for a full-time schedule, or $57.69 an hour. For a single filer in 2026 with no state income tax, federal tax of $17,570 and FICA of $9,180 leave $93,250 a year take-home — $7,770.83 a month, or $44.83 an hour after tax. Your own take-home depends on your filing status and your state.
        </p>
        <p>
          To get your exact numbers, use the{" "}
          <Link href="/tools/salary-to-hourly-calculator">Salary to Hourly Calculator</Link>{" "}
          to convert between annual and hourly pay, and the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>{" "}
          to work out your take-home pay after tax. For the next step up, see{" "}
          <Link href="/blog/150000-a-year-after-taxes">$150,000 a year after taxes</Link>, or step down to{" "}
          <Link href="/blog/100000-a-year-after-taxes">$100,000 a year after taxes</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
