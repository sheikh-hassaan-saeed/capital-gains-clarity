import type { Metadata } from "next";
import Link from "next/link";
import { Cpu, Zap, BarChart3, TrendingDown, TrendingUp, ShieldCheck, ArrowRight, Calculator, BookOpen } from "lucide-react";
import { ALL_BLOG_POSTS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Utilitymania — AI & SaaS Operations Hub",
  description: "Free precision calculators for AI builders and SaaS operators. Estimate AI token costs, context window usage, MRR growth, burn rate, runway, and SaaS unit economics.",
  alternates: {
    canonical: "https://www.utilitymania.com/",
  },
  openGraph: {
    title: "Utilitymania — AI & SaaS Operations Hub",
    description: "Free precision calculators for AI builders and SaaS operators.",
    url: "https://www.utilitymania.com/",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Utilitymania",
  "url": "https://www.utilitymania.com",
  "description": "Free precision calculators for AI builders, startup founders, and SaaS operators.",
};

const aiTools = [
  {
    href: "/tools/ai-token-calculator",
    icon: Cpu,
    color: "indigo",
    name: "AI Token Calculator",
    description: "Estimate token usage and API billing for GPT, Claude, Gemini, and DeepSeek. Compare costs across models in real time.",
    tags: ["Token → Cost", "Multi-model", "Context tracking"],
  },
  {
    href: "/tools/context-window-estimator",
    icon: Zap,
    color: "violet",
    name: "Context Window Estimator",
    description: "Break down prompt payload — system prompt, history, RAG chunks, and output — to measure remaining context capacity.",
    tags: ["Payload analysis", "Overflow detection", "Multi-model"],
  },
];

const saasTools = [
  {
    href: "/tools/saas-calculator",
    icon: BarChart3,
    color: "emerald",
    name: "SaaS Unit Economics",
    description: "Calculate LTV, CAC, payback period, and gross margin health. Model churn impact on revenue and valuation.",
    tags: ["LTV:CAC", "Payback period", "Churn modeling"],
  },
  {
    href: "/tools/mrr-arr-calculator",
    icon: TrendingUp,
    color: "green",
    name: "MRR & ARR Calculator",
    description: "Model net new MRR, ARR, NRR, and MoM growth. Break down new, expansion, contraction, and churned revenue.",
    tags: ["Net New MRR", "NRR", "ARR projection"],
  },
  {
    href: "/tools/burn-rate-simulator",
    icon: TrendingDown,
    color: "rose",
    name: "Burn Rate & Runway",
    description: "Model gross and net burn, funding runway, and exhaustion date. Project monthly cash flow with dynamic inputs.",
    tags: ["Gross burn", "Net burn", "Runway forecast"],
  },
  {
    href: "/tools/review-intelligence",
    icon: ShieldCheck,
    color: "sky",
    name: "Review Intelligence Analyzer",
    description: "Detect review manipulation through language authenticity scoring, rating distribution patterns, and velocity anomaly detection.",
    tags: ["Language analysis", "Distribution", "Velocity patterns"],
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string; tag: string }> = {
  indigo: { bg: "bg-indigo-50", text: "text-indigo-600", border: "border-indigo-100 hover:border-indigo-300", tag: "bg-indigo-50 text-indigo-600" },
  violet: { bg: "bg-violet-50", text: "text-violet-600", border: "border-violet-100 hover:border-violet-300", tag: "bg-violet-50 text-violet-600" },
  emerald: { bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-100 hover:border-emerald-300", tag: "bg-emerald-50 text-emerald-600" },
  green: { bg: "bg-green-50", text: "text-green-600", border: "border-green-100 hover:border-green-300", tag: "bg-green-50 text-green-600" },
  rose: { bg: "bg-rose-50", text: "text-rose-600", border: "border-rose-100 hover:border-rose-300", tag: "bg-rose-50 text-rose-600" },
  sky: { bg: "bg-sky-50", text: "text-sky-600", border: "border-sky-100 hover:border-sky-300", tag: "bg-sky-50 text-sky-600" },
};

function ToolCard({ tool }: { tool: typeof aiTools[0] }) {
  const c = colorMap[tool.color];
  const Icon = tool.icon;
  return (
    <Link
      href={tool.href}
      className={`group relative flex flex-col gap-5 p-7 rounded-3xl border-2 ${c.border} bg-white shadow-sm hover:shadow-md transition-all duration-200`}
    >
      <div className={`w-11 h-11 rounded-2xl ${c.bg} flex items-center justify-center shrink-0`}>
        <Icon className={`w-5 h-5 ${c.text}`} />
      </div>
      <div className="space-y-1.5">
        <h3 className="text-base font-bold text-slate-900">{tool.name}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">{tool.description}</p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {tool.tags.map((tag) => (
          <span key={tag} className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${c.tag}`}>{tag}</span>
        ))}
      </div>
      <div className={`flex items-center gap-1 text-xs font-bold uppercase tracking-wider ${c.text} mt-auto`}>
        Open tool <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="mx-auto max-w-5xl px-4 pt-20 pb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 text-slate-500 text-xs font-semibold uppercase tracking-widest mb-8">
            <Calculator className="w-3.5 h-3.5" />
            AI & SaaS Operations Hub
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight mb-6 leading-[1.05]">
            Tools built for<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-emerald-500">
              technical operators
            </span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Free calculators for AI builders, startup founders, and SaaS teams. No sign-up. No paywalls. Runs in your browser.
          </p>
        </section>

        {/* AI Cluster */}
        <section className="mx-auto max-w-5xl px-4 pb-10">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-1.5 h-5 rounded-full bg-indigo-500" />
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">AI & LLM Economics</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {aiTools.map((tool) => <ToolCard key={tool.href} tool={tool} />)}
          </div>
        </section>

        {/* SaaS Cluster */}
        <section className="mx-auto max-w-5xl px-4 pb-24">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-1.5 h-5 rounded-full bg-emerald-500" />
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">SaaS & Startup Economics</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {saasTools.map((tool) => <ToolCard key={tool.href} tool={tool} />)}
          </div>
        </section>

        {/* Guides */}
        <section className="mx-auto max-w-5xl px-4 pb-20">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-5 rounded-full bg-slate-300" />
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Latest Guides</h2>
            </div>
            <Link href="/blog" className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-slate-800 transition-colors">
              All guides <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {ALL_BLOG_POSTS.slice(0, 2).map((post) => (
              <Link
                key={post.slug}
                href={post.path}
                className="group flex flex-col gap-3 p-7 rounded-3xl border-2 border-slate-100 bg-white shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200"
              >
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  <BookOpen className="w-3.5 h-3.5" /> {post.category} • {post.readTime}
                </div>
                <h3 className="text-base font-bold text-slate-900 leading-snug">{post.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{post.description}</p>
                <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-slate-500 group-hover:text-slate-800 mt-auto pt-1">
                  Read guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Why section */}
        <section className="bg-slate-50 border-t border-slate-100">
          <div className="mx-auto max-w-4xl px-4 py-20 text-center space-y-6">
            <h2 className="text-3xl font-bold text-slate-900">Why Utilitymania?</h2>
            <p className="text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Every tool runs entirely in-browser. Results are immediate, private, and copyable. Built for repeat daily use by founders and builders who need correct numbers without friction.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-4">
              {[
                { label: "No sign-up", desc: "Open and use instantly" },
                { label: "Server-rendered", desc: "Fast initial loads" },
                { label: "Mobile-ready", desc: "Works on any device" },
                { label: "No paywalls", desc: "All tools are free" },
              ].map((item) => (
                <div key={item.label} className="space-y-1">
                  <p className="font-bold text-slate-800 text-sm">{item.label}</p>
                  <p className="text-slate-400 text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
