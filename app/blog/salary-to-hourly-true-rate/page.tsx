import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "salary-to-hourly-true-rate")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "What is my true hourly rate?",
    a: "Your true hourly rate is your total compensation — salary plus the value of your benefits — divided by the hours you actually work. The headline figure, salary divided by 2,080 hours, assumes a 40-hour week with no extra hours and no benefits counted. For example, a $60,000 salary is $28.85 an hour at 40 hours a week, but only $23.08 an hour if you really work 50 hours a week, and $34.62 an hour if you count $12,000 of benefits on top of the salary.",
  },
  {
    q: "How do you calculate hourly rate from salary?",
    a: "Divide your annual salary by the number of hours you work in a year: hourly rate = annual salary / (hours per week x weeks per year). The standard full-time year is 40 hours a week x 52 weeks = 2,080 hours, so $60,000 / 2,080 = $28.85 an hour and $50,000 / 2,080 = $24.04 an hour. That is the nominal rate — your true rate adjusts the hours for the time you actually work and adds benefits to the salary.",
  },
  {
    q: "Does PTO change my hourly rate?",
    a: "It depends on whether you count paid hours or hours actually worked. Paid time off does not reduce your salary, so your rate per paid hour stays the same — but your rate per hour actually worked goes up, because you are paid for hours you did not work. A $60,000 salary with 3 weeks of PTO means 1,960 hours actually worked instead of 2,080, so the rate per hour worked is $60,000 / 1,960 = $30.61 an hour. Unpaid time off works the other way: 2 unpaid weeks means 2,000 paid hours, or $30.00 an hour.",
  },
  {
    q: "Should benefits count toward my hourly rate?",
    a: "Yes, if you want to compare two offers fairly. Health insurance, a 401(k) match, and paid time off are part of what your employer pays for you, and they are worth real money — often $10,000 or more a year. A $60,000 salary with $12,000 of benefits is $72,000 of total compensation, or $34.62 an hour over a 2,080-hour year, versus $28.85 an hour for the salary alone. A higher salary with no benefits can be worth less than a lower salary with strong benefits.",
  },
  {
    q: "Is a $60,000 salary the same as $28.85 an hour?",
    a: "Only if you work exactly 40 hours a week, all year, with no overtime. $60,000 / 2,080 hours = $28.85 an hour is the nominal conversion. An hourly worker at $28.85 who works 50 hours a week earns overtime on the extra 10 hours and takes home more than the salaried worker, while a salaried worker who regularly works 50 hours a week is effectively earning $23.08 an hour. The two are equal only at 40 hours a week.",
  },
  {
    q: "Is my true hourly rate before or after taxes?",
    a: "Before taxes. The true hourly rate is a gross figure: salary plus benefits, divided by hours worked. Taxes and deductions are not included, and they depend on your filing status and state, so no single after-tax hourly rate exists for a given salary. To work out your take-home pay, run your salary through the Paycheck Calculator.",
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
          A $60,000 salary sounds like $28.85 an hour. That is what you get when you divide $60,000 by 2,080 hours — 40 hours a week, 52 weeks a year. But if you actually work 50 hours a week, your real rate is $23.08 an hour, and if your employer also pays $12,000 a year toward your health insurance and retirement, your real compensation is $34.62 an hour. The headline number is not wrong, exactly. It is just the number for a job you do not have — a 40-hour week with no extra hours and no benefits.
        </p>
        <p>
          This guide is not another salary-to-hourly converter. The{" "}
          <Link href="/tools/salary-to-hourly-calculator">Salary to Hourly Calculator</Link>{" "}
          already does the basic conversion in both directions. This guide answers the question the converter cannot: <strong>what is your salary really worth per hour, once you count the hours you actually work, the paid time off you actually get, and the benefits your employer pays on top of your salary?</strong> That is the number you need before you compare two offers, ask for a raise, or decide whether an hourly job beats a salaried one.
        </p>

        <h2>The Nominal Rate vs the True Rate</h2>
        <p>
          The nominal hourly rate is salary divided by 2,080 hours: the standard full-time year of 40 hours a week for 52 weeks. It is the figure employers quote, the figure salary surveys use, and the figure the converter produces. It is a useful common denominator, but it rests on two assumptions that are often false: that you work exactly 40 hours a week, and that your salary is the whole of what your employer pays you. The true hourly rate drops both assumptions. It divides your total compensation — salary plus the value of your benefits — by the hours you actually work.
        </p>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Nominal Rate = Annual Salary ÷ 2,080 Hours</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">True Rate = (Annual Salary + Value of Benefits) ÷ Hours Actually Worked per Year</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Hours Actually Worked = (Hours per Week × Weeks Worked) − Paid Time Off Taken</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>Salary</th>
              <th>Nominal rate (2,080 hrs)</th>
              <th>True rate at 50 hrs/week (2,600 hrs)</th>
              <th>True rate with $12,000 benefits (2,080 hrs)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>$50,000</td>
              <td>$24.04/hr</td>
              <td>$19.23/hr</td>
              <td>$29.81/hr</td>
            </tr>
            <tr>
              <td>$60,000</td>
              <td>$28.85/hr</td>
              <td>$23.08/hr</td>
              <td>$34.62/hr</td>
            </tr>
            <tr>
              <td>$80,000</td>
              <td>$38.46/hr</td>
              <td>$30.77/hr</td>
              <td>$44.23/hr</td>
            </tr>
          </tbody>
        </table>

        <h2>Worked Example 1: The 50-Hour Week</h2>
        <p>
          Take a salaried worker earning $60,000 who regularly works 50 hours a week. The nominal rate is $60,000 ÷ 2,080 = <strong>$28.85 an hour</strong>. But she actually works 50 × 52 = 2,600 hours a year, so her true rate is $60,000 ÷ 2,600 = <strong>$23.08 an hour</strong> — nearly $6 an hour less than the headline figure. Those extra 10 hours a week are 520 unpaid hours a year, and for an exempt salaried worker there is no overtime pay to compensate for them. An hourly worker at the same nominal $28.85, by contrast, would earn time and a half on those extra hours and take home substantially more. This is the single biggest reason a salary can look better on paper than it feels in practice, and it is why the first question to ask about any salaried offer is not &quot;what does it pay?&quot; but &quot;how many hours will I actually work?&quot;
        </p>

        <h2>Worked Example 2: Adding Benefits to the Numerator</h2>
        <p>
          Now look at the other side of the fraction. Suppose the same $60,000 salary comes with benefits worth $12,000 a year — employer-paid health insurance premiums, a 401(k) match, and similar items. Total compensation is $60,000 + $12,000 = <strong>$72,000</strong>, and over a standard 2,080-hour year that is $72,000 ÷ 2,080 = <strong>$34.62 an hour</strong>, against a nominal rate of $28.85. The gap is $5.77 an hour, or $12,000 a year — real money you would have to pay for yourself out of pocket if the job offered no benefits. This is how a lower salary with strong benefits can beat a higher salary with none: a $66,000 offer with no benefits is worth less per hour than a $60,000 offer with $12,000 of benefits, once you count what each job actually gives you. To value a specific benefits package, use the employer's own figures — the health premium it pays, the 401(k) match formula, the PTO days — rather than guessing.
        </p>

        <h2>Worked Example 3: Paid Time Off and Unpaid Weeks</h2>
        <p>
          Time off changes the denominator, and the direction depends on whether the time is paid. Take the same $60,000 salary with 3 weeks of paid time off — 15 days, or 120 hours. You are paid for all 2,080 hours, so your rate per paid hour stays $28.85, but you only work 2,080 − 120 = 1,960 hours, so your rate per hour actually worked is $60,000 ÷ 1,960 = <strong>$30.61 an hour</strong>. Paid time off makes each hour you do work more valuable. Unpaid time works the other way: 2 weeks unpaid means you are paid for only 50 × 40 = 2,000 hours, so your rate per paid hour is $60,000 ÷ 2,000 = <strong>$30.00 an hour</strong> — but your annual pay falls with it, because you are not paid for those 80 hours at all. When you compare offers, count the PTO days: an extra week of paid vacation is worth roughly 2% of your salary in time alone, before you count the rest.
        </p>

        <BlogToolCTA
          toolName="Salary to Hourly Calculator"
          toolPath="/tools/salary-to-hourly-calculator"
          blurb="Start with the basic conversion — salary to hourly and back, with overtime included — then use the true-rate method in this guide to adjust it for your real hours, your PTO, and your benefits."
        />

        <h2>The Overtime Distortion</h2>
        <p>
          The true-rate lens is harshest on exempt salaried jobs with long hours, and that is exactly where it is most needed. An hourly non-exempt worker who puts in 50 hours a week is paid 40 hours at the base rate and 10 hours at time and a half — the extra hours pay more, not less. An exempt salaried worker who puts in the same 50 hours is paid the same flat salary, so every extra hour dilutes the rate: $28.85 nominal becomes $23.08 true at 50 hours, and $20.83 at 60 hours ($60,000 ÷ 2,880). If you are choosing between an hourly offer and a salaried offer, work out the true rate at the hours you will actually work, not the hours in the job description. And if you work nights or weekends, remember that{" "}
          <Link href="/blog/how-is-shift-differential-pay-calculated">shift differential</Link>{" "}
          raises an hourly worker's rate for those hours — a premium a flat salary does not pay.
        </p>

        <h2>Using Your True Rate to Compare Offers</h2>
        <p>
          Put it together as a checklist. For each offer, write down the salary, the value of the benefits, and the hours you will really work, including the regular overtime the team actually does. Divide total compensation by real hours, and compare the true rates — not the salaries. Then check the second-order items the rate does not capture: how much PTO you get, whether the salary is exempt from overtime, and whether the hourly alternative pays shift differential or overtime. A $60,000 salary at a genuine 40-hour week with $12,000 of benefits is $34.62 an hour of total compensation — a strong offer. The same $60,000 at 55 real hours a week with no benefits is $20.98 an hour ($60,000 ÷ 2,860) — a weak one wearing the same salary figure.
        </p>
        <p>
          One caveat: the true hourly rate is a gross figure. Taxes and deductions are not included, because they depend on your filing status and your state, and no single after-tax rate exists for a given salary. To work out your take-home pay for either offer, use the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>{" "}
          with your salary, filing status, and state — or read{" "}
          <Link href="/blog/how-much-tax-is-taken-out-of-my-paycheck">how much tax is taken out of your paycheck</Link>{" "}
          for the full line-by-line breakdown.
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
          The short version: salary divided by 2,080 is only the start. Your true hourly rate is your total compensation — salary plus benefits — divided by the hours you actually work. A $60,000 salary is $28.85 an hour at 40 hours a week, but $23.08 an hour at 50 real hours a week, and $34.62 an hour once $12,000 of benefits is counted. Work out your true rate before you compare offers, accept a salary, or decide whether an hourly job would pay you more.
        </p>
        <p>
          To get the basic conversion first, use the{" "}
          <Link href="/tools/salary-to-hourly-calculator">Salary to Hourly Calculator</Link>,{" "}
          then adjust it with the true-rate method in this guide. And to see what either offer actually puts in your bank account, use the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
