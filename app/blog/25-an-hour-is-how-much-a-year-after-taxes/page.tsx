import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "25-an-hour-is-how-much-a-year-after-taxes")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Is $25 an hour $52,000 a year?",
    a: "Yes, before taxes. At $25 an hour working 40 hours a week for 52 weeks, you work 2,080 hours a year, and 2,080 x $25 = $52,000 in gross annual pay. That is your pay before any taxes or deductions are taken out, not your take-home pay.",
  },
  {
    q: "How much is $25 an hour per month after taxes?",
    a: "There is no single after-tax monthly figure for $25 an hour, because federal income tax depends on your filing status and deductions, and state income tax depends on where you live. On a $4,333.33 monthly gross paycheck, Social Security (6.2%) is $268.67 and Medicare (1.45%) is $62.83, for a FICA total of $331.50, leaving $4,001.83 before federal and state income tax. Use the Paycheck Calculator to get your exact take-home for your situation.",
  },
  {
    q: "How much is $25 an hour biweekly?",
    a: "$2,000 gross per biweekly paycheck. A biweekly pay period covers 80 hours (2 weeks x 40 hours), and 80 x $25 = $2,000, before taxes and deductions.",
  },
  {
    q: "How much is $25 an hour part time?",
    a: "It depends on your hours. At 20 hours a week, $25 an hour is $26,000 a year gross (20 x 52 x $25). At 35 hours a week, it is $45,500 a year gross (35 x 52 x $25). Both figures assume you work all 52 weeks of the year.",
  },
  {
    q: "Does $25 an hour include overtime pay?",
    a: "No. The $52,000 figure assumes a straight 40-hour week at $25 an hour with no overtime. If you work overtime, those extra hours are normally paid at time and a half, $37.50 an hour, which adds to your annual pay on top of the $52,000.",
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
          $25 an hour sounds like a solid wage, but the number that actually matters is what lands in your bank account after taxes. The gross figure is simple to work out, and this guide starts there, then walks through the monthly, weekly, and biweekly breakdowns, part-time variants, overtime on top, and exactly which deductions come out of your paycheck — and which ones nobody can quote you a single number for, because they depend on your filing status and your state.
        </p>
        <p>
          The headline answer: <strong>$25 an hour is $52,000 a year gross</strong> for a full-time, 40-hour week worked all 52 weeks of the year. Your take-home pay will be less than that, and how much less depends on federal income tax, state income tax, and any other deductions from your paycheck.
        </p>

        <h2>The Short Answer: $52,000 a Year Gross</h2>
        <p>
          A full-time year is normally counted as 2,080 working hours: 40 hours a week multiplied by 52 weeks. At $25 an hour, that is 2,080 x $25 = <strong>$52,000 a year gross</strong>. Gross means before taxes and before any other deductions, such as health insurance premiums or retirement contributions.
        </p>
        <p>
          That $52,000 figure is the one employers, job listings, and salary surveys use when they convert an hourly wage into an annual salary. It is the right starting point for comparing a $25-an-hour job with a salaried offer, but it is not the amount you will actually take home.
        </p>

        <h2>The Formula and the Full Breakdown</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Annual Pay = Hourly Rate × Hours per Week × 52 Weeks</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">$52,000 = $25 × 40 × 52</p>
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
              <td>$25.00</td>
            </tr>
            <tr>
              <td>Per day (8 hours)</td>
              <td>8</td>
              <td>$200.00</td>
            </tr>
            <tr>
              <td>Per week</td>
              <td>40</td>
              <td>$1,000.00</td>
            </tr>
            <tr>
              <td>Biweekly (every 2 weeks)</td>
              <td>80</td>
              <td>$2,000.00</td>
            </tr>
            <tr>
              <td>Per month</td>
              <td>173.33 (average)</td>
              <td>$4,333.33</td>
            </tr>
            <tr>
              <td>Per year</td>
              <td>2,080</td>
              <td>$52,000.00</td>
            </tr>
          </tbody>
        </table>
        <p>
          The monthly figure deserves a note, because it trips people up. A month is not exactly four weeks, so you cannot just multiply the weekly pay by four — that would give $4,000 and understate your monthly pay. The correct monthly gross is $52,000 ÷ 12 = <strong>$4,333.33</strong>.
        </p>

        <h3>Worked example: two weeks of unpaid time off</h3>
        <p>
          The $52,000 figure assumes you are paid for all 52 weeks. If you take two weeks unpaid, you are paid for 2,000 hours instead of 2,080, and your annual gross drops to 2,000 x $25 = <strong>$50,000</strong>. Paid vacation and paid holidays do not reduce your annual pay, because you are still paid for those hours — only unpaid time off lowers the total.
        </p>

        <h2>Part-Time at $25 an Hour</h2>
        <p>
          Not everyone works a 40-hour week, and the annual figure changes in direct proportion to your hours. The formula is the same — hourly rate times hours per week times 52 — just with fewer hours plugged in.
        </p>
        <h3>20 hours a week</h3>
        <p>
          At 20 hours a week, $25 an hour is 20 x 52 x $25 = <strong>$26,000 a year gross</strong>, or $500 a week. That is exactly half of the full-time figure, because 20 hours is half of a 40-hour week.
        </p>
        <h3>35 hours a week</h3>
        <p>
          At 35 hours a week, $25 an hour is 35 x 52 x $25 = <strong>$45,500 a year gross</strong>, or $875 a week. This is a common schedule for workers who are just under full-time hours, and it is worth checking whether your employer treats 35 hours as full-time for benefits purposes, since that varies by employer.
        </p>

        <h2>Overtime on Top of $25 an Hour</h2>
        <p>
          The $52,000 figure assumes no overtime at all. Under federal law, non-exempt employees are generally paid time and a half — 1.5 times their regular rate — for hours worked over 40 in a workweek. At $25 an hour, the overtime rate is $25 x 1.5 = <strong>$37.50 an hour</strong>.
        </p>
        <h3>Worked example: 5 overtime hours a week</h3>
        <p>
          If you work 5 overtime hours every week, those hours pay 5 x $37.50 = <strong>$187.50 extra per week</strong>. If you kept that pace up for all 52 weeks, that is $187.50 x 52 = <strong>$9,750 extra per year</strong>, taking your annual gross from $52,000 to $61,750. In practice most people do not work overtime every single week of the year, so treat $9,750 as the upper end for a steady 5-hours-a-week overtime schedule, not a guaranteed figure.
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

        <h2>What Comes Out of Your Paycheck Before Taxes</h2>
        <p>
          Before federal or state income tax is even considered, two payroll taxes come out of almost every paycheck in the US: Social Security and Medicare, together known as FICA. Unlike income tax, these are flat percentages, so they can be calculated exactly for a $25-an-hour wage.
        </p>
        <p>
          On a monthly gross paycheck of $4,333.33, Social Security at 6.2% is $4,333.33 x 0.062 = <strong>$268.67</strong>, and Medicare at 1.45% is $4,333.33 x 0.0145 = <strong>$62.83</strong>. Together, FICA is $268.67 + $62.83 = <strong>$331.50 a month</strong>, leaving <strong>$4,001.83</strong> before federal and state income tax are deducted.
        </p>
        <p>
          Other deductions can also come out of your pay — health insurance premiums, retirement plan contributions, and similar items — but those depend on your employer's plans and your own choices, so there is no standard figure for them.
        </p>

        <h2>Why There Is No Single After-Tax Number for $25 an Hour</h2>
        <p>
          This is the part most articles gloss over, and it matters. Your federal income tax depends on your filing status (single, married filing jointly, head of household, and so on), your deductions, and any tax credits you claim. Your state income tax depends on where you live — and some states have no state income tax at all. Two people both earning $25 an hour can legitimately take home different amounts.
        </p>
        <p>
          That is why this guide does not invent a single federal tax dollar figure for a $25-an-hour wage. Any article that quotes one exact after-tax number without asking about your filing status and state is either assuming a specific situation without telling you, or guessing. To get your real take-home pay, run your own numbers through the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>, which accounts for your filing status, state, and pay frequency.
        </p>

        <h2>How to Estimate Your Actual Take-Home Pay</h2>
        <p>
          Start with the gross figures from this guide: $1,000 a week, $2,000 biweekly, $4,333.33 a month, or $52,000 a year. Subtract the FICA amounts above, which are fixed percentages, then subtract your federal and state income tax withholding, which the Paycheck Calculator will estimate for your filing status and state. Finally, subtract any other deductions from your pay stub, such as health insurance or retirement contributions.
        </p>
        <p>
          The most useful check is your first real pay stub. Compare its gross pay against the figures here — a full-time biweekly stub should show $2,000 gross — and then look at each deduction line by line. If a line does not match what you expected, that is the line to ask your payroll department about, not the gross pay.
        </p>

        <h2>Is $25 an Hour a Good Wage in 2026?</h2>
        <p>
          Whether $25 an hour is a good wage depends on where you live, your household size, and what the job offers beyond the hourly rate. $52,000 a year gross is a meaningful income, but rent, transport, and everyday costs vary enormously between cities and states, and a job that pays $25 an hour with health insurance and paid time off is worth more in total than the same wage with no benefits.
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
          The short version: $25 an hour is $52,000 a year gross, $4,333.33 a month, $2,000 biweekly, and $1,000 a week for a full-time schedule. After Social Security and Medicare, a monthly gross paycheck of $4,333.33 leaves $4,001.83 before federal and state income tax, and your final take-home depends on your filing status and your state.
        </p>
        <p>
          To get your exact numbers, use the{" "}
          <Link href="/tools/salary-to-hourly-calculator">Salary to Hourly Calculator</Link>{" "}
          to convert between hourly and annual pay, and the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>{" "}
          to work out your take-home pay after tax. If you regularly work extra hours, see{" "}
          <Link href="/blog/how-to-calculate-overtime-pay">how to calculate overtime pay</Link>{" "}
          to work out what those hours are worth.
        </p>
      </BlogArticleLayout>
    </>
  );
}
