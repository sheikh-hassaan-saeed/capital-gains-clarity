import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "mrr-vs-arr-guide")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Is ARR just MRR multiplied by 12?",
    a: "For a stable subscription base, yes — ARR is conventionally calculated as MRR × 12. The nuance is what you do with annual-plan customers: most operators normalize annual contracts down to a monthly figure before multiplying back up, so a single annual deal doesn't create a misleading spike in either metric.",
  },
  {
    q: "Should one-time fees count toward MRR?",
    a: "No. MRR is meant to represent predictable, recurring revenue — the number you can reasonably expect to repeat next month. Setup fees, professional services, and other one-time charges should be tracked separately so they don't inflate your sense of recurring revenue health.",
  },
  {
    q: "What's the difference between churned MRR and contraction MRR?",
    a: "Churned MRR is revenue lost because a customer cancelled entirely. Contraction MRR is revenue lost because an existing customer downgraded to a cheaper plan or reduced seats — they're still a customer, just paying less. Separating the two matters: high contraction with low churn often signals a pricing or packaging problem rather than a retention problem.",
  },
  {
    q: "Why does Net Revenue Retention matter more than headline growth?",
    a: "NRR isolates how your existing customer base behaves — expansion and contraction and churn — independent of new sales. A company can show strong topline growth purely from new logos while its existing base quietly leaks revenue every month. NRR above 100% means your existing customers alone would grow your revenue even if you closed zero new deals; that's the clearest signal of product-market fit compounding on itself.",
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
          Ask five SaaS founders how they calculate MRR and you'll often get five slightly different answers — and the differences are rarely cosmetic. Whether you count an annual contract as a lump sum or a monthly slice, whether a downgrade counts as churn or contraction, and whether a one-time setup fee belongs in the number at all — each of these choices changes the figure you put in front of investors, your board, and yourself.
        </p>
        <p>
          This guide lays out exactly how MRR and ARR are calculated, the movement components that explain <em>why</em> a number changed (not just that it did), and the related metrics — NRR in particular — that tell you whether your growth is durable or borrowed from next quarter.
        </p>

        <h2>MRR and ARR, defined precisely</h2>
        <p>
          <strong>Monthly Recurring Revenue (MRR)</strong> is the predictable revenue your business can expect to receive every month from active subscriptions, normalized to a monthly figure. <strong>Annual Recurring Revenue (ARR)</strong> is the same concept annualized — the recurring revenue your subscription base represents over a full year.
        </p>
        <div className="bg-emerald-50/60 border-l-4 border-emerald-500 p-6 rounded-r-2xl space-y-2">
          <p className="m-0 font-bold text-slate-900">The two core formulas</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">MRR = Σ (monthly value of every active subscription)</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">ARR = MRR × 12</p>
        </div>
        <p>
          The part that trips people up is "monthly value." If a customer pays $1,200 once a year, their <em>monthly</em> contribution to MRR is $100 — not $1,200 in the month they happen to pay, and not $0 in the eleven months they don't. <strong>Normalizing every contract to a monthly figure before summing is what keeps MRR meaningful</strong> as a forward-looking, comparable number rather than a snapshot of cash that happened to land this month.
        </p>
        <p>
          A useful gut check: if your MRR jumps sharply in one month and falls back the next, with no corresponding change in your customer base, you are very likely looking at a normalization issue rather than real growth or real churn.
        </p>

        <h2>What belongs in MRR — and what doesn't</h2>
        <ul>
          <li><strong>Include:</strong> subscription fees, recurring add-ons, recurring usage commitments, and recurring seat-based charges — anything a customer is contractually expected to keep paying.</li>
          <li><strong>Exclude:</strong> one-time setup or onboarding fees, professional services, training, hardware sales, and discretionary usage spikes that don't reflect a contractual commitment.</li>
        </ul>
        <p>
          The reasoning is simple: MRR is a <em>predictive</em> number. Its entire value lies in telling you, with reasonable confidence, what next month looks like. Mixing in non-recurring revenue makes the number louder in good months and misleading in the months that follow.
        </p>

        <h2>The MRR movement breakdown — where the real story lives</h2>
        <p>
          A single MRR figure tells you <em>where you are</em>. The movement breakdown tells you <em>how you got there</em> — and that's the part that actually drives decisions. Every month, your MRR change is the sum of five components:
        </p>
        <table>
          <thead>
            <tr><th>Component</th><th>What it represents</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>New MRR</strong></td><td>Recurring revenue from brand-new customers acquired this period</td></tr>
            <tr><td><strong>Expansion MRR</strong></td><td>Additional revenue from existing customers upgrading, adding seats, or buying add-ons</td></tr>
            <tr><td><strong>Contraction MRR</strong></td><td>Revenue lost from existing customers downgrading or reducing usage (they're still active)</td></tr>
            <tr><td><strong>Churned MRR</strong></td><td>Revenue lost from customers who cancelled entirely</td></tr>
            <tr><td><strong>Reactivation MRR</strong></td><td>Revenue from previously churned customers who came back</td></tr>
          </tbody>
        </table>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
          <p className="m-0 font-bold text-slate-900 mb-2">Net New MRR</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">
            Net New MRR = New + Expansion + Reactivation − Contraction − Churned
          </p>
        </div>
        <p>
          Two companies can post the exact same Net New MRR and be in completely different positions. One might be growing almost entirely from new logos while quietly losing existing customers — a leaky bucket that requires ever-increasing sales effort just to stand still. The other might be growing mostly from expansion within a stable base — a much more durable, compounding pattern. The aggregate number can't tell them apart. The breakdown always can.
        </p>

        <h2>Net Revenue Retention: the metric that reveals whether growth compounds</h2>
        <p>
          <strong>Net Revenue Retention (NRR)</strong> measures how the revenue from your <em>existing</em> customer base changes over a period — completely independent of new sales. It answers a deceptively important question: <em>if we stopped signing new customers today, would our revenue from the current base grow, hold steady, or shrink?</em>
        </p>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
          <p className="m-0 font-bold text-slate-900 mb-2">Net Revenue Retention</p>
          <p className="m-0 text-slate-600 leading-relaxed font-mono text-[15px]">
            NRR = (Starting MRR + Expansion − Contraction − Churn) ÷ Starting MRR × 100
          </p>
        </div>
        <ul>
          <li><strong>NRR above 100%</strong> — your existing customers alone are growing revenue. This is the strongest signal of durable product-market fit; growth compounds even before counting new sales.</li>
          <li><strong>NRR around 100%</strong> — expansion is roughly offsetting contraction and churn. Stable, but new sales are doing all the heavy lifting for growth.</li>
          <li><strong>NRR below 100%</strong> — the existing base is shrinking in revenue terms. New sales are not just fueling growth; they're backfilling a hole, which becomes unsustainable as acquisition costs rise.</li>
        </ul>
        <p>
          This is also why experienced operators and investors look at NRR alongside topline MRR/ARR growth rather than either number alone — strong topline growth can mask a retention problem for several quarters before it becomes impossible to ignore.
        </p>

        <BlogToolCTA
          toolName="MRR & ARR Calculator"
          toolPath="/tools/mrr-arr-calculator"
          blurb="Model net new MRR, ARR, NRR, and month-over-month growth with a full breakdown of new, expansion, contraction, and churned revenue."
        />

        <h2>Practical guidance for tracking these numbers well</h2>
        <ol>
          <li><strong>Normalize every contract to a monthly value</strong> before it enters your MRR — annual, quarterly, and usage-based contracts alike. This single habit prevents most of the "why did MRR spike for no reason" conversations.</li>
          <li><strong>Track the five movement components separately</strong>, not just the net change. The net number can stay flat while the underlying story — strong new sales masking serious churn, for example — changes completely.</li>
          <li><strong>Report NRR alongside MRR/ARR growth</strong>, especially to investors and your board. A growth number without a retention number is, at best, half the picture.</li>
          <li><strong>Keep one-time revenue in a separate line</strong> entirely. It's real revenue and worth tracking — it just isn't <em>recurring</em> revenue, and conflating the two erodes the predictive value of the metric you built it for.</li>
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
          Once you've normalized your contracts and separated the five movement components, modeling next month's number — and seeing exactly which lever moves it most — becomes straightforward arithmetic. The <strong>MRR & ARR Calculator</strong> above runs that full breakdown for you, including NRR, in real time.
        </p>
      </BlogArticleLayout>
    </>
  );
}
