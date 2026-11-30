import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-to-calculate-overtime-pay")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "What is the overtime pay formula?",
    a: "Overtime pay = hourly rate x 1.5 x overtime hours. Your total pay for the week is your regular pay plus your overtime pay, where regular pay = hours up to 40 x your hourly rate. For example, at $20 an hour for 45 hours, regular pay is 40 x $20 = $800, overtime pay is 5 x $30 = $150, and total pay is $950.",
  },
  {
    q: "Do paid holidays and PTO count toward overtime?",
    a: "Generally no. Under the FLSA, overtime is based on hours actually worked, so paid holidays, PTO, and sick days usually do not count toward the 40-hour threshold unless your employer has a policy or contract that says they do. If you take a paid day off and then work 40 hours, those 40 hours are usually all paid at your regular rate.",
  },
  {
    q: "Are salaried employees entitled to overtime?",
    a: "It depends on whether you are exempt or non-exempt under the FLSA, not simply on whether you are paid a salary. Many salaried employees are non-exempt and are entitled to overtime. If you are non-exempt, your salary is converted to an hourly rate first — for example, $52,000 a year divided by 2,080 hours is $25.00 an hour — and overtime is calculated from that rate.",
  },
  {
    q: "Does every state pay overtime after 40 hours a week?",
    a: "The 40-hour weekly threshold is the federal FLSA standard, and most states follow it. Some states add extra rules on top: California, for example, also requires daily overtime after 8 hours in a day. States such as Texas, Ohio, Illinois, and Pennsylvania do not have a daily overtime rule, so overtime there is generally based on the weekly 40-hour threshold alone.",
  },
  {
    q: "What is the difference between overtime pay and time and a half?",
    a: "They describe the same thing from different angles. Time and a half is the rate — 1.5 times your regular hourly rate. Overtime pay is the amount you earn at that rate for your overtime hours. At $20 an hour, time and a half is $30 an hour, and 5 overtime hours at that rate is $150 of overtime pay.",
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
          If you worked more than 40 hours this week, you probably earned overtime — but how much, exactly? The answer comes from a short formula under the federal Fair Labor Standards Act (FLSA), and once you know it, you can check any paycheck in under a minute. This guide covers the formula, a step-by-step method, three worked examples, what does and does not count as overtime hours, and the state rules that change the calculation.
        </p>
        <p>
          The short version: overtime is paid at <strong>time and a half</strong>, which is 1.5 times your regular hourly rate, for hours worked over 40 in a workweek. Your total pay is your regular pay for the first 40 hours plus your overtime pay for the hours beyond that.
        </p>

        <h2>The Overtime Pay Formula</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Overtime Pay = Hourly Rate × 1.5 × Overtime Hours</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Total Pay = Regular Pay + Overtime Pay</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Regular Pay = Hours up to 40 × Hourly Rate</p>
        </div>
        <p>
          There are three moving parts: your regular hourly rate, the number of hours you worked up to 40, and the number of hours you worked beyond 40. Get those three right and the rest is simple multiplication. The most common error is applying the 1.5 multiplier to all of your hours instead of only the overtime hours — that overstates your pay, and it is the first thing to check if a calculation looks too generous.
        </p>

        <h2>How to Calculate Overtime Pay Step by Step</h2>
        <p>
          Work through the calculation in this order and you will not go wrong. First, find your regular hourly rate. Second, split your hours into regular hours (up to 40) and overtime hours (anything over 40). Third, multiply your rate by 1.5 to get your overtime rate. Fourth, multiply your regular hours by your regular rate, and your overtime hours by your overtime rate. Finally, add the two amounts together for your total gross pay for the week.
        </p>
        <p>
          As a quick sense check, your overtime rate should always be exactly one and a half times your regular rate: $20 an hour becomes $30, $25 becomes $37.50, and $30 becomes $45. If your overtime rate does not match that, something went wrong in step three.
        </p>

        <h2>Worked Examples</h2>
        <h3>Example 1: $20 an hour, 45 hours</h3>
        <p>
          You earn $20 an hour and work 45 hours in the week. Your regular pay is 40 x $20 = <strong>$800</strong>. Your overtime rate is $20 x 1.5 = $30 an hour, so your overtime pay is 5 x $30 = <strong>$150</strong>. Your total gross pay for the week is $800 + $150 = <strong>$950</strong>.
        </p>
        <h3>Example 2: $25 an hour, 45 hours</h3>
        <p>
          You earn $25 an hour and work 45 hours in the week. Your regular pay is 40 x $25 = <strong>$1,000</strong>. Your overtime rate is $25 x 1.5 = $37.50 an hour, so your overtime pay is 5 x $37.50 = <strong>$187.50</strong>. Your total gross pay for the week is $1,000 + $187.50 = <strong>$1,187.50</strong>.
        </p>
        <h3>Example 3: $52,000 salary, 45 hours</h3>
        <p>
          You are a non-exempt salaried employee earning $52,000 a year, and you work 45 hours in the week. First, convert the salary to an hourly rate: $52,000 ÷ 2,080 hours = <strong>$25.00 an hour</strong>. From there the calculation is identical to Example 2: regular pay is 40 x $25 = $1,000, overtime pay is 5 x $37.50 = $187.50, and total gross pay for the week is <strong>$1,187.50</strong>. The 2,080 figure is the standard full-time year — 40 hours a week times 52 weeks.
        </p>

        <BlogToolCTA
          toolName="Overtime Calculator"
          toolPath="/tools/overtime-calculator"
          blurb="Enter your hourly rate and hours worked to get your regular pay, overtime pay, and total gross pay for the week, with the formula shown using your real numbers."
        />

        <h2>Converting a Salary to an Hourly Rate</h2>
        <p>
          Salaried employees who are entitled to overtime need an hourly rate before the overtime formula can be applied, and the standard conversion is to divide the annual salary by 2,080, the number of hours in a full-time year. A $52,000 salary becomes $25.00 an hour, a $62,400 salary becomes $30.00 an hour, and a $41,600 salary becomes $20.00 an hour.
        </p>
        <p>
          That conversion assumes a 40-hour week. If your expected schedule is different — for example, a 35-hour week — the divisor changes, and your employer should be using the schedule your salary was based on. If you are not sure whether you are exempt or non-exempt, that classification matters more than the arithmetic: exempt employees are generally not entitled to overtime at all, while non-exempt employees are, whether they are paid hourly or by salary.
        </p>

        <h2>What Counts as Overtime Hours — and What Does Not</h2>
        <p>
          Under the FLSA, overtime is based on hours actually worked. Hours you were paid for but did not work generally do not count toward the 40-hour threshold. That means paid holidays, PTO days, and sick days usually do not count, unless your employer has a policy, a union contract, or a state law that says they do.
        </p>
        <p>
          A concrete example: if you take Monday off as paid PTO and then work 8 hours a day Tuesday through Friday, you have worked 32 hours, not 40, so none of those hours are overtime hours even though you were paid for 40 hours in total. If you then work 8 hours on Saturday, you have worked 40 hours for the week, and still no overtime is due under federal law — although your employer's own policy may be more generous. This is one of the most common sources of confusion on paychecks, and it is worth checking your employer's written policy before assuming a paid day off counts toward overtime.
        </p>

        <h2>Weighted and Blended Rates: Two Pay Rates in One Week</h2>
        <p>
          If you work two different jobs, or two different roles at different rates for the same employer in a single week, your overtime rate is not simply 1.5 times one of those rates. Under the FLSA, your employer must work out a weighted average — often called a blended rate — from all the straight-time pay you earned that week, and pay overtime at 1.5 times that blended rate.
        </p>
        <p>
          For example, if you earned $800 at one rate and $400 at another rate in a 50-hour week, the blended rate is based on your total straight-time earnings divided by your total hours, and the overtime premium is calculated from that blended figure. The arithmetic is fiddly enough that it is worth using a dedicated tool: try the{" "}
          <Link href="/tools/weighted-overtime-calculator">Weighted Overtime Calculator</Link>{" "}
          for a week with more than one pay rate.
        </p>

        <h2>State Variations: California Daily Overtime and More</h2>
        <p>
          Federal law sets the floor, not the ceiling, and several states add their own overtime rules on top of the FLSA. California is the most important example: it requires daily overtime after 8 hours in a workday, and double time after 12 hours in a workday, in addition to weekly overtime after 40 hours. That means a 10-hour day in California earns 2 hours of overtime even if your total for the week stays under 40 hours.
        </p>
        <p>
          By contrast, Texas, Ohio, Illinois, and Pennsylvania do not have a daily overtime rule. In those states, overtime is generally based on the weekly 40-hour threshold alone, so a single long day does not trigger overtime unless your weekly total goes over 40 hours. Other states fall somewhere in between, with their own daily or weekly rules, so always check your own state's rule rather than assuming the federal standard is the whole story. If you work in California, use the{" "}
          <Link href="/tools/california-overtime-calculator">California Overtime Calculator</Link>{" "}
          to work out daily and double-time pay.
        </p>

        <h2>Common Overtime Mistakes to Avoid</h2>
        <ul>
          <li><strong>Applying 1.5x to all your hours,</strong> instead of only the hours over 40. Only the overtime hours earn the premium rate.</li>
          <li><strong>Counting paid time off toward the 40 hours.</strong> Paid holidays, PTO, and sick days generally do not count as hours worked under the FLSA.</li>
          <li><strong>Using the wrong workweek.</strong> The FLSA workweek is a fixed, recurring 7-day period set by your employer. Hours do not carry over between workweeks, and a pay period that spans two workweeks cannot be averaged out to avoid overtime.</li>
          <li><strong>Forgetting the blended rate.</strong> If you worked at two different rates in one week, your overtime rate is based on a weighted average of both, not on either rate alone.</li>
          <li><strong>Assuming salary means no overtime.</strong> Being paid a salary does not by itself make you exempt. Non-exempt salaried employees are entitled to overtime, calculated from their salary converted to an hourly rate.</li>
          <li><strong>Ignoring state rules.</strong> In states with daily overtime, such as California, you can earn overtime on a long day even when your weekly total is under 40 hours.</li>
        </ul>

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
          The formula to remember is simple: overtime pay is your hourly rate times 1.5 times your overtime hours, and your total pay is your regular pay plus that overtime pay. At $20 an hour for 45 hours that is $950 for the week; at $25 an hour for 45 hours it is $1,187.50.
        </p>
        <p>
          To skip the manual arithmetic, use the{" "}
          <Link href="/tools/overtime-calculator">Overtime Calculator</Link>{" "}
          for a single rate, the{" "}
          <Link href="/tools/weighted-overtime-calculator">Weighted Overtime Calculator</Link>{" "}
          if you worked at two rates in one week, and the{" "}
          <Link href="/tools/time-and-a-half-calculator">Time and a Half Calculator</Link>{" "}
          to work out the premium rate for any hourly wage. If you want to see what the overtime is worth over a full year, see{" "}
          <Link href="/blog/25-an-hour-is-how-much-a-year-after-taxes">$25 an hour is how much a year after taxes</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
