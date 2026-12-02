import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-is-overtime-calculated-in-california")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "How is overtime calculated in California?",
    a: "California overtime under Labor Code section 510 is 1.5 times your regular rate for hours over 8 in a day (up to 12), hours over 40 in a week, and the first 8 hours on the 7th consecutive day of work in a workweek. Double time — 2 times your regular rate — applies to hours over 12 in a day and hours over 8 on the 7th consecutive day.",
  },
  {
    q: "What is the overtime rate in California at $24 an hour?",
    a: "The time-and-a-half rate is $24 x 1.5 = $36 an hour, and the double-time rate is $24 x 2 = $48 an hour. A 13-hour day at $24 an hour pays 8 x $24 = $192, plus 4 x $36 = $144, plus 1 x $48 = $48, for a total of $384 for the day.",
  },
  {
    q: "Does California have daily overtime?",
    a: "Yes — California is one of the few states with a daily overtime rule. Hours over 8 in a single workday earn time and a half, and hours over 12 earn double time, even if your total for the week is under 40 hours. That is the main difference from federal law, which only counts weekly hours.",
  },
  {
    q: "What is the 7th consecutive day rule in California?",
    a: "If you work seven days in a row in the same workweek, the first 8 hours on the 7th day are paid at time and a half, and any hours over 8 on that day are paid at double time. A 10-hour shift on the 7th consecutive day at $24 an hour pays 8 x $36 = $288 plus 2 x $48 = $96, or $384 for the day.",
  },
  {
    q: "What is California's minimum wage in 2026?",
    a: "$16.90 an hour, verified from the California Department of Industrial Relations (dir.ca.gov). The exempt salary threshold is tied to it: an exempt employee must earn at least twice the minimum wage for full-time work, which is $16.90 x 2 x 2,080 = $70,304 a year in 2026.",
  },
  {
    q: "Do bonuses count toward the overtime rate in California?",
    a: "Yes, if they are nondiscretionary. Under Alvarado v. Dart Container, a flat-sum bonus is divided by the non-overtime hours worked to find the extra amount added to the regular rate, and the overtime rate is 1.5 times that higher regular rate. For example, a $500 flat bonus in a week with 40 non-overtime hours adds $500 / 40 = $12.50 an hour to the regular rate.",
  },
  {
    q: "Are salaried employees exempt from overtime in California?",
    a: "Only if they meet all three tests: the duties test for an executive, administrative, or professional employee, the salary-basis test, and the salary-level test. In 2026 the salary level is $70,304 a year ($16.90 x 2 x 2,080). A salaried employee earning less than that, or whose duties do not fit an exemption, is entitled to overtime.",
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
          California has the most generous overtime rules in the United States. Where federal law only counts hours by the week, California counts them by the day as well — time and a half after 8 hours, double time after 12 — and adds a special rule for the seventh consecutive day of work. The result is that a long week in California pays substantially more than the same week under federal law, and a single 13-hour day is worth far more than most workers expect. This guide works through the rules from Labor Code section 510 with a day-by-day example at $24 an hour, plus the bonus rule from Alvarado v. Dart Container and the 2026 minimum wage and exempt salary threshold.
        </p>
        <p>
          The short answer: California overtime is <strong>1.5× after 8 hours a day or 40 a week</strong>, and <strong>double time after 12 hours a day</strong> or after 8 hours on the 7th consecutive day. A 13-hour day at $24 an hour pays <strong>$384</strong>.
        </p>

        <h2>The Rules: Labor Code Section 510</h2>
        <table>
          <thead>
            <tr>
              <th>Situation</th>
              <th>Rate</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>First 8 hours in a workday</td>
              <td>Regular rate</td>
            </tr>
            <tr>
              <td>Hours 9–12 in a workday</td>
              <td>1.5× regular rate</td>
            </tr>
            <tr>
              <td>Hours over 12 in a workday</td>
              <td>2× regular rate</td>
            </tr>
            <tr>
              <td>Hours over 40 in a workweek (not already paid at OT)</td>
              <td>1.5× regular rate</td>
            </tr>
            <tr>
              <td>First 8 hours on the 7th consecutive day</td>
              <td>1.5× regular rate</td>
            </tr>
            <tr>
              <td>Hours over 8 on the 7th consecutive day</td>
              <td>2× regular rate</td>
            </tr>
          </tbody>
        </table>
        <p>
          One rule prevents double counting: an hour is never paid at two premiums at once. If an hour qualifies as both daily overtime and weekly overtime, it is paid once, at the applicable premium. The weekly rule therefore only adds overtime for hours that the daily rule has not already caught.
        </p>

        <h2>The Formula</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formulas</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Time-and-a-half rate = Regular Rate × 1.5</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Double-time rate = Regular Rate × 2</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Daily pay = (8 × Rate) + (Hours 9–12 × Rate × 1.5) + (Hours 13+ × Rate × 2)</p>
        </div>

        <h3>Worked example 1: a 13-hour day at $24 an hour</h3>
        <p>
          The single-day example is the fastest way to see how California&apos;s tiers work. You earn $24 an hour and work a 13-hour day. The first 8 hours pay 8 × $24 = <strong>$192</strong>. Hours 9 through 12 pay time and a half — $24 × 1.5 = $36 an hour — for 4 × $36 = <strong>$144</strong>. The 13th hour pays double time — $24 × 2 = $48 an hour — for 1 × $48 = <strong>$48</strong>. Total for the day is $192 + $144 + $48 = <strong>$384</strong>. Under federal law alone, that same 13-hour day in a 40-hour week would pay 13 × $24 = $312, so the California daily rule is worth $72 on this one day. See our glossary entry on{" "}
          <Link href="/glossary/double-time">double time</Link>{" "}
          for more on the 2× tier.
        </p>

        <BlogToolCTA
          toolName="California Overtime Calculator"
          toolPath="/tools/california-overtime-calculator"
          blurb="Enter your hourly rate and your hours for each day of the week, and see your California overtime — daily, weekly, and 7th-day — worked out day by day."
        />

        <h3>Worked example 2: a full week, day by day, at $24 an hour</h3>
        <p>
          Now a full seven-day week at $24 an hour. The time-and-a-half rate is $36 and the double-time rate is $48.
        </p>
        <table>
          <thead>
            <tr>
              <th>Day</th>
              <th>Hours</th>
              <th>Calculation</th>
              <th>Pay</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Monday</td>
              <td>13</td>
              <td>8 × $24 + 4 × $36 + 1 × $48</td>
              <td>$384</td>
            </tr>
            <tr>
              <td>Tuesday</td>
              <td>10</td>
              <td>8 × $24 + 2 × $36</td>
              <td>$264</td>
            </tr>
            <tr>
              <td>Wednesday</td>
              <td>8</td>
              <td>8 × $24</td>
              <td>$192</td>
            </tr>
            <tr>
              <td>Thursday</td>
              <td>9</td>
              <td>8 × $24 + 1 × $36</td>
              <td>$228</td>
            </tr>
            <tr>
              <td>Friday</td>
              <td>8</td>
              <td>8 × $36 (weekly overtime — hours 41–48)</td>
              <td>$288</td>
            </tr>
            <tr>
              <td>Saturday</td>
              <td>8</td>
              <td>8 × $36 (weekly overtime — hours 49–56)</td>
              <td>$288</td>
            </tr>
            <tr>
              <td>Sunday (7th consecutive day)</td>
              <td>6</td>
              <td>6 × $36</td>
              <td>$216</td>
            </tr>
          </tbody>
        </table>
        <p>
          Total hours for the week are 13 + 10 + 8 + 9 + 8 + 8 + 6 = <strong>62 hours</strong>, and total pay is $384 + $264 + $192 + $228 + $288 + $288 + $216 = <strong>$1,860</strong>. Check it another way: all 62 hours at the $24 base rate would be $1,488. The overtime premiums add 29 hours at an extra $12 (the 13 daily time-and-a-half hours plus the 16 weekly overtime hours on Friday and Saturday that the daily rule had not already caught) and 1 hour at an extra $24 (the double-time hour): $1,488 + 29 × $12 + 1 × $24 = $1,488 + $348 + $24 = <strong>$1,860</strong>. Under federal law alone, the same 62-hour week would pay 40 × $24 + 22 × $36 = $960 + $792 = $1,752 — $108 less — because federal law has no daily overtime and no 7th-day rule. The California daily rule is also what pays a premium in weeks under 40 hours, where federal law pays nothing extra at all: a single 13-hour day in a 35-hour week still earns the $144 + $48 premium from example 1.
        </p>

        <h3>Worked example 3: the 7th consecutive day</h3>
        <p>
          The seventh-day rule is the one most workers have never heard of. Suppose you work six days in a row, then a 10-hour shift on the seventh consecutive day, at $24 an hour. The first 8 hours on that seventh day pay time and a half: 8 × $36 = <strong>$288</strong>. The last 2 hours pay double time: 2 × $48 = <strong>$96</strong>. The seventh day alone is worth $288 + $96 = <strong>$384</strong>, compared with $240 for a normal 10-hour day — a $144 difference for working the seventh day in a row.
        </p>

        <h2>What Counts Toward Your Regular Rate</h2>
        <p>
          California&apos;s regular rate includes more than your base wage: shift differentials, commissions, and nondiscretionary bonuses all count, and the overtime rate is 1.5 times that higher figure. The leading case is <em>Alvarado v. Dart Container</em>, which settled how a flat-sum bonus is handled: the bonus is divided by the <strong>non-overtime hours</strong> worked in the period, and the result is added to the regular rate.
        </p>
        <h3>Worked example 4: a flat-sum bonus under Alvarado</h3>
        <p>
          You earn $24 an hour, work 50 hours in a week (40 non-overtime hours and 10 overtime hours), and receive a $500 flat-sum bonus for the week. The bonus adds $500 ÷ 40 = <strong>$12.50 an hour</strong> to your regular rate, making it $24 + $12.50 = <strong>$36.50 an hour</strong>. Your overtime rate is $36.50 × 1.5 = <strong>$54.75 an hour</strong>. If your employer calculated overtime on the $24 base rate alone, your overtime rate would be $36 — $18.75 an hour less on every overtime hour. If you work at more than one rate in a week, our{" "}
          <Link href="/tools/weighted-overtime-calculator">Weighted Overtime Calculator</Link>{" "}
          works out the blended regular rate.
        </p>

        <h2>Minimum Wage and the Exempt Salary Threshold in 2026</h2>
        <p>
          California&apos;s minimum wage is <strong>$16.90 an hour in 2026</strong>, verified from the California Department of Industrial Relations (dir.ca.gov). That figure also sets the exempt salary threshold: to be exempt from overtime as an executive, administrative, or professional employee, you must earn at least twice the minimum wage for full-time work. The calculation is $16.90 × 2 × 2,080 = <strong>$70,304 a year</strong>. A salaried employee earning less than $70,304 in 2026, or whose duties do not fit one of the exemptions, is entitled to overtime under California law — salary alone does not make you exempt.
        </p>

        <h2>California vs Federal Overtime at a Glance</h2>
        <table>
          <thead>
            <tr>
              <th>Rule</th>
              <th>California</th>
              <th>Federal (FLSA)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Daily overtime</td>
              <td>1.5× after 8 hrs/day, 2× after 12</td>
              <td>None</td>
            </tr>
            <tr>
              <td>Weekly overtime</td>
              <td>1.5× after 40 hrs/week</td>
              <td>1.5× after 40 hrs/week</td>
            </tr>
            <tr>
              <td>7th consecutive day</td>
              <td>1.5× first 8 hrs, 2× after</td>
              <td>No special rule</td>
            </tr>
            <tr>
              <td>Minimum wage (2026)</td>
              <td>$16.90/hr</td>
              <td>$7.25/hr</td>
            </tr>
            <tr>
              <td>Exempt salary threshold (2026)</td>
              <td>$70,304/yr</td>
              <td>$35,568/yr</td>
            </tr>
          </tbody>
        </table>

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
          The short version: California overtime is 1.5× after 8 hours a day or 40 a week, and double time after 12 hours a day or 8 hours on the 7th consecutive day. A 13-hour day at $24 an hour pays $384, and a 62-hour week worked out day by day pays $1,860. Nondiscretionary bonuses raise your regular rate under Alvarado, the 2026 minimum wage is $16.90 an hour, and the exempt salary threshold is $70,304 a year.
        </p>
        <p>
          To work out your own week, use the{" "}
          <Link href="/tools/california-overtime-calculator">California Overtime Calculator</Link>{" "}
          with your rate and your daily hours. And if you work in a state with different rules, see our guides on{" "}
          <Link href="/blog/how-is-overtime-calculated-in-new-york">how overtime is calculated in New York</Link>{" "}
          and{" "}
          <Link href="/blog/how-to-calculate-overtime-pay">how to calculate overtime pay</Link>{" "}
          under federal law.
        </p>
      </BlogArticleLayout>
    </>
  );
}
