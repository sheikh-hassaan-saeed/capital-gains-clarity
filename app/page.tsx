import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, Clock, ClipboardList, DollarSign, MapPin, Percent, TrendingUp } from "lucide-react";
import { NICHE_TOOLS } from "@/lib/content/niche";

export const metadata: Metadata = {
  title: { absolute: "Paycheck & Work-Time Calculators for US Workers | Utilitymania" },
  description: "Free overtime, paycheck, timesheet, PTO, and work-hours calculators for US workers, built on current FLSA rules. No sign-up; runs in your browser.",
  alternates: {
    canonical: "https://www.utilitymania.com/",
  },
  openGraph: {
    title: "Paycheck & Work-Time Calculators for US Workers | Utilitymania",
    description: "Free overtime, paycheck, timesheet, PTO, and work-hours calculators for US workers, built on current FLSA rules.",
    url: "https://www.utilitymania.com/",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Utilitymania",
  "url": "https://www.utilitymania.com",
  "description": "Free paycheck and work-time calculators for US workers.",
};

const featured = [
  {
    href: "/tools/paycheck-calculator",
    icon: DollarSign,
    color: "emerald",
    name: "Paycheck Calculator",
    description: "See your take-home pay after federal tax, Social Security, Medicare, and state tax, for any pay frequency.",
    tags: ["2026 brackets", "All 50 states", "Per paycheck & yearly"],
  },
  {
    href: "/tools/overtime-calculator",
    icon: TrendingUp,
    color: "green",
    name: "Overtime Calculator",
    description: "Work out regular pay, overtime pay, and total gross pay at time and a half or any multiplier.",
    tags: ["Time and a half", "Adjustable threshold", "Gross pay"],
  },
  {
    href: "/tools/weighted-overtime-calculator",
    icon: Percent,
    color: "blue",
    name: "Weighted Overtime Calculator",
    description: "Calculate FLSA blended regular rates and overtime for employees paid different rates in the same week.",
    tags: ["Blended rate", "FLSA compliance", "Multi-rate jobs"],
  },
  {
    href: "/tools/california-overtime-calculator",
    icon: MapPin,
    color: "rose",
    name: "California Overtime Calculator",
    description: "Apply California's daily overtime, double-time, and seventh-day rules to a week of hours.",
    tags: ["Daily overtime", "Double time", "7th-day rule"],
  },
  {
    href: "/tools/timesheet-calculator",
    icon: ClipboardList,
    color: "indigo",
    name: "Timesheet Calculator",
    description: "Enter clock-in and clock-out times for each day and get your weekly total and gross pay.",
    tags: ["Daily entries", "Weekly total", "Gross pay"],
  },
  {
    href: "/tools/salary-to-hourly-calculator",
    icon: Clock,
    color: "sky",
    name: "Salary to Hourly Calculator",
    description: "Convert an annual salary to hourly, weekly, biweekly, and monthly pay, plus your overtime rate.",
    tags: ["Hourly rate", "Overtime rate", "Pay periods"],
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string; tag: string }> = {
  indigo: { bg: "bg-indigo-50", text: "text-indigo-600", border: "border-indigo-100 hover:border-indigo-300", tag: "bg-indigo-50 text-indigo-600" },
  emerald: { bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-100 hover:border-emerald-300", tag: "bg-emerald-50 text-emerald-600" },
  green: { bg: "bg-green-50", text: "text-green-600", border: "border-green-100 hover:border-green-300", tag: "bg-green-50 text-green-600" },
  rose: { bg: "bg-rose-50", text: "text-rose-600", border: "border-rose-100 hover:border-rose-300", tag: "bg-rose-50 text-rose-600" },
  sky: { bg: "bg-sky-50", text: "text-sky-600", border: "border-sky-100 hover:border-sky-300", tag: "bg-sky-50 text-sky-600" },
  blue: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-100 hover:border-blue-300", tag: "bg-blue-50 text-blue-600" },
};

function ToolCard({ tool }: { tool: (typeof featured)[number] }) {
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
        Open calculator <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}

const featuredSlugs = new Set(featured.map((f) => f.href.replace("/tools/", "")));
const moreNiche = NICHE_TOOLS.filter((n) => !featuredSlugs.has(n.slug));

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="mx-auto max-w-5xl px-4 pt-20 pb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 text-slate-500 text-xs font-semibold uppercase tracking-widest mb-8">
            <Calculator className="w-3.5 h-3.5" />
            Free calculators for US workers
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight mb-6 leading-[1.05]">
            Paycheck &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-sky-500">
              Work-Time Calculators
            </span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Free calculators that answer the money questions of American work life: overtime pay, take-home pay, timesheets, PTO, and work hours. Built on current FLSA rules. No sign-up, no paywalls, runs in your browser.
          </p>
        </section>

        {/* Featured calculators */}
        <section className="mx-auto max-w-5xl px-4 pb-10">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-1.5 h-5 rounded-full bg-emerald-500" />
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Most-used calculators</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {featured.map((tool) => <ToolCard key={tool.href} tool={tool} />)}
          </div>
        </section>

        {/* The rest of the niche */}
        <section className="mx-auto max-w-5xl px-4 pb-16">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-5 rounded-full bg-blue-500" />
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">More paycheck &amp; work-time calculators</h2>
            </div>
            <Link href="/tools" className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-slate-800 transition-colors">
              All calculators <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {moreNiche.map((n) => (
              <Link
                key={n.slug}
                href={`/tools/${n.slug}`}
                className="group flex flex-col gap-1.5 rounded-2xl border border-slate-100 bg-white p-5 transition-colors hover:border-slate-300"
              >
                <span className="text-sm font-bold text-slate-900 group-hover:text-slate-700">{n.label}</span>
                <span className="text-xs leading-relaxed text-slate-500">{n.benefit}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Guide */}
        <section className="mx-auto max-w-5xl px-4 pb-20">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-1.5 h-5 rounded-full bg-slate-300" />
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Guide</h2>
          </div>
          <Link
            href="/blog/how-to-calculate-work-hours-with-lunch-break"
            className="group flex flex-col gap-3 p-7 rounded-3xl border-2 border-slate-100 bg-white shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200"
          >
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
              <BookOpen className="w-3.5 h-3.5" /> Work hours
            </div>
            <h3 className="text-base font-bold text-slate-900 leading-snug">How to calculate work hours with a lunch break</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Subtract unpaid breaks, convert to decimal hours for payroll, and handle shifts that cross midnight.
            </p>
            <div className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-slate-500 group-hover:text-slate-800 mt-auto pt-1">
              Read guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </section>

        {/* Why section */}
        <section className="bg-slate-50 border-t border-slate-100">
          <div className="mx-auto max-w-4xl px-4 py-20 text-center space-y-6">
            <h2 className="text-3xl font-bold text-slate-900">Why Utilitymania?</h2>
            <p className="text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Every pay and time calculator shows its formula with your numbers filled in, runs in your browser, and gives results you can copy. Overtime follows FLSA rules; tax figures follow the 2026 IRS and Social Security limits.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-4">
              {[
                { label: "No sign-up", desc: "Open and use instantly" },
                { label: "Private", desc: "Your pay never leaves your browser" },
                { label: "Mobile-ready", desc: "Works on any device" },
                { label: "Free", desc: "No paywalls" },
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
