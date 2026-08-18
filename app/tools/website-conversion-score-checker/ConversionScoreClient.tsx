"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Circle, Wrench, Loader2, Search, AlertTriangle, ShieldCheck, ShieldX } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";

/** Maps an automated technical signal to the checklist item it's confident enough to pre-fill. */
const AUTO_DETECTABLE_ITEM_IDS = ["tracking", "contact", "testimonials", "objections", "short-form"] as const;

interface AnalyzeResponse {
  url: string;
  https: boolean;
  responseTimeMs: number;
  title: string;
  hasTitle: boolean;
  hasMetaDescription: boolean;
  hasViewport: boolean;
  formFieldCount: number | null;
  signals: { tracking: boolean; contact: boolean; testimonials: boolean; faq: boolean };
}

interface ChecklistItem {
  id: string;
  label: string;
  fix: string;
}

interface Pillar {
  id: string;
  name: string;
  weight: number;
  items: ChecklistItem[];
}

const PILLARS: Pillar[] = [
  {
    id: "clarity",
    name: "First Impressions & Clarity",
    weight: 20,
    items: [
      { id: "headline", label: "A visitor can understand what you offer within 5 seconds", fix: "Rewrite your headline to state exactly what you do and who it's for — lead with the outcome, not a clever tagline." },
      { id: "one-message", label: "The page has one clear, focused message, not several competing offers", fix: "Cut competing offers from the hero section. One page, one primary message." },
      { id: "subheadline", label: "A subheadline explains the value in plain, specific language", fix: "Add a one-sentence subheadline under your main headline that spells out the benefit." },
      { id: "next-step", label: "It's obvious what to do next as soon as the page loads", fix: "Make your primary next step — book a call, buy, sign up — visible without scrolling." },
    ],
  },
  {
    id: "cta",
    name: "Call-to-Action Effectiveness",
    weight: 18,
    items: [
      { id: "one-cta", label: "There's one clear primary call-to-action, not several competing buttons", fix: "Pick a single primary action per page and demote every other link to a secondary style." },
      { id: "above-fold", label: "The primary CTA is visible without scrolling, on both desktop and mobile", fix: "Move your main CTA button above the fold on both desktop and mobile." },
      { id: "action-copy", label: "The CTA button uses specific, action-oriented text, not just \"Submit\"", fix: "Replace generic button text with a specific action, e.g. \"Get My Free Score\" instead of \"Submit\"." },
      { id: "contrast", label: "The CTA button visually stands out with color and contrast", fix: "Give your CTA a color that contrasts with the rest of the page — it should be the first thing the eye finds." },
    ],
  },
  {
    id: "trust",
    name: "Trust & Social Proof",
    weight: 16,
    items: [
      { id: "testimonials", label: "The page shows testimonials, reviews, or case studies", fix: "Add at least one specific, named testimonial or case study near your CTA." },
      { id: "logos", label: "Client logos, certifications, or security badges are visible", fix: "Add recognizable client logos or trust badges — even 3–4 make a measurable difference." },
      { id: "contact", label: "Contact information or a real business identity is easy to find", fix: "Make your contact details, address, or team page easy to find from any page." },
      { id: "security", label: "Security or privacy reassurance is visible near forms and checkout", fix: "Add a short privacy line next to any form, e.g. \"We never share your email.\"" },
    ],
  },
  {
    id: "mobile",
    name: "Mobile Experience",
    weight: 16,
    items: [
      { id: "mobile-layout", label: "The site looks and functions well on a phone screen", fix: "Test your page at 375px width and fix any overlapping text, images, or buttons." },
      { id: "tap-targets", label: "Buttons and links are easy to tap and not crowded together", fix: "Increase spacing and size on tappable elements so mobile visitors don't mis-tap." },
      { id: "mobile-cta", label: "The primary CTA appears above the fold on mobile too", fix: "Check your CTA position specifically on mobile — it often gets pushed below the fold." },
      { id: "no-popup-block", label: "No intrusive pop-up blocks the page on load, especially on mobile", fix: "Delay or remove pop-ups that cover the page before a visitor has seen your offer." },
    ],
  },
  {
    id: "content",
    name: "Content & Messaging Clarity",
    weight: 15,
    items: [
      { id: "benefits", label: "Copy focuses on customer benefits, not just features", fix: "Rewrite feature bullets as outcomes — \"Save 5 hours a week\" instead of \"Automated scheduling.\"" },
      { id: "objections", label: "Common objections or hesitations are addressed on the page", fix: "Add an FAQ or short section answering the top 2–3 questions visitors ask before buying." },
      { id: "scannable", label: "The page is easy to scan — headings, short paragraphs, bullet points", fix: "Break long paragraphs into headings and bullet points so visitors can scan in seconds." },
    ],
  },
  {
    id: "funnel",
    name: "Conversion Funnel & Lead Capture",
    weight: 15,
    items: [
      { id: "short-form", label: "Forms only ask for the minimum information needed", fix: "Remove every form field that isn't essential — each extra field lowers completion rate." },
      { id: "value-exchange", label: "It's clear what happens immediately after someone submits a form", fix: "Tell visitors exactly what happens next after they submit — email, call, instant access." },
      { id: "followup", label: "There's a way to capture or follow up with visitors who don't convert", fix: "Add an email capture or retargeting pixel to reach visitors who leave without converting." },
      { id: "tracking", label: "Conversions and traffic are tracked with analytics", fix: "Install basic analytics and conversion tracking — you can't improve what you don't measure." },
    ],
  },
];

