import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-is-overtime-calculated-in-new-york")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "How is overtime calculated in New York?",
    a: "New York requires time and a half — 1.5 times your regular rate — for hours worked over 40 in a workweek. Residential employees have a higher threshold of 44 hours. There is no daily overtime rule in New York: a 12-hour shift earns no premium on its own. The calculation is 40 hours at your regular rate plus overtime hours at 1.5 times that rate.",
  },
  {
    q: "Is there daily overtime in New York?",
    a: "No. Unlike California, New York has no daily overtime threshold. Working 12 hours in a single day does not trigger overtime unless your total hours for the workweek exceed 40 (or 44 for residential employees).",
  },
  {
    q: "What is the overtime threshold for residential employees in New York?",
    a: "44 hours a week. Residential employees — workers who live on the employer's premises, such as some building superintendents and domestic workers — earn overtime only for hours over 44 in a workweek, rather than 40.",
  },
  {
    q: "Can I be owed overtime in New York even if I am exempt under federal law?",
    a: "Yes. Some occupations that are exempt from overtime under the FLSA can still be owed overtime under New York law. In those cases, overtime is paid at 1.5 times the state minimum wage, regardless of your regular rate of pay.",
  },
  {
    q: "How is overtime calculated for tipped workers in New York?",
    a: "For tipped food-service workers, overtime is calculated on the rate before the tip credit is subtracted, and then the tip credit is taken off. If your rate before the tip credit is $16 an hour with a $4 tip credit, your overtime rate is $16 x 1.5 = $24, minus the $4 credit, for a cash overtime rate of $20 an hour.",
  },
  {
    q: "What is the spread of hours rule in New York?",
    a: "If your workday spans more than 10 hours from start to finish — including unpaid meal breaks and gaps between split shifts — your employer owes you an extra hour of pay at the state minimum wage rate for that day, on top of your regular pay. It is a separate requirement from overtime, and it applies even if you worked fewer than 40 hours that week.",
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
          New York overtime looks like federal overtime at first glance — time and a half after 40 hours — but the state adds its own rules on top, and those rules are where the money is. Residential employees get a 44-hour threshold instead of 40. Some workers who are exempt under federal law are still owed overtime under New York law. Tipped food-service workers have their own calculation, and the spread-of-hours rule adds an extra hour of pay on long days. This guide works through each one with the arithmetic shown, starting with the New York Department of Labor&apos;s own worked example.
        </p>
        <p>
          The short answer: New York overtime is <strong>1.5 times your regular rate for hours over 40 a week</strong> — 44 for residential employees — with <strong>no daily overtime</strong>, its own rules for tipped workers, and a separate spread-of-hours payment.
        </p>

        <h2>The Basic Formula</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">NY Weekly Pay = (40 × Regular Rate) + (OT Hours × Regular Rate × 1.5)</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Residential: replace 40 with 44</p>
        </div>

        <h3>Worked example 1: the New York Department of Labor example</h3>
        <p>
          The NY Department of Labor&apos;s own example is the cleanest illustration of the rule. A worker earns $10 an hour and works 50 hours in a week. The first 40 hours pay 40 × $10 = <strong>$400</strong>. The 10 overtime hours pay at time and a half — $10 × 1.5 = $15 an hour — for 10 × $15 = <strong>$150</strong>. Total weekly pay is $400 + $150 = <strong>$550</strong>. Every New York overtime calculation follows this shape: straight time up to the threshold, then the premium on the hours above it.
        </p>

        <h3>Worked example 2: 46 hours at $24 an hour</h3>
        <p>
          At a more typical wage, the same shape applies. You earn $24 an hour and work 46 hours. Straight time is 40 × $24 = <strong>$960</strong>. Your overtime rate is $24 × 1.5 = <strong>$36 an hour</strong>, and 6 overtime hours pay 6 × $36 = <strong>$216</strong>. Total weekly pay is $960 + $216 = <strong>$1,176</strong>.
        </p>

        <BlogToolCTA
          toolName="New York Overtime Calculator"
          toolPath="/tools/new-york-overtime-calculator"
          blurb="Enter your hourly rate and your hours — including residential status and tip-credit details — and see your New York overtime pay worked out."
        />

        <h2>The 44-Hour Rule for Residential Employees</h2>
        <p>
          Residential employees — workers who live on the employer&apos;s premises, such as certain building superintendents and domestic workers — have a higher overtime threshold: 44 hours a week instead of 40. The first 44 hours are straight time, and only hours above 44 earn the premium.
        </p>
        <h3>Worked example 3: residential employee, 50 hours at $18 an hour</h3>
        <p>
          A residential employee earns $18 an hour and works 50 hours. Straight time covers 44 hours: 44 × $18 = <strong>$792</strong>. The overtime rate is $18 × 1.5 = <strong>$27 an hour</strong>, and the 6 overtime hours pay 6 × $27 = <strong>$162</strong>. Total weekly pay is $792 + $162 = <strong>$954</strong>. Compare that with a non-residential employee at the same wage and hours, who would earn 40 × $18 + 10 × $27 = $720 + $270 = $990 — the 44-hour threshold costs the residential worker $36 a week at this wage, which is why knowing which category you fall into matters.
        </p>

        <h2>No Daily Overtime in New York</h2>
        <p>
          New York has no daily overtime threshold. A 12-hour shift earns no premium on its own; only the weekly total matters. Work four 12-hour shifts — 48 hours — and you earn 8 overtime hours, but the premium comes from the weekly total crossing 40, not from any single long day. This is the key difference from California, which requires overtime after 8 hours in a day. If you moved from California to New York and kept the same schedule, your overtime pay would drop, because the daily premium no longer applies. See our guide on{" "}
          <Link href="/blog/how-is-overtime-calculated-in-california">how overtime is calculated in California</Link>{" "}
          for the contrast.
        </p>

        <h2>FLSA-Exempt Workers Can Still Be Owed Overtime in New York</h2>
        <p>
          One of the most useful New York quirks is that the state&apos;s overtime rules are broader than the federal ones. Some occupations that are exempt from overtime under the FLSA can still be owed overtime under New York law. When that happens, the overtime is paid at 1.5 times the <strong>state minimum wage</strong>, regardless of the worker&apos;s regular rate of pay. That is a different number from the federal calculation — the rate is anchored to the state minimum wage, not to what the worker actually earns — so a highly paid worker in one of these occupations may be owed overtime at a much lower rate than their normal pay would suggest. If you have been told you are exempt and therefore get no overtime, it is worth checking whether New York law agrees with your employer&apos;s classification.
        </p>

        <h2>Tipped Food-Service Workers: Overtime Before the Tip Credit</h2>
        <p>
          For tipped food-service workers, New York calculates overtime on the rate <em>before</em> subtracting the tip credit, and then subtracts the credit. Getting the order wrong underpays the worker, because the premium is applied to the full rate rather than to the lower cash wage.
        </p>
        <h3>Worked example 4: tipped worker, 45 hours</h3>
        <p>
          A food-service worker&apos;s rate before the tip credit is $16 an hour, with a $4-an-hour tip credit, so the cash wage paid by the employer is $16 − $4 = <strong>$12 an hour</strong>. The worker works 45 hours. Straight time is 40 × $12 = <strong>$480</strong> in cash wages. The overtime rate is calculated on the pre-credit rate: $16 × 1.5 = $24, minus the $4 tip credit, for a cash overtime rate of <strong>$20 an hour</strong>. Five overtime hours pay 5 × $20 = <strong>$100</strong>. Total cash wages for the week are $480 + $100 = <strong>$580</strong>. If the employer had instead calculated overtime on the $12 cash wage — $12 × 1.5 = $18 an hour — the worker would have been shorted $2 an hour on every overtime hour.
        </p>

        <h2>The Spread-of-Hours Rule</h2>
        <p>
          New York has one more rule that has no federal equivalent: the spread of hours. If your workday spans more than 10 hours from the start of your first shift to the end of your last — including unpaid meal breaks and gaps between split shifts — your employer owes you an extra hour of pay at the state minimum wage rate for that day, on top of your regular pay. It applies even if you worked fewer than 40 hours that week, and it stacks with overtime rather than replacing it. A restaurant worker on a split shift from 10 a.m. to 10 p.m. with a four-hour break in the middle has a 12-hour spread, so they are owed the extra hour even though they only worked 8 hours. See our glossary entry on{" "}
          <Link href="/glossary/spread-of-hours">spread of hours</Link>{" "}
          for the full rule and examples.
        </p>
        <table>
          <thead>
            <tr>
              <th>Rule</th>
              <th>New York</th>
              <th>Federal (FLSA)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Overtime threshold</td>
              <td>Over 40 hrs/week (44 residential)</td>
              <td>Over 40 hrs/week</td>
            </tr>
            <tr>
              <td>Daily overtime</td>
              <td>None</td>
              <td>None</td>
            </tr>
            <tr>
              <td>Overtime rate</td>
              <td>1.5× regular rate</td>
              <td>1.5× regular rate</td>
            </tr>
            <tr>
              <td>FLSA-exempt workers</td>
              <td>Some still owed OT at 1.5× state minimum wage</td>
              <td>No overtime</td>
            </tr>
            <tr>
              <td>Spread of hours</td>
              <td>Extra hour at minimum wage if spread &gt; 10 hrs</td>
              <td>No equivalent</td>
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
          The short version: New York overtime is time and a half after 40 hours a week — 44 for residential employees — with no daily overtime, a broader reach than federal law for some FLSA-exempt occupations, a tip-credit calculation that starts from the rate before the credit, and a spread-of-hours payment on days spanning more than 10 hours. The NY Department of Labor&apos;s own example says it all: $10 an hour for 50 hours is $400 plus $150, or $550.
        </p>
        <p>
          To work out your own week, use the{" "}
          <Link href="/tools/new-york-overtime-calculator">New York Overtime Calculator</Link>{" "}
          with your rate and hours. And if your schedule includes split shifts or long days, read the{" "}
          <Link href="/glossary/spread-of-hours">spread of hours</Link>{" "}
          glossary entry — that extra hour of pay is easy to miss on a pay stub.
        </p>
      </BlogArticleLayout>
    </>
  );
}
