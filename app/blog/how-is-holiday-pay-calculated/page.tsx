import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-is-holiday-pay-calculated")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Is holiday pay required by federal law?",
    a: "No. The FLSA does not require private employers to pay employees for holidays they do not work, or to pay a premium for working on a holiday. Holiday pay is entirely a matter of employer policy, an employment contract, or a union agreement. Federal, state, and local government employers are a different story — many of them do pay for holidays by law or regulation.",
  },
  {
    q: "How is holiday pay calculated for a day off?",
    a: "If your employer pays for the holiday, the usual calculation is your regular hourly rate times the hours in your normal shift. At $20 an hour with an 8-hour shift, that is $20 x 8 = $160 for the day. Part-time employees are typically paid for the hours they would normally have worked that day.",
  },
  {
    q: "How much do you get paid if you work on a holiday?",
    a: "It depends on your employer's policy. The most common arrangements are time and a half (1.5x) or double time (2x) for the hours worked. At $20 an hour for an 8-hour holiday shift, time and a half pays $240 and double time pays $320. Some employers pay both the premium rate and the day's holiday pay on top, which would be $240 + $160 = $400 at time and a half.",
  },
  {
    q: "Do holiday hours count toward overtime?",
    a: "Unworked holiday hours do not count toward the 40-hour overtime threshold under federal law (29 CFR 778.218). If you take Monday off as a paid holiday and work 40 hours Tuesday through Friday, you have 40 hours worked and no federal overtime, even though you were paid for 48 hours that week. Hours you actually work on a holiday do count as hours worked.",
  },
  {
    q: "Do salaried employees get holiday pay?",
    a: "Salaried employees normally receive the same paycheck whether or not a holiday falls in the pay period — the holiday is effectively baked into their salary. They only get extra pay for working a holiday if their employer promises it, for example a holiday premium in a policy or contract.",
  },
  {
    q: "What if my employer pays holiday pay only if I work the day before and after?",
    a: "That is a common and generally lawful policy. Many employers require you to work your scheduled shifts immediately before and after the holiday to qualify for holiday pay, to discourage people from stretching the holiday into a longer break. The exact rule is set by your employer's written policy, so check your handbook.",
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
          Holiday pay is one of the most misunderstood parts of a paycheck, because the answer most people expect — that the law guarantees it — is wrong. Federal law does not require a private employer to pay you for a holiday you do not work, and it does not require any premium for working one. What you actually get depends entirely on your employer's policy, your contract, or a union agreement. This guide works through the three scenarios that matter: the day off with pay, working the holiday at time and a half, and working it at double time — all at $20 an hour, with the arithmetic shown — plus the overtime interaction that most guides bury.
        </p>
        <p>
          The short answer: a paid day off is your regular rate times your shift hours — <strong>$160 for an 8-hour shift at $20 an hour</strong>. Working the holiday is usually <strong>$240 at time and a half</strong> or <strong>$320 at double time</strong> for that same shift. Which one applies to you is a question for your employee handbook, not for the FLSA.
        </p>

        <h2>The One Rule That Governs Everything: It Is Policy, Not Law</h2>
        <p>
          The Fair Labor Standards Act (FLSA) sets the federal minimum wage and the federal overtime rule — time and a half after 40 hours worked in a workweek — but it says nothing about holidays. A private employer is not required to close on a holiday, not required to pay you for a holiday you do not work, and not required to pay extra if you do work it. If your employer pays holiday pay at all, it is because they chose to, because they promised it in a contract, or because a collective bargaining agreement requires it.
        </p>
        <p>
          That matters for two practical reasons. First, the details vary enormously: some employers pay for six holidays a year, others pay for twelve; some pay time and a half for working, others pay double time; some pay both the premium and the day's pay. Second, because holiday pay is a policy benefit rather than a legal right, your employer can usually set conditions on it — the most common being that you must work your scheduled shifts immediately before and after the holiday to qualify. Check your handbook before assuming anything about your holiday pay.
        </p>

        <h2>The Formula: Three Scenarios at $20 an Hour</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formulas</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Day off with pay = Regular Rate × Shift Hours</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Worked holiday (1.5×) = Regular Rate × 1.5 × Shift Hours</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Worked holiday (2×) = Regular Rate × 2 × Shift Hours</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>Scenario</th>
              <th>Calculation</th>
              <th>Pay for the day</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Day off, paid</td>
              <td>$20 × 8 hours</td>
              <td>$160</td>
            </tr>
            <tr>
              <td>Worked, time and a half</td>
              <td>$20 × 1.5 × 8 hours</td>
              <td>$240</td>
            </tr>
            <tr>
              <td>Worked, double time</td>
              <td>$20 × 2 × 8 hours</td>
              <td>$320</td>
            </tr>
            <tr>
              <td>Worked at 1.5× plus the day&apos;s pay</td>
              <td>$240 + $160</td>
              <td>$400</td>
            </tr>
            <tr>
              <td>Worked at 2× plus the day&apos;s pay</td>
              <td>$320 + $160</td>
              <td>$480</td>
            </tr>
          </tbody>
        </table>

        <h3>Worked example 1: the day off with pay</h3>
        <p>
          You normally work 8-hour shifts at $20 an hour, and Thanksgiving is a paid holiday at your company. You do not work that day. Your holiday pay is your regular rate times your normal shift: $20 × 8 = <strong>$160</strong>. If you work your other four days that week, your weekly pay is 4 × $160 + $160 holiday pay = <strong>$800</strong> — the same as a normal 40-hour week, even though you only worked 32 hours.
        </p>

        <h3>Worked example 2: working the holiday at time and a half</h3>
        <p>
          Same wage, but your employer needs you on Thanksgiving and pays time and a half for holiday work. Your holiday rate is $20 × 1.5 = <strong>$30 an hour</strong>, and for the 8-hour shift that is $30 × 8 = <strong>$240</strong>. If that is your only extra arrangement, your week — four normal days plus the holiday shift — pays 4 × $160 + $240 = <strong>$880</strong>.
        </p>

        <h3>Worked example 3: working the holiday at double time, plus the day&apos;s pay</h3>
        <p>
          Some employers, particularly those with union contracts, pay both the premium rate for the hours worked and the holiday pay for the day itself. At double time, the worked shift pays $20 × 2 × 8 = <strong>$320</strong>, and the holiday pay adds another $160, for <strong>$480</strong> for the day. The same week as above — four normal days plus the holiday — pays 4 × $160 + $480 = <strong>$1,120</strong>. The gap between the three scenarios for a single holiday shift is large: $160, $240, $320, or $480 depending on your employer's policy, which is why the handbook matters more than any general rule.
        </p>

        <BlogToolCTA
          toolName="Holiday Pay Calculator"
          toolPath="/tools/holiday-pay-calculator"
          blurb="Work out your holiday pay for your own wage, shift length, and holiday rate — day off, time and a half, or double time — in seconds."
        />

        <h2>The Overtime Interaction Most Guides Bury</h2>
        <p>
          Here is the part that catches people out on their paycheck. Unworked holiday hours do <strong>not</strong> count toward the 40-hour federal overtime threshold (29 CFR 778.218). Overtime is based on hours actually worked, and a paid day off is not hours worked. So if you take Monday off as a paid holiday and work 40 hours Tuesday through Friday, you have 40 hours worked and <strong>no federal overtime</strong>, even though you were paid for 48 hours that week.
        </p>
        <h3>Worked example: paid holiday plus 40 hours worked</h3>
        <p>
          Monday is a paid holiday ($160). Tuesday through Friday you work 10 hours a day — 40 hours at $20 an hour, or $800. Your total for the week is $160 + $800 = <strong>$960</strong>, with zero overtime, because your hours worked are exactly 40. Many people expect time and a half on the hours over 32, but the law counts only hours worked, and the holiday hours are not worked hours.
        </p>
        <h3>Worked example: working the holiday and hitting overtime</h3>
        <p>
          Now suppose you work the holiday Monday at time and a half (8 hours, $240) and then work 40 hours Tuesday through Saturday. Your hours worked are 8 + 40 = 48, so 8 of them are overtime hours. The holiday hours were already paid at the $30 premium rate, and the Saturday hours — the ones over 40 — are also paid at $30 an hour. The week pays: Monday $240, Tuesday through Friday 32 × $20 = $640, Saturday 8 × $30 = $240, for a total of <strong>$1,120</strong>. Note that federal law does not require the premium to be stacked — the same hour is not paid at both the holiday premium and the overtime premium. One premium per hour is enough under the FLSA, though a contract or state law can require more.
        </p>

        <h2>Salaried Employees and Holiday Pay</h2>
        <p>
          If you are salaried, a holiday normally changes nothing on your paycheck: you receive the same salary whether or not a holiday falls in the pay period, because the holiday is effectively baked into your annual pay. A salaried employee earning $62,400 a year receives $1,200 a week, holiday or not.
        </p>
        <p>
          The exception is when the employer promises extra pay for working a holiday. Some employers pay salaried non-exempt employees a holiday premium for hours worked on the holiday, and some pay a flat holiday bonus. If nothing is promised, working the holiday costs you nothing extra and earns you nothing extra — the same paycheck arrives either way.
        </p>

        <h2>Part-Time Workers and Holiday Pay</h2>
        <p>
          Part-time employees are usually paid for the hours they would normally have worked on the holiday. If you normally work 4-hour shifts at $20 an hour, a paid holiday is worth $20 × 4 = <strong>$80</strong>, not the $160 a full-time colleague receives. Some employers pay part-timers a pro-rated amount, and some pay no holiday pay to part-timers at all — again, it is policy, so check the handbook.
        </p>

        <h2>What to Check Before a Holiday</h2>
        <p>
          Three questions settle almost every holiday-pay dispute before it starts. First, which holidays does your employer pay for? Second, what is the rate for working one — straight time, time and a half, or double time — and is the day's holiday pay added on top? Third, is there a qualifying condition, such as working the shifts before and after the holiday? Get those three answers in writing from your handbook or HR, and then run your own numbers through the{" "}
          <Link href="/tools/holiday-pay-calculator">Holiday Pay Calculator</Link>{" "}
          so you know what to expect on your pay stub. If you also work extra hours that week, see our guide on{" "}
          <Link href="/blog/how-to-calculate-overtime-pay">how to calculate overtime pay</Link>{" "}
          to work out how the holiday hours interact with the 40-hour threshold.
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
          The short version: federal law does not require holiday pay — it is entirely down to employer policy. A paid day off is your regular rate times your shift hours ($160 for an 8-hour shift at $20 an hour), working the holiday is usually $240 at time and a half or $320 at double time, and unworked holiday hours do not count toward the 40-hour overtime threshold. Salaried employees normally see no change on their paycheck for a holiday at all.
        </p>
        <p>
          To work out your own numbers, use the{" "}
          <Link href="/tools/holiday-pay-calculator">Holiday Pay Calculator</Link>{" "}
          with your wage, shift length, and holiday rate. And if your holiday week also includes extra hours, check{" "}
          <Link href="/blog/how-to-calculate-overtime-pay">how to calculate overtime pay</Link>{" "}
          to make sure the overtime is worked out on hours actually worked, not hours paid.
        </p>
      </BlogArticleLayout>
    </>
  );
}
