import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "do-salaried-employees-get-overtime")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Do salaried employees get overtime pay?",
    a: "Sometimes. Being paid a salary does not automatically mean no overtime. A salaried worker is owed overtime if they are non-exempt — that is, if they fail any of the three FLSA tests: salary level ($684 a week, or $35,568 a year), salary basis, or the duties test. Only salaried workers who pass all three tests are exempt and owed no overtime.",
  },
  {
    q: "How is overtime calculated for a salaried non-exempt employee?",
    a: "First work out the regular rate: divide the weekly salary by the number of hours the salary is meant to cover, usually 40. Then pay time and a half on that rate for hours over 40 in the week. For example, a $1,000 weekly salary meant to cover 40 hours gives a $25 regular rate, and 10 overtime hours pay 10 x $37.50 = $375 on top of the salary.",
  },
  {
    q: "What is the fluctuating workweek method?",
    a: "It is an alternative way to pay overtime to a non-exempt salaried employee whose hours genuinely fluctuate from week to week. The employee gets a fixed salary each week plus half-time — 0.5 times the regular rate — for hours over 40, instead of time and a half. The regular rate is recalculated each week as the salary divided by the hours actually worked, and the employer and employee must have a clear mutual understanding that the salary covers all hours worked.",
  },
  {
    q: "What is the salary threshold for exempt employees?",
    a: "$684 a week, or $35,568 a year. The Department of Labor restored the 2019 levels in a technical amendment on May 15, 2026, after the 2024 rule that would have raised the threshold was vacated. Do not use $844 or $1,128 a week — those were the vacated 2024 figures. Some states set a higher threshold, and the higher figure controls where it applies.",
  },
  {
    q: "I am salaried and work 50 hours a week with no overtime pay. What can I do?",
    a: "First, check whether you are actually exempt by working through the three FLSA tests — many salaried workers who are treated as exempt are not. If you are non-exempt, the unpaid overtime can be recovered: see our guide on how to calculate unpaid overtime and back pay, keep your own records of hours worked, and consider talking to the DOL Wage and Hour Division or an employment attorney. This guide is general information, not legal advice.",
  },
  {
    q: "Does my state have a higher overtime threshold for salaried workers?",
    a: "It might. Several states set a salary threshold above the federal $684 a week, and some apply their own overtime rules to workers the FLSA would call exempt. Where a state threshold is higher, the state figure is the one your employer must meet. Check your state's labor department for the current figure.",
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
          Salary does not mean no overtime. That is the single most expensive misunderstanding in American pay law, and it costs salaried workers real money every week. A salary is just a way of paying someone — it is not, on its own, a reason to withhold overtime. Whether a salaried worker is owed overtime depends on the same three FLSA tests that decide exempt status, and a large number of salaried workers fail at least one of them.
        </p>
        <p>
          The headline answer: <strong>a salaried worker who fails any of the three FLSA tests is non-exempt and is owed time and a half for hours over 40 in a week, worked out from a regular rate equal to the weekly salary divided by the hours the salary is meant to cover.</strong>
        </p>
        <p>
          This is general information about employment law, not legal advice. If you believe you have been misclassified, talk to the DOL Wage and Hour Division or an employment attorney.
        </p>

        <h2>Why Salary Does Not Mean Exempt</h2>
        <p>
          The confusion comes from the fact that salary is one of the three tests — but only one of them. To be exempt, a worker must pass the salary level test (at least $684 a week, or $35,568 a year), the salary basis test (paid a fixed salary not reduced for the quality or quantity of work), and the duties test (executive, administrative, professional, computer, or outside sales work). Fail any one and the worker is non-exempt, salary or not.
        </p>
        <p>
          Our companion guide on{" "}
          <Link href="/blog/exempt-vs-non-exempt-employee">exempt vs non-exempt employees</Link>{" "}
          works through the three tests as an eligibility check. This guide is the calculation: once you know you are non-exempt, how much overtime are you actually owed? The split is deliberate — eligibility first, arithmetic second.
        </p>

        <h2>How the Regular Rate Works for Salaried Workers</h2>
        <p>
          For an hourly worker, the regular rate is simply the hourly wage. For a salaried worker, it has to be derived: divide the weekly salary by the number of hours the salary is intended to cover. In most cases the salary is meant to cover a 40-hour week, so the regular rate is the salary divided by 40. But if the salary was agreed to cover a longer week — say 50 hours — the divisor is 50, and the regular rate is lower. What matters is the understanding between employer and employee about what the salary covers, not what the employer would prefer it to cover after the fact.
        </p>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Regular Rate = Weekly Salary ÷ Hours the Salary Is Meant to Cover (usually 40)</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Overtime Pay = Overtime Hours × Regular Rate × 1.5</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Week Total = Weekly Salary + Overtime Pay</p>
        </div>
        <p>
          The salary itself already covers the first 40 hours, including the straight-time value of the overtime hours in the sense that the worker is paid for the week. The overtime owed on top is the full time-and-a-half rate for the extra hours, worked out from the regular rate — not, as some employers claim, only the half-time premium. The half-time-only calculation belongs to the fluctuating workweek method, which is a different arrangement with its own conditions, explained below.
        </p>

        <h2>Worked Example 1: $1,000 a Week, 50 Hours Worked</h2>
        <p>
          A salaried worker earns $1,000 a week, the salary is meant to cover a 40-hour week, and the worker puts in 50 hours. The regular rate is $1,000 ÷ 40 = <strong>$25 an hour</strong>. The overtime rate is $25 x 1.5 = <strong>$37.50 an hour</strong>. The 10 overtime hours pay 10 x $37.50 = <strong>$375</strong>. The week total is $1,000 + $375 = <strong>$1,375</strong>.
        </p>
        <p>
          If the employer paid only the $1,000 salary for that 50-hour week, the worker was underpaid by $375 — more than a third of the week's pay. Over a year of steady 50-hour weeks, that is $375 x 52 = <strong>$19,500</strong> of unpaid overtime.
        </p>

        <h2>Worked Example 2: $800 a Week, 45 Hours Worked</h2>
        <p>
          A salaried worker earns $800 a week, meant to cover 40 hours, and works 45 hours. The regular rate is $800 ÷ 40 = <strong>$20 an hour</strong>. The overtime rate is $20 x 1.5 = <strong>$30 an hour</strong>. The 5 overtime hours pay 5 x $30 = <strong>$150</strong>. The week total is $800 + $150 = <strong>$950</strong>.
        </p>
        <p>
          Note that $800 a week is $41,600 a year, comfortably above the $684-a-week salary level threshold — so the salary level test passes, and this worker is non-exempt only because of the duties test. A salary above the threshold is never, on its own, proof that no overtime is owed.
        </p>

        <h2>Worked Example 3: The Fluctuating Workweek — $1,000 a Week, 50 Hours</h2>
        <p>
          The fluctuating workweek method is the one lawful way to pay a non-exempt salaried worker less than full time and a half for overtime — but it has strict conditions. The employee's hours must genuinely fluctuate from week to week, the salary must be fixed and paid in full every week regardless of hours, and there must be a clear mutual understanding that the salary covers all hours worked, however many. If those conditions are not met, the method cannot be used.
        </p>
        <p>
          Take the same $1,000-a-week salary, this time under a valid fluctuating workweek arrangement, with 50 hours worked. The regular rate is recalculated each week from the hours actually worked: $1,000 ÷ 50 = <strong>$20 an hour</strong>. The overtime owed is only the half-time premium, because the salary already covers the straight-time value of all 50 hours: 10 hours x $20 x 0.5 = 10 x $10 = <strong>$100</strong>. The week total is $1,000 + $100 = <strong>$1,100</strong>.
        </p>
        <p>
          Compare that with Example 1, where the same salary and the same 50 hours produced $1,375. The difference — $275 a week — is the value of the fluctuating workweek method to the employer, and the reason the conditions for using it are strict. If your employer claims to use this method but your hours do not actually fluctuate, or you never agreed the salary covers all hours, the full time-and-a-half calculation in Example 1 is the one that applies.
        </p>

        <BlogToolCTA
          toolName="Salary to Hourly Calculator"
          toolPath="/tools/salary-to-hourly-calculator"
          blurb="Convert your salary into an hourly rate for any hours schedule, and see the weekly, biweekly, and monthly breakdowns — the starting point for working out what your overtime is worth."
        />

        <h2>The Three Tests, Applied to Salaried Workers</h2>
        <table>
          <thead>
            <tr>
              <th>Test</th>
              <th>What fails it for a salaried worker</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Salary level</td>
              <td>Salary below $684 a week ($35,568 a year) — non-exempt regardless of duties</td>
            </tr>
            <tr>
              <td>Salary basis</td>
              <td>Pay docked for partial days, slow weeks, or quality of work — not a true fixed salary</td>
            </tr>
            <tr>
              <td>Duties</td>
              <td>Routine, closely supervised work with no real authority — title does not matter</td>
            </tr>
          </tbody>
        </table>
        <p>
          The highly compensated employee shortcut is worth a mention here: an employee paid at least $107,432 a year in total compensation, receiving at least $684 a week on a salary basis, and regularly performing at least one exempt duty can be classified as exempt under a streamlined duties test. It is a narrow route for genuinely high earners, not a blanket rule for anyone with a large salary.
        </p>
        <p>
          State thresholds can also be higher than the federal $684 a week. Where a state sets a higher salary level, the state figure controls. A salaried worker who is exempt under federal law can still be non-exempt — and owed overtime — under state law.
        </p>

        <h2>If You Have Already Worked Unpaid Overtime</h2>
        <p>
          Misclassified salaried workers often discover the problem months or years after it started, which turns a weekly calculation into a back-pay claim. The arithmetic is the same — week by week, never averaged across weeks — and the lookback is two years, or three if the violation was willful, with liquidated damages of an equal amount on top unless the employer proves good faith. Our guide on{" "}
          <Link href="/blog/how-to-calculate-unpaid-overtime-back-pay">how to calculate unpaid overtime and back pay</Link>{" "}
          works through the full calculation, including the $6,000 example for a $20-an-hour worker owed 10 hours a week for 20 weeks. Start keeping your own records of hours worked now: your own contemporaneous notes carry weight, especially if the employer's records are incomplete.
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
          The short version: being paid a salary does not automatically mean no overtime. A salaried worker who fails any of the three FLSA tests is owed time and a half, worked out from a regular rate equal to the weekly salary divided by the hours the salary is meant to cover. A $1,000-a-week salary covering 40 hours, with 50 hours worked, is worth $1,375 for the week — $375 of it overtime. Under a valid fluctuating workweek arrangement the same week is worth $1,100, but only if the strict conditions for that method are actually met.
        </p>
        <p>
          To work out your own rate, use the{" "}
          <Link href="/tools/salary-to-hourly-calculator">Salary to Hourly Calculator</Link>{" "}
          to convert your salary to an hourly rate, the{" "}
          <Link href="/tools/overtime-calculator">Overtime Calculator</Link>{" "}
          for the overtime itself, and our guide on{" "}
          <Link href="/blog/how-to-calculate-unpaid-overtime-back-pay">calculating unpaid overtime and back pay</Link>{" "}
          if you have already worked hours you were not paid for. This is general information, not legal advice.
        </p>
      </BlogArticleLayout>
    </>
  );
}
