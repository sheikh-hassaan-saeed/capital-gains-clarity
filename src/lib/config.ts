export const TOOLS = [
  {
    name: "AI Token Calculator",
    slug: "ai-token-calculator",
    path: "/tools/ai-token-calculator",
    description: "Calculate precise token usage and API costs for GPT, Claude, Gemini, and DeepSeek models.",
  },
  {
    name: "Context Window Estimator",
    slug: "context-window-estimator",
    path: "/tools/context-window-estimator",
    description: "Estimate prompt payload size, remaining context capacity, and model overflow risk.",
  },
  {
    name: "SaaS Unit Economics Calculator",
    slug: "saas-calculator",
    path: "/tools/saas-calculator",
    description: "Calculate LTV, CAC payback periods, and gross margin health for your SaaS business.",
  },
  {
    name: "MRR & ARR Calculator",
    slug: "mrr-arr-calculator",
    path: "/tools/mrr-arr-calculator",
    description: "Model net new MRR, ARR, NRR, and MoM growth with full MRR movement breakdown.",
  },
  {
    name: "Burn Rate & Runway Simulator",
    slug: "burn-rate-simulator",
    path: "/tools/burn-rate-simulator",
    description: "Model gross burn, net burn, and funding runway with monthly projections.",
  },
  {
    name: "Review Intelligence Analyzer",
    slug: "review-intelligence",
    path: "/tools/review-intelligence",
    description: "Detect review manipulation through language analysis, distribution patterns, and velocity anomalies.",
  },
];

export interface BlogPost {
  title: string;
  shortTitle: string;
  slug: string;
  path: string;
  description: string;
  category: "AI Tools" | "SaaS Tools";
  readTime: string;
  publishedAt: string;
  relatedTool: { name: string; path: string };
}

export const ALL_BLOG_POSTS: BlogPost[] = [
  {
    title: "AI API Token Costs Explained: How GPT, Claude & Gemini Pricing Actually Works",
    shortTitle: "AI Token Costs Explained",
    slug: "ai-token-costs-explained",
    path: "/blog/ai-token-costs-explained",
    description: "A practical breakdown of how LLM API pricing works, what actually drives your bill up, and how to estimate and cut costs across GPT, Claude, Gemini, and DeepSeek.",
    category: "AI Tools",
    readTime: "9 min read",
    publishedAt: "2026-06-08",
    relatedTool: { name: "AI Token Calculator", path: "/tools/ai-token-calculator" },
  },
  {
    title: "LLM Context Windows Explained: How Much Can You Actually Fit in a Prompt?",
    shortTitle: "LLM Context Windows Explained",
    slug: "llm-context-windows-explained",
    path: "/blog/llm-context-windows-explained",
    description: "What a context window really measures, how system prompts, chat history, and RAG chunks eat into it, and how to avoid silent truncation and overflow errors.",
    category: "AI Tools",
    readTime: "8 min read",
    publishedAt: "2026-06-08",
    relatedTool: { name: "Context Window Estimator", path: "/tools/context-window-estimator" },
  },
  {
    title: "MRR vs ARR: The Complete Guide to SaaS Revenue Metrics",
    shortTitle: "MRR vs ARR Guide",
    slug: "mrr-vs-arr-guide",
    path: "/blog/mrr-vs-arr-guide",
    description: "How MRR and ARR are calculated, when to use each, and how to break revenue down into new, expansion, contraction, and churned MRR for an accurate growth picture.",
    category: "SaaS Tools",
    readTime: "8 min read",
    publishedAt: "2026-06-08",
    relatedTool: { name: "MRR & ARR Calculator", path: "/tools/mrr-arr-calculator" },
  },
  {
    title: "What Is a Good LTV:CAC Ratio? A Founder's Guide to SaaS Unit Economics",
    shortTitle: "LTV:CAC Ratio Guide",
    slug: "ltv-cac-ratio-guide",
    path: "/blog/ltv-cac-ratio-guide",
    description: "How to calculate customer lifetime value, CAC, and payback period — and the LTV:CAC benchmarks investors actually look for at each stage of growth.",
    category: "SaaS Tools",
    readTime: "9 min read",
    publishedAt: "2026-06-08",
    relatedTool: { name: "SaaS Unit Economics Calculator", path: "/tools/saas-calculator" },
  },
  {
    title: "Burn Rate and Runway: How to Calculate How Long Your Startup Has Left",
    shortTitle: "Burn Rate & Runway Guide",
    slug: "burn-rate-runway-explained",
    path: "/blog/burn-rate-runway-explained",
    description: "Gross burn vs net burn, how to calculate runway correctly, and the warning signs that tell you it's time to start fundraising — explained with real formulas.",
    category: "SaaS Tools",
    readTime: "8 min read",
    publishedAt: "2026-06-08",
    relatedTool: { name: "Burn Rate & Runway Simulator", path: "/tools/burn-rate-simulator" },
  },
  {
    title: "Best SaaS Tools for Startups in 2026: Curated by Category",
    shortTitle: "Best SaaS Tools for Startups",
    slug: "best-saas-tools-for-startups",
    path: "/blog/best-saas-tools-for-startups",
    description: "The essential SaaS startup toolkit, curated by category: free financial calculators, product analytics, customer support, email automation, CRM, and developer infrastructure — with honest free-tier picks at every level.",
    category: "SaaS Tools",
    readTime: "11 min read",
    publishedAt: "2026-06-09",
    relatedTool: { name: "Burn Rate & Runway Simulator", path: "/tools/burn-rate-simulator" },
  },
  {
    title: "Best AI Tools for SaaS Startups in 2025: A Practical Guide",
    shortTitle: "Best AI Tools for SaaS Startups",
    slug: "best-ai-tools-for-saas-startups",
    path: "/blog/best-ai-tools-for-saas-startups",
    description: "From LLM cost tracking and context window planning to AI coding assistants and customer support automation — the AI tools that actually move the needle for resource-constrained SaaS startups.",
    category: "AI Tools",
    readTime: "10 min read",
    publishedAt: "2026-06-10",
    relatedTool: { name: "AI Token Calculator", path: "/tools/ai-token-calculator" },
  },
  {
    title: "Best SEO Tools for SaaS Companies in 2025: A Founder's Toolkit",
    shortTitle: "Best SaaS SEO Tools",
    slug: "best-saas-seo-tools",
    path: "/blog/best-saas-seo-tools",
    description: "Keyword research, technical audits, content optimization, and rank tracking — the SEO tools SaaS founders actually need. Plus the free tool strategy that earns organic traffic without a full content team.",
    category: "SaaS Tools",
    readTime: "9 min read",
    publishedAt: "2026-06-11",
    relatedTool: { name: "MRR & ARR Calculator", path: "/tools/mrr-arr-calculator" },
  },
];
