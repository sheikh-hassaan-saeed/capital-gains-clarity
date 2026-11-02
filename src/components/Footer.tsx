"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NICHE_TOOLS, MORE_CALCULATORS } from '@/lib/content/niche';

const PAY_TOOLS = NICHE_TOOLS.slice(0, 9);
const TIME_TOOLS = NICHE_TOOLS.slice(9);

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
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 text-left mb-12">

          {/* Pay calculators */}
          <div className="space-y-4">
            <h3 className={headingClass}>Pay calculators</h3>
            <ul className="flex flex-col gap-2 text-xs">
              {PAY_TOOLS.map((t) => <li key={t.slug}><Link href={`/tools/${t.slug}`} className={linkClass}>{t.label}</Link></li>)}
            </ul>
          </div>

          {/* Time & leave calculators */}
          <div className="space-y-4">
            <h3 className={headingClass}>Time &amp; leave</h3>
            <ul className="flex flex-col gap-2 text-xs">
              {TIME_TOOLS.map((t) => <li key={t.slug}><Link href={`/tools/${t.slug}`} className={linkClass}>{t.label}</Link></li>)}
            </ul>
          </div>

          {/* More calculators (footer-only links) */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <h3 className={headingClass}>More calculators</h3>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-2 text-xs">
              {MORE_CALCULATORS.map((t) => <li key={t.path}><Link href={t.path} className={linkClass}>{t.label}</Link></li>)}
            </ul>
          </div>

          {/* Guides, legal, about */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className={headingClass}>Guides</h3>
              <ul className="flex flex-col gap-2 text-xs">
                <li><Link href="/blog/how-to-calculate-work-hours-with-lunch-break" className={linkClass}>Work hours with a lunch break</Link></li>
                <li><Link href="/blog" className={linkClass}>All guides</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className={headingClass}>Legal &amp; Info</h3>
              <ul className="flex flex-col gap-2 text-xs">
                <li><Link href={legalPath("/privacy-policy")} className={linkClass}>Privacy Policy</Link></li>
                <li><Link href={legalPath("/terms-of-service")} className={linkClass}>Terms of Service</Link></li>
                <li><Link href={legalPath("/disclaimer")} className={linkClass}>Disclaimer</Link></li>
                <li><Link href="/affiliate-disclosure" className={linkClass}>Affiliate Disclosure</Link></li>
                <li><Link href={legalPath("/contact")} className={linkClass}>Contact</Link></li>
                <li><Link href={legalPath("/about")} className={linkClass}>About</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-2 mb-8 max-w-xl">
          <h3 className={headingClass}>Utilitymania</h3>
          <p className="text-xs leading-relaxed">
            Free paycheck &amp; work-time calculators for US workers. No sign-up required.
          </p>
          <p className={`text-[11px] italic leading-relaxed ${isSaasDark ? "text-slate-500" : "text-muted-foreground/60"}`}>
            All results are estimates for informational purposes, not legal, tax, or payroll advice.
          </p>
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
