import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-to-calculate-unpaid-overtime-back-pay")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "How do I calculate unpaid overtime?",
    a: "Work it out week by week: for each week, take the unpaid overtime hours and multiply by 1.5 times your regular rate if you were never paid for those hours, or by 0.5 times your regular rate if you were paid straight time and only the premium is missing. Add the weeks together. Hours cannot be averaged across weeks, and the regular rate includes nondiscretionary bonuses, commissions, and shift differentials, not just your base wage.",
  },
  {
    q: "What is the difference between 1.5x and 0.5x for unpaid overtime?",
    a: "If you were never paid at all for the overtime hours, you are owed the full time-and-a-half rate — 1.5 times your regular rate per hour. If you were paid straight time for those hours, you have already received the 1.0 part, so you are owed only the missing 0.5 premium per hour. The 0.5 figure is not a smaller entitlement; it is the remainder after what you were already paid.",
  },
  {
    q: "How far back can I claim unpaid overtime?",
    a: "Under the FLSA, the lookback period is two years, or three years if the violation was willful (29 USC 255). That means you can generally recover unpaid overtime from the two years before you file a claim — or three years if the employer knew, or showed reckless disregard for whether, its conduct was unlawful.",
  },
  {
    q: "What are liquidated damages for unpaid overtime?",
    a: "Liquidated damages are an additional amount equal to the unpaid wages themselves, awarded under 29 USC 216(b), unless the employer proves it acted in good faith with reasonable grounds for believing it complied. In practice, a $5,000 unpaid overtime claim is usually worth about $10,000 before attorney fees — and the employer also pays the worker's attorney fees.",
  },
  {
    q: "Do bonuses and shift differentials count in my regular rate?",
    a: "Yes, if they are nondiscretionary. The regular rate includes your base wage plus nondiscretionary bonuses, commissions, and shift differentials, averaged across the week. A purely discretionary bonus, such as a surprise year-end gift with no prior promise, is not included. If your employer left differentials or bonuses out of the regular rate, your overtime was underpaid even if the hours were right.",
  },
  {
    q: "Where do I file a claim for unpaid overtime?",
    a: "You can file a complaint with the DOL Wage and Hour Division, which investigates and can recover back wages on your behalf, or you can bring a private claim, usually with an employment attorney — in FLSA cases the employer pays the worker's attorney fees if the worker wins. Keep your own records of hours worked and pay received, because they matter if the employer's records are incomplete. This guide is general information, not legal advice.",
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
          Unpaid overtime is not a rounding error. It is wages you earned and were not paid, and the law gives you a way to work out exactly how much, week by week, and to recover it — usually doubled. This guide shows the calculation, with the arithmetic laid out step by step, so you can put a real number on what you are owed before you talk to anyone about it.
        </p>
        <p>
          The headline answer: <strong>unpaid overtime is your unpaid overtime hours times 1.5 times your regular rate if you were never paid for those hours, or times 0.5 if you were paid straight time — worked out week by week. A $20-an-hour worker owed 10 hours a week for 20 weeks is owed $6,000, before liquidated damages.</strong>
        </p>
        <p>
          This is general information about a money-owed claim, not legal advice. If you are considering a claim, talk to the DOL Wage and Hour Division or an employment attorney.
        </p>

        <h2>The Two Rates: 1.5x if Never Paid, 0.5x if Paid Straight Time</h2>
        <p>
          The first thing to establish is what you were actually paid for the overtime hours, because it decides which multiplier applies. If you were never paid anything for those hours — they were off the clock, deleted from the timesheet, or simply never entered — you are owed the full time-and-a-half rate: 1.5 times your regular rate for each hour. If you were paid straight time for those hours, you have already received the 1.0 part of the rate, and you are owed only the missing premium: 0.5 times your regular rate for each hour.
        </p>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Never paid: Back Pay = Unpaid OT Hours × Regular Rate × 1.5</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Paid straight time: Back Pay = Unpaid OT Hours × Regular Rate × 0.5</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Total = sum of each week, calculated separately — never averaged across weeks</p>
        </div>
        <p>
          The 0.5 multiplier catches people out because it looks small, but it is not a discount: it is the remainder after what was already paid. A worker paid straight time for 200 overtime hours at $20 an hour has already received 200 x $20 = $4,000 for those hours; the $2,000 premium on top is what brings the total to the $6,000 the hours were actually worth.
        </p>

        <h2>Week by Week — Hours Cannot Be Averaged Across Weeks</h2>
        <p>
          The FLSA workweek is a fixed 168-hour period, and overtime is worked out within each week separately. A 50-hour week followed by a 30-hour week is 10 hours of overtime in the first week, not an 80-hour fortnight with no overtime. An employer cannot average a heavy week against a light week to make the overtime disappear, and neither can you when working out what you are owed. Go through your records week by week, count the unpaid overtime hours in each week, and add the weeks up.
        </p>
        <p>
          Paid time off does not count as hours worked toward the 40-hour threshold, so a week with a paid holiday and 42 hours actually worked has only 2 overtime hours, not 10. Keep that distinction in mind when you reconstruct past weeks from pay stubs.
        </p>

        <h2>Your Regular Rate Is More Than Your Base Wage</h2>
        <p>
          The regular rate is not always your hourly wage. It includes nondiscretionary bonuses, commissions, and shift differentials, averaged across the week — see our glossary page on the{" "}
          <Link href="/glossary/regular-rate-of-pay">regular rate of pay</Link>. If you earned a $2-an-hour night differential and worked overtime on night shifts, your regular rate for those weeks is higher than your base rate, and your overtime was underpaid even if the hours were counted correctly. A purely discretionary bonus — a surprise year-end gift with no prior promise — is not included. If your pay includes differentials, commissions, or bonuses, use the{" "}
          <Link href="/tools/weighted-overtime-calculator">Weighted Overtime Calculator</Link>{" "}
          to work out the correct regular rate before you apply the multipliers in this guide.
        </p>

        <h2>Worked Example 1: $20 an Hour, 10 Unpaid Hours a Week for 20 Weeks</h2>
        <p>
          A worker earning $20 an hour works 10 unpaid overtime hours every week for 20 weeks, and was never paid for those hours at all. First, the overtime rate: $20 x 1.5 = <strong>$30 an hour</strong>. Total unpaid overtime hours: 10 hours x 20 weeks = <strong>200 hours</strong>. Back pay owed: 200 x $30 = <strong>$6,000</strong>.
        </p>
        <p>
          If the same worker had been paid straight time for those hours, the calculation changes to the premium only: 200 hours x ($20 x 0.5) = 200 x $10 = <strong>$2,000</strong> owed on top of the $4,000 already received. Either way the hours were worth $6,000 in total; the difference is only in how much has already been paid.
        </p>

        <h2>Worked Example 2: $25 an Hour, 5 Unpaid Hours a Week for a Year</h2>
        <p>
          A worker earning $25 an hour works 5 unpaid overtime hours a week, every week, for 52 weeks, and was never paid for them. The overtime rate is $25 x 1.5 = <strong>$37.50 an hour</strong>. Total unpaid hours: 5 x 52 = <strong>260 hours</strong>. Back pay owed: 260 x $37.50 = <strong>$9,750</strong>.
        </p>
        <p>
          If the worker had been paid straight time, the amount still owed would be the premium only: 260 x ($25 x 0.5) = 260 x $12.50 = <strong>$3,250</strong>, on top of the 260 x $25 = $6,500 already received. Five hours a week does not sound like much; over a year it is nearly $10,000 of wages.
        </p>

        <h2>Worked Example 3: The Full Two-Year Lookback</h2>
        <p>
          The FLSA lookback period is two years, or three years if the violation was willful (29 USC 255). Take the worker from Example 1 — $20 an hour, 10 unpaid overtime hours a week, never paid — and extend the pattern over the full two-year lookback of 104 weeks. Total unpaid hours: 10 x 104 = <strong>1,040 hours</strong>. Back pay: 1,040 x $30 = <strong>$31,200</strong>.
        </p>
        <p>
          If the violation was willful, the lookback stretches to three years, or 156 weeks. Total unpaid hours: 10 x 156 = <strong>1,560 hours</strong>. Back pay: 1,560 x $30 = <strong>$46,800</strong>. That is before liquidated damages, which are covered next — and it is why the lookback period, not just the weekly rate, is worth establishing early.
        </p>

        <BlogToolCTA
          toolName="Overtime Calculator"
          toolPath="/tools/overtime-calculator"
          blurb="Work out your overtime pay at time and a half for any rate and hours, then multiply across the weeks you were underpaid to build your back-pay total."
        />

        <h2>Liquidated Damages: The Amount Usually Doubles</h2>
        <p>
          Under 29 USC 216(b), a worker who recovers unpaid overtime is also entitled to liquidated damages equal to the unpaid wages themselves, unless the employer proves it acted in good faith and had reasonable grounds for believing it was complying. In practice, that good-faith defence is hard for an employer to establish where hours were systematically left off the clock or a whole group was misclassified — which is why, as a rule of thumb, a $5,000 unpaid overtime claim is usually worth about <strong>$10,000</strong> before attorney fees.
        </p>
        <p>
          Apply that to Example 1: $6,000 of unpaid wages, plus $6,000 of liquidated damages, is <strong>$12,000</strong> in total. And the employer also pays the worker's attorney fees if the worker wins, which is what makes these claims viable for workers who could never afford to litigate a $6,000 claim on their own. The figures in this guide are the wages and the damages; a claim may also involve state-law penalties on top, depending on where you live.
        </p>

        <h2>How to Build Your Claim, Step by Step</h2>
        <table>
          <thead>
            <tr>
              <th>Step</th>
              <th>What to do</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. Establish non-exempt status</td>
              <td>Work through the three FLSA tests in our guide on exempt vs non-exempt employees, or on whether salaried employees get overtime if you are salaried</td>
            </tr>
            <tr>
              <td>2. Reconstruct your hours</td>
              <td>Week by week, from pay stubs, timesheets, schedules, messages, and your own notes — hours actually worked, not paid time off</td>
            </tr>
            <tr>
              <td>3. Work out your regular rate</td>
              <td>Base wage plus nondiscretionary bonuses, commissions, and shift differentials for each week</td>
            </tr>
            <tr>
              <td>4. Apply the right multiplier</td>
              <td>1.5x for hours never paid, 0.5x for hours paid straight time, week by week</td>
            </tr>
            <tr>
              <td>5. Check the lookback</td>
              <td>Two years, or three if willful — note when the pattern started and whether the employer knew</td>
            </tr>
            <tr>
              <td>6. Add liquidated damages</td>
              <td>An equal amount on top, unless the employer proves good faith</td>
            </tr>
            <tr>
              <td>7. Get advice before filing</td>
              <td>DOL Wage and Hour Division complaint, or an employment attorney — this guide is not legal advice</td>
            </tr>
          </tbody>
        </table>
        <p>
          Your own records matter more than most workers expect. Employers are required to keep records of hours and wages, but where those records are missing or incomplete, a worker's own reasonable reconstruction — contemporaneous notes, calendars, messages about shifts — carries real weight. Start keeping notes now, even if you are not sure you will file: it costs nothing, and it is very hard to reconstruct two years of hours from memory later.
        </p>
        <p>
          If you are a salaried worker who was treated as exempt, start with our guide on{" "}
          <Link href="/blog/do-salaried-employees-get-overtime">whether salaried employees get overtime</Link>{" "}
          to establish whether you were non-exempt in the first place, and our guide on{" "}
          <Link href="/blog/exempt-vs-non-exempt-employee">exempt vs non-exempt status</Link>{" "}
          for the three tests. The calculation in this guide only helps once the classification question is settled.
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
          The short version: unpaid overtime is hours times 1.5 times your regular rate if never paid, or 0.5 times if you were paid straight time, worked out week by week with no averaging across weeks. A $20-an-hour worker owed 10 hours a week for 20 weeks is owed $6,000 — $12,000 with liquidated damages. The FLSA lookback is two years, or three if willful, and the employer pays your attorney fees if you win. This is general information, not legal advice.
        </p>
        <p>
          To work out your own numbers, use the{" "}
          <Link href="/tools/overtime-calculator">Overtime Calculator</Link>{" "}
          for the time-and-a-half rate, the{" "}
          <Link href="/tools/weighted-overtime-calculator">Weighted Overtime Calculator</Link>{" "}
          if your regular rate includes differentials or bonuses, and the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>{" "}
          to see what the recovered pay would look like after tax. If you think you have a claim, contact the DOL Wage and Hour Division or an employment attorney.
        </p>
      </BlogArticleLayout>
    </>
  );
}
