import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "exempt-vs-non-exempt-employee")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Am I exempt or non-exempt?",
    a: "You are exempt only if you pass all three FLSA tests: the salary level test (at least $684 a week, or $35,568 a year), the salary basis test (paid a fixed salary not reduced for the quality or quantity of your work), and the duties test for one of the exempt categories. Fail any one of the three and you are non-exempt, which means you are owed time and a half for hours over 40 in a week.",
  },
  {
    q: "What is the salary threshold for exempt employees in 2026?",
    a: "$684 a week, or $35,568 a year. The Department of Labor restored the 2019 levels in a technical amendment on May 15, 2026, after the 2024 rule that would have raised the threshold to $844 a week and then $1,128 a week was vacated by a Texas court in November 2024. Do not use $844, $1,128, $43,888, or $58,656 — those figures come from the vacated rule.",
  },
  {
    q: "Does being paid a salary mean I am exempt?",
    a: "No. Salary is only one part of the test, and it is not enough on its own. A salaried worker who earns below $684 a week is non-exempt, and a salaried worker whose duties do not match an exempt category is non-exempt even if the salary is high. Being paid a salary does not automatically mean no overtime.",
  },
  {
    q: "Do exempt employees get overtime pay?",
    a: "No, not under federal law. Exempt employees are not owed overtime under the FLSA, no matter how many hours they work. But an employer can still choose to pay extra for extra hours, and some state laws and employment contracts provide overtime or extra pay to workers the FLSA would call exempt — check your state and your contract.",
  },
  {
    q: "What is the highly compensated employee threshold?",
    a: "$107,432 a year in total annual compensation. Highly compensated employees who are paid at least that much, receive at least $684 a week on a salary basis, and regularly perform at least one exempt duty can be classified as exempt under a streamlined duties test.",
  },
  {
    q: "Can my employer change me from non-exempt to exempt?",
    a: "Only if your job actually meets all three tests. An employer cannot make you exempt by changing your job title, switching you from hourly to salary, or giving you a new label. What matters is what you are paid and what you actually do day to day. If you think you have been misclassified, see our guide on how to calculate unpaid overtime and back pay, and consider talking to the DOL Wage and Hour Division or an employment attorney.",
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
          Exempt or non-exempt is the single most important classification in American pay law, and most workers have never been told which one they are. It decides whether you get time and a half for hours over 40 a week, or nothing extra at all. And it does not depend on your job title, your degree, or whether you are paid a salary — it depends on three specific tests under the Fair Labor Standards Act, and you have to pass all three to be exempt.
        </p>
        <p>
          The headline answer: <strong>you are exempt only if you pass the salary level test ($684 a week, or $35,568 a year), the salary basis test, and the duties test for an exempt category. Fail any one of the three and you are non-exempt — and owed overtime.</strong>
        </p>
        <p>
          This is general information about employment law, not legal advice. If you believe you have been misclassified, talk to the DOL Wage and Hour Division or an employment attorney.
        </p>

        <h2>What Non-Exempt and Exempt Actually Mean</h2>
        <p>
          A non-exempt employee is covered by the FLSA overtime rules: at least the federal minimum wage of $7.25 an hour, and time and a half — 1.5 times the regular rate — for hours worked over 40 in a workweek. Most hourly workers are non-exempt, but so are many salaried workers, as the tests below show.
        </p>
        <p>
          An exempt employee is not covered by those overtime rules. Exempt workers get their salary no matter how many hours they work, and no extra pay is owed for a 50-hour or 60-hour week under federal law. That is the whole trade-off: guaranteed pay, but no overtime. It is a legal classification, not a reward and not a promotion — and an employer cannot simply declare someone exempt.
        </p>

        <h2>The Three Tests — You Must Pass All of Them</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Exempt = Salary Level ≥ $684/week AND Salary Basis AND Exempt Duties</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Fail any one test → Non-exempt → Overtime at 1.5× regular rate over 40 hrs/week</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>Test</th>
              <th>What it asks</th>
              <th>Pass mark</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. Salary level</td>
              <td>Are you paid enough?</td>
              <td>At least $684 a week ($35,568 a year)</td>
            </tr>
            <tr>
              <td>2. Salary basis</td>
              <td>Are you paid a fixed salary?</td>
              <td>Predetermined amount, not cut for hours or quality of work</td>
            </tr>
            <tr>
              <td>3. Duties</td>
              <td>Is your actual work exempt work?</td>
              <td>Executive, administrative, professional, outside sales, or computer duties</td>
            </tr>
          </tbody>
        </table>

        <h2>Test 1: The Salary Level — $684 a Week</h2>
        <p>
          The salary level test is the simplest: an exempt employee must be paid at least $684 a week, which is $684 x 52 = <strong>$35,568 a year</strong>. Earn less than that on a salary basis and you are non-exempt, no matter what your duties are or what your job title says.
        </p>
        <p>
          The figure matters because it has changed, and a lot of published material is out of date. The DOL's 2024 rule would have raised the threshold to $844 a week on July 1, 2024 and $1,128 a week on January 1, 2025 — $43,888 and $58,656 a year. That rule was vacated by a Texas court in November 2024, and the DOL's technical amendment of May 15, 2026 restored the 2019 levels. The correct figure now is <strong>$684 a week</strong>. Do not use $844, $1,128, $43,888, or $58,656 — they come from the vacated rule and are wrong.
        </p>
        <p>
          There is one related threshold worth knowing: the highly compensated employee test. An employee paid at least <strong>$107,432 a year</strong> in total annual compensation, who receives at least $684 a week on a salary basis and regularly performs at least one exempt duty, can be classified as exempt under a streamlined duties test. It is a shortcut for high earners, not a separate category — and it still requires a salary basis and at least one exempt duty.
        </p>

        <h2>Test 2: The Salary Basis — Paid a Fixed Salary, Not by the Hour</h2>
        <p>
          The salary basis test asks how you are paid, not how much. An exempt employee receives a predetermined amount each pay period that is not reduced because of the quality or quantity of work performed. If you work a short week because there was little to do, your pay should not drop. If your pay is docked for leaving early on a slow day, the salary basis test is probably failing.
        </p>
        <p>
          This is why hourly workers are almost always non-exempt: being paid by the hour is the opposite of a salary basis. It is also why the test catches employers who call someone salaried but dock their pay like an hourly worker. Deductions are allowed in a few narrow cases — for example, full-day absences for personal reasons — but routine docking for partial days or slow work breaks the test.
        </p>

        <h2>Test 3: The Duties Test — What You Actually Do</h2>
        <p>
          The duties test is where most misclassification happens, because it turns on what you actually do day to day, not your job title. The exempt categories are executive, administrative, professional, outside sales, and computer employees. A manager who spends most of the day doing the same frontline work as their team, with no real authority to hire, fire, or set schedules, may fail the executive duties test even with a manager's title and a salary above $684 a week.
        </p>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Core of the duties test</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Executive</td>
              <td>Manages the business or a department, directs two or more employees, has real input into hiring and firing</td>
            </tr>
            <tr>
              <td>Administrative</td>
              <td>Office work directly related to management or general business operations, exercising discretion and independent judgment on significant matters</td>
            </tr>
            <tr>
              <td>Professional</td>
              <td>Work requiring advanced knowledge in a field of science or learning, or creative work in a recognized artistic field</td>
            </tr>
            <tr>
              <td>Outside sales</td>
              <td>Regularly away from the employer's place of business making sales or obtaining orders</td>
            </tr>
            <tr>
              <td>Computer</td>
              <td>Systems analysis, programming, or software engineering work requiring theoretical and practical application of specialized knowledge</td>
            </tr>
          </tbody>
        </table>
        <p>
          The administrative category is the most commonly stretched. Answering phones, processing paperwork, or following detailed procedures is not exercising discretion and independent judgment on matters of significance, however senior the job sounds. If your work is routine, closely supervised, and leaves you no real authority to make decisions that matter, the duties test is likely failing.
        </p>

        <h2>Worked Example 1: The $600-a-Week Salaried Supervisor</h2>
        <p>
          A supervisor is paid a salary of $600 a week and manages a small team. The duties look executive, and the pay is a fixed salary. But $600 a week is below the $684 threshold — $600 x 52 = <strong>$31,200 a year</strong>, against the $35,568 minimum. The salary level test fails, so the worker is <strong>non-exempt</strong>, and the title and the duties do not save the classification.
        </p>
        <p>
          At an implied hourly rate, $600 a week over a 40-hour week is $15 an hour. If this worker puts in a 50-hour week, the overtime is 10 hours at $15 x 1.5 = $22.50, which is 10 x $22.50 = <strong>$225 of overtime</strong>, for a week total of $600 + $225 = <strong>$825</strong>. That is the pay the classification actually requires.
        </p>

        <h2>Worked Example 2: The $18-an-Hour Worker, 50 Hours</h2>
        <p>
          An hourly worker earning $18 an hour works 50 hours in a week. Hourly pay fails the salary basis test outright, so the worker is non-exempt regardless of duties. The pay is 40 hours x $18 = <strong>$720</strong> for the first 40 hours, plus 10 overtime hours at $18 x 1.5 = $27 an hour, which is 10 x $27 = <strong>$270</strong>. The week total is $720 + $270 = <strong>$990</strong>. Any employer paying straight time for all 50 hours — $900 — has underpaid by $90 for that week alone.
        </p>

        <h2>Worked Example 3: The Well-Paid Employee Who Still Fails the Duties Test</h2>
        <p>
          An office worker earns $1,200 a week — $62,400 a year — on a fixed salary, with the title of operations manager. The salary level and salary basis tests both pass easily. But the actual work is processing orders, answering customer queries, and following a procedure manual, with no authority to set policy, negotiate, or make decisions that bind the business. The duties test fails, so the worker is <strong>non-exempt</strong>.
        </p>
        <p>
          If that worker puts in 50 hours in a week, the regular rate is $1,200 ÷ 40 = <strong>$30 an hour</strong> (assuming the salary is meant to cover a 40-hour week). Overtime is 10 hours at $30 x 1.5 = $45, which is 10 x $45 = <strong>$450</strong>, for a week total of $1,200 + $450 = <strong>$1,650</strong>. The salary is high, the title is senior, and the overtime is still owed. Salary level is a floor, not a pass on its own.
        </p>

        <BlogToolCTA
          toolName="Overtime Calculator"
          toolPath="/tools/overtime-calculator"
          blurb="Work out what your overtime is worth at time and a half, including the regular rate, weekly totals, and overtime for any hours over 40 in the week."
        />

        <h2>How to Check Your Own Classification</h2>
        <p>
          Start with the salary level: is your salary at least $684 a week? If not, you are non-exempt and the other tests do not matter. Next, the salary basis: is your pay docked when you work fewer hours or when work is slow? If so, the test is failing. Finally, the duties: write down what you actually did last week, hour by hour, and compare it honestly with the categories above — not with your job description, which may describe a job you do not actually do.
        </p>
        <p>
          State law can also matter. Some states set a higher salary threshold than the federal $684 a week, and some states apply their own overtime rules to workers the FLSA would call exempt. If your state threshold is higher, the state figure is the one that controls for you. For the calculation side of this — what a non-exempt salaried worker is actually owed, week by week — see our companion guide on{" "}
          <Link href="/blog/do-salaried-employees-get-overtime">whether salaried employees get overtime</Link>. For the background law, see{" "}
          <Link href="/blog/what-is-flsa">what the FLSA is</Link>.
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
          The short version: exempt or non-exempt comes down to three FLSA tests — salary level, salary basis, and duties — and you must pass all three to be exempt. The salary threshold is $684 a week ($35,568 a year) after the DOL's May 2026 technical amendment restored the 2019 levels, and the highly compensated employee threshold is $107,432 a year. A job title or a salary on its own never makes you exempt.
        </p>
        <p>
          If you work out that you are non-exempt, use the{" "}
          <Link href="/tools/overtime-calculator">Overtime Calculator</Link>{" "}
          to work out what your overtime is worth, and read{" "}
          <Link href="/blog/how-to-calculate-unpaid-overtime-back-pay">how to calculate unpaid overtime and back pay</Link>{" "}
          if you have already worked unpaid overtime hours. This is general information, not legal advice.
        </p>
      </BlogArticleLayout>
    </>
  );
}
