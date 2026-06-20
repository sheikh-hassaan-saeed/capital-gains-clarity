import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-to-calculate-work-hours-with-lunch-break")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Do I subtract a lunch break if it's unpaid versus paid?",
    a: "Only subtract breaks that are unpaid. A paid lunch break is still compensated time, so it stays inside your work hours total. An unpaid lunch break is time you are not being paid for, so it must be subtracted from the raw shift length before you arrive at your true hours worked.",
  },
  {
    q: "How do I convert work hours into decimal hours for payroll?",
    a: "Divide the total minutes worked by 60. For example, 7 hours and 30 minutes worked is 450 minutes, and 450 divided by 60 equals 7.5 decimal hours. Most payroll and invoicing software expects this decimal format rather than the hours-and-minutes format most people think in.",
  },
  {
    q: "What if my shift crosses midnight?",
    a: "If your end time is earlier than your start time on the clock, your shift has crossed into the next day. Add 24 hours to your end time before subtracting the start time, then continue with the same formula, subtracting your lunch break as usual.",
  },
  {
    q: "Does a 15-minute break get subtracted the same way as a lunch break?",
    a: "It depends on whether the break is paid. Many employers treat short rest breaks under 20 minutes as paid time, while longer lunch breaks are unpaid. Check your specific workplace policy, since the subtraction only applies to break time you are not being compensated for.",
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
          Tracking hours worked sounds simple until a lunch break enters the picture, and suddenly the math does not quite line up with what your timesheet says you are owed. This guide walks through exactly how to calculate work hours with lunch break deductions, step by step, so your numbers always match reality, whether you are an hourly employee, a freelancer invoicing a client, or a manager checking a team's timesheets.
        </p>
        <p>
          We will cover the formula itself, a full worked example using a typical 9 to 5 shift, how to scale the calculation across a full week, and the mistakes that most often throw off an otherwise simple number.
        </p>

        <h2>Why Lunch Breaks Complicate Work Hour Calculations</h2>
        <p>
          On paper, calculating hours worked is just subtraction: end time minus start time. In practice, almost no shift is paid in full from clock-in to clock-out. Most employers treat a meal break as unpaid time, which means it has to be carved out of the raw shift length before you arrive at a number that reflects what you actually earned.
        </p>
        <p>
          This is where manual calculations tend to go wrong. Subtracting minutes across an hour boundary is not as intuitive as subtracting whole numbers, time is usually recorded in 12-hour AM/PM format rather than the 24-hour format that math actually wants, and payroll systems often expect a decimal number rather than an hours-and-minutes figure. Stack those three things together and a calculation that should take seconds turns into a small source of recurring errors, especially when you are doing it by hand at the end of a long shift.
        </p>

        <h2>The Formula for Calculating Work Hours with Lunch Break</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The work hours formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Net Hours = (End Time − Start Time − Lunch Break) ÷ 60</p>
        </div>
        <p>
          Breaking that down into three pieces makes it easier to follow:
        </p>
        <ul>
          <li><strong>End Time − Start Time</strong> gives you the raw shift length in minutes, before any break is removed. If your end time is earlier than your start time on the clock, your shift has crossed midnight, and you need to add 24 hours (1,440 minutes) before continuing.</li>
          <li><strong>Subtracting the lunch break</strong> removes the unpaid portion of your day, leaving only the minutes you were actually working and being compensated for.</li>
          <li><strong>Dividing by 60</strong> converts the result from minutes into decimal hours, the format most payroll software, invoicing tools, and spreadsheets expect.</li>
        </ul>
        <p>
          The formula stays the same whether your shift is four hours or fourteen. The only variable that changes is how many minutes you subtract for breaks, and how many times you repeat the calculation if you are looking at more than one day.
        </p>

        <BlogToolCTA
          toolName="Work Hours Calculator"
          toolPath="/tools/work-hours-calculator"
          blurb="Enter your start time, end time, and lunch break length to get decimal hours, total minutes, and weekly or monthly projections instantly, with the formula shown step by step."
        />

        <h2>Step-by-Step Example</h2>
        <p>
          Let's walk through a common shift: clocking in at 9:00 AM, clocking out at 5:00 PM, with a 45-minute unpaid lunch break.
        </p>
        <table>
          <thead>
            <tr><th>Step</th><th>Calculation</th><th>Result</th></tr>
          </thead>
          <tbody>
            <tr><td>1. Raw shift length</td><td>5:00 PM − 9:00 AM</td><td>8 hours, or 480 minutes</td></tr>
            <tr><td>2. Subtract lunch break</td><td>480 minutes − 45 minutes</td><td>435 minutes</td></tr>
            <tr><td>3. Convert to decimal hours</td><td>435 ÷ 60</td><td>7.25 decimal hours</td></tr>
          </tbody>
        </table>
        <p>
          So a 9 to 5 shift with a 45-minute lunch break works out to <strong>7 hours and 15 minutes</strong>, or <strong>7.25 decimal hours</strong>, of actual paid work. Notice that the break ate exactly 45 minutes off the top of an 8-hour shift, which is a more meaningful dent than the standard 30-minute lunch many people assume by default. Always check the actual length of your break rather than rounding it in your head, since a 15-minute difference compounds quickly across a full pay period.
        </p>

        <h2>Calculating Work Hours for a Full Week</h2>
        <p>
          Once you have your net hours for a single day, scaling up to a week is straightforward multiplication, as long as your schedule is consistent:
        </p>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
          <p className="m-0 font-bold text-slate-900 mb-1">Weekly hours</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Weekly Hours = Daily Net Hours × Number of Days Worked</p>
        </div>
        <p>
          Using the example above, working 7.25 hours a day across 5 days comes out to <strong>36.25 hours</strong> for the week. If your schedule varies day to day, calculate the net hours for each individual day using the same formula, then add the daily totals together rather than multiplying a single average, since averages can hide a day where you went into overtime.
        </p>
        <p>
          This matters in the United States, where many states require overtime pay once an employee crosses 40 hours in a single workweek. If your calculated weekly total lands close to that threshold, it is worth double-checking each day's net hours individually rather than relying on a rounded estimate, since the difference between 39.5 and 40.5 hours can change how your final paycheck is calculated.
        </p>

        <h2>Common Mistakes When Tracking Work Hours</h2>
        <ul>
          <li><strong>Forgetting to subtract the break at all.</strong> This is the single most common error, and it overstates hours worked by the full length of the break, every single day it happens.</li>
          <li><strong>Mixing 12-hour and 24-hour time without converting.</strong> Subtracting "5:00" from "9:00" without specifying AM or PM produces a meaningless result. Convert to 24-hour time, or be explicit about AM and PM, before doing any subtraction.</li>
          <li><strong>Rounding minutes too early.</strong> Rounding 45 minutes to "about an hour" before subtracting introduces small errors that add up over a pay period. Use exact minutes until the very last step.</li>
          <li><strong>Reporting hours and minutes when decimal hours are expected.</strong> A timesheet that says "7 hours 15 minutes" is not the same input as "7.25" to most payroll systems, and submitting the wrong format can cause payment discrepancies that take time to correct.</li>
          <li><strong>Not accounting for an overnight shift crossing midnight.</strong> If you do not add 24 hours when the end time is numerically smaller than the start time, you will get a negative or nonsensical result.</li>
        </ul>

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
          Once you know how to calculate work hours with lunch break deductions by hand, the formula itself is simple, but doing it daily across a full timesheet is where small errors creep in. Use the <Link href="/tools/work-hours-calculator">Work Hours Calculator</Link> above to handle the subtraction, decimal conversion, and weekly projection automatically, with every step shown so you can verify the math against your own numbers.
        </p>
        <p>
          For other everyday date and time calculations, see how to{" "}
          <Link href="/blog/how-to-calculate-days-between-two-dates">calculate days between two dates</Link>{" "}
          or how to{" "}
          <Link href="/blog/how-to-calculate-age-from-date-of-birth">calculate age from a date of birth</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
