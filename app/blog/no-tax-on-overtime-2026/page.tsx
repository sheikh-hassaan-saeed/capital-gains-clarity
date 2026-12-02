import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "no-tax-on-overtime-2026")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Is overtime really tax-free in 2026?",
    a: "No. Overtime is not tax-free. The law created a federal income tax deduction for the overtime premium only — the extra half in time and a half — up to $12,500 a year for single filers and $25,000 for married couples filing jointly, for tax years 2025 through 2028. Your overtime pay is still withheld from your paycheck, and it is still subject to Social Security and Medicare taxes and to state income tax in most states.",
  },
  {
    q: "What part of my overtime pay is deductible?",
    a: "Only the premium, which is the extra 0.5 times your regular hourly rate on FLSA overtime hours. If you earn $20 an hour, your overtime rate is $30 an hour, and $10 of each overtime hour is the premium that may qualify for the deduction. The other $20 of each overtime hour is ordinary wages and is fully taxable.",
  },
  {
    q: "What is the cap on the no-tax-on-overtime deduction?",
    a: "The deduction is capped at $12,500 a year for single filers and $25,000 a year for married couples filing jointly. It phases out once your modified adjusted gross income goes above $150,000 single or $300,000 joint, and it only applies to tax years 2025 through 2028 unless Congress extends it.",
  },
  {
    q: "Do I still pay Social Security and Medicare tax on overtime?",
    a: "Yes. The deduction is a federal income tax deduction only. Social Security at 6.2% and Medicare at 1.45% still apply to all of your overtime pay, including the premium. State income tax also still applies in most states, because most states do not follow this federal deduction.",
  },
  {
    q: "How do I claim the overtime deduction?",
    a: "You claim it on your federal tax return. For 2026 income, your employer must report your qualified overtime compensation in Box 12 of your W-2 using code TT, under IRS Fact Sheet 2026-13 issued in August 2026. That figure is the starting point for the deduction; keep your pay stubs as well, in case the W-2 figure needs checking.",
  },
  {
    q: "Does daily overtime or weekend overtime qualify?",
    a: "Only overtime required by the FLSA qualifies — hours worked over 40 in a workweek. State-only overtime, such as California daily overtime for hours over 8 in a day, does not qualify unless those hours also push you over 40 hours in the week. Weekend or holiday hours only qualify if they are FLSA overtime hours.",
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
          You have probably heard that overtime is now tax-free. It is not. The new law gives you a federal income tax <strong>deduction</strong> for part of your overtime pay — not an exemption, and not a refund of the tax already withheld from your paycheck. Only the overtime premium qualifies, only up to a cap, and only if your income is low enough. Your overtime is still withheld, still subject to Social Security and Medicare, and still taxed by most states.
        </p>
        <p>
          The headline answer: <strong>you can deduct the FLSA overtime premium — the extra half in time and a half — up to $12,500 a year ($25,000 if married filing jointly), for tax years 2025 to 2028, phasing out above $150,000 of modified adjusted gross income ($300,000 joint).</strong> Everything else about your overtime pay works exactly as it did before.
        </p>
        <p>
          This is general information about a tax law, not tax advice. If your situation is complicated — multiple jobs, a high income near the phase-out, or state overtime on top of federal overtime — talk to a tax professional before you file.
        </p>

        <h2>Deduction, Not Exemption: What the Law Actually Says</h2>
        <p>
          The provision comes from the One Big Beautiful Bill Act, signed July 4, 2025, and codified at Internal Revenue Code Section 225. It creates an above-the-line federal income tax deduction for qualified overtime compensation earned in tax years 2025 through 2028. An above-the-line deduction reduces your taxable income; it does not make the income itself tax-free, and it does not change what your employer withholds from your paycheck.
        </p>
        <p>
          Three words in that description do most of the work. <strong>Qualified</strong> means only overtime required by the Fair Labor Standards Act — hours over 40 in a workweek. <strong>Premium</strong> means only the extra half of time and a half. And <strong>federal income tax</strong> means the deduction touches one tax only, leaving Social Security, Medicare, and state income tax exactly where they were.
        </p>

        <h2>Only the Premium Qualifies — the Half, Not the Whole Hour</h2>
        <p>
          Time and a half is made of two parts: your regular rate (the 1.0) and the overtime premium (the 0.5). Only the premium can be deducted. The base part of every overtime hour is ordinary wages, taxed like any other hour you work.
        </p>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Qualified Premium = Regular Rate × 0.5 × FLSA Overtime Hours</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Deduction = the smaller of (Qualified Premium, $12,500 single / $25,000 joint), reduced above the MAGI phase-out</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Tax Saved = Deduction × Your Marginal Tax Rate</p>
        </div>
        <p>
          The distinction matters because it roughly halves what most people expect the benefit to be. If you earn $20 an hour and work an overtime hour, you are paid $30 for that hour. Only $10 of it — the premium — can be deducted. The other $20 is taxed normally.
        </p>

        <h2>The Caps and the Phase-Out</h2>
        <table>
          <thead>
            <tr>
              <th>Filing status</th>
              <th>Annual cap</th>
              <th>Phase-out starts above</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Single</td>
              <td>$12,500</td>
              <td>$150,000 MAGI</td>
            </tr>
            <tr>
              <td>Married filing jointly</td>
              <td>$25,000</td>
              <td>$300,000 MAGI</td>
            </tr>
          </tbody>
        </table>
        <p>
          MAGI is your modified adjusted gross income — broadly, your adjusted gross income with a few items added back. If your MAGI is above the threshold, the deduction shrinks; how much it shrinks depends on how far above the threshold you are. The deduction is available for tax years 2025 through 2028 and expires after 2028 unless Congress extends it.
        </p>

        <h2>Worked Example 1: $20 an Hour, 10 Overtime Hours a Week</h2>
        <p>
          Take a worker earning $20 an hour who works 10 overtime hours every week of the year. First, the premium: the overtime rate is $20 x 1.5 = $30 an hour, so the premium is $30 − $20 = <strong>$10 an hour</strong>. Over a week, that is $10 x 10 hours = <strong>$100 a week</strong> of qualified premium. Over 52 weeks, that is $100 x 52 = <strong>$5,200 a year</strong>.
        </p>
        <p>
          $5,200 is below the $12,500 single cap, so the full $5,200 is deductible (assuming MAGI is under $150,000). At a 22% marginal tax rate, the deduction is worth $5,200 x 0.22 = <strong>$1,144 in federal income tax saved</strong>. Note what that is not: it is not $1,144 a month, and it is not a refund of all the tax on the overtime. The total overtime pay here is 10 hours x $30 = $300 a week, or $15,600 a year — and only the $5,200 premium portion produces any tax saving.
        </p>

        <h2>Worked Example 2: $30 an Hour, 8 Overtime Hours a Week</h2>
        <p>
          Now a worker earning $30 an hour who works 8 overtime hours a week. The overtime rate is $30 x 1.5 = $45 an hour, so the premium is $45 − $30 = <strong>$15 an hour</strong>. Weekly premium: $15 x 8 = <strong>$120 a week</strong>. Annual premium: $120 x 52 = <strong>$6,240 a year</strong>.
        </p>
        <p>
          That is under the $12,500 cap, so the full $6,240 is deductible. At a 22% marginal rate, the tax saving is $6,240 x 0.22 = <strong>$1,372.80 a year</strong>. The total overtime pay in this example is 8 hours x $45 = $360 a week, or $18,720 a year — and again, only the premium slice of it produces a deduction.
        </p>

        <h2>Worked Example 3: Hitting the Cap — $30 an Hour, 20 Overtime Hours a Week</h2>
        <p>
          A worker earning $30 an hour who works 20 overtime hours a week has a premium of $15 an hour, so the weekly premium is $15 x 20 = <strong>$300 a week</strong>, and the annual premium is $300 x 52 = <strong>$15,600 a year</strong>. That is above the $12,500 single cap, so the deduction is capped at <strong>$12,500</strong> and the extra $3,100 of premium produces no deduction at all.
        </p>
        <p>
          At a 22% marginal rate, the capped deduction is worth $12,500 x 0.22 = <strong>$2,750 in federal income tax saved</strong>. The total overtime pay here is 20 hours x $45 = $900 a week, or $46,800 a year. The cap is the binding limit for anyone who works a lot of overtime at a decent wage — which is exactly the group most likely to assume the whole amount is tax-free. For a married couple filing jointly, the cap would be $25,000, so the full $15,600 premium would be deductible in that case.
        </p>

        <BlogToolCTA
          toolName="No Tax on Overtime Calculator 2026 — Deduction, Premium Only"
          toolPath="/tools/no-tax-on-overtime-calculator"
          blurb="Work out how much of your overtime premium qualifies for the deduction, whether the $12,500 or $25,000 cap binds, and what the deduction is worth at your marginal tax rate."
        />

        <h2>Your Paycheck Does Not Change: Withholding and FICA Still Apply</h2>
        <p>
          Nothing about this law changes what happens on payday. Your employer still withholds federal income tax from your overtime pay, exactly as before, and the deduction is claimed later, on your tax return. If the deduction means you overpaid during the year, the excess comes back as part of your refund — it does not show up in your weekly paycheck.
        </p>
        <p>
          FICA is untouched. Take the first example again: $20 an hour, 10 overtime hours a week, for $300 a week of overtime pay. Social Security at 6.2% is $300 x 0.062 = <strong>$18.60 a week</strong>, and Medicare at 1.45% is $300 x 0.0145 = <strong>$4.35 a week</strong>, for a FICA total of <strong>$22.95 a week</strong> on the overtime alone. Over 52 weeks, that is $15,600 of overtime pay and $15,600 x 0.0765 = <strong>$1,193.40 of FICA</strong> — paid in full, premium included, with no deduction against it. State income tax also still applies in most states, because most states have not adopted this federal deduction.
        </p>

        <h2>What Counts as Qualified Overtime — and What Does Not</h2>
        <p>
          Only overtime required by the FLSA qualifies: hours worked over 40 in a workweek by a non-exempt employee. That definition excludes several kinds of extra pay that people commonly mistake for qualifying overtime. State-only daily overtime — for example, California overtime for hours over 8 in a day — does not qualify unless those hours also take you over 40 in the week. Weekend or holiday premium pay does not qualify unless it is FLSA overtime. Double time does not add a second deduction: only the FLSA premium portion of those hours counts. And self-employed workers do not qualify at all, because the deduction is for employees with W-2 overtime.
        </p>
        <p>
          To work out whether your hours are FLSA overtime in the first place, see our guide on{" "}
          <Link href="/blog/how-to-calculate-overtime-pay">how to calculate overtime pay</Link>{" "}
          and the{" "}
          <Link href="/tools/overtime-calculator">Overtime Calculator</Link>. If your pay includes shift differentials or bonuses, those change your regular rate first — the{" "}
          <Link href="/tools/weighted-overtime-calculator">Weighted Overtime Calculator</Link>{" "}
          handles that — and the premium is then worked out from the corrected regular rate.
        </p>

        <h2>W-2 Box 12, Code TT: How Your Employer Reports It</h2>
        <p>
          From 2026, employers must report qualified overtime compensation in Box 12 of your W-2 using code TT, under IRS Fact Sheet 2026-13 issued in August 2026. That figure is the amount your employer has identified as qualifying premium, and it is the starting point for claiming the deduction. Check it against your own records: if you know your regular rate and your overtime hours, you can work out the premium yourself and compare. If the W-2 figure looks wrong — for example, if it includes state-only daily overtime that should not qualify, or leaves out weeks you know you worked overtime — ask your payroll department first, and keep your pay stubs as evidence.
        </p>

        <h2>Common Mistakes to Avoid</h2>
        <p>
          The most common mistake is deducting the full overtime payment instead of the premium only. At $20 an hour, that error would turn a $5,200 deduction into a $15,600 deduction, and the excess would not survive an audit. The second mistake is assuming FICA is saved too — it is not, as the worked example above shows. The third is claiming state-mandated daily overtime that is not FLSA overtime. The fourth is forgetting the cap and the phase-out: high earners and heavy overtime workers are the ones most likely to overestimate the benefit. And the fifth is expecting a bigger paycheck — the benefit arrives at tax time, not on payday.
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
          The short version: no tax on overtime is a deduction, not an exemption. Only the FLSA overtime premium qualifies, up to $12,500 a year single or $25,000 joint, phasing out above $150,000 MAGI ($300,000 joint), for tax years 2025 to 2028. A worker earning $20 an hour with 10 overtime hours a week has a $5,200 annual premium, worth $1,144 in federal income tax at a 22% marginal rate — while still paying $1,193.40 a year in FICA on that same overtime. This is general information, not tax advice.
        </p>
        <p>
          To work out your own numbers, use the{" "}
          <Link href="/tools/no-tax-on-overtime-calculator">No Tax on Overtime Calculator</Link>{" "}
          for the deduction and the tax saved, the{" "}
          <Link href="/tools/overtime-calculator">Overtime Calculator</Link>{" "}
          for your overtime pay itself, and the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>{" "}
          for what actually lands in your bank account after all taxes.
        </p>
      </BlogArticleLayout>
    </>
  );
}
