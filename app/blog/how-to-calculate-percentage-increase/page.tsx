import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-to-calculate-percentage-increase")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "What is a quick way to estimate percentage increase without a calculator?",
    a: "Round both numbers to something easy to work with, find the rough difference, and compare it to the original value as a fraction you can simplify in your head. It will not be exact, but it gives you a fast sanity check before you confirm the precise number with the actual formula.",
  },
  {
    q: "Can percentage increase be greater than 100%?",
    a: "Yes. A percentage increase greater than 100% simply means the new value is more than double the original value. For example, going from 50 to 150 is a 200% increase, since the value tripled.",
  },
  {
    q: "Why is the original value used as the denominator instead of the new value?",
    a: "Percentage increase measures the change relative to where you started, not relative to where you ended up. Using the original value as the denominator answers the question 'how much bigger is this compared to what it used to be,' which is the question most people actually want answered.",
  },
  {
    q: "How is percentage increase different from percentage points?",
    a: "Percentage increase is a relative measure, comparing the size of the change to the original value. Percentage points are an absolute measure of the raw difference between two percentages. Going from a 10% interest rate to a 12% rate is a 2 percentage point increase, but it is a 20% relative increase in the rate itself.",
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
          A price goes up, a salary gets a raise, a population grows, and almost immediately someone wants to know by how much, expressed as a percentage rather than a raw number. Knowing how to calculate percentage increase is one of the most broadly useful pieces of arithmetic there is, precisely because it shows up in so many unrelated situations.
        </p>
        <p>
          This guide covers the formula itself, three worked examples covering a salary raise, a price increase, and population growth, how to handle a decrease instead of an increase, and the often-confused difference between percentage increase and percent change.
        </p>

        <h2>What Is Percentage Increase?</h2>
        <p>
          Percentage increase measures how much a value has grown, expressed as a percentage of its original size. It answers a specific question: relative to where a number started, how much bigger is it now? This relative framing is what makes percentages more useful than raw differences in many situations, since a $10 increase means something very different on a $20 item than it does on a $2,000 item.
        </p>
        <p>
          That last point is worth sitting with, because it is the entire reason percentages exist as a concept rather than everyone just comparing raw dollar or unit amounts. A $10 increase on a $20 item is a 50% jump, an enormous relative change, while the same $10 increase on a $2,000 item is just 0.5%, barely noticeable. Reporting the raw $10 figure alone hides which of those two situations you are actually looking at, which is exactly the gap percentage increase is designed to close.
        </p>

        <h2>The Percentage Increase Formula</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Percentage Increase = ((New Value − Original Value) ÷ Original Value) × 100</p>
        </div>
        <p>
          Three steps make up this calculation: subtract the original value from the new value to get the absolute change, divide that change by the original value to express it as a fraction of where you started, then multiply by 100 to convert the fraction into a percentage.
        </p>
        <p>
          It helps to think of the middle step, dividing by the original value, as the part doing the real conceptual work. Subtracting two numbers just tells you the raw size of the gap between them. Dividing that gap by the starting point rescales it relative to where you began, which is what turns an arbitrary dollar or unit figure into a percentage that can be meaningfully compared across completely different situations.
        </p>

        <h2>Step-by-Step Examples</h2>
        <h3>Salary raise</h3>
        <p>
          A salary moves from $60,000 to $66,000. The change is $6,000. Dividing by the original $60,000 gives 0.10, and multiplying by 100 gives a <strong>10% increase</strong>.
        </p>
        <h3>Price increase</h3>
        <p>
          A product priced at $120 increases to $150. The change is $30. Dividing by the original $120 gives 0.25, and multiplying by 100 gives a <strong>25% increase</strong>.
        </p>
        <h3>Population growth</h3>
        <p>
          A town's population grows from 40,000 to 43,000 over a year. The change is 3,000. Dividing by the original 40,000 gives 0.075, and multiplying by 100 gives a <strong>7.5% increase</strong>.
        </p>
        <p>
          In every case, the structure of the calculation never changes, only the numbers being plugged in.
        </p>

        <BlogToolCTA
          toolName="Percentage Increase Calculator"
          toolPath="/tools/percentage-increase-calculator"
          blurb="Enter an original and new value to get the percentage change instantly, or flip it around to find a new value from a starting number and a percentage, with the formula shown using your real numbers."
        />

        <h2>How to Calculate Percentage Decrease</h2>
        <p>
          The formula for a decrease is identical to the increase formula. The only difference is the sign of the result: when the new value is smaller than the original, the change comes out negative, which signals a decrease rather than an increase.
        </p>
        <p>
          For example, a price dropping from $150 to $120 gives ((120 − 150) ÷ 150) × 100 = −20%. The negative sign simply means the value decreased by 20%, using the exact same formula used for an increase.
        </p>

        <h2>Percentage Increase vs Percent Change: What Is the Difference?</h2>
        <p>
          In practice, the terms are often used interchangeably, but there is a subtle distinction worth knowing. <strong>Percent change</strong> is the general, neutral term that covers both increases and decreases. <strong>Percentage increase</strong> specifically describes a positive change, where the new value is larger than the original. If someone asks for "percent change" and the answer comes out negative, that simply means the change was a decrease rather than an increase, using the same underlying calculation either way.
        </p>
        <p>
          This distinction matters most in writing and reporting, where precision in language affects how a reader interprets a number before they even see the math. Describing a result as a "12% percent change" leaves the reader unsure of direction until they read further, while "12% increase" or "12% decrease" communicates the direction immediately. When the sign of the result is not yet known, or when a single sentence needs to describe both possible outcomes generically, "percent change" is the more accurate and more honest term to use.
        </p>

        <h2>Real-World Uses of Percentage Increase</h2>
        <ul>
          <li><strong>Salary and wage negotiations,</strong> where a raise is almost always discussed in percentage terms rather than a flat dollar amount.</li>
          <li><strong>Retail and e-commerce pricing,</strong> tracking how much a price has risen compared to a previous sale or list price.</li>
          <li><strong>Investment and savings growth,</strong> comparing a portfolio or account balance against where it started over a given period.</li>
          <li><strong>Academic and scientific reporting,</strong> describing growth in measurements, populations, or experimental results in a way that is comparable across different starting sizes.</li>
          <li><strong>Business performance reviews,</strong> comparing revenue, costs, or headcount period over period in a standardized way.</li>
        </ul>
        <p>
          Across every one of these uses, the same underlying habit applies: a percentage on its own is far more useful when the reader also knows the original baseline value it was calculated from. A 50% increase sounds dramatic regardless of context, but a 50% increase on a tiny starting number can still be a small absolute change, while a 5% increase on a very large starting number can represent a substantial one. Reporting both the percentage and at least one of the underlying values gives a much fuller picture than the percentage alone.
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
          Once you understand how to calculate percentage increase using the original value as your baseline, the formula scales to any pair of numbers, no matter how large or small. Use the <Link href="/tools/percentage-increase-calculator">Percentage Increase Calculator</Link> above to skip the manual arithmetic entirely and see the percentage, the absolute change, and the formula with your actual numbers substituted in.
        </p>
        <p>
          If you are working with grades or course averages, see how to{" "}
          <Link href="/blog/how-to-calculate-gpa">calculate GPA step by step</Link>{" "}
          , or if you need to convert a measurement into a usable fraction, see how to{" "}
          <Link href="/blog/how-to-convert-decimal-to-fraction">convert a decimal to a fraction</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