const TOTAL_ITEMS = PILLARS.reduce((sum, p) => sum + p.items.length, 0);

function tierFor(score: number): { label: string; color: string; bg: string; border: string } {
  if (score < 50) return { label: "Critical Leakage", color: "text-red-600", bg: "bg-red-50", border: "border-red-200" };
  if (score <= 80) return { label: "Moderate Performance", color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200" };
  return { label: "Highly Optimized", color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200" };
}

export default function ConversionScoreClient() {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [siteLabel, setSiteLabel] = useState("");
  const [urlInput, setUrlInput] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzeError, setAnalyzeError] = useState<string | null>(null);
  const [technicalSignals, setTechnicalSignals] = useState<AnalyzeResponse | null>(null);
  const [autoDetected, setAutoDetected] = useState<Set<string>>(new Set());

  function toggle(id: string) {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function handleAnalyze() {
    if (!urlInput.trim() || analyzing) return;
    setAnalyzing(true);
    setAnalyzeError(null);
    try {
      const res = await fetch("/api/analyze-conversion-site", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: urlInput.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAnalyzeError(data.error || "Something went wrong analyzing that URL.");
        return;
      }
      const result = data as AnalyzeResponse;
      setTechnicalSignals(result);
      try {
        setSiteLabel(new URL(result.url).hostname);
      } catch {
        setSiteLabel(urlInput.trim());
      }
      setChecked((prev) => {
        const next = new Set(prev);
        const apply = (id: string, pass: boolean) => (pass ? next.add(id) : next.delete(id));
        apply("tracking", result.signals.tracking);
        apply("contact", result.signals.contact);
        apply("testimonials", result.signals.testimonials);
        apply("objections", result.signals.faq);
        if (result.formFieldCount !== null) apply("short-form", result.formFieldCount <= 6);
        return next;
      });
      setAutoDetected(new Set(result.formFieldCount !== null ? AUTO_DETECTABLE_ITEM_IDS : AUTO_DETECTABLE_ITEM_IDS.filter((id) => id !== "short-form")));
    } catch {
      setAnalyzeError("Could not reach the analysis service. Check your connection and try again.");
    } finally {
      setAnalyzing(false);
    }
  }

  const pillarResults = useMemo(() => {
    return PILLARS.map((pillar) => {
      const checkedCount = pillar.items.filter((item) => checked.has(item.id)).length;
      const pillarScore = (checkedCount / pillar.items.length) * pillar.weight;
      return { pillar, checkedCount, pillarScore };
    });
  }, [checked]);

  const totalScore = useMemo(() => Math.round(pillarResults.reduce((sum, r) => sum + r.pillarScore, 0)), [pillarResults]);
  const totalChecked = checked.size;
  const tier = tierFor(totalScore);

  const prioritizedFixes = useMemo(() => {
    return [...PILLARS]
      .sort((a, b) => b.weight - a.weight)
      .flatMap((pillar) => pillar.items.filter((item) => !checked.has(item.id)).map((item) => ({ pillar, item })));
  }, [checked]);

  const copyText = `Website Conversion Score${siteLabel ? ` for ${siteLabel}` : ""}: ${totalScore}/100 (${tier.label})`;

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10 space-y-8">
      {/* Live score summary */}
      <div className={`border-2 ${tier.border} ${tier.bg} rounded-3xl p-6 md:p-8`}>
        <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
          <div className="flex items-center gap-5">
            <div className="text-5xl font-bold text-slate-900 font-mono shrink-0">{totalScore}<span className="text-lg text-slate-400">/100</span></div>
            <div>
              <p className={`text-sm font-bold ${tier.color}`}>{tier.label}</p>
              <p className="text-xs text-slate-500">{totalChecked} of {TOTAL_ITEMS} checks passed</p>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="url-input" className="block text-xs font-semibold text-slate-500">
                Website URL (optional — pre-fills a few checks below)
              </label>
              <CopyButton value={copyText} className="!bg-white shrink-0" />
            </div>
            <div className="flex gap-2">
              <input
                id="url-input"
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
                placeholder="example.com"
                className="w-full border-2 border-white bg-white/70 rounded-xl py-2.5 px-4 text-slate-800 text-sm font-semibold focus:outline-none focus:border-violet-400 transition-colors"
              />
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={analyzing || !urlInput.trim()}
                className="shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-500 text-white text-sm font-bold hover:bg-violet-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {analyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                {analyzing ? "Scanning..." : "Analyze"}
              </button>
            </div>
            {analyzeError ? (
              <p className="text-[11px] text-red-600 mt-1.5 flex items-center gap-1"><AlertTriangle className="w-3 h-3 shrink-0" /> {analyzeError}</p>
            ) : (
              <p className="text-[11px] text-slate-400 mt-1.5">Fetches your page to auto-check a few technical items below — nothing is stored. Everything else here is self-assessed and never sent anywhere.</p>
            )}
          </div>
        </div>
      </div>

      {/* Technical signals from the automated scan */}
      {technicalSignals && (
        <div className="bg-white border border-slate-100 rounded-2xl p-5">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Automated Technical Signals</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: "HTTPS", pass: technicalSignals.https },
              { label: "Title tag", pass: technicalSignals.hasTitle },
              { label: "Meta description", pass: technicalSignals.hasMetaDescription },
              { label: "Mobile viewport tag", pass: technicalSignals.hasViewport },
              { label: `Responded in ${technicalSignals.responseTimeMs}ms`, pass: technicalSignals.responseTimeMs < 3000 },
            ].map((s) => (
              <span
                key={s.label}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${s.pass ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}
              >
                {s.pass ? <ShieldCheck className="w-3.5 h-3.5" /> : <ShieldX className="w-3.5 h-3.5" />}
                {s.label}
              </span>
            ))}
          </div>
          <p className="text-[11px] text-slate-400 mt-3">These are raw technical signals, not scored directly — they can't tell you if your design or messaging is any good, only whether the page has the basics in place.</p>
        </div>
      )}

      {/* Pillar breakdown bars */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {pillarResults.map(({ pillar, checkedCount, pillarScore }) => (
          <div key={pillar.id} className="bg-white border border-slate-100 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-xs font-bold text-slate-700">{pillar.name}</p>
              <p className="text-xs font-mono text-slate-400">{pillarScore.toFixed(1)}/{pillar.weight}</p>
            </div>
            <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full rounded-full bg-violet-400 transition-all" style={{ width: `${(checkedCount / pillar.items.length) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* Checklist */}
      <div className="space-y-5">
        {PILLARS.map((pillar) => (
          <div key={pillar.id} className="bg-white border-2 border-slate-100 rounded-3xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-800">{pillar.name}</h2>
              <span className="text-[10px] font-bold text-violet-600 bg-violet-50 px-2.5 py-1 rounded-full uppercase tracking-widest">{pillar.weight}% weight</span>
            </div>
            <div className="space-y-2">
              {pillar.items.map((item) => {
                const isChecked = checked.has(item.id);
                const wasAutoDetected = autoDetected.has(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggle(item.id)}
                    aria-pressed={isChecked}
                    className={`w-full flex items-start gap-3 text-left p-3.5 rounded-xl border-2 transition-colors ${
                      isChecked ? "border-violet-200 bg-violet-50" : "border-slate-100 hover:border-slate-200"
                    }`}
                  >
                    {isChecked ? (
                      <CheckCircle2 className="w-5 h-5 text-violet-600 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                    )}
                    <span className="flex-1">
                      <span className={`text-sm ${isChecked ? "text-slate-800 font-semibold" : "text-slate-600"}`}>{item.label}</span>
                      {wasAutoDetected && (
                        <span className="ml-2 inline-block text-[9px] font-bold text-sky-600 bg-sky-50 px-1.5 py-0.5 rounded-full uppercase tracking-wide align-middle">
                          Auto-detected
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Prioritized fixes */}
      {prioritizedFixes.length > 0 && (
        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 md:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <Wrench className="w-4 h-4 text-violet-600" />
            <h2 className="text-base font-bold text-slate-800">Prioritized Fixes ({prioritizedFixes.length})</h2>
          </div>
          <p className="text-xs text-slate-500">Ordered by which pillar carries the most weight toward your score.</p>
          <div className="space-y-2.5">
            {prioritizedFixes.map(({ pillar, item }) => (
              <div key={item.id} className="bg-white border border-slate-100 rounded-2xl p-4">
                <p className="text-[10px] font-bold text-violet-600 uppercase tracking-widest mb-1">{pillar.name}</p>
                <p className="text-sm text-slate-700 leading-relaxed">{item.fix}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {prioritizedFixes.length === 0 && totalChecked > 0 && (
        <div className="border-2 border-emerald-200 bg-emerald-50 rounded-3xl p-6 text-center">
          <p className="text-sm font-bold text-emerald-700">Every check passed — no fixes to prioritize right now.</p>
        </div>
      )}
    </div>
  );
}
