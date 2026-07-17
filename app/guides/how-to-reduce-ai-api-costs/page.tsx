import Link from "next/link";
import { howToReduceAiApiCosts } from "@/lib/content/guides/how-to-reduce-ai-api-costs";
import { buildContentMetadata, buildContentJsonLd } from "@/lib/content/seo-service";
import GuidePageLayout from "@/components/guide-page/GuidePageLayout";

export const metadata = buildContentMetadata(howToReduceAiApiCosts);

const jsonLd = buildContentJsonLd(howToReduceAiApiCosts);

export default function Page() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <GuidePageLayout guide={howToReduceAiApiCosts}>
        <p>
          Output tokens typically cost 3–10x more per token than input tokens, and system prompts and conversation history get resent on every turn of a multi-turn chat. Once you account for both, a naive cost estimate based only on your prompt&apos;s input length can be off by an order of magnitude. The six changes below are the ones that actually move the needle, roughly in order of impact.
        </p>

        <h2>1. Pick the Cheapest Model That Clears Your Quality Bar</h2>
        <p>
          Model choice is the single biggest lever you have. Comparing current standard-tier rates, DeepSeek V3.2 charges $0.28 per million input tokens against GPT-5.2 Pro&apos;s $21.00 — a 75x difference on input alone, and an even larger gap on output ($0.42 vs. $168.00 per million). Most production workloads don&apos;t need the most capable model available; they need the cheapest model that reliably clears your specific quality bar. Test your actual task against two or three models at different price points before defaulting to the most expensive option, and see the <Link href="/comparisons/gpt-vs-claude-vs-gemini-pricing">GPT vs. Claude vs. Gemini pricing comparison</Link> for a full breakdown.
        </p>

        <h2>2. Trim Your System Prompt</h2>
        <p>
          A <Link href="/glossary/system-prompt">system prompt</Link> is sent with every single request, not just the first one. A bloated system prompt with unused instructions or redundant examples adds fixed cost to every call in your application, multiplied by your entire request volume. Audit it the same way you&apos;d audit any other cost that scales linearly with usage — cut anything that isn&apos;t changing model behavior in a way you&apos;ve actually verified.
        </p>

        <h2>3. Cap Output Length Deliberately</h2>
        <p>
          Since output tokens cost the most per token of anything in the request, an unbounded or overly generous max-output setting is one of the most common sources of overspend. If your use case has a natural length (a one-paragraph summary, a single JSON object, a short classification label), set a max-token limit that matches it instead of leaving the ceiling wide open.
        </p>

        <h2>4. Reuse Context Instead of Resending It</h2>
        <p>
          Several major API providers offer a reduced rate for context that repeats across requests — commonly called prompt caching. If your application resends the same large system prompt, document, or few-shot examples on every call, check whether your provider discounts repeated context; for high-volume applications with a large fixed prefix, this can meaningfully cut the effective input cost without changing your prompt at all.
        </p>

        <h2>5. Batch Non-Urgent Requests</h2>
        <p>
          Work that doesn&apos;t need a synchronous response — nightly summarization jobs, bulk classification, backfilling historical data — is a candidate for batch or asynchronous processing where your provider supports it, often at a discount versus real-time API calls. Reserve the full real-time price for requests where a user is actually waiting on the response.
        </p>

        <h2>6. Monitor Before You Scale</h2>
        <p>
          The cheapest fix is catching an expensive pattern before it reaches production volume. Run your actual prompts, including realistic output length, through the <Link href="/tools/ai-token-calculator">AI Token Calculator</Link> before shipping a feature that calls an LLM API on every user action — it&apos;s a five-minute check against a bill that compounds with every additional user.
        </p>

        <h2>Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div>
            <h3 className="!mt-0">Does a cheaper model always mean worse output?</h3>
            <p>Not necessarily. Cost and capability track each other loosely, not precisely — a cheaper model can be entirely sufficient for classification, extraction, or short-form tasks where a frontier model&apos;s extra reasoning capability goes unused. Test on your actual task rather than assuming price reflects fitness for your use case.</p>
          </div>
          <div>
            <h3>Which single change has the biggest impact?</h3>
            <p>Model selection, by a wide margin — the price gap between the cheapest and most expensive current-generation models is 75x or more on input and even larger on output, which dwarfs what prompt trimming or output capping can save on their own.</p>
          </div>
        </div>
      </GuidePageLayout>
    </>
  );
}
