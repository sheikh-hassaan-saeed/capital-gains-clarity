import Link from "next/link";
import { AffiliateProgram } from "@/lib/content/types";
import { AFFILIATES, isAffiliateConfigured } from "@/config/affiliates";

interface AffiliateCTAProps {
  headline: string;
  body: string;
  ctaLabel: string;
  href: string;
}

/** Presentational block. All affiliate links are sponsored + nofollow and open in a new tab. */
export default function AffiliateCTA({ headline, body, ctaLabel, href }: AffiliateCTAProps) {
  return (
    <aside className="container mx-auto max-w-4xl px-4 pt-6" aria-label="Sponsored">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
        <p className="text-[11px] text-slate-400">
          Affiliate disclosure: we may earn a commission if you sign up through this link, at no cost to you.{" "}
          <Link href="/affiliate-disclosure" className="underline hover:text-slate-600">Learn more</Link>
        </p>
        <h2 className="text-lg font-bold text-slate-900">{headline}</h2>
        <p className="text-sm text-slate-600 leading-relaxed">{body}</p>
        <a
          href={href}
          rel="sponsored nofollow"
          target="_blank"
          className="inline-block rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-700 transition-colors"
        >
          {ctaLabel}
        </a>
      </div>
    </aside>
  );
}

/** Reads the program from config and renders nothing until a real link has been set. */
export function ToolAffiliateCTA({ program }: { program: AffiliateProgram }) {
  if (!isAffiliateConfigured(program)) return null;
  const c = AFFILIATES[program];
  return <AffiliateCTA headline={c.headline} body={c.body} ctaLabel={c.ctaLabel} href={c.href} />;
}
