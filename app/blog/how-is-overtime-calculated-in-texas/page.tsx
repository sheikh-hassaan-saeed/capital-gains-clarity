import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-is-overtime-calculated-in-texas")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "How is overtime calculated in Texas?",
    a: "Texas follows the federal FLSA: non-exempt employees are paid time and a half — 1.5 times their regular rate — for hours worked over 40 in a workweek. There is no daily overtime threshold in Texas, and no separate Texas overtime law. At $15 an hour for a 45-hour week, the pay is 40 x $15 = $600 plus 5 x $22.50 = $112.50, for $712.50 total.",
  },
  {
    q: "Does Texas have daily overtime?",
    a: "No. Texas has no daily overtime rule. A 12-hour shift does not by itself trigger overtime — what matters is whether your total hours for the workweek exceed 40. That is different from California, which requires overtime after 8 hours in a day.",
  },
  {
    q: "Do paid holidays and vacation count toward the 40 hours for overtime in Texas?",
    a: "No. Paid leave — holiday pay, vacation, sick leave, or any other paid time off — does not count as hours worked toward the 40-hour threshold. Only hours you actually worked count. If you work 32 hours and take 8 hours of paid holiday in the same week, you have 32 hours toward overtime, not 40.",
  },
  {
    q: "How is overtime calculated for tipped employees in Texas?",
    a: "Overtime for tipped employees is calculated on the full minimum wage, not the tipped cash wage. The federal minimum wage is $7.25 an hour, so the overtime rate is $7.25 x 1.5 = $10.88 an hour, and the employer subtracts the tip credit of $5.12, leaving a cash wage of about $5.76 an hour for overtime hours — plus the tips you actually earned.",
  },
  {
    q: "Who is exempt from overtime in Texas?",
    a: "The same FLSA exemptions apply in Texas, because Texas has no separate law. The main test is the salary level: an employee must earn at least $684 a week ($35,568 a year) and meet a duties test — executive, administrative, professional, computer, or outside sales — to be exempt. Being paid a salary alone does not make you exempt.",
  },
  {
    q: "Can my employer average my hours across two weeks to avoid overtime in Texas?",
    a: "No. Overtime is calculated workweek by workweek, and each workweek stands alone. If you work 50 hours in one week and 30 the next, you are owed 10 hours of overtime for the first week, even though the two-week average is 40 hours a week.",
  },
  {
    q: "What is the workweek in Texas?",
    a: "A workweek is a fixed, regularly recurring period of 168 hours — seven consecutive 24-hour periods. Your employer chooses when the workweek starts, but it cannot change the workweek to dodge overtime, and hours cannot be averaged across workweeks.",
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
          Texas overtime is simpler than in most states, for one reason: Texas has no overtime law of its own. There is no Texas statute setting a daily threshold, a double-time rule, or a higher state rate. Everything runs on the federal Fair Labor Standards Act (FLSA), which says non-exempt employees are paid time and a half for hours worked over 40 in a workweek. If you know the FLSA rule, you know the Texas rule — and this guide works through it with real numbers, including the cases that trip people up: paid holidays, tipped work, and the exempt-employee threshold.
        </p>
        <p>
          The short version: <strong>in Texas, overtime is 1.5 times your regular rate for hours over 40 in a workweek, with no daily overtime</strong>. At $15 an hour for a 45-hour week, that is 40 x $15 = $600 in straight time plus 5 x $22.50 = $112.50 in overtime, for <strong>$712.50 total</strong>.
        </p>

        <h2>The Formula</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Overtime Rate = Regular Rate × 1.5</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Weekly Pay = (40 × Regular Rate) + (Hours Over 40 × Overtime Rate)</p>
        </div>
        <p>
          The "regular rate" is the key term. It is not just your base hourly wage — it includes shift differentials, nondiscretionary bonuses, and commissions earned in that workweek, divided by the hours worked. For most hourly workers with no extras, the regular rate is simply the hourly wage. For the full federal rules, see our guide on{" "}
          <Link href="/blog/how-to-calculate-overtime-pay">how to calculate overtime pay</Link>.
        </p>

        <h2>Worked Example 1: $15 an Hour, 45 Hours</h2>
        <p>
          You earn $15 an hour and work 45 hours in a week. The first 40 hours are paid at straight time: 40 x $15 = <strong>$600</strong>. The 5 hours over 40 are overtime, paid at time and a half: $15 x 1.5 = $22.50 an hour, and 5 x $22.50 = <strong>$112.50</strong>. Your total gross pay for the week is $600 + $112.50 = <strong>$712.50</strong>.
        </p>
        <p>
          The mistake to avoid is applying the overtime rate to all 45 hours. Only the hours over 40 get the 1.5 multiplier; the first 40 are always straight time. Another common error is treating the overtime premium as a separate bonus — it is part of your wages, taxed like any other pay. Social Security at 6.2% and Medicare at 1.45% apply to the full $712.50, and federal income tax withholding depends on your filing status.
        </p>

        <h2>Worked Example 2: $20 an Hour, 50 Hours</h2>
        <p>
          You earn $20 an hour and work 50 hours. Straight time is 40 x $20 = <strong>$800</strong>. The overtime rate is $20 x 1.5 = $30 an hour, and the 10 overtime hours pay 10 x $30 = <strong>$300</strong>. Total gross pay for the week is $800 + $300 = <strong>$1,100</strong>.
        </p>
        <p>
          Compare that with a 40-hour week at the same rate, which pays $800. The extra 10 hours added $300, not $200, because each overtime hour is worth $30 instead of $20. Over a month with four 50-hour weeks, the overtime alone is worth $1,200 — which is why checking that your employer is actually applying the 1.5 multiplier is worth doing.
        </p>

        <h2>Worked Example 3: A Holiday Week That Is Not Overtime</h2>
        <p>
          This is the example that surprises people. You earn $18 an hour. In a holiday week, you work 32 hours and take 8 hours of paid holiday, so you are paid for 40 hours total. Your pay is 40 x $18 = <strong>$720</strong> — but none of it is overtime. The 8 holiday hours are paid time off, not hours worked, so they do not count toward the 40-hour threshold. You worked 32 hours, which is below 40, so the overtime rule never engages.
        </p>
        <p>
          Now change the facts slightly: you work 44 hours in that same holiday week, plus 8 hours of paid holiday. Your hours worked are 44, so 4 hours are overtime: 40 x $18 = $720 in straight time, plus 4 x $27 = $108 in overtime, plus 8 x $18 = $144 in holiday pay, for a total of <strong>$972</strong>. The holiday hours are paid at straight time on top; they never push you into overtime by themselves.
        </p>

        <BlogToolCTA
          toolName="Texas Overtime Calculator"
          toolPath="/tools/texas-overtime-calculator"
          blurb="Enter your hourly rate and hours worked to get your Texas weekly overtime pay, straight time, and overtime premium in seconds."
        />

        <h2>No Daily Overtime in Texas</h2>
        <p>
          Texas has no daily overtime threshold, and that matters for anyone working long shifts. A 12-hour shift does not trigger overtime by itself — what matters is your total hours for the workweek. If you work three 12-hour shifts in a week, that is 36 hours, and none of it is overtime under Texas law, even though each shift was 12 hours long. Work a fourth 12-hour shift and you reach 48 hours: 40 hours at straight time and 8 hours at time and a half.
        </p>
        <p>
          This is where Texas differs sharply from California, which requires overtime after 8 hours in a day and double time after 12. If you moved to Texas from California and expected the same daily rules, you will be disappointed — but the weekly 40-hour rule still protects you when your total hours climb. For the California rules, see our guide on{" "}
          <Link href="/blog/when-do-i-get-my-final-paycheck-in-california">final paychecks in California</Link>{" "}
          and the overtime rules that apply there.
        </p>

        <h2>Tipped Employees: Overtime on the Full Minimum Wage</h2>
        <p>
          If you earn tips, your overtime is calculated on the full minimum wage, not on the lower tipped cash wage your employer pays directly. The federal minimum wage is $7.25 an hour, so the overtime rate is $7.25 x 1.5 = <strong>$10.88 an hour</strong> (rounded from $10.875). The employer then subtracts the tip credit of $5.12 an hour, leaving a cash wage of $10.88 − $5.12 = <strong>$5.76 an hour</strong> for overtime hours — plus the tips you actually earned, which are yours on top.
        </p>
        <p>
          The point is that the tip credit does not shrink the overtime rate itself; it is subtracted after the 1.5 multiplier is applied. An employer that calculates overtime on the $2.13 tipped cash wage instead of the $7.25 minimum is underpaying you, and the shortfall adds up fast over a busy season.
        </p>

        <h2>Who Is Exempt? The $684-a-Week Threshold</h2>
        <p>
          Not everyone gets overtime. Under the FLSA, an employee is exempt from overtime only if they meet all three tests: the salary-basis test (paid a fixed salary, not hourly), the salary-level test, and the duties test (executive, administrative, professional, computer, or outside sales duties). The salary level is <strong>$684 a week, or $35,568 a year</strong>.
        </p>
        <p>
          That figure is worth getting right, because it changed — and then changed back. A 2024 Department of Labor rule would have raised the threshold to $1,128 a week, but that rule was vacated in court, and the threshold reverted to $684 a week. Any source still citing $1,128 is out of date. And remember: salary alone does not make you exempt. A salaried worker earning $800 a week whose actual duties are routine, non-managerial work may still be non-exempt — and owed overtime. If your employer classifies you as exempt, the duties test is the part to check, not just the salary figure.
        </p>

        <h2>Hours Cannot Be Averaged Across Weeks</h2>
        <p>
          Overtime is calculated workweek by workweek. A workweek is a fixed, regularly recurring period of 168 hours — seven consecutive 24-hour periods — and your employer chooses when it starts. But it cannot average your hours across two workweeks to erase overtime. If you work 50 hours in week one and 30 in week two, you are owed 10 hours of overtime for week one, even though the two-week average is exactly 40 hours a week. An employer that pays you on a biweekly schedule still has to calculate overtime weekly.
        </p>
        <p>
          If you think you have been underpaid, keep your own record: the dates and hours you worked each week, your pay stubs, and any schedule your employer posted. The Texas Workforce Commission handles wage claims in Texas, and the federal Department of Labor's Wage and Hour Division handles FLSA claims — including overtime. You generally have two years to bring an FLSA claim, three if the violation was willful.
        </p>
        <p>
          This guide is general information about Texas and federal law, not legal advice. If your situation involves misclassification as exempt, a large amount of unpaid overtime, or an employer that will not pay after a claim, consider speaking with a Texas employment attorney.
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
          The short version: Texas has no overtime law of its own, so the FLSA rule is the whole story — time and a half over 40 hours in a workweek, no daily overtime, and paid leave does not count toward the 40. At $15 an hour for 45 hours, that is $712.50 for the week. Tipped overtime is calculated on the full minimum wage, and the exempt threshold is $684 a week — not the vacated $1,128 figure.
        </p>
        <p>
          To run your own numbers, use the{" "}
          <Link href="/tools/texas-overtime-calculator">Texas Overtime Calculator</Link>, and see{" "}
          <Link href="/blog/how-to-calculate-overtime-pay">how to calculate overtime pay</Link>{" "}
          for the general federal rules. If you have just left a Texas job, check{" "}
          <Link href="/blog/when-do-i-get-my-final-paycheck-in-texas">when you get your final paycheck in Texas</Link>{" "}
          to make sure your last check — including any overtime in your final weeks — arrives on time.
        </p>
      </BlogArticleLayout>
    </>
  );
}
