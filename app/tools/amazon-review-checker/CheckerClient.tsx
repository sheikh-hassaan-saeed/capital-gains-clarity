"use client";

import { useState, useMemo } from "react";
import {
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Clock,
  MessageSquare,
  BarChart3,
  Info,
} from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

// ─── Language analysis ─────────────────────────────────────────────────────────

const INCENTIVE_SIGNALS = [
  { phrase: "received for free", weight: 40, label: "Free product disclosure" },
  { phrase: "received at a discount", weight: 35, label: "Discounted product" },
  { phrase: "honest opinion", weight: 20, label: "Forced sincerity phrasing" },
  { phrase: "unbiased review", weight: 20, label: "Over-stated neutrality" },
  { phrase: "highly recommend", weight: 10, label: "Generic endorsement" },
  { phrase: "best product ever", weight: 15, label: "Hyperbolic claim" },
  { phrase: "5 stars", weight: 12, label: "Self-rating in body" },
  { phrase: "as expected", weight: 8, label: "Template phrasing" },
];

function analyzeText(text: string) {
  const lower = text.toLowerCase();
  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const exclamationCount = (text.match(/!/g) || []).length;
  const excitementRatio = wordCount > 0 ? exclamationCount / wordCount : 0;

  let riskScore = 0;
  const detectedSignals: string[] = [];

  INCENTIVE_SIGNALS.forEach((s) => {
    if (lower.includes(s.phrase)) {
      riskScore += s.weight;
      detectedSignals.push(s.label);
    }
  });

  if (excitementRatio > 0.05) riskScore += 20;
  if (wordCount > 0 && wordCount < 15) riskScore += 15; // suspiciously short

  const authenticity = Math.max(0, 100 - riskScore);

  let grade: "A" | "B" | "C" | "D" | "F" = "A";
  if (riskScore > 80) grade = "F";
  else if (riskScore > 60) grade = "D";
  else if (riskScore > 40) grade = "C";
  else if (riskScore > 20) grade = "B";

  const gradeColors: Record<string, string> = {
    A: "#10b981", B: "#0ea5e9", C: "#eab308", D: "#f97316", F: "#ef4444"
  };

  return { riskScore, authenticity, grade, color: gradeColors[grade], detectedSignals, wordCount };
}

// ─── Rating distribution analysis ─────────────────────────────────────────────

function analyzeDistribution(counts: number[]) {
  const total = counts.reduce((a, b) => a + b, 0);
  if (total === 0) return null;

  const pct = counts.map((c) => (c / total) * 100);
  const fiveStar = pct[4]; // index 4 = 5★
  const oneStar = pct[0];

  // Suspicion signals
  let distRisk = 0;
  const flags: string[] = [];

  if (fiveStar > 75) { distRisk += 30; flags.push("5★ share > 75% — unusually top-heavy"); }
  if (fiveStar > 90) { distRisk += 20; flags.push("5★ share > 90% — statistically improbable for real products"); }
  if (oneStar < 1 && total > 50) { distRisk += 15; flags.push("Near-zero 1★ for large review count"); }
  if (pct[1] < 0.5 && pct[2] < 0.5 && total > 20) { distRisk += 10; flags.push("1★ + 2★ combined < 1% — J-shaped anomaly"); }

  const weightedAvg = counts.reduce((sum, c, i) => sum + c * (i + 1), 0) / total;
  const adjustedAvg = Math.max(1, weightedAvg * (1 - distRisk / 200));

  return { pct, total, weightedAvg, adjustedAvg, distRisk, flags };
}

// ─── Velocity analysis ──────────────────────────────────────────────────────────

type VelocityEntry = { label: string; count: number };

function analyzeVelocity(entries: VelocityEntry[]) {
  if (entries.length < 2) return null;
  const counts = entries.map((e) => e.count);
  const avg = counts.reduce((a, b) => a + b, 0) / counts.length;
  const max = Math.max(...counts);
  const spike = avg > 0 ? max / avg : 0;

  let velocityRisk = 0;
  if (spike > 5) { velocityRisk = 70; }
  else if (spike > 3) { velocityRisk = 40; }
  else if (spike > 2) { velocityRisk = 20; }

  const spikeIdx = counts.indexOf(max);
  return { avg, max, spike, velocityRisk, spikeIdx };
}

