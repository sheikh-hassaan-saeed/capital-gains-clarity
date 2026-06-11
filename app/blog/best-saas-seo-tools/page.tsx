import { constructMetadata, BASE_URL } from "@/lib/seo";
import { ALL_BLOG_POSTS } from "@/lib/config";
import JsonLd from "@/components/JsonLd";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import BlogToolCTA from "@/components/BlogToolCTA";

const post = ALL_BLOG_POSTS.find((p) => p.slug === "best-saas-seo-tools")!;

export const metadata = constructMetadata({
  title: post.title,
  description: post.description,
  path: post.path,
});

const faqs = [
  {
    q: "Do I need to hire an SEO agency for my SaaS startup?",
    a: "Not at early stage. Before you have 20+ pages of indexed content and a baseline of organic traffic to optimize, the highest-ROI SEO investment is publishing genuinely useful content — which a founder can do without an agency. Agencies earn their fee when you have enough content to need systematic optimization, enough domain authority to compete for higher-KD keywords, and enough revenue to fund link-building campaigns. That's typically post-Series A. Before that: focus on publishing, not outsourcing.",
  },
  {
    q: "How long does SaaS SEO take to show results?",
    a: "New content for low-competition keywords (KD under 15%) typically starts appearing in Search Console impressions within 4–8 weeks of publishing and reaches meaningful click volume within 3–6 months. Higher-competition keywords take longer — sometimes 12+ months — because ranking them requires both good content and sufficient domain authority. The practical implication: start publishing now, track impressions (not just clicks) in Search Console as the leading indicator, and don't expect clicks in the first 90 days for a new domain.",
  },
  {
    q: "Is content or backlinks more important for SaaS SEO?",
    a: "For most SaaS startups at early stage: content. You cannot rank for queries that don't have pages targeting them, and most early-stage sites have a content coverage problem (too few relevant pages) rather than a domain authority problem. Backlinks matter more once you're publishing good content and competing for keywords where you're ranking at positions 5–15 — at that point, links are often what separates position 3 from position 8. The sequence: content first, then links.",
  },
  {
    q: "What's the one SEO tool I should start with if I have no budget?",
    a: "Google Search Console. It's free, it shows you exactly which queries your pages are appearing for and at what position, and the Coverage report tells you whether Google is successfully indexing your pages. Before you spend money on any paid SEO tool, you should be in Search Console weekly — checking which queries have high impressions but low click-through rate (title/description to fix), which pages aren't indexed (technical issues to resolve), and which queries you're ranking at positions 5–15 that a content improvement could push to the top 3.",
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
          SaaS SEO is structurally different from ecommerce SEO or local SEO. Your most important organic pages aren&apos;t product listings — they&apos;re your tool pages, comparison pages, and content that targets informational queries at the top of your funnel. The distribution of search intent is also different: most high-intent B2B SaaS queries are informational first (<em>"how to calculate churn rate"</em>, <em>"what is a good LTV:CAC ratio"</em>) rather than transactional (<em>"buy project management software"</em>).
        </p>
        <p>
          This guide covers the tools SaaS founders actually need for SEO — organized by the job you&apos;re trying to do — along with one strategy that most SaaS companies underuse entirely: free tools as search assets.
        </p>

        <h2>Start Here: Google Search Console (Free)</h2>
        <p>
          Before buying any paid SEO tool, you need Google Search Console set up and verified for your domain. It&apos;s free, it&apos;s from Google (the only source of truth for Google rankings), and it shows you data no third-party tool can replicate accurately:
        </p>
        <ul>
          <li><strong>Performance report</strong> — exactly which search queries your pages are appearing for, with impressions, clicks, average position, and click-through rate</li>
          <li><strong>Coverage report</strong> — which pages Google has indexed, which are excluded and why (noindex directives, crawl errors, soft 404s), and whether your sitemap is being processed correctly</li>
          <li><strong>Core Web Vitals</strong> — page speed and layout stability scores from Google&apos;s actual measurement of real user experience on your pages</li>
          <li><strong>URL Inspection</strong> — what Googlebot actually sees when it crawls a specific URL, including whether it can see JavaScript-rendered content</li>
        </ul>
        <p>
          The most underused feature: filter the Performance report by position (5–15) and sort by impressions. These are pages already ranking near the top that a title/description improvement or content update could push into the top 3. This is almost always higher-ROI than creating new content.
        </p>

        <h2>Keyword Research Tools</h2>
        <p>
          Finding what your potential customers are searching for — and whether a given keyword is realistic to rank for given your current domain authority — is the foundation of any content strategy.
        </p>

        <h3>SEMrush (from $139/mo)</h3>
        <p>
          The most comprehensive keyword research and competitive intelligence platform available. The Keyword Magic Tool generates thousands of related queries for any seed keyword, with volume, KD, and CPC data. The Keyword Gap analysis compares your domain against competitors to surface queries they rank for that you don&apos;t. The Position Tracking dashboard monitors your rankings weekly.
        </p>
        <p>
          It&apos;s expensive relative to alternatives, but it&apos;s the tool most professional SEO teams use — the dataset quality and feature breadth justify the price for teams doing serious content investment.
        </p>
        <p><strong>Best for:</strong> SaaS teams with a content-focused SEO strategy and a $150+/month tools budget. The data quality is meaningfully better than cheaper alternatives.</p>

        <h3>Ahrefs (from $99/mo)</h3>
        <p>
          Slightly better backlink database than SEMrush; comparable keyword data. The Keywords Explorer is excellent for finding low-KD opportunities in a niche — filtering by KD under 15 and volume over 100 is a fast way to find realistic early-stage targets. The Site Audit tool schedules recurring crawls and alerts you to new technical issues.
        </p>
        <p><strong>Best for:</strong> Teams prioritizing link-building alongside content, or anyone who finds Ahrefs&apos; interface more intuitive than SEMrush&apos;s. Slightly better value for smaller budgets.</p>

        <h3>Ubersuggest (Free limited, ~$30/mo paid)</h3>
        <p>
          A budget alternative to SEMrush/Ahrefs. Much smaller keyword database and less accurate KD scores, but meaningful for initial research before committing to a paid tool. The free tier allows 3 searches per day.
        </p>
        <p><strong>Best for:</strong> Bootstrapped founders doing initial keyword discovery before committing to a premium tool budget.</p>

        <div className="bg-indigo-50/60 border-l-4 border-indigo-400 p-6 rounded-r-2xl">
          <p className="m-0 font-bold text-slate-900">The free keyword research technique most founders miss</p>
          <p className="m-0 mt-2 text-slate-600 leading-relaxed">Search your target keyword on Google. The "People also ask" boxes and "Related searches" at the bottom of the SERP are keyword suggestions directly from Google — organized by semantic relationship to your query. These are often better content structure hints than anything a paid tool will give you.</p>
        </div>

        <h2>Technical SEO & Site Auditing</h2>
        <p>
          Technical SEO removes the barriers that prevent Google from crawling and indexing your pages correctly. A technically clean site won&apos;t outrank a bad site with great content — but a technically broken site can prevent great content from ranking at all.
        </p>

        <h3>Screaming Frog SEO Spider (Free up to 500 URLs, £199/year unlimited)</h3>
        <p>
          A desktop application that crawls your entire site the same way a search engine would. It surfaces broken links (404s), redirect chains (A → B → C that should just be A → C), pages with duplicate or missing title tags and meta descriptions, missing canonical tags, and pages blocked from crawling by robots.txt or noindex directives.
        </p>
        <p>
          The free tier is sufficient for most SaaS sites under 500 pages. The paid version is worth it for any site with more pages or for running scheduled crawls.
        </p>
        <p><strong>Best for:</strong> Comprehensive technical audits before a site redesign, after a domain migration, or any time rankings unexpectedly drop without an obvious content explanation.</p>

        <h3>Ahrefs Site Audit (included with Ahrefs subscription)</h3>
        <p>
          Cloud-based; schedules recurring crawls and sends alerts on newly detected issues. More convenient than Screaming Frog for ongoing monitoring rather than one-time audits — you don&apos;t need to remember to run it.
        </p>
        <p><strong>Best for:</strong> Teams who want continuous technical SEO monitoring rather than point-in-time audits.</p>

        <h2>Content Optimization Tools</h2>
        <p>
          For SaaS SEO, "content optimization" means making sure your pages cover the full scope of what ranks for a query — the subtopics, related terms, and structural patterns Google associates with comprehensive coverage — not just keyword density.
        </p>

        <h3>Surfer SEO (from ~$89/mo)</h3>
        <p>
          Analyzes the top-ranking pages for a target keyword and produces a content score based on word count, heading structure, semantic term coverage, and page organization. The Content Editor shows which terms to include and how prominently — derived from what the current top-10 pages have in common.
        </p>
        <p>
          The "NLP optimization" framing is mostly marketing; the genuine value is the structural guidance: which H2 topics to include, roughly how long to write, and which semantic variants of your keyword appear in pages that rank. Treat the score as a guideline, not a target to maximize.
        </p>
        <p><strong>Best for:</strong> Content teams publishing at scale (5+ pieces/month) who need a repeatable optimization checklist rather than individual analysis per article.</p>

        <h3>Clearscope (from ~$189/mo)</h3>
        <p>
          Similar in function to Surfer; better UI for experienced content strategists who interpret recommendations rather than follow them mechanically. Higher price point makes it harder to justify for early-stage teams.
        </p>
        <p><strong>Best for:</strong> Larger content operations with dedicated writers, editors, and a content strategist who can use the nuanced scoring effectively.</p>

        <h2>Analytics & SEO Performance Tracking</h2>
        <p>
          Without measurement, SEO is guesswork. You need to know whether the content you published is getting impressions, whether position improvements are translating to clicks, and whether organic visitors are converting.
        </p>

        <table>
          <thead>
            <tr><th>Tool</th><th>Cost</th><th>What It Measures</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Google Analytics 4</strong></td>
              <td>Free</td>
              <td>Traffic by source/medium, landing page organic performance, conversions from organic visitors</td>
            </tr>
            <tr>
              <td><strong>Google Search Console</strong></td>
              <td>Free</td>
              <td>Queries, impressions, clicks, CTR, average position — direct from Google&apos;s index</td>
            </tr>
            <tr>
              <td><strong>Looker Studio</strong></td>
              <td>Free</td>
              <td>Custom dashboards combining GA4 + GSC data in one view. Build it once, review weekly.</td>
            </tr>
            <tr>
              <td><strong>Ahrefs Rank Tracker</strong></td>
              <td>Included with Ahrefs</td>
              <td>Weekly position tracking for target keywords; the most reliable signal that content changes are working</td>
            </tr>
          </tbody>
        </table>

        <p>
          For most SaaS startups, GA4 + Search Console + a simple Looker Studio dashboard covering both gives you 90% of the measurement you need — for free — before you invest in any paid rank tracking tool.
        </p>

        <h2>The SaaS SEO Play Most Companies Miss: Free Tools as Search Assets</h2>
        <p>
          Worth covering separately because it&apos;s systematically underused: <strong>free interactive tools and calculators rank for high-intent queries that blog posts cannot</strong>.
        </p>
        <p>
          Consider the search intent difference. "How to calculate burn rate" is an informational query — the user wants to read about burn rate. "Burn rate calculator" is a functional query — the user wants to calculate something right now. Tool pages satisfy both intents simultaneously: they answer the question and let the user do the calculation. Blog posts only satisfy the first.
        </p>
        <p>
          Tool pages also earn backlinks naturally — people share calculators they find useful in the same way they share useful software. A well-built free calculator for a commonly-needed calculation in your domain can earn dozens of organic backlinks without any outreach.
        </p>
        <p>
          The SEO structural advantage compounds: each calculator page creates topical authority in its specific domain (burn rate, MRR, LTV:CAC) while linking internally to adjacent tools and content. This is why the most traffic-efficient SaaS SEO strategies often center on tool pages rather than — or alongside — blog content.
        </p>

        <BlogToolCTA
          toolName="MRR & ARR Calculator"
          toolPath="/tools/mrr-arr-calculator"
          blurb="Model net new MRR, ARR, NRR, and growth rate with a full breakdown of new, expansion, contraction, and churned revenue. Free, no account required."
        />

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
          The pattern that works for SaaS SEO at early stage: set up Search Console and GA4 first (free measurement baseline), pick one keyword research tool to find realistic low-KD opportunities, publish consistently to build topical coverage, and track positions weekly rather than daily. The compounding effect of consistent publishing over 6–12 months dramatically outperforms any short-term optimization sprint.
        </p>
      </BlogArticleLayout>
    </>
  );
}
