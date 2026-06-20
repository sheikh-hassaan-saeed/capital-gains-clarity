import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-to-convert-celsius-to-fahrenheit")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "What is 0 degrees Celsius in Fahrenheit?",
    a: "0°C equals 32°F, which is the freezing point of water on the Fahrenheit scale. This is one of the easiest reference points to memorize, since 0°C is also the freezing point on the Celsius scale.",
  },
  {
    q: "What is body temperature in Celsius and Fahrenheit?",
    a: "Normal human body temperature is commonly cited as approximately 98.6°F, which equals 37°C. Individual normal temperatures vary slightly from person to person, but this figure is the standard reference point used in most charts and thermometers.",
  },
  {
    q: "Is there a temperature where Celsius and Fahrenheit are equal?",
    a: "Yes. At -40 degrees, both scales show the same number: -40°C equals -40°F. This is the only point where the two scales intersect.",
  },
  {
    q: "Why does the United States still use Fahrenheit?",
    a: "The Fahrenheit scale was already in widespread use in the US before the country considered adopting the metric system more broadly, and the change never fully took hold for everyday temperature reporting. Most of the rest of the world transitioned to Celsius as part of broader metric adoption in the 20th century.",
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
          A weather report from another country, a recipe written in a different unit system, or a thermometer reading that does not match what you are used to: there are a lot of everyday moments that require knowing how to convert Celsius to Fahrenheit on the spot. The formula is short, but it is easy to apply incorrectly if you forget the order of operations.
        </p>
        <p>
          This guide covers the exact formula, a full worked example, a quick mental math shortcut for rough estimates, the reverse Fahrenheit-to-Celsius formula, and a set of common reference points worth memorizing.
        </p>

        <h2>The Celsius to Fahrenheit Formula</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Fahrenheit = (Celsius × 9/5) + 32</p>
        </div>
        <p>
          Multiply the Celsius temperature by 9, divide by 5 (or equivalently, multiply by 1.8), then add 32. The multiplication and division have to happen before the addition, since adding 32 first and then scaling would produce a completely different and incorrect result.
        </p>
        <p>
          The 32 in the formula exists because the two scales do not share the same zero point. Celsius sets 0 at the freezing point of water, while Fahrenheit sets 32 at that same physical point, so every conversion has to shift by that 32-degree offset before the 9/5 scaling factor stretches the rest of the range to match. Forgetting the offset, or applying it before the multiplication, is the most common reason a manual conversion comes out wrong.
        </p>

        <h2>Step-by-Step Conversion Example</h2>
        <p>
          Let's convert 37°C, a common body temperature reference point, into Fahrenheit.
        </p>
        <table>
          <thead>
            <tr><th>Step</th><th>Calculation</th><th>Result</th></tr>
          </thead>
          <tbody>
            <tr><td>1. Multiply by 9</td><td>37 × 9</td><td>333</td></tr>
            <tr><td>2. Divide by 5</td><td>333 ÷ 5</td><td>66.6</td></tr>
            <tr><td>3. Add 32</td><td>66.6 + 32</td><td>98.6</td></tr>
          </tbody>
        </table>
        <p>
          37°C converts to <strong>98.6°F</strong>, which is the standard reference figure for normal human body temperature.
        </p>
        <p>
          A second example helps confirm the pattern holds at a very different temperature. Converting 180°C, a common recipe oven temperature, follows the same three steps: 180 × 9 = 1,620, then 1,620 ÷ 5 = 324, then 324 + 32 = <strong>356°F</strong>. Notice that the size of the offset (32) stays fixed regardless of how large the starting Celsius number is, while the 9/5 scaling factor is what stretches the gap between the two scales as the temperature climbs.
        </p>

        <h2>Quick Mental Math Shortcut for Estimating</h2>
        <p>
          When you do not need an exact figure, a faster mental approximation is to double the Celsius temperature and add 30. For 20°C, doubling gives 40, and adding 30 gives an estimate of 70°F. The actual answer using the full formula is 68°F, so the shortcut is close but not exact. It tends to drift further from the true answer at higher temperatures, so use the full formula whenever precision actually matters, such as for a medical reading or a cooking temperature.
        </p>
        <p>
          Applying the same shortcut to the 180°C oven example from above: doubling gives 360, and adding 30 gives an estimate of 390°F, compared to the exact answer of 356°F calculated earlier. A 34-degree gap is fine for guessing whether you need a jacket outside, but it is far too wide for anything where the exact number matters, which is exactly why this shortcut is described as an estimate rather than a substitute for the real formula.
        </p>

        <BlogToolCTA
          toolName="Temperature Converter"
          toolPath="/tools/temperature-converter"
          blurb="Enter any temperature in Celsius, Fahrenheit, or Kelvin to see the exact conversion across all three scales instantly, alongside body temperature and cooking reference charts."
        />

        <h2>Fahrenheit to Celsius: The Reverse Formula</h2>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
          <p className="m-0 font-bold text-slate-900 mb-1">The reverse formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Celsius = (Fahrenheit − 32) × 5/9</p>
        </div>
        <p>
          This time, subtract 32 first, then multiply by 5 and divide by 9 (or multiply by 0.5556). Converting 98.6°F back to Celsius: (98.6 − 32) × 5/9 = 66.6 × 5/9 = 37°C, confirming the round trip matches the original example.
        </p>
        <p>
          Notice that the order of operations flips between the two directions. Converting from Celsius to Fahrenheit scales first and shifts second (multiply, then add 32), while converting from Fahrenheit to Celsius shifts first and scales second (subtract 32, then multiply). Mixing up that order is one of the most common mistakes people make when switching between the two formulas, since it is tempting to apply the same step order regardless of which direction you are converting.
        </p>

        <h2>Common Temperature Reference Points</h2>
        <table>
          <thead>
            <tr><th>Reference</th><th>Fahrenheit</th><th>Celsius</th></tr>
          </thead>
          <tbody>
            <tr><td>Water freezes</td><td>32°F</td><td>0°C</td></tr>
            <tr><td>Normal body temperature</td><td>98.6°F</td><td>37°C</td></tr>
            <tr><td>Fever threshold</td><td>100.4°F</td><td>38°C</td></tr>
            <tr><td>Water boils (sea level)</td><td>212°F</td><td>100°C</td></tr>
            <tr><td>Standard baking oven</td><td>350°F</td><td>177°C</td></tr>
            <tr><td>Roasting oven</td><td>400°F</td><td>204°C</td></tr>
          </tbody>
        </table>
        <p>
          Keeping a few of these anchored in memory, especially water's freezing and boiling points and normal body temperature, makes it much easier to sanity-check any conversion you calculate, since you will immediately notice if a result looks wildly off from a point you already know.
        </p>
        <p>
          The 100-degree gap between water's freezing and boiling points on the Celsius scale is exactly why the scale is convenient for science and everyday metric use: it divides the most common liquid-to-gas transition most people interact with into a clean, round span. Fahrenheit's wider spacing, by contrast, was originally built around different reference points entirely, which is part of why the two scales do not line up at any round numbers other than the −40 intersection point.
        </p>

        <h2>Celsius vs Fahrenheit: Which Countries Use Which?</h2>
        <p>
          Celsius is the standard temperature scale across nearly the entire world, used for weather reports, cooking, and medicine in the vast majority of countries. The United States is the most prominent exception, continuing to use Fahrenheit for everyday purposes such as weather forecasts and oven temperatures, alongside a small number of other countries and territories. Scientific and medical contexts often use Celsius or Kelvin even within the US, which is part of why conversions between the two scales come up so often for American audiences specifically.
        </p>
        <p>
          This split also shows up constantly in recipes, appliance settings, and travel. A US-published recipe will typically list an oven temperature in Fahrenheit, while a recipe from almost anywhere else lists it in Celsius, and home cooks following recipes from outside their own country often need to convert before they can even preheat the oven correctly. The same applies to travelers checking a weather forecast abroad: a forecast of "25 degrees" means something completely different depending on which scale is in use, and assuming the wrong one can lead to being dramatically underdressed or overdressed for the day.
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
          Now that you know how to convert Celsius to Fahrenheit using the full formula and the quick mental shortcut, you have what you need for both precise and rough conversions. Use the <Link href="/tools/temperature-converter">Temperature Converter</Link> above for instant, exact results across Celsius, Fahrenheit, and Kelvin at once, with body temperature and cooking reference charts built in.
        </p>
        <p>
          For other health-related calculations, see how to{" "}
          <Link href="/blog/how-to-calculate-bmi">calculate BMI</Link>{" "}
          , or for converting room measurements, see how to{" "}
          <Link href="/blog/how-to-calculate-square-footage-of-a-room">calculate the square footage of a room</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
