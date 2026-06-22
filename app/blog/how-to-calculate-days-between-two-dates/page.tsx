import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-to-calculate-days-between-two-dates")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Does counting days between two dates include both the start and end date?",
    a: "It depends on convention. A simple subtraction of dates gives the number of days elapsed between them, not including the start date itself. If you need an inclusive count that counts both the start and end date, add one day to the result.",
  },
  {
    q: "What counts as a business day?",
    a: "A business day is generally any weekday, Monday through Friday. A basic business day count excludes Saturdays and Sundays, but it does not automatically exclude public holidays unless you specifically account for them as well.",
  },
  {
    q: "How many weeks are between two dates that are 54 days apart?",
    a: "Divide the total days by 7. 54 days divided by 7 is 7 with a remainder of 5, so the span is 7 weeks and 5 days. The same division approach works for any total day count.",
  },
  {
    q: "Why would I need a month-by-month breakdown instead of just a total?",
    a: "A month-by-month breakdown is useful whenever a cost, billing period, or allowance needs to be prorated across partial months, such as splitting rent for a tenant who moves in mid-month or calculating partial-month payroll for a new employee.",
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
          A deadline, a notice period, a lease term, or a project timeline: plenty of everyday situations boil down to one question, how many days actually sit between two dates. Knowing how to calculate days between two dates manually is straightforward for nearby dates, but it gets genuinely error-prone once a calculation crosses several months or needs to exclude weekends.
        </p>
        <p>
          This guide covers manual day counting, calculating business days only by excluding weekends, accounting for public holidays, converting a day count into weeks and months, and the most common real-world reasons people need this calculation in the first place.
        </p>

        <h2>How to Count Days Between Two Dates Manually</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The basic formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Total Days = End Date − Start Date</p>
        </div>
        <p>
          The cleanest way to do this by hand is to count the remaining days in the start month, add the full days in every month entirely between the two dates, then add the days elapsed in the end month. For example, from January 15 to March 10: 16 remaining days in January, 28 full days in February, and 10 days into March, for a total of <strong>54 days</strong>. Trying to do this by simply counting on a physical calendar works for short spans, but it becomes slow and error-prone once the gap stretches across multiple months.
        </p>
        <p>
          A second important detail is whether the count should be inclusive of both endpoints. A straightforward end-minus-start subtraction counts the number of days elapsed between the two dates, not including the start date itself. If you need a count that includes both the first and last day, such as the total number of calendar days a hotel stay covers, add one to the result. Knowing which convention a specific situation calls for is just as important as getting the subtraction itself right.
        </p>

        <h2>How to Calculate Business Days Only (Excluding Weekends)</h2>
        <p>
          A business day count excludes Saturdays and Sundays, which matters for anything tied to a workweek, such as a shipping estimate, a notice period, or a payment term. A rough shortcut: take the total calendar days, divide by 7 to estimate the number of full weeks, multiply that by 5 to get the weekday count from full weeks, then manually check the remaining partial week for any weekend days that fall inside it.
        </p>
        <p>
          Using the same January 15 to March 10 example, the 54 total days break down to roughly <strong>39 business days</strong> once Saturdays and Sundays are excluded. The exact number depends on which specific day of the week the range starts and ends on, since a 7-day span could contain anywhere from 5 to 7 business days depending on alignment.
        </p>
        <p>
          This alignment sensitivity is exactly why the "divide by 7 and multiply by 5" shortcut only gets you an estimate rather than an exact figure for ranges that do not divide evenly into full weeks. The full weeks portion of the calculation is always reliable, since every complete 7-day block always contains exactly 5 weekdays. It is the leftover partial week at the end that needs to be checked day by day, since that is the only part of the range where the weekday alignment actually varies.
        </p>

        <BlogToolCTA
          toolName="Days Between Dates Calculator"
          toolPath="/tools/days-between-dates"
          blurb="Enter a start date and end date to get total days, business days excluding weekends, weeks and days, and months and days instantly, with a full month-by-month breakdown."
        />

        <h2>How to Exclude Public Holidays from Your Count</h2>
        <p>
          A basic business day count handles weekends automatically, but it does not know about public holidays unless you explicitly account for them. To exclude holidays, identify which specific dates in your range fall on a recognized holiday, then subtract one business day from your count for each one that lands on a weekday (holidays that fall on a weekend do not need a separate subtraction, since they were already excluded).
        </p>
        <p>
          This step matters most for things like legal notice periods or shipping estimates that are explicitly defined in terms of business days, since miscounting even one holiday can shift a deadline by a full day.
        </p>
        <p>
          It is worth deciding upfront which holiday calendar applies, since federal, state, and company-observed holidays do not always match. A contract that references "business days" without specifying a holiday calendar can lead to genuine disagreement about the exact deadline, which is why precise legal and business documents often spell out exactly which holiday list governs the calculation.
        </p>

        <h2>Calculating Weeks and Months Between Dates</h2>
        <p>
          Once you have a total day count, converting it into weeks is simple division: divide the total days by 7, and the remainder is the leftover days. The 54-day example above becomes <strong>7 weeks and 5 days</strong>.
        </p>
        <p>
          Converting to months and days is slightly more involved, since months are not a fixed number of days. Subtract the start month from the end month to get a rough month count, then check whether the end date's day number is smaller than the start date's day number. If it is, subtract one month from your count and add the appropriate number of days from the previous month to account for the difference, the same borrowing logic used when calculating age in years, months, and days.
        </p>
        <p>
          For the January 15 to March 10 example, the month count starts at March (3) minus January (1), which is 2 months. Since the end day (10) is smaller than the start day (15), borrow one month, leaving 1 month, and add the days remaining in February (28 minus 15, plus 10) to get 23 days. The result, <strong>1 month and 23 days</strong>, is a different way of expressing the exact same 54-day span, just broken into calendar units that are often easier to communicate in everyday conversation than a raw day count.
        </p>

        <h2>Common Uses for Date Difference Calculations</h2>
        <ul>
          <li><strong>Project deadlines,</strong> counting down the working days remaining before a delivery date.</li>
          <li><strong>Lease and contract terms,</strong> verifying the exact length of an agreement matches what was negotiated.</li>
          <li><strong>Notice periods,</strong> confirming an employee or tenant notice satisfies a required minimum number of days.</li>
          <li><strong>Billing and payroll,</strong> prorating costs or pay across partial months using a month-by-month breakdown.</li>
          <li><strong>Shipping and delivery estimates,</strong> calculating an expected arrival date based on a stated number of business days.</li>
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
          Once you understand how to calculate days between two dates manually, including business days and month-by-month breakdowns, the same logic scales to any date range. Use the <Link href="/tools/days-between-dates">Days Between Dates Calculator</Link> above to get the total, the business day count, and a full monthly breakdown instantly, without doing the borrowing arithmetic yourself.
        </p>
        <p>
          For related date calculations, see how to{" "}
          <Link href="/blog/how-to-calculate-age-from-date-of-birth">calculate age from a date of birth</Link>{" "}
          , or for tracking hourly work, see how to{" "}
          <Link href="/blog/how-to-calculate-work-hours-with-lunch-break">calculate work hours with a lunch break</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
