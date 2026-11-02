import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { constructMetadata, BASE_URL } from "@/lib/seo";
import { TOOLS_FULL } from "@/lib/content/tools";
import { NICHE_TOOLS, NICHE_SLUGS } from "@/lib/content/niche";
import { isRedirectedPath } from "@/lib/indexing";
import Breadcrumbs from "@/components/tool-page/Breadcrumbs";

export const metadata = constructMetadata({
  title: "Free Paycheck & Work-Time Calculators",
  description: "Free US paycheck and work-time calculators: overtime, take-home pay, timesheets, PTO, and work hours, built on current FLSA rules. No sign-up.",
  path: "/tools",
});

const bySlug = new Map(TOOLS_FULL.map((t) => [t.slug, t]));

const featured = NICHE_TOOLS.filter((n) => bySlug.has(n.slug));
const more = TOOLS_FULL.filter((t) => !NICHE_SLUGS.includes(t.slug) && !isRedirectedPath(t.path))
  .sort((a, b) => `${a.hero.titleMain} ${a.hero.titleHighlight}`.localeCompare(`${b.hero.titleMain} ${b.hero.titleHighlight}`));

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Free Paycheck & Work-Time Calculators",
    url: `${BASE_URL}/tools`,
    description: "Free US paycheck and work-time calculators built on current FLSA rules.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: featured.map((n, i) => ({ "@type": "ListItem", position: i + 1, name: n.label, url: `${BASE_URL}/tools/${n.slug}` })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Calculators", item: `${BASE_URL}/tools` },
    ],
  },
];

export default function ToolsHubPage() {
  return (
    <>
      {jsonLd.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <main className="bg-[#f8fafc] min-h-screen">
        <div className="container mx-auto max-w-5xl px-4 pt-6">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Calculators" }]} />
        </div>

        <section className="container mx-auto max-w-5xl px-4 pt-10 pb-8 text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">Free Paycheck &amp; Work-Time Calculators</h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Calculators for the money questions of American work life: overtime pay, take-home pay, timesheets, PTO, and work hours. Built on current FLSA rules, free, and nothing leaves your browser.
          </p>
        </section>

        <section className="container mx-auto max-w-5xl px-4 pb-12 space-y-5">
          <h2 className="text-xl font-bold text-slate-900">Paycheck &amp; work-time calculators</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featured.map((n) => (
              <Link
                key={n.slug}
                href={`/tools/${n.slug}`}
                className="group flex flex-col gap-2 rounded-2xl border border-slate-100 bg-white p-5 transition-colors hover:border-slate-300"
              >
                <h3 className="font-bold text-slate-900 text-sm group-hover:text-slate-700">{n.label}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{n.benefit}</p>
                <span className="mt-auto flex items-center gap-1 pt-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Open calculator <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="container mx-auto max-w-5xl px-4 pb-20 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">More calculators</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
            {more.map((t) => (
              <li key={t.slug}>
                <Link href={t.path} className="text-sm text-slate-500 hover:text-slate-900 hover:underline">
                  {t.hero.titleMain} {t.hero.titleHighlight}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
