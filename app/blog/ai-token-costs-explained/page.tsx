import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "ai-token-costs-explained")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Why is my output more expensive than my input?",
    a: "Most providers price output (completion) tokens at 3-5x the rate of input (prompt) tokens, because generating text requires a full forward pass per token while reading a prompt can be processed in parallel. A short prompt that produces a long answer can cost more than a long prompt that produces a one-word answer.",
  },
  {
    q: "Does the conversation history really get billed every time?",
    a: "Yes. Chat-based APIs are stateless — each request must include the full message history for the model to have any memory of the conversation. In a 20-turn conversation, the first message is sent, billed, and reprocessed roughly 20 times unless the provider offers prompt caching.",
  },
  {
    q: "Is a 'cheaper' model always the better choice for cost control?",
    a: "Not necessarily. A smaller model that needs three retries to produce a usable answer can cost more in aggregate than a stronger model that succeeds on the first try, and it also burns more of your context budget on failed attempts. Cost per task matters more than cost per token.",
  },
  {
    q: "How do I estimate my costs before launching a feature?",
    a: "Estimate average input and output token counts per request (system prompt + history + user message, and expected response length), multiply by your expected daily request volume, and apply the per-million-token rates for your chosen model. Our AI Token Calculator does this conversion for you across GPT, Claude, Gemini, and DeepSeek.",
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
          If you have ever opened your LLM provider's billing dashboard and felt a small jolt of confusion — "wait, why did <em>this</em> cost more than <em>that</em>?" — you are not alone. Token-based pricing looks simple from a distance: you pay per token, tokens map roughly to words, multiply and you're done. In practice, the bill is shaped by a handful of mechanics that are easy to miss until they have already cost you money.
        </p>
        <p>
          This guide walks through what a token actually is, how providers structure their pricing, the specific habits that quietly inflate API bills, and the levers you actually have to pull to bring costs down — without guessing.
        </p>

        <h2>What a "token" actually is</h2>
        <p>
          A token is not a word. It is a chunk of text — sometimes a whole word, sometimes a fragment, punctuation mark, or even a single character — produced by the model's tokenizer. As a rough rule of thumb for English text, <strong>one token is about four characters, or roughly three-quarters of a word</strong>. So 1,000 tokens is somewhere around 750 words, or about a page and a half of single-spaced text.
        </p>
        <p>
          That ratio shifts significantly by content type and language:
        </p>
        <ul>
          <li><strong>Code and structured data (JSON, XML, markdown tables)</strong> tokenize less efficiently than prose — symbols, indentation, and repeated keys all consume tokens.</li>
          <li><strong>Non-English languages</strong>, especially those that don't use whitespace to separate words (Japanese, Chinese, Thai), often need more tokens per character than English.</li>
          <li><strong>Numbers and unusual identifiers</strong> (UUIDs, hashes, SKUs) frequently get split into several tokens each.</li>
        </ul>
        <p>
          The practical takeaway: don't estimate token counts by counting words. Run representative samples of your actual prompts — including real user input, not placeholder text — through a tokenizer or a calculator that mirrors the target model's tokenization.
        </p>

        <h2>How LLM API pricing is actually structured</h2>
        <p>
          Nearly every major provider — OpenAI, Anthropic, Google, and DeepSeek included — prices its models on a <strong>per-million-token basis, split into separate input and output rates</strong>. Two details matter more than the headline number:
        </p>
        <h3>1. Output tokens cost more than input tokens</h3>
        <p>
          Generating a response requires the model to run a forward pass for every single token it produces, one at a time. Reading a prompt, by contrast, can be processed largely in parallel. That asymmetry is why output (completion) tokens are typically priced at <strong>three to five times the rate of input (prompt) tokens</strong> across most providers. A request with a short prompt and a long, detailed answer can end up costing more than one with a long prompt and a terse reply.
        </p>
        <h3>2. Model tiers carry very different price-to-capability ratios</h3>
        <p>
          Every major lab now ships a "frontier" flagship model alongside smaller, faster, cheaper variants (mini, flash, haiku-class models). The cheaper tier can be five to twenty times less expensive per token — but it is not always the cheaper choice <em>per task</em>. If a smaller model needs two retries and a longer back-and-forth to get to a usable answer, the "savings" evaporate, and you've also burned extra latency and context budget.
        </p>

        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The formula behind every API bill</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">
            Cost = (input tokens ÷ 1,000,000 × input rate) + (output tokens ÷ 1,000,000 × output rate)
          </p>
        </div>

        <h2>What actually drives your bill up (it's rarely the obvious thing)</h2>
        <p>
          Most unexpectedly large bills don't come from one big request — they come from a small inefficiency that repeats thousands of times. The usual suspects, roughly in order of impact:
        </p>
        <h3>Resending the full conversation history on every turn</h3>
        <p>
          Chat completion APIs are stateless: the model has no memory between requests. To maintain a conversation, your application must resend the entire message history — system prompt, every prior user message, and every prior assistant reply — on each new turn. In a 20-message conversation, the first exchange gets reprocessed (and rebilled) roughly twenty times. This compounding effect is the single largest hidden cost in most chat applications.
        </p>
        <h3>Bloated system prompts</h3>
        <p>
          A detailed system prompt with examples, formatting rules, and tool definitions might run 1,500–3,000 tokens. If that prompt is sent with every single request — and it has to be — it becomes a fixed tax on every interaction, whether or not it materially changes the response for that particular query.
        </p>
        <h3>Over-stuffed RAG context</h3>
        <p>
          Retrieval-augmented generation pipelines often retrieve more chunks "just in case" than the query actually needs. Each unnecessary chunk is pure input-token cost with no benefit — and in some cases it actively dilutes the signal the model needs to answer well.
        </p>
        <h3>Unbounded output length</h3>
        <p>
          Without an explicit output cap, models will sometimes produce longer responses than the use case requires — extra caveats, repeated summaries, verbose formatting. Since output tokens are the most expensive line item, this is often the fastest place to trim cost without trimming quality.
        </p>

        <h2>Comparing the major providers at a glance</h2>
        <p>
          Exact rates change frequently as providers ship new model generations, so rather than quoting figures that will be stale within months, here's how the landscape is structured — the part that tends to stay stable:
        </p>
        <table>
          <thead>
            <tr><th>Provider</th><th>Typical structure</th><th>Where to watch costs</th></tr>
          </thead>
          <tbody>
            <tr><td>OpenAI (GPT family)</td><td>Flagship + mini/nano tiers, separate input/output/cached-input rates</td><td>Long system prompts, function/tool call schemas resent each turn</td></tr>
            <tr><td>Anthropic (Claude family)</td><td>Opus/Sonnet/Haiku tiers, prompt caching with steep discounts on cache hits</td><td>Whether your app actually structures prompts to take advantage of caching</td></tr>
            <tr><td>Google (Gemini family)</td><td>Pro/Flash tiers, very large context windows, context-length-based pricing on some models</td><td>Requests that creep past pricing-tier thresholds on long-context models</td></tr>
            <tr><td>DeepSeek</td><td>Aggressively priced relative to frontier labs, off-peak discount windows on some plans</td><td>Whether the lower per-token price actually nets out once retries are factored in</td></tr>
          </tbody>
        </table>
        <p>
          Because rates and tiers shift often, the most reliable approach is to plug your actual prompt/response patterns into an up-to-date calculator rather than relying on a number you saw in an article six months ago — including this one.
        </p>

        <BlogToolCTA
          toolName="AI Token Calculator"
          toolPath="/tools/ai-token-calculator"
          blurb="Estimate token usage and compare API costs across GPT, Claude, Gemini, and DeepSeek side-by-side — paste a real prompt and get an instant breakdown."
        />

        <h2>Five ways to actually cut your API costs</h2>
        <ol>
          <li>
            <strong>Cache or summarize conversation history.</strong> Instead of resending the full transcript every turn, summarize older turns into a compact running summary, or use a provider's prompt-caching feature so repeated prefixes (system prompt, tool definitions, long context) are billed at a fraction of the standard input rate on subsequent calls.
          </li>
          <li>
            <strong>Right-size your system prompt.</strong> Audit it for redundant instructions, unused examples, and formatting rules the model already follows by default. Every token you remove is removed from <em>every</em> request, forever — it compounds the opposite way that bloat does.
          </li>
          <li>
            <strong>Retrieve fewer, better chunks in RAG pipelines.</strong> Tune your retriever for precision over recall, and re-rank before stuffing context. Fewer, more relevant chunks usually <em>improve</em> answer quality while cutting input-token cost.
          </li>
          <li>
            <strong>Set explicit output limits.</strong> Use `max_tokens` (or the equivalent parameter) and prompt instructions that specify the expected response format and length. "Answer in two sentences" is a cost-control technique, not just a style preference.
          </li>
          <li>
            <strong>Match the model tier to the task, not the other way around.</strong> Route simple, high-volume tasks (classification, extraction, short rewrites) to smaller/faster models, and reserve frontier models for tasks that genuinely need their reasoning depth. Measure cost <em>per successfully completed task</em>, not cost per token, when comparing tiers.
          </li>
        </ol>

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
          Token pricing rewards precision: the closer your estimate is to your real-world prompt and response patterns, the fewer surprises you'll see on the invoice. Run your actual system prompt, a representative chat history, and your expected output length through the <strong>AI Token Calculator</strong> above before you ship — it takes less time than reading this sentence twice.
        </p>
      </BlogArticleLayout>
    </>
  );
}
