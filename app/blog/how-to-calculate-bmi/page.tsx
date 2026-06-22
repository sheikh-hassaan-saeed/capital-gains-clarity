import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-to-calculate-bmi")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Is BMI the same formula for adults of any age?",
    a: "The formula itself does not change based on age, but BMI categories are generally designed for adults. Children and teenagers are typically assessed using age- and sex-specific growth charts and percentiles rather than the same fixed categories used for adults.",
  },
  {
    q: "Why do two people with the same BMI sometimes look very different?",
    a: "BMI only uses height and weight, so it cannot distinguish between weight from muscle, bone, and fat. Two people with very different body compositions, such as a muscular athlete and a sedentary individual of similar height and weight, can land on the exact same BMI number despite looking and being built very differently.",
  },
  {
    q: "What should I do if my BMI falls outside the normal range?",
    a: "Treat the number as a general screening signal rather than a diagnosis. Research indicates that a fuller health picture usually requires additional context, such as waist circumference, body composition, family history, and a conversation with a healthcare provider, rather than relying on BMI in isolation.",
  },
  {
    q: "Does BMI account for where fat is distributed on the body?",
    a: "No. BMI is a single number based only on overall height and weight, and it does not distinguish between fat carried around the waist versus the hips or limbs. Studies suggest that fat distribution can be a meaningful factor in health risk assessment, which is one of the reasons BMI is generally treated as a starting point rather than a complete picture.",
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
          Doctors mention it, fitness apps display it, and insurance forms occasionally ask for it, yet most people have never actually worked through how to calculate BMI by hand. The formula itself is short, only requiring height and weight, but knowing what the resulting number actually means takes a bit more context.
        </p>
        <p>
          This guide covers the BMI formula in both metric and imperial units, a full worked example, what the standard BMI categories mean, whether the calculation differs for women and men, and the well-documented limitations of BMI as a health measure.
        </p>

        <h2>What Is BMI?</h2>
        <p>
          BMI, or body mass index, is a simple ratio of weight to height, used as a quick screening number to flag whether someone's weight falls within a typical range for their height. It does not measure body fat directly, and it does not account for muscle mass, bone density, or where weight is distributed on the body, which is why it works best as a starting point rather than a complete health assessment.
        </p>
        <p>
          The measure has been in use for a long time precisely because it is cheap and fast to calculate, requiring nothing more than a scale and a tape measure rather than specialized equipment. That accessibility is exactly why it remains a standard part of routine health checkups and population health research, even as more detailed body composition tools have become available for situations where a more precise picture is needed.
        </p>

        <h2>The BMI Formula (Metric and Imperial)</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">Metric formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">BMI = Weight (kg) ÷ Height (m)²</p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mt-4">
          <p className="m-0 font-bold text-slate-900 mb-1">Imperial formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">BMI = 703 × Weight (lb) ÷ Height (in)²</p>
        </div>
        <p>
          Both formulas produce the same BMI for the same person, since the 703 multiplier in the imperial version exists specifically to convert pounds and inches into the equivalent of the metric calculation. If you ever need to double-check a calculation by hand, working through the metric formula tends to involve smaller, more manageable numbers, since converting your height to meters first avoids the large intermediate values that show up when multiplying by 703.
        </p>

        <h2>Step-by-Step BMI Calculation Example</h2>
        <p>
          Take someone who is 5 feet 7 inches tall (67 inches) and weighs 150 pounds.
        </p>
        <table>
          <thead>
            <tr><th>Step</th><th>Calculation</th><th>Result</th></tr>
          </thead>
          <tbody>
            <tr><td>1. Square the height</td><td>67 × 67</td><td>4,489</td></tr>
            <tr><td>2. Multiply weight by 703</td><td>150 × 703</td><td>105,450</td></tr>
            <tr><td>3. Divide</td><td>105,450 ÷ 4,489</td><td>23.5</td></tr>
          </tbody>
        </table>
        <p>
          This person's BMI is approximately <strong>23.5</strong>, which falls into the Normal category on the standard scale.
        </p>
        <p>
          Running the same height through the metric formula confirms the result. 67 inches converts to about 1.70 meters, and 150 pounds converts to about 68 kilograms. Squaring the height gives 1.70² = 2.89, and dividing 68 by 2.89 gives approximately <strong>23.5</strong>, the same answer as the imperial calculation, just reached through smaller intermediate numbers.
        </p>

        <BlogToolCTA
          toolName="BMI Calculator"
          toolPath="/tools/bmi-calculator"
          blurb="Enter your height and weight in metric or imperial units to get your BMI, category, and healthy weight range instantly, with a visual gauge showing exactly where your result falls."
        />

        <h2>BMI Categories: What Does Your Number Mean?</h2>
        <table>
          <thead>
            <tr><th>BMI Range</th><th>Category</th></tr>
          </thead>
          <tbody>
            <tr><td>Below 18.5</td><td>Underweight</td></tr>
            <tr><td>18.5 to 24.9</td><td>Normal</td></tr>
            <tr><td>25 to 29.9</td><td>Overweight</td></tr>
            <tr><td>30 and above</td><td>Obese</td></tr>
          </tbody>
        </table>
        <p>
          These categories are the standard reference ranges used in most general health contexts, though some healthcare providers apply adjusted thresholds for specific populations or age groups. The healthy weight range for a given height, the span of weights that would fall inside the 18.5 to 24.9 Normal band, is calculated by solving the BMI formula in reverse, finding the minimum and maximum weight that keep the result inside that range for a fixed height.
        </p>

        <h2>BMI for Women vs Men: Are There Differences?</h2>
        <p>
          The BMI formula itself is identical regardless of sex, calculated the same way for everyone using only height and weight. Research indicates that body composition often differs between men and women on average, such as typical differences in muscle mass and fat distribution, which is part of why some health professionals interpret a given BMI number somewhat differently depending on sex and other individual factors. The calculation does not adjust for this automatically, so the number itself is identical, even if its interpretation in a broader health context sometimes is not.
        </p>
        <p>
          This is also why some BMI calculators, including the one on this site, collect sex and age purely as contextual information rather than feeding them into the formula. Doing so keeps the underlying calculation transparent and consistent, while still giving you a place to note information that a healthcare provider might want when discussing your overall results in a fuller clinical context.
        </p>

        <h2>Limitations of BMI as a Health Measure</h2>
        <ul>
          <li><strong>It cannot distinguish muscle from fat.</strong> A muscular, athletic person can register a high BMI despite having low body fat, since the formula has no way to separate the two.</li>
          <li><strong>It does not account for fat distribution.</strong> Studies suggest that where fat is carried on the body can matter for health risk, a distinction BMI cannot capture.</li>
          <li><strong>It uses fixed categories for a highly varied population.</strong> Age, frame size, and individual variation all affect what a "healthy" weight actually looks like for a given person, beyond what one formula can capture.</li>
          <li><strong>It was not originally designed as an individual diagnostic tool.</strong> BMI has historically been used more as a population-level screening measure than a precise individual health verdict.</li>
        </ul>
        <p>
          None of this makes BMI useless. It remains a fast, free, and widely understood starting point, as long as it is treated as one data point among several rather than a complete verdict on someone's health. Pairing it with other signals, such as how clothes fit, energy levels, and routine bloodwork results, generally gives a more complete picture than focusing on any single number in isolation.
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
          Now that you know how to calculate BMI using both metric and imperial units, and what the resulting category actually represents, you have enough context to use the number sensibly. Use the <Link href="/tools/bmi-calculator">BMI Calculator</Link> above to get your BMI, category, and healthy weight range instantly, with a visual gauge and metric or imperial toggle built in.
        </p>
        <p>
          For other health-adjacent calculations, see how to{" "}
          <Link href="/blog/how-to-convert-celsius-to-fahrenheit">convert Celsius to Fahrenheit</Link>{" "}
          , or for tracking age-related milestones, see how to{" "}
          <Link href="/blog/how-to-calculate-age-from-date-of-birth">calculate age from a date of birth</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
