import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "llm-context-windows-explained")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Is a bigger context window always better?",
    a: "Not automatically. A larger window means the model can technically accept more text, but research on 'lost in the middle' effects shows that models don't always weigh information in the middle of a long context as reliably as information near the start or end. More context capacity reduces truncation risk; it doesn't guarantee the model will use all of it equally well.",
  },
  {
    q: "What happens when I exceed the context window?",
    a: "Behavior varies by provider and integration: some APIs return an explicit error, while some client libraries or wrappers silently truncate the oldest messages to fit. Silent truncation is the more dangerous case — your application keeps running, but the model is quietly missing information it needs, producing answers that seem confident but are based on an incomplete picture.",
  },
  {
    q: "Do system prompts and tool definitions count toward the context window?",
    a: "Yes. Everything sent to the model in a single request — system instructions, tool/function schemas, conversation history, retrieved documents, and the user's new message — counts toward the same shared budget. A long tool schema can quietly consume as much space as several paragraphs of conversation.",
  },
  {
    q: "How do I know how much of my context budget a feature will use?",
    a: "Break your payload into its components (system prompt, history, retrieved context, user input, expected output) and estimate each separately, since they tend to grow independently as your product evolves. Our Context Window Estimator does exactly this breakdown and flags overflow risk before you ship.",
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
          "Context window" is one of those terms everyone building with LLMs nods along to, but few stop to actually measure against their own application. That gap matters: context overflow is one of the few LLM failure modes that is entirely preventable with a bit of arithmetic — and one of the most confusing to debug when it happens silently in production.
        </p>
        <p>
          This guide breaks down what the context window actually represents, where the budget quietly disappears to, what happens when you exceed it, and how to plan around it with numbers instead of guesswork.
        </p>

        <h2>What the context window actually measures</h2>
        <p>
          A model's context window is the <strong>total number of tokens it can process in a single request — input and output combined</strong>. It is not a measure of "memory" in the human sense; the model has no persistent recollection between API calls. It is closer to a <em>working desk</em>: everything the model can see and reason about for this one response has to fit on that desk at the same time, including the question, the relevant background material, and the space needed to write the answer.
        </p>
        <p>
          When people say a model "has a 128K context window," they mean that desk can hold up to 128,000 tokens of combined input and output — roughly 90,000–100,000 words, depending on content type. That sounds enormous, and for most single-turn queries it is. The budget gets tight only when several components stack on top of each other, which is exactly what happens in real applications.
        </p>

        <h2>Where the budget actually goes</h2>
        <p>
          A single request to a production LLM feature is rarely "just the user's question." It is typically an assembly of several pieces, each consuming part of the same shared budget:
        </p>
        <ul>
          <li>
            <strong>System / instruction prompt</strong> — the standing instructions that define the assistant's role, tone, formatting rules, and constraints. Detailed system prompts commonly run 500–3,000 tokens, and they're included on <em>every</em> request.
          </li>
          <li>
            <strong>Tool and function definitions</strong> — JSON schemas describing the tools the model can call. These are easy to underestimate; a handful of tools with detailed parameter descriptions can add another 500–2,000 tokens.
          </li>
          <li>
            <strong>Conversation history</strong> — every prior user message and assistant reply, resent in full because the API is stateless. This is the component that grows the fastest and the most unpredictably, since it scales with how long users stay engaged.
          </li>
          <li>
            <strong>Retrieved context (RAG)</strong> — document chunks pulled in to ground the response in your data. Depending on chunk size and retrieval count, this can range from a few hundred tokens to tens of thousands.
          </li>
          <li>
            <strong>The user's new message and the model's output</strong> — the actual question and the space reserved for the answer. Long-form outputs (reports, code files, detailed explanations) can themselves consume a meaningful share of the window.
          </li>
        </ul>
        <p>
          None of these pieces is large in isolation. Stacked together in a long-running chat session with retrieval enabled, they can consume far more of the window than any single component would suggest — which is exactly why overflow tends to show up only after a feature has been live for a while, once conversations get long enough.
        </p>

        <div className="bg-violet-50/60 border-l-4 border-violet-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The mental model worth keeping</p>
          <p className="m-0 text-slate-600 leading-relaxed">
            Context window = system prompt + tool definitions + conversation history + retrieved context + user input + reserved output space — all drawing from one shared pool, every single request.
          </p>
        </div>

        <h2>What happens when you go over the limit</h2>
        <p>
          This is where the real risk lives, because the failure modes are not uniform across providers and tooling:
        </p>
        <h3>Hard rejection</h3>
        <p>
          Some APIs return an explicit error when a request exceeds the model's context window. This is the <em>better</em> failure mode — it's loud, it shows up in your logs immediately, and it's straightforward to catch and handle.
        </p>
        <h3>Silent truncation</h3>
        <p>
          Many client libraries, orchestration frameworks, and chat UIs handle overflow by quietly dropping the oldest messages to make the new request fit. Your application keeps working — no error, no crash — but the model is now missing context it may genuinely need. The result is a subtly degraded experience: the assistant "forgets" earlier instructions, contradicts itself, or answers a question the user thinks they already clarified. This is far harder to detect than a hard error, because nothing in your monitoring necessarily flags it.
        </p>
        <h3>Degraded attention over very long contexts</h3>
        <p>
          Even within the limit, extremely long contexts can lead to uneven attention — information buried in the middle of a long document sometimes gets less weight than information near the beginning or end. Staying within the window prevents truncation; it does not by itself guarantee the model will use every token with equal care.
        </p>

        <BlogToolCTA
          toolName="Context Window Estimator"
          toolPath="/tools/context-window-estimator"
          blurb="Break your payload into system prompt, history, RAG chunks, and output — see exactly how much of the window each piece consumes and where overflow risk starts."
        />

        <h2>How to plan around it instead of discovering it in production</h2>
        <ol>
          <li>
            <strong>Measure the components separately.</strong> Don't estimate your total payload as one blob — break it into system prompt, tool schemas, history, retrieved context, and expected output, and track each one. They grow at different rates as your product evolves, and the one that blows the budget is rarely the one you'd guess.
          </li>
          <li>
            <strong>Decide your truncation strategy on purpose, not by accident.</strong> If a conversation is going to exceed the window, choose deliberately whether to summarize older turns, drop the least-relevant retrieved chunks, or cap history length — rather than letting a library make that call for you silently.
          </li>
          <li>
            <strong>Reserve headroom for output.</strong> If your feature produces long-form responses (reports, code, structured documents), budget for that output <em>before</em> you fill the rest of the window with input — not after.
          </li>
          <li>
            <strong>Re-test after every prompt or schema change.</strong> Adding a new tool, lengthening a system prompt, or switching retrieval settings all shift the baseline. A payload that fit comfortably last month can creep close to the edge after a few "small" additions.
          </li>
          <li>
            <strong>Treat the window size as a planning constraint, not a marketing number.</strong> A model advertised with a very large window is genuinely useful for long-document tasks — but if your typical request is a small fraction of that size, the number that matters is your actual usage pattern, not the ceiling.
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
          The fastest way to stop guessing is to put real numbers behind each component of your payload. Paste your actual system prompt, a representative conversation, and your typical retrieved context into the <strong>Context Window Estimator</strong> above — it will show you exactly where your budget goes and how close you are to the edge, before your users find out for you.
        </p>
      </BlogArticleLayout>
    </>
  );
}
