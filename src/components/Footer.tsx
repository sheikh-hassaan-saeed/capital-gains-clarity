"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ALL_BLOG_POSTS } from '@/lib/config';

const AI_TOOLS = [
  { name: "AI Token Calculator", path: "/tools/ai-token-calculator" },
  { name: "Context Window Estimator", path: "/tools/context-window-estimator" },
  { name: "Embedding Cost Calculator", path: "/tools/embedding-cost-calculator" },
  { name: "Fine-Tuning Cost Calculator", path: "/tools/fine-tuning-cost-calculator" },
  { name: "Vector Database Cost Calculator", path: "/tools/vector-database-cost-calculator" },
  { name: "LLMs.txt Generator", path: "/tools/llms-txt-generator" },
];

const SAAS_TOOLS = [
  { name: "SaaS Unit Economics", path: "/tools/saas-calculator" },
  { name: "MRR & ARR Calculator", path: "/tools/mrr-arr-calculator" },
  { name: "Burn Rate & Runway", path: "/tools/burn-rate-simulator" },
  { name: "Review Intelligence Analyzer", path: "/tools/review-intelligence" },
];

export default function Footer() {
  const pathname = usePathname();
  const isSaasDark = pathname?.includes("saas-calculator") &&
    !pathname?.includes("/about") && !pathname?.includes("/contact") &&
    !pathname?.includes("/privacy") && !pathname?.includes("/terms") && !pathname?.includes("/disclaimer");

  const legalBase = (() => {
    if (pathname?.includes("/tools/ai-token-calculator")) return "/tools/ai-token-calculator";
    if (pathname?.includes("/tools/saas-calculator")) return "/tools/saas-calculator";
    if (pathname?.includes("/tools/review-intelligence")) return "/tools/review-intelligence";
    return "";
  })();

  const legalPath = (p: string) => legalBase ? `${legalBase}${p}` : p;

  const linkClass = `hover:text-primary transition-colors ${isSaasDark ? "text-slate-400 hover:text-emerald-400" : ""}`;
  const headingClass = `text-[11px] font-bold uppercase tracking-widest ${isSaasDark ? "text-slate-400" : "text-muted-foreground"}`;

  return (
    <footer className={`mt-auto border-t ${isSaasDark ? "border-slate-700 bg-slate-900" : "border-border bg-card"} pt-12 pb-6`}>
      <div className={`mx-auto max-w-5xl px-4 ${isSaasDark ? "text-slate-300" : "text-muted-foreground"}`}>
        <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-10 md:gap-16 text-left mb-12">

          {/* AI cluster */}
          <div className="space-y-4">
            <h3 className={headingClass}>AI Tools</h3>
            <ul className="flex flex-col gap-2 text-xs">
              {AI_TOOLS.map((t) => <li key={t.path}><Link href={t.path} className={linkClass}>{t.name}</Link></li>)}
            </ul>
          </div>

          {/* SaaS cluster */}
          <div className="space-y-4">
            <h3 className={headingClass}>SaaS Tools</h3>
            <ul className="flex flex-col gap-2 text-xs">
              {SAAS_TOOLS.map((t) => <li key={t.path}><Link href={t.path} className={linkClass}>{t.name}</Link></li>)}
            </ul>
          </div>

          {/* Guides */}
          <div className="space-y-4">
            <h3 className={headingClass}>Guides</h3>
            <ul className="flex flex-col gap-2 text-xs">
              {ALL_BLOG_POSTS.map((p) => <li key={p.slug}><Link href={p.path} className={linkClass}>{p.shortTitle}</Link></li>)}
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h3 className={headingClass}>Legal & Info</h3>
            <ul className="flex flex-col gap-2 text-xs">
              <li><Link href={legalPath("/privacy-policy")} className={linkClass}>Privacy Policy</Link></li>
              <li><Link href={legalPath("/terms-of-service")} className={linkClass}>Terms of Service</Link></li>
              <li><Link href={legalPath("/disclaimer")} className={linkClass}>Disclaimer</Link></li>
              <li><Link href={legalPath("/contact")} className={linkClass}>Contact</Link></li>
              <li><Link href={legalPath("/about")} className={linkClass}>About</Link></li>
            </ul>
          </div>

          {/* About */}
          <div className="space-y-4 max-w-[220px]">
            <h3 className={headingClass}>Utilitymania</h3>
            <p className="text-xs leading-relaxed">
              Free precision calculators for AI builders, startup founders, and SaaS operators. No sign-up required.
            </p>
            <p className={`text-[11px] italic leading-relaxed ${isSaasDark ? "text-slate-500" : "text-muted-foreground/60"}`}>
              All calculations are for estimation purposes only. Verify against official documentation before production use.
            </p>
          </div>
        </div>

        <div className={`border-t ${isSaasDark ? "border-slate-700" : "border-border/50"} pt-6 text-center text-xs`}>
          <p className={isSaasDark ? "text-slate-500" : "text-muted-foreground/60"}>
            Copyright © 2026 Utilitymania. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
