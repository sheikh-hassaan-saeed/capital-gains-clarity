import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "what-is-flsa")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "What is the FLSA in simple terms?",
    a: "The Fair Labor Standards Act of 1938 is the federal law that sets the minimum wage at $7.25 an hour, requires time and a half for hours over 40 in a workweek, and sets rules for recordkeeping and youth employment. If you are a non-exempt employee covered by the FLSA, it is the law that decides your minimum pay and your overtime.",
  },
  {
    q: "Am I covered by the FLSA?",
    a: "Most workers are. You are covered if your employer has at least $500,000 in annual sales or business, or if you are individually engaged in interstate commerce — for example, handling goods shipped across state lines, processing interstate transactions, or communicating across state lines as part of your job. Domestic workers, some farm workers, and some other groups have separate rules, but the default for most hourly workers is covered.",
  },
  {
    q: "Does the FLSA limit how many hours I can work?",
    a: "No, not for workers aged 16 and over. The FLSA sets no maximum number of hours an adult can work in a week, and it does not require overtime for weekends, holidays, or nights as such. What it requires is time and a half for hours over 40 in a workweek, whatever days or times those hours fall on.",
  },
  {
    q: "Do I get overtime for working on a weekend or a holiday?",
    a: "Not automatically. The FLSA only requires overtime for hours over 40 in a workweek. If you work a Saturday but your total for the week is 40 hours or fewer, no federal overtime is owed — unless your employer, your contract, or your state law promises weekend or holiday premium pay.",
  },
  {
    q: "What is the federal minimum wage under the FLSA?",
    a: "$7.25 an hour, where it has stood since 2009. Many states and cities set a higher minimum wage, and where they do, the higher figure is the one your employer must pay. The FLSA figure is a floor, not the rate most workers are actually paid.",
  },
  {
    q: "What should I do if my employer is not following the FLSA?",
    a: "Start by keeping your own records of hours worked and pay received, and compare them with your pay stubs. You can file a complaint with the DOL Wage and Hour Division, which investigates and can recover back wages, or talk to an employment attorney. The FLSA allows a two-year lookback for unpaid overtime, or three years if the violation was willful.",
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
          The FLSA is the law behind your paycheck, and most workers only meet it when something goes wrong — a missing overtime payment, a wage below the minimum, a dispute about hours. This guide is not a dictionary definition. It answers the two questions that actually matter to a worker: <strong>am I covered by the FLSA, and am I owed overtime?</strong>
        </p>
        <p>
          The headline answer: <strong>the Fair Labor Standards Act of 1938 sets the federal minimum wage at $7.25 an hour and requires time and a half for hours over 40 in a workweek. Most workers are covered, and if you are non-exempt and you worked more than 40 hours, you are owed overtime.</strong>
        </p>

        <h2>What the FLSA Does, in Four Parts</h2>
        <p>
          The FLSA, passed in 1938, is the federal baseline for pay in the United States. It does four things. First, it sets a federal minimum wage — $7.25 an hour, unchanged since 2009. Second, it requires overtime at 1.5 times the regular rate for hours worked over 40 in a workweek. Third, it requires employers to keep records of hours worked and wages paid. Fourth, it sets limits on youth employment, including which jobs and hours are allowed for workers under 18. States can go further than the FLSA — a higher minimum wage, daily overtime, a higher exempt salary threshold — but they cannot go below it.
        </p>
        <p>
          The FLSA is a floor, not a ceiling, and it is enforced by the Department of Labor's Wage and Hour Division. When a state law and the FLSA disagree, the rule that is more generous to the worker is the one that applies.
        </p>

        <h2>Am I Covered by the FLSA?</h2>
        <p>
          Most workers are covered, through one of two routes. The first is enterprise coverage: your employer is covered if it has at least $500,000 in annual sales or business done, or if it is a hospital, a school, a government agency, or a business providing medical or nursing care. The second is individual coverage: even if your employer is small, you are covered if you are individually engaged in interstate commerce — handling goods that move across state lines, processing interstate transactions, making interstate calls, or travelling across state lines for work.
        </p>
        <p>
          Between those two routes, the great majority of hourly workers are covered. There are exceptions — some farm workers, some domestic workers, and some small local businesses fall outside the Act — but if you work for an ordinary employer of any size and you handle anything that crosses a state line, you should assume you are covered until someone shows otherwise.
        </p>

        <h2>The Overtime Rule: 40 Hours, Then Time and a Half</h2>
        <p>
          The overtime rule is the part of the FLSA that puts money in your pocket. For non-exempt employees, hours worked over 40 in a workweek must be paid at 1.5 times the regular rate. The regular rate is not always your base hourly wage — it includes nondiscretionary bonuses, commissions, and shift differentials, averaged across the week. See our glossary pages on the{" "}
          <Link href="/glossary/regular-rate-of-pay">regular rate of pay</Link>{" "}
          and the{" "}
          <Link href="/glossary/overtime-threshold">overtime threshold</Link>{" "}
          for the detail.
        </p>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Weekly Pay = (40 × Regular Rate) + (Overtime Hours × Regular Rate × 1.5)</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Overtime Hours = Hours Worked in the Workweek − 40 (if positive)</p>
        </div>
        <p>
          The workweek is the key unit: a fixed, recurring period of 168 hours, or seven consecutive 24-hour periods. Hours cannot be averaged across weeks. A 50-hour week followed by a 30-hour week is 10 hours of overtime in the first week, not an 80-hour fortnight with no overtime. And paid time off — holidays, vacation, sick days — does not count as hours worked toward the 40, unless your employer or state says otherwise.
        </p>

        <h2>Worked Example 1: $15 an Hour, 45 Hours in the Week</h2>
        <p>
          A non-exempt worker earns $15 an hour and works 45 hours in a week. The first 40 hours pay 40 x $15 = <strong>$600</strong>. The 5 overtime hours pay at $15 x 1.5 = $22.50 an hour, which is 5 x $22.50 = <strong>$112.50</strong>. The week total is $600 + $112.50 = <strong>$712.50</strong>. If the employer paid straight time for all 45 hours, the worker would have received $675 — underpaid by $37.50 for that week.
        </p>

        <h2>Worked Example 2: $25 an Hour, 50 Hours — and a Weekend That Pays Nothing Extra</h2>
        <p>
          A non-exempt worker earns $25 an hour and works 50 hours, including an 8-hour Saturday shift. The first 40 hours pay 40 x $25 = <strong>$1,000</strong>. The 10 overtime hours pay at $25 x 1.5 = $37.50 an hour, which is 10 x $37.50 = <strong>$375</strong>, for a week total of <strong>$1,375</strong>.
        </p>
        <p>
          Notice what the Saturday shift does not do on its own: the FLSA does not require a weekend premium. The Saturday hours are paid at time and a half only because they are part of the 10 hours over 40 in the week. If the same worker had done a 40-hour week that included the Saturday, the Saturday hours would be paid at the ordinary $25 rate, and no overtime would be owed at all. Weekend, holiday, and night work only earn overtime under the FLSA when they push the weekly total over 40.
        </p>

        <h2>Worked Example 3: Three 12-Hour Shifts — No Overtime at All</h2>
        <p>
          A worker does three 12-hour shifts in a week: 3 x 12 = <strong>36 hours</strong>. The shifts are long, and the days are hard, but 36 hours is below the 40-hour threshold, so no federal overtime is owed — even though individual days ran to 12 hours. The FLSA overtime rule is weekly, not daily. Some states, notably California, add daily overtime on top of the federal rule, and some employers and union contracts promise it, but federally, a long day is not overtime until the week passes 40 hours.
        </p>
        <p>
          The same logic applies the other way: a worker who does five 10-hour days has worked 50 hours and is owed 10 hours of overtime, even though no single day was extraordinary. It is the weekly total that decides, every time.
        </p>

        <BlogToolCTA
          toolName="Overtime Calculator"
          toolPath="/tools/overtime-calculator"
          blurb="Work out your overtime pay under the FLSA: enter your rate and hours and see the time-and-a-half total, the regular rate, and the weekly pay for your exact schedule."
        />

        <h2>Am I Owed Overtime? The Three Questions</h2>
        <p>
          To decide whether you are owed overtime, answer three questions in order. First, am I covered by the FLSA? For most workers, yes. Second, am I non-exempt? That depends on the three tests — salary level, salary basis, and duties — explained in our guide on{" "}
          <Link href="/blog/exempt-vs-non-exempt-employee">exempt vs non-exempt employees</Link>. If you are exempt, the FLSA overtime rule does not apply to you. Third, did I work more than 40 hours in a workweek? Count hours actually worked, not paid time off, and count each week separately.
        </p>
        <p>
          If the answers are covered, non-exempt, and over 40 hours, overtime is owed — and it is owed at 1.5 times the regular rate, where the regular rate includes shift differentials, commissions, and nondiscretionary bonuses. If your pay includes any of those, the{" "}
          <Link href="/tools/weighted-overtime-calculator">Weighted Overtime Calculator</Link>{" "}
          works out the correct regular rate before the overtime is calculated.
        </p>

        <h2>What the FLSA Does Not Do</h2>
        <table>
          <thead>
            <tr>
              <th>Common assumption</th>
              <th>What the FLSA actually says</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Maximum hours per week for adults</td>
              <td>No limit for workers aged 16 and over</td>
            </tr>
            <tr>
              <td>Overtime for weekends or holidays</td>
              <td>Only if those hours take the week over 40</td>
            </tr>
            <tr>
              <td>Paid holidays, vacation, or sick leave</td>
              <td>Not required by the FLSA at all</td>
            </tr>
            <tr>
              <td>Double time</td>
              <td>Not required federally; some states require it</td>
            </tr>
            <tr>
              <td>Meal and rest breaks</td>
              <td>Not required federally; short breaks count as paid time</td>
            </tr>
            <tr>
              <td>Severance pay</td>
              <td>Not required by the FLSA</td>
            </tr>
          </tbody>
        </table>
        <p>
          Several of these things are provided by state law, by union contracts, or by employer policy — which is why your rights can look very different from the federal floor depending on where you live and who you work for. California, for example, requires daily overtime and double time in some cases; other states follow the FLSA exactly. Always check your state on top of the federal rule.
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
          The short version: the FLSA sets the federal minimum wage at $7.25 an hour and overtime at time and a half after 40 hours a week. Most workers are covered, there is no federal limit on hours for adults, and weekend or holiday work earns overtime only when it pushes the week over 40 hours. If you are covered and non-exempt and you worked more than 40 hours, you are owed overtime.
        </p>
        <p>
          To work out what you are owed, use the{" "}
          <Link href="/tools/overtime-calculator">Overtime Calculator</Link>{" "}
          for straight time and a half, the{" "}
          <Link href="/tools/weighted-overtime-calculator">Weighted Overtime Calculator</Link>{" "}
          if your pay includes shift differentials or bonuses, and our guides on{" "}
          <Link href="/blog/exempt-vs-non-exempt-employee">exempt vs non-exempt status</Link>{" "}
          and{" "}
          <Link href="/blog/how-to-calculate-unpaid-overtime-back-pay">calculating unpaid overtime and back pay</Link>{" "}
          if you think you have already been underpaid.
        </p>
      </BlogArticleLayout>
    </>
  );
}
