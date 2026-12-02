import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-to-calculate-work-hours")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "How do you calculate work hours from a start and end time?",
    a: "Subtract the start time from the end time, then subtract any unpaid breaks. For example, 9:00 a.m. to 5:00 p.m. is 8 hours, minus a 30-minute unpaid lunch is 7.5 paid hours. Only unpaid breaks come off — short breaks of about 5 to 20 minutes count as hours worked and are not deducted.",
  },
  {
    q: "How do you convert minutes to decimal hours?",
    a: "Divide the minutes by 60. 15 minutes is 15 ÷ 60 = 0.25 hours, 30 minutes is 0.50 hours, and 45 minutes is 0.75 hours. So 7 hours 30 minutes is 7.5 hours, never 7.30 — writing 7.30 understates the time by 18 minutes, because 0.30 of an hour is only 18 minutes.",
  },
  {
    q: "Is lunch break paid or unpaid?",
    a: "A meal break of 30 minutes or more is usually unpaid, but only if you are fully relieved of all duties during it. If you have to answer phones, watch the desk, or stay available to work through lunch, that time is paid work time, not a break. Short breaks of about 5 to 20 minutes are always paid time.",
  },
  {
    q: "How do you calculate work hours in Excel?",
    a: "Put the start time in one cell, the end time in another, and the break in a third, then use =(end − start − break) × 24 and format the result as a number, not a time. For example, with start in A2, end in B2, and break in C2, the formula is =(B2 − A2 − C2) × 24, which gives the hours as a decimal such as 7.5.",
  },
  {
    q: "Do employers round work hours?",
    a: "Some do, and the FLSA allows rounding to the nearest 5, 10, or 15 minutes — but only if the rounding is neutral over time, meaning it sometimes rounds in your favour and sometimes in the employer's. Rounding that always works against the employee, such as always rounding start times up and end times down, is not allowed.",
  },
  {
    q: "How many hours trigger overtime in a week?",
    a: "Under federal law, nonexempt employees are paid overtime at 1.5 times their regular rate for hours worked over 40 in a workweek. Unpaid meal breaks and paid time off such as holidays and vacation do not count toward the 40 hours — only hours actually worked do.",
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
          Your paycheck is only as accurate as the hours behind it, and hours are where small mistakes quietly cost real money — a lunch break deducted twice, minutes written as decimals, or a rounding rule that always shaves a few minutes off the day. This guide shows the exact method for calculating work hours, with worked examples you can check against your own timesheet and pay stub.
        </p>
        <p>
          The headline answer: <strong>paid hours are end time minus start time minus unpaid breaks only</strong>, with minutes converted to decimals by dividing by 60 — 7 hours 30 minutes is <strong>7.5 hours, never 7.30</strong>.
        </p>

        <h2>The Short Answer: One Formula for Every Shift</h2>
        <p>
          Every work-hours calculation is the same three steps: take the end time, subtract the start time, and subtract any unpaid breaks. Short breaks of about 5 to 20 minutes are not subtracted at all — under the FLSA they count as hours worked. A meal break of 30 minutes or more is subtracted only if you were fully relieved of all duties during it.
        </p>
        <p>
          Once you have the hours and minutes, convert the minutes to a decimal by dividing by 60. That decimal is what your pay is calculated from, so getting it right matters: 7 hours 30 minutes is 7.5 hours, and writing 7.30 instead would understate the shift by 18 minutes, because 0.30 of an hour is only 18 minutes.
        </p>

        <h2>The Formula</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Paid Hours = (End Time − Start Time) − Unpaid Breaks</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">Decimal Hours = Hours + (Minutes ÷ 60)</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">7 hours 30 minutes = 7 + (30 ÷ 60) = 7.5 hours</p>
        </div>

        <h2>Worked Example 1: A Standard 9-to-5 Day</h2>
        <p>
          Start 9:00 a.m., end 5:00 p.m., with a 30-minute unpaid lunch. The span from 9:00 a.m. to 5:00 p.m. is 8 hours. Subtract the 30-minute lunch: 8 hours − 0.5 hours = <strong>7.5 paid hours</strong>. At $25 an hour, that day pays 7.5 × $25 = <strong>$187.50</strong>. If the same worker had written 7.30 hours instead of 7.5, the pay would have come out as 7.3 × $25 = $182.50 — $5 short for a single day, and $25 short over a five-day week.
        </p>

        <h2>Worked Example 2: An Early Start With a One-Hour Lunch</h2>
        <p>
          Start 8:30 a.m., end 5:00 p.m., with a one-hour unpaid lunch. The span from 8:30 a.m. to 5:00 p.m. is 8.5 hours. Subtract the one-hour lunch: 8.5 − 1 = <strong>7.5 paid hours</strong>. The same 7.5 hours as the 9-to-5 day, reached by a different route — which is exactly why you should always work from the formula rather than guessing from the shape of the shift.
        </p>

        <h2>Worked Example 3: A Night Shift Crossing Midnight</h2>
        <p>
          Start 10:00 p.m., end 6:00 a.m. the next day, with a 30-minute unpaid meal break. The span crosses midnight, so count it in two parts: 10:00 p.m. to midnight is 2 hours, and midnight to 6:00 a.m. is 6 hours, for a total span of 8 hours. Subtract the 30-minute break: 8 − 0.5 = <strong>7.5 paid hours</strong>. The midnight crossing changes nothing about the arithmetic — it only means you cannot subtract the times directly without accounting for the date change. Most timesheet tools handle this automatically; if you are doing it by hand, split the shift at midnight as above.
        </p>

        <BlogToolCTA
          toolName="Timesheet Calculator"
          toolPath="/tools/timesheet-calculator"
          blurb="Add up your shifts, breaks, and weekly total automatically — including overnight shifts — and see your gross pay for the hours you actually worked."
        />

        <h2>Minutes to Decimals: The Conversion Table</h2>
        <p>
          The single most common timesheet error is writing minutes as if they were hundredths of an hour. They are not — an hour has 60 minutes, not 100. Always divide by 60.
        </p>
        <table>
          <thead>
            <tr>
              <th>Minutes</th>
              <th>Decimal hours</th>
              <th>Common mistake</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>5 minutes</td>
              <td>0.08</td>
              <td>0.05</td>
            </tr>
            <tr>
              <td>10 minutes</td>
              <td>0.17</td>
              <td>0.10</td>
            </tr>
            <tr>
              <td>15 minutes</td>
              <td>0.25</td>
              <td>0.15</td>
            </tr>
            <tr>
              <td>20 minutes</td>
              <td>0.33</td>
              <td>0.20</td>
            </tr>
            <tr>
              <td>30 minutes</td>
              <td>0.50</td>
              <td>0.30</td>
            </tr>
            <tr>
              <td>45 minutes</td>
              <td>0.75</td>
              <td>0.45</td>
            </tr>
          </tbody>
        </table>
        <p>
          The 30-minute row is the one to remember: 7 hours 30 minutes is 7.5 hours, and 7.30 hours is 7 hours 18 minutes. If your timesheet shows a figure like 7.30, 8.45, or 6.15, check whether the minutes were written as decimals — 8.45 in that mistaken style usually means 8 hours 45 minutes, which is really 8.75 hours.
        </p>

        <h2>Which Breaks Come Off, and Which Do Not</h2>
        <p>
          The rule comes from the FLSA regulations at 29 CFR 785.18–19, and it turns on the length of the break and whether you were actually free. Short rest breaks of about 5 to 20 minutes count as hours worked — they are paid time, and they are not deducted from your hours. A bona fide meal break of 30 minutes or more is unpaid, but only if you are fully relieved of all duties: if you have to answer phones, watch the desk, or stay available to work, that time is paid work time even if you were eating.
        </p>
        <p>
          Two practical checks follow from that. First, never deduct a 10- or 15-minute break from your hours — those minutes are paid. Second, if your employer deducts a lunch break on a day when you worked through lunch, the deduction is wrong and the time should be counted. If lunch breaks are your specific question, see our guide on{" "}
          <Link href="/blog/how-to-calculate-work-hours-with-lunch-break">how to calculate work hours with a lunch break</Link>{" "}
          for the lunch-break rules in detail.
        </p>

        <h2>Adding Up a Week and Spotting Overtime</h2>
        <p>
          Weekly hours are the sum of the daily paid hours, and the weekly total is what decides overtime. Under federal law, nonexempt employees are paid 1.5 times their regular rate for hours worked over 40 in a workweek — so the weekly total is the number that matters, not any single day.
        </p>
        <h3>Worked example: a 41.5-hour week</h3>
        <p>
          Monday to Friday, 9:00 a.m. to 5:00 p.m. with a 30-minute unpaid lunch each day: 7.5 hours a day × 5 days = <strong>37.5 hours</strong>. Add a Saturday shift of 4 hours, with no break: 37.5 + 4 = <strong>41.5 hours for the week</strong>. That is 1.5 hours over 40, so 1.5 hours are paid at the overtime rate. At $25 an hour, the week pays 40 × $25 = $1,000, plus 1.5 × $37.50 = $56.25, for a total of <strong>$1,056.25</strong> gross. Note that paid time off does not count toward the 40 — if one of those weekdays had been a paid holiday, the hours worked would have been 30, plus 4 on Saturday, for 34 hours worked and no overtime.
        </p>
        <p>
          Hours cannot be averaged across weeks: 45 hours one week and 35 the next is 5 overtime hours in the first week, not a 40-hour average. See our guide on{" "}
          <Link href="/blog/how-to-calculate-overtime-pay">how to calculate overtime pay</Link>{" "}
          for the full overtime formula and worked examples.
        </p>

        <h2>The Excel Shortcut</h2>
        <p>
          If you track hours in a spreadsheet, let Excel or Google Sheets do the arithmetic. Put the start time in one cell, the end time in another, and the unpaid break in a third, then use the formula below. The × 24 converts Excel&apos;s time value (stored as a fraction of a day) into decimal hours, and the result must be formatted as a number, not a time.
        </p>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">Excel formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">=(End − Start − Break) × 24</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] mt-2">=(B2 − A2 − C2) × 24</p>
        </div>
        <p>
          For the 9-to-5 example, with 9:00 a.m. in A2, 5:00 p.m. in B2, and 0:30 in C2, the formula gives (5:00 p.m. − 9:00 a.m. − 0:30) × 24 = <strong>7.5</strong>. For a night shift crossing midnight, add 1 to the end time when it is earlier than the start time, or enter the end time with the next day&apos;s date — otherwise the formula returns a negative number.
        </p>

        <h2>Rounding Rules: What Employers May and May Not Do</h2>
        <p>
          Some employers round clock times to the nearest 5, 10, or 15 minutes, and the FLSA allows this — but only if the rounding is neutral over time. A neutral policy sometimes rounds in your favour and sometimes in the employer&apos;s: clocking in at 8:07 rounds to 8:00 under a 15-minute rule, and clocking in at 8:08 rounds to 8:15. What is not allowed is rounding that systematically works against the employee, such as always rounding start times forward and end times backward. If your rounded hours are consistently lower than your actual hours over several weeks, the rounding is not neutral, and the difference is unpaid work time. Keep your own record of actual start and end times for a few weeks if you suspect the rounding is one-sided — your own notes are the evidence that settles it.
        </p>

        <h2>How to Check Your Paycheck Hours</h2>
        <p>
          The most useful habit is a weekly check that takes two minutes. Add up your daily paid hours using the formula in this guide, compare the total with the hours on your pay stub, and if they differ, work out which day is off before you ask payroll about it. The usual causes are a lunch break deducted on a day you worked through it, minutes written as decimals, or a rounding rule applied one way only. If you want the arithmetic done for you, use the{" "}
          <Link href="/tools/timesheet-calculator">Timesheet Calculator</Link>{" "}
          for the weekly total and the{" "}
          <Link href="/tools/work-hours-calculator">Work Hours Calculator</Link>{" "}
          for a single shift, then check the pay itself with the{" "}
          <Link href="/tools/paycheck-calculator">Paycheck Calculator</Link>.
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
          The short version: paid hours are end time minus start time minus unpaid breaks only — short breaks of 5 to 20 minutes are paid and never deducted, and a meal break is unpaid only if you were fully relieved of duties. Convert minutes by dividing by 60, so 7 hours 30 minutes is 7.5 hours, never 7.30. Add the days up for the weekly total, and anything over 40 hours worked in the week is overtime at 1.5 times your rate.
        </p>
        <p>
          To run your own numbers, use the{" "}
          <Link href="/tools/timesheet-calculator">Timesheet Calculator</Link>{" "}
          for the weekly total and the{" "}
          <Link href="/tools/work-hours-calculator">Work Hours Calculator</Link>{" "}
          for a single shift. For the lunch-break rules in detail, see{" "}
          <Link href="/blog/how-to-calculate-work-hours-with-lunch-break">how to calculate work hours with a lunch break</Link>, and for what the hours are worth, see{" "}
          <Link href="/blog/how-to-calculate-overtime-pay">how to calculate overtime pay</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
