import type { Metadata } from "next";
import Link from "next/link";
import { Cpu, Zap, BarChart3, TrendingDown, TrendingUp, ShieldCheck, ArrowRight, Calculator, BookOpen, Clock, Ruler, Percent, Thermometer, Receipt, Cake, CalendarRange, GraduationCap, HeartPulse, Divide, FileText, Scale, DollarSign, Database, Sparkles, Network, Globe, Timer, ClipboardList, Palmtree, Hourglass, Users, Terminal } from "lucide-react";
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
  {
    href: "/tools/llms-txt-generator",
    icon: FileText,
    color: "cyan",
    name: "LLMs.txt Generator",
    description: "Generate an AI-ready llms.txt file for any website in seconds.",
    tags: ["Site crawl", "Markdown output", "AI SEO"],
  },
  {
    href: "/tools/embedding-cost-calculator",
    icon: Database,
    color: "blue",
    name: "Embedding Cost Calculator",
    description: "Calculate the cost of embedding your documents for RAG or semantic search, and compare rates across providers.",
    tags: ["RAG pricing", "Vector search", "Multi-provider"],
  },
  {
    href: "/tools/fine-tuning-cost-calculator",
    icon: Sparkles,
    color: "fuchsia",
    name: "Fine-Tuning Cost Calculator",
    description: "Estimate the one-time training cost of fine-tuning an LLM on your own dataset.",
    tags: ["Training cost", "Epoch modeling", "Multi-model"],
  },
  {
    href: "/tools/vector-database-cost-calculator",
    icon: Network,
    color: "purple",
    name: "Vector Database Cost Calculator",
    description: "Estimate the monthly cost of storing and querying your vectors across Pinecone, Weaviate, and Qdrant.",
    tags: ["Storage cost", "Query pricing", "Provider comparison"],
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
    href: "/tools/s-corp-tax-calculator",
    icon: Scale,
    color: "emerald",
    name: "S Corp Tax Savings",
    description: "Calculate tax savings from electing S Corporation status in 2026. Compare W-2 salary, QBI deductions, and state corp fees.",
    tags: ["SE Tax vs FICA", "Salary optimization", "QBI comparison"],
  },
  {
    href: "/tools/work-hours-calculator",
    icon: Clock,
    color: "blue",
    name: "Work Hours Calculator",
    description: "Calculate work hours with lunch break deduction, decimal hours, and weekly or monthly projections.",
    tags: ["Lunch deduction", "Decimal hours", "Weekly projection"],
  },
  {
    href: "/tools/weighted-overtime-calculator",
    icon: Percent,
    color: "blue",
    name: "Weighted Overtime",
    description: "Calculate blended regular rates and FLSA-compliant overtime pay for employees working multiple hourly rates.",
    tags: ["Blended rate", "FLSA compliance", "Multi-rate jobs"],
  },
  {
    href: "/tools/bonus-tax-calculator",
    icon: DollarSign,
    color: "amber",
    name: "Bonus Tax Calculator",
    description: "Estimate net take-home pay on your employer bonus check using 2026 supplemental tax rates and FICA limits.",
    tags: ["22% supplemental flat", "FICA caps", "Aggregate method"],
  },
  {
    href: "/tools/vat-calculator-ireland",
    icon: Calculator,
    color: "teal",
    name: "VAT Calculator Ireland",
    description: "Calculate Irish Value-Added Tax (VAT) for retail and services. Add or remove VAT, updated with 2026 Revenue schedules.",
    tags: ["23% Standard", "9% Hairdressing/Meals", "Irish Revenue rules"],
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

const generalTools = [
  {
    href: "/tools/square-footage-calculator",
    icon: Ruler,
    color: "amber",
    name: "Square Footage Calculator",
    description: "Calculate area for rectangles, triangles, circles, and irregular L-shaped rooms.",
    tags: ["Irregular rooms", "Unit conversion", "Visual diagram"],
  },
  {
    href: "/tools/percentage-increase-calculator",
    icon: Percent,
    color: "fuchsia",
    name: "Percentage Increase Calculator",
    description: "Calculate percentage increase, decrease, and absolute change between two values.",
    tags: ["Two-way calc", "Formula shown", "% change"],
  },
  {
    href: "/tools/percentage-difference-calculator",
    icon: Scale,
    color: "fuchsia",
    name: "Percentage Difference Calculator",
    description: "Compare two numbers with no starting point. Get the percentage difference and see how it differs from percentage change.",
    tags: ["Symmetric", "Formula shown", "Excel formula"],
  },
  {
    href: "/tools/percentage-decrease-calculator",
    icon: TrendingDown,
    color: "fuchsia",
    name: "Percentage Decrease Calculator",
    description: "Find a percentage decrease, the price after a percent off, or the original price before a discount.",
    tags: ["3 modes", "Discounts", "Reverse a discount"],
  },
  {
    href: "/tools/temperature-converter",
    icon: Thermometer,
    color: "cyan",
    name: "Temperature Converter",
    description: "Convert Celsius, Fahrenheit, and Kelvin with body temperature and cooking reference charts.",
    tags: ["Celsius", "Fahrenheit", "Kelvin"],
  },
  {
    href: "/tools/tip-calculator",
    icon: Receipt,
    color: "lime",
    name: "Tip Calculator",
    description: "Calculate tip amount, total bill, and per-person cost with split bill support.",
    tags: ["Split bill", "Preset tips", "Etiquette guide"],
  },
  {
    href: "/tools/age-calculator",
    icon: Cake,
    color: "purple",
    name: "Age Calculator",
    description: "Calculate exact age in years, months, and days from a date of birth, with fun facts.",
    tags: ["Birthday countdown", "Fun facts", "Generation label"],
  },
  {
    href: "/tools/days-between-dates",
    icon: CalendarRange,
    color: "teal",
    name: "Days Between Dates",
    description: "Calculate total days, business days, and a month-by-month breakdown between two dates.",
    tags: ["Business days", "Month breakdown", "Weeks & days"],
  },
  {
    href: "/tools/time-zone-converter",
    icon: Globe,
    color: "sky",
    name: "Time Zone Converter",
    description: "Convert a date and time between 13 major world time zones, with daylight saving time handled correctly.",
    tags: ["DST-aware", "13 zones", "World clock"],
  },
  {
    href: "/tools/time-duration-calculator",
    icon: Timer,
    color: "blue",
    name: "Time Duration Calculator",
    description: "Calculate the exact duration between two clock times, in hours, minutes, and decimal hours.",
    tags: ["Elapsed time", "Crosses midnight", "Decimal hours"],
  },
  {
    href: "/tools/timesheet-calculator",
    icon: ClipboardList,
    color: "indigo",
    name: "Timesheet Calculator",
    description: "Enter real clock-in and clock-out times for each day of the week and get your actual weekly total.",
    tags: ["Daily entries", "Weekly total", "Gross pay"],
  },
  {
    href: "/tools/overtime-calculator",
    icon: TrendingUp,
    color: "green",
    name: "Overtime Calculator",
    description: "Calculate overtime pay at a single hourly rate — regular pay, overtime pay, and total gross pay.",
    tags: ["Time-and-a-half", "Adjustable threshold", "Gross pay"],
  },
  {
    href: "/tools/pto-calculator",
    icon: Palmtree,
    color: "emerald",
    name: "PTO Calculator",
    description: "Calculate your accrued PTO balance from your annual allotment, pay period frequency, and days used.",
    tags: ["Accrual rate", "Vacation & sick", "Balance"],
  },
  {
    href: "/tools/countdown-calculator",
    icon: Hourglass,
    color: "rose",
    name: "Countdown Calculator",
    description: "Count down to any date and time in days, hours, minutes, and seconds — updating live.",
    tags: ["Live countdown", "Event presets", "Days until"],
  },
  {
    href: "/tools/meeting-time-finder",
    icon: Users,
    color: "violet",
    name: "Meeting Time Finder",
    description: "Find overlapping working hours across up to 3 time zones to schedule a meeting everyone can attend.",
    tags: ["Multi-zone overlap", "DST-aware", "Scheduling"],
  },
  {
    href: "/tools/unix-timestamp-converter",
    icon: Terminal,
    color: "cyan",
    name: "Unix Timestamp Converter",
    description: "Convert Unix timestamps to human-readable dates and back, with automatic unit detection.",
    tags: ["Epoch time", "ISO 8601", "Dev tool"],
  },
  {
    href: "/tools/gpa-calculator",
    icon: GraduationCap,
    color: "orange",
    name: "GPA Calculator",
    description: "Calculate your GPA on a 4.0 scale from letter or percentage grades and credit hours.",
    tags: ["Letter or %", "Credit hours", "Academic standing"],
  },
  {
    href: "/tools/bmi-calculator",
    icon: HeartPulse,
    color: "pink",
    name: "BMI Calculator",
    description: "Calculate body mass index, category, and healthy weight range with metric and imperial units.",
    tags: ["Visual gauge", "Healthy range", "Metric & imperial"],
  },
  {
    href: "/tools/decimal-to-fraction-calculator",
    icon: Divide,
    color: "yellow",
    name: "Decimal to Fraction",
    description: "Convert decimals to simplified fractions and mixed numbers, with reverse fraction-to-decimal mode.",
    tags: ["Simplification steps", "Mixed numbers", "Reverse mode"],
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string; tag: string }> = {
  indigo: { bg: "bg-indigo-50", text: "text-indigo-600", border: "border-indigo-100 hover:border-indigo-300", tag: "bg-indigo-50 text-indigo-600" },
  violet: { bg: "bg-violet-50", text: "text-violet-600", border: "border-violet-100 hover:border-violet-300", tag: "bg-violet-50 text-violet-600" },
  emerald: { bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-100 hover:border-emerald-300", tag: "bg-emerald-50 text-emerald-600" },
  green: { bg: "bg-green-50", text: "text-green-600", border: "border-green-100 hover:border-green-300", tag: "bg-green-50 text-green-600" },
  rose: { bg: "bg-rose-50", text: "text-rose-600", border: "border-rose-100 hover:border-rose-300", tag: "bg-rose-50 text-rose-600" },
  sky: { bg: "bg-sky-50", text: "text-sky-600", border: "border-sky-100 hover:border-sky-300", tag: "bg-sky-50 text-sky-600" },
  blue: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-100 hover:border-blue-300", tag: "bg-blue-50 text-blue-600" },
  amber: { bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-100 hover:border-amber-300", tag: "bg-amber-50 text-amber-600" },
  fuchsia: { bg: "bg-fuchsia-50", text: "text-fuchsia-600", border: "border-fuchsia-100 hover:border-fuchsia-300", tag: "bg-fuchsia-50 text-fuchsia-600" },
  cyan: { bg: "bg-cyan-50", text: "text-cyan-600", border: "border-cyan-100 hover:border-cyan-300", tag: "bg-cyan-50 text-cyan-600" },
  lime: { bg: "bg-lime-50", text: "text-lime-700", border: "border-lime-200 hover:border-lime-400", tag: "bg-lime-50 text-lime-700" },
  purple: { bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-100 hover:border-purple-300", tag: "bg-purple-50 text-purple-600" },
  teal: { bg: "bg-teal-50", text: "text-teal-600", border: "border-teal-100 hover:border-teal-300", tag: "bg-teal-50 text-teal-600" },
  orange: { bg: "bg-orange-50", text: "text-orange-600", border: "border-orange-100 hover:border-orange-300", tag: "bg-orange-50 text-orange-600" },
  pink: { bg: "bg-pink-50", text: "text-pink-600", border: "border-pink-100 hover:border-pink-300", tag: "bg-pink-50 text-pink-600" },
  yellow: { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-200 hover:border-yellow-400", tag: "bg-yellow-50 text-yellow-700" },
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
        <section className="mx-auto max-w-5xl px-4 pb-10">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-1.5 h-5 rounded-full bg-emerald-500" />
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">SaaS & Business Operations</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {saasTools.map((tool) => <ToolCard key={tool.href} tool={tool} />)}
          </div>
        </section>

        {/* General Calculators Cluster */}
        <section className="mx-auto max-w-5xl px-4 pb-24">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-1.5 h-5 rounded-full bg-blue-500" />
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">General Calculators & Converters</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {generalTools.map((tool) => <ToolCard key={tool.href} tool={tool} />)}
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
