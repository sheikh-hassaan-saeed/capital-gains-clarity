import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "ltv-cac-ratio-guide")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "What LTV:CAC ratio do investors actually want to see?",
    a: "A ratio of roughly 3:1 is the most commonly cited benchmark for a healthy SaaS business — it suggests you generate about three dollars of lifetime value for every dollar spent acquiring a customer, leaving room for operating costs, support, and profit. Ratios meaningfully below that suggest acquisition is too expensive relative to the value generated; ratios far above it can sometimes indicate under-investment in growth.",
  },
  {
    q: "What counts as a 'good' CAC payback period?",
    a: "For venture-backed SaaS, a payback period under 12 months is generally viewed as healthy, with capital-efficient or bootstrapped businesses often targeting well under that. Longer payback periods are not automatically fatal, but they mean more cash is tied up before a customer becomes profitable — which matters enormously for runway and fundraising timing.",
  },
  {
    q: "Why does churn rate affect LTV so dramatically?",
    a: "Lifetime value is built on an assumption about how long a customer sticks around, and that assumption is driven directly by your churn rate. Lowering monthly churn from 5% to 2.5% doesn't modestly improve average customer lifespan — it roughly doubles it, which roughly doubles LTV and therefore your LTV:CAC ratio, all else equal. Small improvements in retention compound into large improvements in unit economics.",
  },
  {
    q: "Should I include all sales and marketing costs in CAC, or just ad spend?",
    a: "A rigorous CAC calculation includes the fully-loaded cost of acquisition: ad spend, but also sales and marketing salaries, commissions, tools, and content production — everything that goes into winning a new customer over the period in question. Counting only media spend systematically understates CAC and inflates your apparent LTV:CAC ratio.",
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
          "What's your LTV:CAC?" is one of the first questions a SaaS founder hears from an investor — and one of the easiest to answer with a number that <em>looks</em> good while quietly hiding a business that doesn't yet work. The ratio is only as honest as the two numbers that build it, and both LTV and CAC are far easier to inflate by accident than most founders realize.
        </p>
        <p>
          This guide walks through how to calculate lifetime value, customer acquisition cost, and payback period rigorously — and what benchmarks actually mean at different stages, so you know whether your number is a green light or a warning sign.
        </p>

        <h2>The three numbers that actually matter</h2>
        <p>
          LTV:CAC isn't really one metric — it's a relationship between three, and each deserves its own scrutiny before you trust the ratio that emerges from them.
        </p>

        <h3>Customer Lifetime Value (LTV)</h3>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-1">
          <p className="m-0 font-bold text-slate-900 mb-1">LTV (simplified)</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">LTV = Average Revenue Per Account × Gross Margin % × Average Customer Lifespan</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px] pt-2">Average Customer Lifespan ≈ 1 ÷ Monthly Churn Rate</p>
        </div>
        <p>
          That last line is where most LTV estimates quietly go wrong. A monthly churn rate of 5% implies an average lifespan of about 20 months; drop churn to 2.5% and lifespan roughly doubles to about 40 months — which roughly doubles LTV in turn. <strong>LTV is far more sensitive to your retention assumption than to your pricing assumption</strong>, which is exactly why retention work tends to move unit economics more than pricing tweaks do.
        </p>

        <h3>Customer Acquisition Cost (CAC)</h3>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-1">
          <p className="m-0 font-bold text-slate-900 mb-1">CAC</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">CAC = Total Sales &amp; Marketing Spend ÷ Number of New Customers Acquired (same period)</p>
        </div>
        <p>
          The integrity of this number depends entirely on what you put in the numerator. A <strong>fully-loaded CAC</strong> includes ad spend, sales and marketing salaries and commissions, tooling, content, and events — everything that contributed to winning those customers in that period. Counting only media spend is the most common way founders accidentally understate CAC, which then inflates the ratio and paints a rosier picture than the business actually supports.
        </p>

        <h3>CAC Payback Period</h3>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-1">
          <p className="m-0 font-bold text-slate-900 mb-1">CAC Payback Period</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">Payback Period (months) = CAC ÷ (Monthly Revenue Per Customer × Gross Margin %)</p>
        </div>
        <p>
          This answers a more immediate question than LTV:CAC does: <em>how many months before this customer's gross profit covers what it cost to acquire them?</em> It's the metric that determines how much cash gets tied up before each new customer turns profitable — which is a direct input into your runway and your fundraising timeline.
        </p>

        <h2>Putting it together: the LTV:CAC ratio</h2>
        <div className="bg-indigo-50/60 border-l-4 border-indigo-500 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900 mb-2">The headline formula</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">LTV:CAC Ratio = Customer Lifetime Value ÷ Customer Acquisition Cost</p>
        </div>
        <table>
          <thead>
            <tr><th>Ratio</th><th>What it generally signals</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Below 1:1</strong></td><td>You are losing money on every customer relationship before even counting overhead — an unsustainable position that needs immediate attention to pricing, retention, or acquisition cost</td></tr>
            <tr><td><strong>Around 1:1 – 2:1</strong></td><td>Acquisition is consuming most of the value each customer generates — there's little room for operating costs, support, or profit</td></tr>
            <tr><td><strong>Around 3:1</strong></td><td>The commonly cited benchmark for a healthy SaaS business — generally enough margin to cover overhead and reinvest in growth</td></tr>
            <tr><td><strong>Well above 5:1</strong></td><td>Often a strong sign — but worth checking whether it reflects real efficiency or under-investment in growth that's leaving expansion on the table</td></tr>
          </tbody>
        </table>
        <p>
          These bands are useful orientation points, not hard rules — the "right" ratio shifts with your stage, your sales motion (self-serve vs. enterprise), and your market. An enterprise business with long contracts and high lifetime value can sustain a higher CAC than a self-serve product with monthly billing and easy cancellation. What matters more than hitting an exact number is understanding <em>why</em> your ratio is what it is, and which lever — retention, pricing, or acquisition efficiency — would move it most.
        </p>

        <BlogToolCTA
          toolName="SaaS Unit Economics Calculator"
          toolPath="/tools/saas-calculator"
          blurb="Calculate LTV, CAC, payback period, and gross margin health in one place — and model how a change in churn ripples through your entire ratio."
        />

        <h2>Why this ratio is so easy to get wrong — on purpose or by accident</h2>
        <ul>
          <li>
            <strong>Understated CAC.</strong> Leaving out salaries, tools, and overhead — counting only ad spend — is the single most common way this ratio gets inflated, intentionally or not.
          </li>
          <li>
            <strong>Optimistic churn assumptions in LTV.</strong> Because lifespan is the inverse of churn, even a small downward adjustment to your churn assumption produces an outsized lift in LTV. Always anchor lifespan to <em>observed</em> churn over a meaningful period, not an aspirational target.
          </li>
          <li>
            <strong>Ignoring gross margin.</strong> Revenue is not profit. A high-revenue, low-margin business can have a far worse LTV:CAC ratio than its topline numbers suggest once margin is correctly applied.
          </li>
          <li>
            <strong>Blending cohorts that behave very differently.</strong> Enterprise and self-serve customers, or customers from different acquisition channels, often have meaningfully different churn and revenue profiles. A blended average can mask a channel that's quietly destroying value.
          </li>
        </ul>

        <h2>How to actually move the ratio</h2>
        <ol>
          <li><strong>Improve retention first.</strong> Because LTV scales with the inverse of churn, retention improvements tend to produce the largest compounding gains in the ratio — and they improve every other metric in this guide at the same time.</li>
          <li><strong>Increase expansion revenue.</strong> Upsells and cross-sells raise average revenue per account without adding to acquisition cost — a direct lift to the numerator with no corresponding cost.</li>
          <li><strong>Improve gross margin.</strong> Infrastructure efficiency and support automation raise the margin percentage that LTV is built on, which flows straight through to the ratio.</li>
          <li><strong>Sharpen acquisition targeting.</strong> Lowering CAC by acquiring the <em>right</em> customers — ones who convert faster and churn less — improves both sides of the ratio simultaneously, which is rare and valuable.</li>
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
          The ratio is only as trustworthy as the inputs behind it — fully-loaded CAC, margin-adjusted revenue, and a churn assumption anchored to reality. Plug your real numbers into the <strong>SaaS Unit Economics Calculator</strong> above to see your LTV, CAC, payback period, and ratio together — and to model exactly how much a retention improvement would be worth to your business.
        </p>
      </BlogArticleLayout>
    </>
  );
}
