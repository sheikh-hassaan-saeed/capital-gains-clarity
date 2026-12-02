import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-is-overtime-calculated-in-florida")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "How is overtime calculated in Florida?",
    a: "Florida follows the federal FLSA: non-exempt employees are paid time and a half — 1.5 times their regular rate — for hours worked over 40 in a workweek. Florida has no state overtime law, no daily overtime, and no double time. At the $15 minimum wage for a 45-hour week, the pay is 40 x $15 = $600 plus 5 x $22.50 = $112.50, for $712.50 total.",
  },
  {
    q: "What is the minimum wage in Florida in 2026?",
    a: "Florida's minimum wage is $15.00 an hour, effective September 30, 2026 — up from $14.00. The tipped cash wage is $11.98 an hour, with a tip credit of $3.02 an hour. Florida's minimum wage rises each September 30 until it reaches $15, and it is adjusted for inflation after that.",
  },
  {
    q: "How is overtime calculated for tipped employees in Florida?",
    a: "Overtime for tipped employees is calculated on the full $15 minimum wage, not the tipped cash wage. The overtime rate is $15 x 1.5 = $22.50 an hour, minus the $3.02 tip credit, leaving a cash wage of $19.48 an hour for overtime hours — plus the tips you actually earned.",
  },
  {
    q: "Does Florida have daily overtime?",
    a: "No. Florida has no daily overtime rule. A 12-hour shift does not trigger overtime by itself — only hours over 40 in a workweek do. That is different from California, which requires overtime after 8 hours in a day.",
  },
  {
    q: "Can my employer average my hours across two weeks in Florida?",
    a: "No. The workweek is a fixed 168-hour period, and overtime is calculated workweek by workweek. If you work 50 hours in one week and 30 the next, you are owed 10 hours of overtime for the first week, even though the two-week average is 40 hours a week.",
  },
  {
    q: "Who is exempt from overtime in Florida?",
    a: "The same FLSA exemptions apply in Florida, because Florida has no separate law. The salary-level test is $684 a week ($35,568 a year), plus a duties test — executive, administrative, professional, computer, or outside sales. Do not use the $1,128-a-week figure that appears in some older sources: that was the vacated 2024 rule, and the threshold reverted to $684.",
  },
  {
    q: "Does Florida have double time?",
    a: "No. Florida has no double-time rule. Overtime is time and a half, and there is no higher rate for very long days or very long weeks under either Florida or federal law. Double time exists only where an employer's policy, a union contract, or another state's law provides it.",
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
          Florida overtime is straightforward, for the same reason Texas overtime is: Florida has no overtime law of its own. The entire rule comes from the federal Fair Labor Standards Act (FLSA) — time and a half for hours over 40 in a workweek, with no daily overtime and no double time. What makes Florida different from other FLSA-only states is the tipped-employee math, because Florida's minimum wage reached $15.00 an hour on September 30, 2026, and the tipped overtime calculation runs off that full $15 figure. This guide works through the standard examples and the tipped example, and explains how Florida compares with states that add their own rules on top of the FLSA.
        </p>
        <p>
          The short version: <strong>in Florida, overtime is 1.5 times your regular rate for hours over 40 in a workweek</strong>. At the $15 minimum wage for a 45-hour week, that is 40 x $15 = $600 plus 5 x $22.50 = $112.50, for <strong>$712.50 total</strong>. For a tipped worker, overtime pays <strong>$19.48 an hour in cash wages</strong> — the $22.50 overtime rate on the full minimum wage, minus the $3.02 tip credit.
        </p>

        <h2>The Formula</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Overtime Rate = Regular Rate × 1.5</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Weekly Pay = (40 × Regular Rate) + (Hours Over 40 × Overtime Rate)</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Tipped Cash OT Rate = (Minimum Wage × 1.5) − Tip Credit</p>
        </div>
        <p>
          The "regular rate" includes more than your base wage when extras apply — shift differentials, nondiscretionary bonuses, and commissions earned in that workweek all feed into it. For most hourly workers with no extras, the regular rate is simply the hourly wage. For the full federal rules, see our guide on{" "}
          <Link href="/blog/how-to-calculate-overtime-pay">how to calculate overtime pay</Link>.
        </p>

        <h2>Worked Example 1: $15 an Hour, 45 Hours</h2>
        <p>
          You earn Florida's $15.00 minimum wage and work 45 hours in a week. The first 40 hours are straight time: 40 x $15 = <strong>$600</strong>. The 5 hours over 40 are overtime at time and a half: $15 x 1.5 = $22.50 an hour, and 5 x $22.50 = <strong>$112.50</strong>. Your total gross pay for the week is $600 + $112.50 = <strong>$712.50</strong>.
        </p>
        <p>
          Only the hours over 40 get the 1.5 multiplier — never apply the overtime rate to all 45 hours. And the overtime premium is ordinary wages for tax purposes: Social Security at 6.2% and Medicare at 1.45% apply to the full $712.50, and federal income tax withholding depends on your filing status.
        </p>

        <h2>Worked Example 2: $18 an Hour, 50 Hours</h2>
        <p>
          You earn $18 an hour and work 50 hours. Straight time is 40 x $18 = <strong>$720</strong>. The overtime rate is $18 x 1.5 = $27 an hour, and the 10 overtime hours pay 10 x $27 = <strong>$270</strong>. Total gross pay for the week is $720 + $270 = <strong>$990</strong>.
        </p>
        <p>
          A 40-hour week at the same rate would pay $720, so the extra 10 hours added $270 — not $180 — because each overtime hour is worth $27 instead of $18. If you work 50-hour weeks regularly, that $270-a-week premium is $1,080 over a four-week month, which is why it is worth checking that your employer is actually applying the multiplier.
        </p>

        <h2>Worked Example 3: Tipped Server, 45 Hours</h2>
        <p>
          This is the Florida example that matters most, because tipped work is a huge share of Florida employment — restaurants, hotels, and tourism. You are a server earning the tipped cash wage of $11.98 an hour, with a tip credit of $3.02 (the two add up to the $15.00 minimum wage: $11.98 + $3.02 = $15.00).
        </p>
        <p>
          Your overtime is calculated on the full $15 minimum wage, not on your $11.98 cash wage. The overtime rate is $15 x 1.5 = <strong>$22.50 an hour</strong>. The employer then subtracts the $3.02 tip credit, so the cash wage for overtime hours is $22.50 − $3.02 = <strong>$19.48 an hour</strong> — plus the tips you actually earned, which are yours on top.
        </p>
        <p>
          For a 45-hour week, the cash wages are: 40 hours at $11.98 = 40 x $11.98 = <strong>$479.20</strong>, plus 5 overtime hours at $19.48 = 5 x $19.48 = <strong>$97.40</strong>, for total cash wages of $479.20 + $97.40 = <strong>$576.60</strong>, before tips. An employer that calculates your overtime on the $11.98 cash wage instead — $11.98 x 1.5 = $17.97 an hour — is underpaying you by $1.51 on every overtime hour. Over a busy season, that adds up.
        </p>

        <BlogToolCTA
          toolName="Florida Overtime Calculator"
          toolPath="/tools/florida-overtime-calculator"
          blurb="Enter your hourly rate and hours worked — including tipped wages — to get your Florida weekly overtime pay and cash wage in seconds."
        />

        <h2>Florida's $15 Minimum Wage (Since September 30, 2026)</h2>
        <p>
          Florida's minimum wage reached $15.00 an hour on September 30, 2026, up from $14.00 — the final step of the voter-approved schedule that raised it by $1 a year. The tipped cash wage is $11.98 an hour and the tip credit is $3.02. These figures are verified from FloridaCommerce, the state agency that publishes the official wage rates.
        </p>
        <p>
          The date matters because older guides still show $14 examples. At the old $14 minimum wage, the tipped overtime rate was $14 x 1.5 = $21.00 an hour, and the cash wage after the $3.02 credit was $17.98. At the current $15 wage, the rate is $22.50 and the cash wage is $19.48. If you are reading an article that still uses $14 or $17.98, its numbers are out of date — use $15 and $19.48.
        </p>

        <h2>No Daily Overtime, No Double Time, No Averaging</h2>
        <p>
          Florida adds nothing to the FLSA. There is no daily overtime threshold, so a 12-hour shift does not trigger overtime by itself — only your total hours for the workweek matter. There is no double-time rule for very long days or weeks. And hours cannot be averaged across workweeks: the workweek is a fixed 168-hour period, and overtime is calculated workweek by workweek. Work 50 hours in one week and 30 the next, and you are owed 10 hours of overtime for the first week, even though the two-week average is exactly 40 hours a week.
        </p>
        <p>
          Paid leave does not count toward the 40 either. If you work 32 hours and take 8 hours of paid holiday in the same week, you have 32 hours toward overtime, not 40 — the holiday hours are paid at straight time and never push you into overtime by themselves.
        </p>

        <h2>Who Is Exempt? The $684-a-Week Threshold</h2>
        <p>
          The FLSA exemptions apply in Florida exactly as they do everywhere else, because Florida has no separate law. An employee is exempt only if they meet all three tests: the salary-basis test, the salary-level test, and the duties test (executive, administrative, professional, computer, or outside sales). The salary level is <strong>$684 a week, or $35,568 a year</strong>.
        </p>
        <p>
          Beware the stale figure. A 2024 Department of Labor rule would have raised the threshold to $1,128 a week ($58,656 a year), and some law-firm articles still cite it — but that rule was vacated in court, and the threshold reverted to $684 a week. Any source still using $1,128 is out of date. And salary alone does not make you exempt: a salaried worker earning $800 a week whose actual duties are routine, non-managerial work may still be non-exempt and owed overtime.
        </p>

        <h2>How Florida Compares With California and New York</h2>
        <p>
          Florida and Texas are FLSA-only states: the federal rule is the whole rule. California and New York add state rules on top of the FLSA, and the differences are large enough to change a paycheck.
        </p>
        <table>
          <thead>
            <tr>
              <th>Rule</th>
              <th>Florida (and Texas)</th>
              <th>California</th>
              <th>New York</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Weekly overtime threshold</td>
              <td>Over 40 hours, 1.5×</td>
              <td>Over 40 hours, 1.5×</td>
              <td>Over 40 hours, 1.5×</td>
            </tr>
            <tr>
              <td>Daily overtime</td>
              <td>None</td>
              <td>Over 8 hours/day, 1.5×</td>
              <td>None (except some occupations)</td>
            </tr>
            <tr>
              <td>Double time</td>
              <td>None</td>
              <td>Over 12 hours/day, 2×</td>
              <td>None</td>
            </tr>
            <tr>
              <td>Residential employees</td>
              <td>40-hour threshold</td>
              <td>40-hour threshold</td>
              <td>44-hour threshold</td>
            </tr>
            <tr>
              <td>State overtime law</td>
              <td>None — FLSA only</td>
              <td>Yes — Lab. Code §510</td>
              <td>Yes — 12 NYCRR 142-2.2</td>
            </tr>
          </tbody>
        </table>
        <p>
          The practical consequence: a worker doing four 12-hour shifts (48 hours) in Florida earns 40 hours at straight time and 8 at time and a half. The same worker in California earns overtime on every hour past 8 in each shift, plus double time on the hours past 12 — a much larger paycheck for the same schedule. If you move between states, do not assume the rules travel with you.
        </p>
        <p>
          If you think you have been underpaid in Florida, keep your own record of the dates and hours you worked each week, your pay stubs, and any posted schedules. The federal Department of Labor's Wage and Hour Division handles FLSA overtime claims, and you generally have two years to bring one — three if the violation was willful. Florida has no state agency equivalent for overtime, so the federal route is the one to use.
        </p>
        <p>
          This guide is general information about Florida and federal law, not legal advice. If your situation involves misclassification as exempt, a large amount of unpaid overtime, or an employer that will not pay after a claim, consider speaking with a Florida employment attorney.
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
          The short version: Florida has no state overtime law, so the FLSA rule is the whole story — time and a half over 40 hours in a workweek, no daily overtime, no double time, and no averaging across weeks. At the $15 minimum wage, a 45-hour week pays $712.50, and tipped overtime pays $19.48 an hour in cash wages. The exempt threshold is $684 a week — not the vacated $1,128 figure.
        </p>
        <p>
          To run your own numbers, use the{" "}
          <Link href="/tools/florida-overtime-calculator">Florida Overtime Calculator</Link>, and see{" "}
          <Link href="/blog/how-to-calculate-overtime-pay">how to calculate overtime pay</Link>{" "}
          for the general federal rules. For the same FLSA-only rules in the other big southern state, see{" "}
          <Link href="/blog/how-is-overtime-calculated-in-texas">how overtime is calculated in Texas</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
