import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "nurse-overtime-12-hour-shifts")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Do nurses get overtime for working a 12-hour shift?",
    a: "Not automatically. Under the FLSA, federal overtime is based on hours worked in a workweek, not on the length of a single shift. A nurse working three 12-hour shifts — 36 hours — has worked no overtime under federal law. Overtime starts after 40 hours in the workweek. Some hospitals use the 8-and-80 system instead, under which hours over 8 in a day do earn overtime.",
  },
  {
    q: "How many hours is 3x12 for a nurse?",
    a: "Three 12-hour shifts is 36 hours a week, which is 4 hours short of the 40-hour federal overtime threshold. That is why a standard 3x12 schedule pays straight time for all 36 hours under the FLSA, with no overtime premium.",
  },
  {
    q: "What is the 8-and-80 rule for nurses?",
    a: "The 8-and-80 rule is an alternative overtime system the FLSA allows for hospitals and residential care facilities. Overtime is paid for hours over 8 in a workday and for hours over 80 in a 14-day work period, instead of the usual over-40-in-a-week rule. It requires a prior agreement between the employer and the employee, and it usually pays more overtime on a 12-hour-shift schedule than the weekly rule does.",
  },
  {
    q: "Are nurses exempt from overtime?",
    a: "Hourly registered nurses are generally nonexempt under the FLSA, according to DOL Fact Sheet #17N, which means they are entitled to overtime pay. A nurse paid on a salary basis could be exempt if the salary-level and duties tests are met — for example, an advanced-practice nurse in a bona fide professional role — but bedside RNs paid hourly are normally nonexempt.",
  },
  {
    q: "Does shift differential count toward overtime pay?",
    a: "Yes. Shift differentials — the extra pay for nights, weekends, or holidays — must be included in your regular rate of pay before overtime is calculated. If your base rate is $38 an hour and you earn a $3 night differential, your regular rate for overtime purposes is based on the combined earnings, not on $38 alone.",
  },
  {
    q: "What is the overtime rate for a nurse earning $38 an hour?",
    a: "The overtime rate is 1.5 times the regular rate. At a $38 base rate with no differential, the overtime rate is $38 x 1.5 = $57 an hour. If a night differential raises the regular rate to $41 an hour, the overtime rate is $41 x 1.5 = $61.50 an hour.",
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
          Twelve-hour shifts are the norm in nursing, and they create the most common overtime misunderstanding in the profession: the idea that a 12-hour shift automatically means overtime pay. It does not — at least not under federal law. The FLSA counts overtime by the week, not by the shift, so a standard 3×12 schedule of 36 hours earns no federal overtime at all. But hospitals have a second system, the 8-and-80 rule, that changes the answer entirely, and shift differentials change the rate on top of that. This guide works through all of it with real numbers: 3×12 versus 4×12, the 8-and-80 comparison, and how a night differential flows into your overtime rate.
        </p>
        <p>
          The short answer: a 12-hour nursing shift does <strong>not</strong> automatically mean overtime. Federal overtime starts after <strong>40 hours in a workweek</strong> at 1.5 times your regular rate — and your regular rate must include your shift differential first.
        </p>

        <h2>The Federal Rule: Overtime Is Weekly, Not Daily</h2>
        <p>
          Under the FLSA, a non-exempt employee earns overtime — 1.5 times the regular rate — for hours worked over 40 in a workweek. There is no federal daily overtime rule. A 12-hour shift is simply 12 hours of work; what matters is how many hours you work across the whole week. That is the whole reason the 3×12 schedule is so common in hospitals: three 12-hour shifts add up to 36 hours, which sits neatly under the 40-hour threshold, so the hospital owes no overtime premium at all.
        </p>
        <p>
          Hourly registered nurses are generally nonexempt under the FLSA (DOL Fact Sheet #17N), which means the overtime rule applies to them. A salaried nurse could be exempt if the salary-level and duties tests are met, but a bedside RN paid by the hour is normally entitled to overtime once the weekly threshold is crossed.
        </p>

        <h2>The Formula</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formulas</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Regular Rate = (Base Pay + Shift Differentials) ÷ Hours Worked</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Overtime Rate = Regular Rate × 1.5</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Weekly Pay = (40 × Regular Rate) + (OT Hours × Overtime Rate)</p>
        </div>

        <h3>Worked example 1: 3×12 shifts — 36 hours, no overtime</h3>
        <p>
          You are an RN earning $38 an hour, working three 12-hour day shifts a week. Your hours are 3 × 12 = <strong>36 hours</strong>, which is under the 40-hour threshold, so there is no federal overtime. Your weekly pay is 36 × $38 = <strong>$1,368</strong>, all at straight time. The four extra hours in each shift — the hours past 8 — earn no premium under the weekly rule. If that feels wrong, it is because most people assume overtime is daily. Federally, it is not.
        </p>

        <h3>Worked example 2: 4×12 shifts — 48 hours, 8 overtime hours</h3>
        <p>
          Pick up a fourth 12-hour shift and the picture changes. Your hours are 4 × 12 = <strong>48 hours</strong>, so 8 of them are overtime. At a $38 base rate with no differential, your overtime rate is $38 × 1.5 = <strong>$57 an hour</strong>. Your weekly pay is 40 × $38 + 8 × $57 = $1,520 + $456 = <strong>$1,976</strong>. The fourth shift alone is worth 12 hours of pay, but 8 of those hours carry the premium: 4 × $38 + 8 × $57 = $152 + $456 = $608 for that shift, compared with $456 for a straight-time 12-hour shift.
        </p>

        <BlogToolCTA
          toolName="Overtime Calculator"
          toolPath="/tools/overtime-calculator"
          blurb="Enter your hourly rate, your shifts, and your differentials, and see your weekly pay with overtime worked out for you."
        />

        <h2>Shift Differentials Change Your Overtime Rate</h2>
        <p>
          This is the detail that costs nurses money when it is missed. A shift differential — the extra pay for nights, weekends, or holidays — must be included in your regular rate of pay <em>before</em> overtime is calculated. The overtime rate is 1.5 times the regular rate, and the regular rate is your total straight-time earnings divided by your total hours worked. If your differential is left out, your overtime rate is too low.
        </p>
        <h3>Worked example 3: 4×12 night shifts with a $3 differential</h3>
        <p>
          Same schedule as example 2 — four 12-hour shifts, 48 hours — but all four are night shifts paying a $3-an-hour differential on top of the $38 base rate. First, your straight-time earnings: 48 × $38 = $1,824 in base pay, plus 48 × $3 = $144 in differentials, for a total of $1,824 + $144 = <strong>$1,968</strong>. Your regular rate is $1,968 ÷ 48 = <strong>$41.00 an hour</strong>. Your overtime rate is $41 × 1.5 = <strong>$61.50 an hour</strong>. Your weekly pay is 40 × $41 + 8 × $61.50 = $1,640 + $492 = <strong>$2,132</strong> — $156 more than the $1,976 you would earn without the differential. Of that $156, $120 is the differential on the 40 straight-time hours and $36 is the differential&apos;s effect on the overtime hours alone (8 hours × $3 × 1.5). If your hospital calculates overtime on the $38 base rate instead of the $41 regular rate, your pay stub is short.
        </p>
        <p>
          The same principle applies to weighted overtime when you work at two different rates in the same week — for example, a mix of day shifts and night shifts, or shifts at two different facilities. Our{" "}
          <Link href="/tools/weighted-overtime-calculator">Weighted Overtime Calculator</Link>{" "}
          handles that blended-rate calculation, and the{" "}
          <Link href="/glossary/regular-rate-of-pay">regular rate of pay</Link>{" "}
          glossary entry explains exactly what goes into the rate.
        </p>

        <h2>The 8-and-80 Rule: The Hospital Alternative</h2>
        <p>
          The FLSA allows hospitals and residential care facilities to use a different overtime system, the 8-and-80 rule: overtime is paid for hours over 8 in a workday <em>and</em> for hours over 80 in a 14-day work period, instead of the usual over-40-in-a-week rule. It requires a prior agreement between the employer and the employee, and it exists precisely because 12-hour shifts are standard in healthcare — under 8-and-80, the four hours past 8 in every 12-hour shift do earn overtime. See our glossary entry on the{" "}
          <Link href="/glossary/8-and-80-rule">8-and-80 rule</Link>{" "}
          for the full definition.
        </p>
        <h3>Worked example 4: 8-and-80 vs the weekly rule over two weeks</h3>
        <p>
          Take a two-week stretch: week 1 is four 12-hour night shifts (48 hours), week 2 is three 12-hour night shifts (36 hours) — 84 hours in total, all at a $38 base rate with a $3 night differential. Your straight-time earnings are 84 × $38 + 84 × $3 = $3,192 + $252 = <strong>$3,444</strong>, so your regular rate is $3,444 ÷ 84 = <strong>$41.00 an hour</strong>.
        </p>
        <p>
          Under the <strong>weekly rule</strong>, only week 1 crosses 40 hours: 8 overtime hours. Your pay is week 1, 48 × $41 + 8 × $20.50 premium = $1,968 + $164 = $2,132, plus week 2, 36 × $41 = $1,476, for a two-week total of <strong>$3,608</strong>.
        </p>
        <p>
          Under <strong>8-and-80</strong>, every 12-hour shift produces 4 hours over 8, so 7 shifts × 4 = <strong>28 overtime hours</strong>. (The 4 hours over 80 in the 14-day period are already inside those 28 daily overtime hours, so they are not counted twice.) The overtime premium is 28 × $41 × 0.5 = <strong>$574</strong>, and your two-week pay is $3,444 + $574 = <strong>$4,018</strong> — $410 more than the weekly rule pays for the same 84 hours. That gap is why it matters which system your hospital uses, and why you should ask.
        </p>
        <table>
          <thead>
            <tr>
              <th>System</th>
              <th>Overtime hours (14 days)</th>
              <th>Two-week pay</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Weekly rule (over 40/week)</td>
              <td>8</td>
              <td>$3,608</td>
            </tr>
            <tr>
              <td>8-and-80 rule</td>
              <td>28</td>
              <td>$4,018</td>
            </tr>
          </tbody>
        </table>

        <h2>What to Check on Your Pay Stub</h2>
        <p>
          Four things, in order. First, which overtime system applies to you — the weekly rule or 8-and-80? Your offer letter or union contract should say. Second, does your regular rate include your differentials? Add up your base pay and differentials for the week and divide by your hours; if the result is higher than your base rate, your overtime rate should be based on the higher figure. Third, are meal breaks unpaid and properly excluded, and are short rest breaks counted as hours worked? And fourth, if you work in California, remember that state law adds daily overtime on top of the federal rules — see our guide on{" "}
          <Link href="/blog/how-is-overtime-calculated-in-california">how overtime is calculated in California</Link>. If any of the numbers look off, run your own calculation through the{" "}
          <Link href="/tools/overtime-calculator">Overtime Calculator</Link>{" "}
          before raising it with payroll.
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
          The short version: a 12-hour nursing shift does not automatically mean overtime — federal overtime starts after 40 hours a week, so a 3×12 schedule of 36 hours earns no premium, while a 4×12 schedule of 48 hours earns 8 overtime hours. Shift differentials must be included in your regular rate before overtime is calculated, and the 8-and-80 rule used by many hospitals pays overtime for hours over 8 in a day, which is worth substantially more on a 12-hour schedule.
        </p>
        <p>
          To work out your own week, use the{" "}
          <Link href="/tools/overtime-calculator">Overtime Calculator</Link>{" "}
          with your rate and your differentials, or the{" "}
          <Link href="/tools/weighted-overtime-calculator">Weighted Overtime Calculator</Link>{" "}
          if you work at more than one rate. And if your hospital uses 8-and-80, read the{" "}
          <Link href="/glossary/8-and-80-rule">8-and-80 rule</Link>{" "}
          glossary entry to see exactly how the 14-day period is counted.
        </p>
      </BlogArticleLayout>
    </>
  );
}
