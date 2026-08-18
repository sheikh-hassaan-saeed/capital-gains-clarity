import { websiteConversionScoreChecker } from "@/lib/content/tools/website-conversion-score-checker";
import { buildContentMetadata } from "@/lib/content/seo-service";
import ToolPageLayout from "@/components/tool-page/ToolPageLayout";
import ConversionScoreClient from "./ConversionScoreClient";

export const metadata = buildContentMetadata(websiteConversionScoreChecker);

const PILLAR_SUMMARY = [
  { name: "First Impressions & Clarity", weight: 20, detail: "Can a visitor understand your offer within 5 seconds — one clear headline, one message, one obvious next step?" },
  { name: "Call-to-Action Effectiveness", weight: 18, detail: "Is there one clear primary CTA, visible above the fold, with specific copy and strong visual contrast?" },
  { name: "Trust & Social Proof", weight: 16, detail: "Testimonials, client logos, a findable contact identity, and privacy reassurance near forms." },
  { name: "Mobile Experience", weight: 16, detail: "A layout that actually works on a phone — tap targets, above-fold CTA, no blocking pop-ups." },
  { name: "Content & Messaging Clarity", weight: 15, detail: "Benefit-led copy, objection handling, and a page that's easy to scan in seconds." },
  { name: "Conversion Funnel & Lead Capture", weight: 15, detail: "Short forms, a clear value exchange, follow-up capture, and analytics tracking." },
];

export default function WebsiteConversionScoreCheckerPage() {
  return (
    <ToolPageLayout
      tool={websiteConversionScoreChecker}
      extraContent={
        <>
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">What Is a Website Conversion Score?</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              A website conversion score is a grade, usually out of 100, for how well a page is structurally built to turn a visitor into a lead, booking, or sale. It doesn&apos;t measure traffic, rankings, or how the site looks in isolation — it measures the specific elements that decide whether someone acts: how quickly they understand the offer, how clear the next step is, whether they trust the business enough to hand over an email or a card number, and whether the page works properly on the phone in their hand.
            </p>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              It&apos;s a different thing from a <strong>conversion rate</strong>. A conversion score grades how the page is built; a conversion rate reports what visitors actually did. A page can score well on this checklist and still post a low rate if the traffic driving to it doesn&apos;t match the offer — see the formula for both below.
            </p>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl font-bold text-slate-900">The 6 Conversion Score Pillars</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Each pillar below carries a different weight toward your final score, based on how much impact it typically has on whether a visitor converts.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {PILLAR_SUMMARY.map((p) => (
                <div key={p.name} className="bg-white border border-slate-100 rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="font-bold text-slate-800 text-sm">{p.name}</p>
                    <span className="text-[10px] font-bold text-violet-600 bg-violet-50 px-2 py-0.5 rounded-full shrink-0 ml-2">{p.weight}%</span>
                  </div>
                  <p className="text-slate-500 text-xs leading-relaxed">{p.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Website Conversion Score Tiers</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Once you have a score, it falls into one of three ranges:
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
                <p className="font-bold text-red-700 text-sm mb-1">Below 50 — Critical Leakage</p>
                <p className="text-red-600/80 text-xs leading-relaxed">Major clarity, trust, or CTA issues are likely stopping visitors from acting at all.</p>
              </div>
              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5">
                <p className="font-bold text-amber-700 text-sm mb-1">50 to 80 — Moderate Performance</p>
                <p className="text-amber-600/80 text-xs leading-relaxed">The foundation is solid, but the page is leaving conversions on the table.</p>
              </div>
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5">
                <p className="font-bold text-emerald-700 text-sm mb-1">Above 80 — Highly Optimized</p>
                <p className="text-emerald-600/80 text-xs leading-relaxed">The page is in good shape and ready to handle more traffic profitably.</p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Website Conversion Rate Benchmarks</h2>
            <p className="text-slate-600 leading-relaxed text-[15px]">
              Conversion rate — the actual percentage of visitors who convert — varies widely by industry and traffic source, so treat these as general reference points rather than a strict target:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-slate-50">
                    <th className="p-3">Category</th>
                    <th className="p-3">Typical Range</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">E-commerce</td>
                    <td className="p-3 font-mono">≈ 1.8% – 3.7%</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">B2B lead generation</td>
                    <td className="p-3 font-mono">≈ 2.2% – 4.3%</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">General site average</td>
                    <td className="p-3 font-mono">≈ 2.3% – 5.3%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed">
              Figures are broad industry reference ranges, not guarantees — a well-targeted campaign or branded traffic can convert well above these numbers, while cold or mismatched traffic often converts below them.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">How to Improve a Low Conversion Score</h2>
            <ul className="space-y-3">
              <li className="bg-white border border-slate-100 rounded-2xl p-4">
                <p className="text-sm text-slate-600 leading-relaxed"><strong className="text-slate-800">Fix clarity before anything else.</strong> It carries the most weight for a reason — if visitors don&apos;t understand the offer in five seconds, nothing else on the page gets a chance to work.</p>
              </li>
              <li className="bg-white border border-slate-100 rounded-2xl p-4">
                <p className="text-sm text-slate-600 leading-relaxed"><strong className="text-slate-800">Give every page one job.</strong> A page trying to sell, collect emails, and book calls all at once usually does all three worse than a page built around a single primary action.</p>
              </li>
              <li className="bg-white border border-slate-100 rounded-2xl p-4">
                <p className="text-sm text-slate-600 leading-relaxed"><strong className="text-slate-800">Test on a real phone.</strong> Most traffic is mobile — a layout that only works on desktop is quietly losing the majority of visitors before they even reach your offer.</p>
              </li>
              <li className="bg-white border border-slate-100 rounded-2xl p-4">
                <p className="text-sm text-slate-600 leading-relaxed"><strong className="text-slate-800">Re-run the checklist after every change.</strong> A conversion score is a snapshot. Treat it as something you check after every redesign or new campaign page, not a one-time badge.</p>
              </li>
            </ul>
          </section>
        </>
      }
    >
      <ConversionScoreClient />
    </ToolPageLayout>
  );
}
