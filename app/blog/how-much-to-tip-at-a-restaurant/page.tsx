import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-much-to-tip-at-a-restaurant")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Should I tip on the pre-tax or post-tax total?",
    a: "Tipping on the pre-tax subtotal is technically the more precise approach, since tax is not part of the service being rewarded. In practice, many people simply tip on the full receipt total for convenience, and the difference is usually small enough that either approach is widely accepted.",
  },
  {
    q: "Is it rude to tip less than 15% at a restaurant?",
    a: "A tip below 15% in the United States is generally interpreted as a signal that something went wrong with the service. If the experience was genuinely poor, a lower tip communicates that, but for ordinary or good service, staying within the standard 15% to 20% range is the expected norm.",
  },
  {
    q: "Do I need to tip extra for a large group?",
    a: "Some restaurants automatically add an 18% to 20% gratuity for large parties, often six or more guests, printed directly on the bill. Check your receipt before adding an additional tip on top of an automatic gratuity that may already be included.",
  },
  {
    q: "How do I tip when paying with a gift card?",
    a: "Most point-of-sale systems still allow you to add a tip even when the bill itself is covered by a gift card, either by adding cash directly or by paying the tip portion with a separate card. Check with your server if the system does not give you an obvious option on screen.",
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
          The check arrives, the conversation about the meal stops, and suddenly everyone at the table is quietly doing math in their head. Knowing how much to tip at a restaurant removes that awkward pause, and it is simpler than it feels once you know the standard ranges and a quick way to calculate the actual dollar amount.
        </p>
        <p>
          This guide covers the standard US tipping percentages, how to calculate a tip manually, tipping guidance across different service types beyond just restaurants, how to split a bill fairly between a group, and when it is actually acceptable to skip the tip entirely.
        </p>

        <h2>Standard Tipping Percentages in the US</h2>
        <p>
          In the United States, the generally accepted range for sit-down restaurant service is <strong>15% to 20%</strong> of the bill, with 18% to 20% considered the norm for good service. Many receipts and point-of-sale systems now suggest preset options at 18%, 20%, and 25%, reflecting a gradual upward shift in typical tipping norms compared to decades past, though the historical baseline of 15% is still considered acceptable for adequate, unremarkable service.
        </p>
        <p>
          These percentages are a social convention rather than a fixed legal requirement, but they carry real weight in the US specifically because tipped service workers are often paid a lower base hourly wage under the assumption that tips make up a meaningful share of their total income. That structure is part of why American tipping norms tend to run noticeably higher than what travelers encounter in many other countries, a contrast covered in more detail later in this guide.
        </p>

        <h2>How to Calculate a Tip Manually</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The tip formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Tip = Bill Amount × (Tip Percentage ÷ 100)</p>
        </div>
        <p>
          For an $86.50 bill at an 18% tip rate, multiply 86.50 by 0.18 to get a tip of <strong>$15.57</strong>, bringing the total to <strong>$102.07</strong>. A faster mental shortcut for 20%: find 10% of the bill by moving the decimal point one place left, then double that number. For $86.50, 10% is $8.65, and doubling gives $17.30, the 20% tip.
        </p>
        <p>
          The same shortcut adapts easily to other common percentages. For 15%, find 10% first, then add half of that 10% figure on top, since 5% is exactly half of 10%. For $86.50, that is $8.65 plus half of $8.65 ($4.33), for a combined tip of about $12.98. Building these small shortcuts into muscle memory means you rarely need to reach for a calculator at all for the most common percentages, reserving the actual math for larger bills or odd percentages where mental estimation gets unreliable.
        </p>

        <BlogToolCTA
          toolName="Tip Calculator"
          toolPath="/tools/tip-calculator"
          blurb="Enter the bill amount and choose a tip percentage to get the tip, the total, and the per-person split instantly, with preset buttons for the most common tip rates."
        />

        <h2>Tipping by Service Type</h2>
        <table>
          <thead>
            <tr><th>Service</th><th>Typical Tip</th></tr>
          </thead>
          <tbody>
            <tr><td>Sit-down restaurant</td><td>15% to 20%</td></tr>
            <tr><td>Bar or bartender</td><td>15% to 20%, or $1 to $2 per drink</td></tr>
            <tr><td>Food delivery</td><td>10% to 15%, with a $5 minimum often expected</td></tr>
            <tr><td>Hair salon or barber</td><td>15% to 20%</td></tr>
            <tr><td>Taxi or rideshare</td><td>10% to 15%</td></tr>
            <tr><td>Hotel housekeeping</td><td>$2 to $5 per night</td></tr>
          </tbody>
        </table>
        <p>
          The common thread across all of these is that the percentage or flat amount scales with the perceived effort and quality of the service, and most service workers in tipped roles in the US rely on tips as a meaningful part of their income, which is part of why the norms in this country tend to run higher than in many other places. Delivery drivers in particular often face costs that restaurant servers do not, such as vehicle wear, gas, and weather exposure, which is part of the reasoning behind the suggested minimum tip even on small delivery orders.
        </p>

        <h2>How to Split a Bill and Tip Between Multiple People</h2>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
          <p className="m-0 font-bold text-slate-900 mb-1">Splitting evenly</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Per Person = (Bill + Tip) ÷ Number of People</p>
        </div>
        <p>
          Using the $86.50 bill and 18% tip example above, the $102.07 total split between 3 people comes out to about <strong>$34.02 per person</strong>. If the group prefers to split based on what each person actually ordered rather than evenly, calculate each person's share of the subtotal first, apply the same tip percentage to each share, and add the two together for that person's individual total.
        </p>

        <h2>When Is It Okay Not to Tip?</h2>
        <p>
          Skipping a tip entirely is rare and generally reserved for situations involving genuinely poor service, such as significant errors that were never corrected, outright rudeness, or an experience far below what was reasonably expected. Even then, many etiquette guides suggest leaving a small, reduced tip rather than nothing at all, and raising the specific issue with management directly is usually considered the more constructive way to address bad service rather than withholding the tip as the sole feedback mechanism.
        </p>
        <p>
          It is also worth distinguishing between service quality issues, which are within the server's control, and kitchen or systemic issues, which usually are not. A dish that came out wrong because the kitchen misread the order is a different situation than a server who was inattentive or rude throughout the meal, and many etiquette guides suggest factoring that distinction into the final tip rather than penalizing a server for problems outside their control.
        </p>

        <h2>Tipping Etiquette in Different Countries</h2>
        <p>
          Tipping norms outside the United States vary widely, and assuming American conventions apply everywhere can lead to either underpaying or over-tipping. In many European countries, service is often already included in the bill, and an additional tip, if given at all, tends to be a small rounding-up gesture rather than a full percentage calculation. In parts of Asia, tipping is sometimes considered unnecessary or even mildly impolite in certain contexts. Research the specific country you are visiting before assuming the percentages common in the US translate directly.
        </p>
        <p>
          This variation exists largely because the underlying wage structures differ so much from country to country. In places where service staff are paid a full standard wage regardless of tips, the tip functions more as a bonus for exceptional service than as an expected supplement to income, which changes both how much is appropriate and how it is perceived if it is left out entirely.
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
          Once you have a feel for how much to tip at a restaurant across different service levels, the actual math is the easy part. Use the <Link href="/tools/tip-calculator">Tip Calculator</Link> above to get the exact tip amount, total bill, and per-person split instantly, with preset buttons for the most common percentages.
        </p>
        <p>
          For other everyday money calculations, see how to{" "}
          <Link href="/blog/how-to-calculate-percentage-increase">calculate a percentage increase</Link>{" "}
          , or for tracking hourly pay, see how to{" "}
          <Link href="/blog/how-to-calculate-work-hours-with-lunch-break">calculate work hours with a lunch break</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
