import Link from "next/link";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "how-to-calculate-gpa")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Does a pass/fail course count toward GPA?",
    a: "Typically no. Most schools exclude pass/fail courses from the GPA calculation entirely, treating them as separate from the credit hours and grade points used to compute the average. Check your specific school's policy, since this can vary.",
  },
  {
    q: "How do I calculate my cumulative GPA across multiple semesters?",
    a: "Use the same formula, but include every course from every semester in a single calculation: multiply each course's grade points by its credit hours, add all of those totals together, then divide by the sum of all credit hours across every semester combined.",
  },
  {
    q: "Can a single bad grade significantly lower my GPA?",
    a: "It depends on the credit hours involved and how many total credits you have accumulated. A poor grade in a high-credit course taken early, when your total credit hours are still low, generally has a larger effect on your cumulative GPA than the same grade would have later, once it is averaged against a much larger base of completed credits.",
  },
  {
    q: "Is a 3.0 GPA considered good?",
    a: "A 3.0 GPA, often described as a B average, is generally considered solid and meets many minimum requirements for graduate programs, scholarships, and academic standing thresholds. What counts as competitive varies significantly by school and program, so it is worth checking specific requirements rather than relying on a single universal benchmark.",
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
          A single number is supposed to summarize an entire semester or an entire academic record, which is a lot of weight for one decimal figure to carry. Knowing how to calculate GPA correctly matters because the formula is not a simple average of your letter grades, it is a weighted average that accounts for how many credit hours each course was worth.
        </p>
        <p>
          This guide explains what GPA actually measures, the formula behind it, a full worked example with real courses, the difference between weighted and unweighted GPA, the standard letter-grade-to-points scale, and what typically counts as a strong GPA for college admissions.
        </p>

        <h2>What Is GPA and How Does It Work?</h2>
        <p>
          GPA, or grade point average, condenses every grade you have earned into a single number on a standardized scale, almost always out of 4.0 in the United States. Each letter grade converts to a numeric point value, and each course contributes to the average in proportion to its credit hours, so a 4-credit course affects your GPA more than a 1-credit course does.
        </p>

        <h2>The GPA Formula Explained</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">GPA = Σ(Grade Points × Credit Hours) ÷ Σ(Credit Hours)</p>
        </div>
        <p>
          In plain terms: multiply each course's grade point value by its credit hours, add all of those results together, then divide by the total number of credit hours across all courses. This weighting is exactly why two students with the same letter grades can end up with different GPAs if their courses carried different credit loads.
        </p>

        <h2>How to Calculate GPA Step by Step</h2>
        <p>
          Suppose a student takes three courses in a semester: an A in a 3-credit course, a B+ in a 4-credit course, and an A- in a 3-credit course.
        </p>
        <table>
          <thead>
            <tr><th>Course</th><th>Grade</th><th>Points</th><th>Credits</th><th>Points × Credits</th></tr>
          </thead>
          <tbody>
            <tr><td>Course 1</td><td>A</td><td>4.0</td><td>3</td><td>12.0</td></tr>
            <tr><td>Course 2</td><td>B+</td><td>3.3</td><td>4</td><td>13.2</td></tr>
            <tr><td>Course 3</td><td>A-</td><td>3.7</td><td>3</td><td>11.1</td></tr>
          </tbody>
        </table>
        <p>
          Adding the rightmost column gives 12.0 + 13.2 + 11.1 = 36.3. Adding the credit hours gives 3 + 4 + 3 = 10. Dividing 36.3 by 10 gives a GPA of <strong>3.63</strong> for the semester.
        </p>

        <BlogToolCTA
          toolName="GPA Calculator"
          toolPath="/tools/gpa-calculator"
          blurb="Add your courses with letter or percentage grades and credit hours to get your GPA on a 4.0 scale instantly, along with your academic standing and a full GPA scale reference table."
        />

        <h2>Weighted vs Unweighted GPA: What Is the Difference?</h2>
        <p>
          An <strong>unweighted GPA</strong> uses the standard 4.0 scale for every course, regardless of its difficulty level. A <strong>weighted GPA</strong> adds extra points for honors, AP, or IB courses, often allowing an A in one of these courses to count as 5.0 instead of 4.0, recognizing the added rigor. The calculation method (multiplying grade points by credit hours and dividing by total credits) stays exactly the same in both systems; the only difference is which numeric value gets assigned to each letter grade before the math begins.
        </p>

        <h2>GPA Scale: Letter Grades to GPA Points</h2>
        <table>
          <thead>
            <tr><th>Letter Grade</th><th>GPA Points</th><th>Typical Percentage</th></tr>
          </thead>
          <tbody>
            <tr><td>A</td><td>4.0</td><td>93 to 100</td></tr>
            <tr><td>A-</td><td>3.7</td><td>90 to 92</td></tr>
            <tr><td>B+</td><td>3.3</td><td>87 to 89</td></tr>
            <tr><td>B</td><td>3.0</td><td>83 to 86</td></tr>
            <tr><td>B-</td><td>2.7</td><td>80 to 82</td></tr>
            <tr><td>C+</td><td>2.3</td><td>77 to 79</td></tr>
            <tr><td>C</td><td>2.0</td><td>73 to 76</td></tr>
            <tr><td>F</td><td>0.0</td><td>Below 60</td></tr>
          </tbody>
        </table>
        <p>
          This is the most common scale used across US high schools and colleges, though exact percentage cutoffs can vary slightly between institutions.
        </p>

        <h2>What Is a Good GPA for College Admissions?</h2>
        <p>
          Admissions standards vary enormously between schools, but a GPA in the 3.5 to 4.0 range is generally viewed as strong for competitive college admissions, while a GPA around 3.0 is often considered the baseline for many four-year programs. Selective schools typically expect GPAs toward the higher end of that range, often alongside weighted GPAs that reflect advanced coursework. Because requirements differ so much by institution and program, it is worth checking the specific admissions data published by schools you are targeting rather than relying on a single general rule.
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
          Once you know how to calculate GPA using the weighted average formula, tracking your standing across a semester or your full academic record becomes much less mysterious. Use the <Link href="/tools/gpa-calculator">GPA Calculator</Link> above to add your courses and get your GPA, letter grade equivalent, and academic standing instantly.
        </p>
        <p>
          For other math used in coursework, see how to{" "}
          <Link href="/blog/how-to-calculate-percentage-increase">calculate a percentage increase</Link>{" "}
          , or for converting a measurement into a fraction, see how to{" "}
          <Link href="/blog/how-to-convert-decimal-to-fraction">convert a decimal to a fraction</Link>.
        </p>
      </BlogArticleLayout>
    </>
  );
}
