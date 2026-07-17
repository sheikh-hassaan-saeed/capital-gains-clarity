import Link from "next/link";
import { llmsTxtVsRobotsTxt } from "@/lib/content/guides/llms-txt-vs-robots-txt";
import { buildContentMetadata, buildContentJsonLd } from "@/lib/content/seo-service";
import GuidePageLayout from "@/components/guide-page/GuidePageLayout";

export const metadata = buildContentMetadata(llmsTxtVsRobotsTxt);

const jsonLd = buildContentJsonLd(llmsTxtVsRobotsTxt);

export default function Page() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <GuidePageLayout guide={llmsTxtVsRobotsTxt}>
        <p>
          Both files live at your site&apos;s root and both are read by automated systems, which is where the similarity ends. <Link href="/glossary/llms-txt">llms.txt</Link> and robots.txt solve opposite problems for different audiences, and neither one substitutes for the other.
        </p>

        <h2>What robots.txt Does</h2>
        <p>
          robots.txt is a decades-old, formally standardized convention that tells search engine crawlers which parts of your site they may or may not access. It&apos;s a permissions file: a list of allow and disallow rules per user-agent. It says nothing about what your site contains or means — only where a crawler is and isn&apos;t allowed to go.
        </p>

        <h2>What llms.txt Does</h2>
        <p>
          llms.txt is a community-proposed convention, not a formal standard, that does the opposite job: it proactively describes what your site contains, in a structured, AI-readable summary. Instead of telling an AI system where it can&apos;t go, it hands over a curated overview of your site name, purpose, and key pages so the system doesn&apos;t have to parse your full HTML — navigation, scripts, and all — to figure out what you offer.
        </p>

        <table>
          <thead>
            <tr><th>&nbsp;</th><th>robots.txt</th><th>llms.txt</th></tr>
          </thead>
          <tbody>
            <tr><td>Purpose</td><td>Access control</td><td>Content summary</td></tr>
            <tr><td>Audience</td><td>Search engine crawlers</td><td>AI systems and chatbots</td></tr>
            <tr><td>Standard</td><td>Formally established</td><td>Community-proposed convention</td></tr>
            <tr><td>Format</td><td>User-agent / Allow / Disallow rules</td><td>Markdown summary and page list</td></tr>
            <tr><td>Affects search rankings?</td><td>Yes — controls crawl access</td><td>No — not a Google ranking factor</td></tr>
          </tbody>
        </table>

        <h2>Do You Need Both?</h2>
        <p>
          Yes, and they don&apos;t conflict. robots.txt continues to control what traditional search crawlers can index; llms.txt is an additional, separate file that gives AI systems a head start on understanding your site rather than forcing them to crawl and parse every page. Publishing one is not a substitute for the other — most sites should maintain both.
        </p>

        <h2>Common Mistake: Treating Them as Interchangeable</h2>
        <p>
          Because both files sit at the domain root and both are read by automated systems, it&apos;s easy to assume editing one covers the other&apos;s job. It doesn&apos;t — a disallow rule in robots.txt has no effect on what an AI system reads from llms.txt, and listing a page in llms.txt has no effect on whether a search crawler is allowed to index it. Keep them conceptually and operationally separate.
        </p>

        <p>
          Use the <Link href="/tools/llms-txt-generator">LLMs.txt Generator</Link> to crawl your site and produce a correctly formatted llms.txt file in seconds — it doesn&apos;t touch or read your existing robots.txt, since the two are unrelated inputs to unrelated systems.
        </p>
      </GuidePageLayout>
    </>
  );
}