// ─── Component ─────────────────────────────────────────────────────────────────

type Tab = "text" | "distribution" | "velocity";

const DEFAULT_VELOCITY: VelocityEntry[] = Array.from({ length: 7 }, (_, i) => ({
  label: `Day ${i + 1}`,
  count: 0,
}));

export default function ReviewIntelligenceClient() {
  const [tab, setTab] = useState<Tab>("text");

  // Text tab
  const [reviewText, setReviewText] = useState("");
  const [textResult, setTextResult] = useState<ReturnType<typeof analyzeText> | null>(null);

  // Distribution tab
  const [starCounts, setStarCounts] = useState([5, 8, 15, 40, 120]); // 1★ to 5★
  const distResult = useMemo(() => analyzeDistribution(starCounts), [starCounts]);

  // Velocity tab
  const [velocityEntries, setVelocityEntries] = useState<VelocityEntry[]>(DEFAULT_VELOCITY);
  const velocityResult = useMemo(() => analyzeVelocity(velocityEntries), [velocityEntries]);

  const handleTextAnalyze = () => {
    if (!reviewText.trim()) return;
    setTextResult(analyzeText(reviewText));
  };

  const updateVelocityEntry = (idx: number, count: number) => {
    setVelocityEntries((prev) => prev.map((e, i) => (i === idx ? { ...e, count } : e)));
  };

  const tabClass = (t: Tab) =>
    `px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-colors ${
      tab === t
        ? "bg-sky-600 text-white"
        : "text-slate-500 hover:text-slate-700 hover:bg-slate-100"
    }`;

  return (
    <div className="container mx-auto max-w-4xl px-4 space-y-8">
      {/* Tab bar */}
      <div className="flex gap-2 bg-slate-100 p-1.5 rounded-2xl w-fit mx-auto">
        <button onClick={() => setTab("text")} className={tabClass("text")}>Text Analysis</button>
        <button onClick={() => setTab("distribution")} className={tabClass("distribution")}>Rating Distribution</button>
        <button onClick={() => setTab("velocity")} className={tabClass("velocity")}>Velocity Pattern</button>
      </div>

      {/* ── TEXT TAB ── */}
      {tab === "text" && (
        <div className="space-y-6">
          <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
              Paste review text for authenticity analysis
            </label>
            <textarea
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Paste one or more review samples here. The analyzer detects incentivized phrasing, forced sincerity signals, and statistical language anomalies."
              className="w-full min-h-[200px] bg-slate-50 border-2 border-slate-100 rounded-2xl p-5 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-sky-400 transition-colors resize-none text-sm"
            />
            <button
              onClick={handleTextAnalyze}
              disabled={!reviewText.trim()}
              className="mt-4 w-full h-14 bg-sky-600 hover:bg-sky-700 disabled:opacity-40 text-white font-bold rounded-2xl transition-colors flex items-center justify-center gap-2 uppercase tracking-widest text-sm"
            >
              <ShieldCheck className="w-5 h-5" />
              Analyze Review Text
            </button>
          </div>

          {textResult && (
            <div className="grid md:grid-cols-3 gap-5">
              {/* Grade */}
              <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-sm">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Authenticity Grade</p>
                <div className="text-7xl font-bold mb-3" style={{ color: textResult.color }}>
                  {textResult.grade}
                </div>
                <p className={`text-xs font-bold px-3 py-1 rounded-full`} style={{ color: textResult.color, background: textResult.color + "18" }}>
                  {textResult.grade === "A" ? "Likely Genuine" : textResult.grade === "B" ? "Minor Signals" : textResult.grade === "C" ? "Questionable" : textResult.grade === "D" ? "Likely Incentivized" : "High Risk"}
                </p>
              </div>

              {/* Metrics */}
              <div className="md:col-span-2 bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2">
                    <span>Language Authenticity Score</span>
                    <span>{textResult.authenticity}%</span>
                  </div>
                  <Progress value={textResult.authenticity} className="h-3 bg-slate-100" indicatorClassName="bg-sky-500 transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Risk Score</p>
                    <p className="text-2xl font-bold text-slate-800">{textResult.riskScore}<span className="text-sm text-slate-400 ml-1">pts</span></p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Word Count</p>
                    <p className="text-2xl font-bold text-slate-800">{textResult.wordCount}</p>
                  </div>
                </div>
                {textResult.detectedSignals.length > 0 && (
                  <div className="bg-red-50 border border-red-100 rounded-2xl p-4">
                    <p className="text-xs font-bold text-red-600 mb-2 flex items-center gap-1.5"><AlertTriangle className="w-4 h-4" /> Detected Signals</p>
                    <div className="flex flex-wrap gap-2">
                      {textResult.detectedSignals.map((s) => (
                        <span key={s} className="text-[11px] bg-red-100 text-red-700 px-2.5 py-1 rounded-lg font-semibold">{s}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── DISTRIBUTION TAB ── */}
      {tab === "distribution" && (
        <div className="space-y-6">
          <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Enter review counts per star rating</p>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((star, idx) => (
                <div key={star} className="flex items-center gap-4">
                  <span className="text-sm font-bold text-slate-600 w-12 shrink-0">{star}★</span>
                  <input
                    type="range"
                    min={0}
                    max={500}
                    value={starCounts[idx]}
                    onChange={(e) => {
                      const next = [...starCounts];
                      next[idx] = Number(e.target.value);
                      setStarCounts(next);
                    }}
                    className="flex-1 accent-sky-500"
                  />
                  <input
                    type="number"
                    min={0}
                    value={starCounts[idx]}
                    onChange={(e) => {
                      const next = [...starCounts];
                      next[idx] = Number(e.target.value);
                      setStarCounts(next);
                    }}
                    className="w-20 border-2 border-slate-100 rounded-xl px-3 py-1.5 text-sm font-mono text-right focus:outline-none focus:border-sky-400"
                  />
                </div>
              ))}
            </div>
          </div>

          {distResult && (
            <div className="grid md:grid-cols-2 gap-5">
              <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5">Distribution Breakdown</h3>
                <div className="space-y-3">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const idx = star - 1;
                    const pct = distResult.pct[idx];
                    return (
                      <div key={star}>
                        <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                          <span>{star}★</span>
                          <span>{pct.toFixed(1)}% ({starCounts[idx]})</span>
                        </div>
                        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${star >= 4 ? "bg-sky-500" : star === 3 ? "bg-amber-400" : "bg-red-400"}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Avg Rating</p>
                    <p className="text-2xl font-bold text-slate-800">{distResult.weightedAvg.toFixed(2)}★</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Adjusted Avg</p>
                    <p className={`text-2xl font-bold ${distResult.distRisk > 30 ? "text-red-600" : "text-emerald-600"}`}>{distResult.adjustedAvg.toFixed(2)}★</p>
                  </div>
                </div>
              </div>

              <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Distribution Risk</h3>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${distResult.distRisk >= 40 ? "bg-red-100 text-red-600" : distResult.distRisk >= 20 ? "bg-amber-100 text-amber-600" : "bg-emerald-100 text-emerald-600"}`}>
                    {distResult.distRisk >= 40 ? "High Risk" : distResult.distRisk >= 20 ? "Moderate" : "Normal"}
                  </span>
                </div>
                <Progress value={Math.min(distResult.distRisk, 100)} className="h-3 bg-slate-100" indicatorClassName={`${distResult.distRisk >= 40 ? "bg-red-500" : distResult.distRisk >= 20 ? "bg-amber-400" : "bg-emerald-500"} transition-all`} />
                <p className="text-sm font-mono text-slate-600">Risk score: {distResult.distRisk}</p>
                {distResult.flags.length > 0 ? (
                  <div className="space-y-2 pt-2">
                    {distResult.flags.map((f) => (
                      <div key={f} className="flex gap-2 items-start bg-red-50 border border-red-100 rounded-xl p-3">
                        <AlertTriangle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                        <p className="text-xs text-red-700">{f}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex gap-2 items-center bg-emerald-50 border border-emerald-100 rounded-xl p-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <p className="text-xs text-emerald-700">Distribution looks natural. No statistical anomalies detected.</p>
                  </div>
                )}
                <p className="text-[11px] text-slate-400 leading-relaxed pt-2">Total reviews analyzed: {distResult.total.toLocaleString()}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── VELOCITY TAB ── */}
      {tab === "velocity" && (
        <div className="space-y-6">
          <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Enter daily (or weekly) review counts</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {velocityEntries.map((entry, idx) => (
                <div key={idx}>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{entry.label}</label>
                  <input
                    type="number"
                    min={0}
                    value={entry.count}
                    onChange={(e) => updateVelocityEntry(idx, Number(e.target.value))}
                    className="w-full border-2 border-slate-100 rounded-xl px-3 py-2 text-sm font-mono focus:outline-none focus:border-sky-400"
                  />
                </div>
              ))}
              {/* Add period button */}
              {velocityEntries.length < 14 && (
                <div className="flex items-end">
                  <button
                    onClick={() => setVelocityEntries((p) => [...p, { label: `Day ${p.length + 1}`, count: 0 }])}
                    className="w-full border-2 border-dashed border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-400 hover:border-sky-300 hover:text-sky-500 transition-colors"
                  >
                    + Add Day
                  </button>
                </div>
              )}
            </div>
          </div>

          {velocityResult && (
            <div className="grid md:grid-cols-2 gap-5">
              <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Velocity Chart
                </h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={velocityEntries}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="label" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: 12 }} />
                      <Bar dataKey="count" radius={[6, 6, 0, 0]} barSize={30}>
                        {velocityEntries.map((_, i) => (
                          <Cell key={i} fill={i === velocityResult.spikeIdx && velocityResult.velocityRisk > 0 ? "#ef4444" : "#0ea5e9"} fillOpacity={0.85} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-5">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Velocity Analysis</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Daily Average</p>
                    <p className="text-2xl font-bold text-slate-800">{velocityResult.avg.toFixed(1)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Peak Day</p>
                    <p className="text-2xl font-bold text-slate-800">{velocityResult.max}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Spike Ratio</p>
                    <p className={`text-2xl font-bold ${velocityResult.velocityRisk >= 40 ? "text-red-600" : "text-slate-800"}`}>{velocityResult.spike.toFixed(1)}×</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Velocity Risk</p>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${velocityResult.velocityRisk >= 40 ? "bg-red-100 text-red-600" : velocityResult.velocityRisk >= 20 ? "bg-amber-100 text-amber-600" : "bg-emerald-100 text-emerald-600"}`}>
                      {velocityResult.velocityRisk >= 40 ? "High" : velocityResult.velocityRisk >= 20 ? "Moderate" : "Normal"}
                    </span>
                  </div>
                </div>
                {velocityResult.velocityRisk >= 40 && (
                  <div className="bg-red-50 border border-red-100 rounded-2xl p-4 flex gap-3">
                    <AlertTriangle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-red-700 leading-relaxed">
                      Spike ratio of {velocityResult.spike.toFixed(1)}× detected. A healthy review stream rarely exceeds 3× average velocity. Sudden surges often indicate coordinated review campaigns.
                    </p>
                  </div>
                )}
                {velocityResult.velocityRisk === 0 && (
                  <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-emerald-700 leading-relaxed">Review velocity looks organic. No anomalous spikes detected.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Related tools */}
      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Related Tools</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/tools/saas-calculator" className="text-sm font-semibold text-emerald-600 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-4 py-2 rounded-xl transition-colors">SaaS Unit Economics →</Link>
          <Link href="/tools/mrr-arr-calculator" className="text-sm font-semibold text-sky-600 hover:text-sky-800 bg-sky-50 hover:bg-sky-100 px-4 py-2 rounded-xl transition-colors">MRR / ARR Calculator →</Link>
          <Link href="/tools/burn-rate-simulator" className="text-sm font-semibold text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-4 py-2 rounded-xl transition-colors">Burn Rate & Runway →</Link>
        </div>
      </div>
    </div>
  );
}
