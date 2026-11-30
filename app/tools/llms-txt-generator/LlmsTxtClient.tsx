"use client";

import { useMemo, useState } from "react";
import { Sparkles, AlertTriangle, Download, Loader2, FileText } from "lucide-react";
import Link from "next/link";
import CopyButton from "@/components/tools/CopyButton";

interface GenerateResult {
  content: string;
  pageCount: number;
  skippedCount: number;
  partial: boolean;
  message: string | null;
}

export default function LlmsTxtClient() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GenerateResult | null>(null);

  const isValidUrl = useMemo(() => {
    if (!url.trim()) return false;
    const candidate = /^https?:\/\//i.test(url.trim()) ? url.trim() : `https://${url.trim()}`;
    try {
      const parsed = new URL(candidate);
      return parsed.hostname.includes(".");
    } catch {
      return false;
    }
  }, [url]);

  const handleGenerate = async () => {
    if (!isValidUrl || loading) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/generate-llms-txt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong generating the file.");
        return;
      }

      setResult(data);
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!result) return;
    const blob = new Blob([result.content], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "llms.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 space-y-10">
      {/* Static hosting: the /api/generate-llms-txt route was disabled when the
          site moved to a static Cloudflare Pages export (see
          api-routes-disabled/README.md), so generation is unavailable here.
          The guide content below still applies. */}
      <div className="border-2 border-amber-200 bg-amber-50 rounded-3xl p-6 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-sm font-semibold text-amber-800">
          The live generator is temporarily unavailable — this site is now
          statically hosted and has no server to crawl your site. The guide
          below still explains how to create and add an llms.txt file.
        </p>
      </div>
      {/* Input */}
      <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-5">
        <h2 className="text-base font-bold text-slate-800">Enter Your Website URL</h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={url}
            disabled
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
            placeholder="https://example.com"
            className="flex-1 border-2 border-slate-100 rounded-xl py-3.5 px-4 text-slate-800 font-semibold focus:outline-none focus:border-indigo-400 transition-colors"
          />
          <button
            type="button"
            onClick={handleGenerate}
            disabled
            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:cursor-not-allowed text-white font-bold px-6 py-3.5 rounded-xl transition-colors whitespace-nowrap"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {loading ? "Crawling site..." : "Generate llms.txt"}
          </button>
        </div>
        <p className="text-[11px] text-slate-400">
          We crawl your homepage and up to 20 internal pages. This usually takes 10 to 30 seconds depending on site size.
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="border-2 border-red-200 bg-red-50 rounded-3xl p-8 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <p className="text-sm font-semibold text-red-700">{error}</p>
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="space-y-5">
          <div className="border-2 border-indigo-200 bg-indigo-50 rounded-3xl p-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-600" />
              <span className="text-sm font-bold text-indigo-700">
                Found {result.pageCount} {result.pageCount === 1 ? "page" : "pages"} on your site
              </span>
            </div>
            <div className="flex gap-2">
              <CopyButton value={result.content} className="bg-white border border-indigo-200" />
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
              >
                <Download className="w-3.5 h-3.5" /> Download llms.txt
              </button>
            </div>
          </div>

          {result.partial && result.message && (
            <div className="border-2 border-amber-200 bg-amber-50 rounded-2xl p-5 flex items-start gap-3">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-amber-700">{result.message}</p>
            </div>
          )}

          <div className="bg-slate-900 border-2 border-slate-800 rounded-3xl overflow-hidden shadow-sm">
            <div className="px-6 py-3 border-b border-slate-700 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">llms.txt</span>
            </div>
            <pre className="text-slate-100 font-mono text-[13px] leading-relaxed p-6 overflow-auto max-h-[480px] whitespace-pre-wrap break-words">
              {result.content}
            </pre>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-6">
            <p className="text-sm font-bold text-slate-800 mb-1">Next step</p>
            <p className="text-sm text-slate-500 leading-relaxed">
              Place this file at <code className="font-mono text-xs bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded-md">yourwebsite.com/llms.txt</code>, accessible directly at your domain's root, not inside a subfolder.
            </p>
          </div>
        </div>
      )}

      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Related Tools</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/tools/ai-token-calculator" className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl transition-colors">
            AI Token Calculator →
          </Link>
          <Link href="/tools/context-window-estimator" className="text-sm font-semibold text-violet-600 hover:text-violet-800 bg-violet-50 hover:bg-violet-100 px-4 py-2 rounded-xl transition-colors">
            Context Window Estimator →
          </Link>
          <Link href="/tools/review-intelligence" className="text-sm font-semibold text-sky-600 hover:text-sky-800 bg-sky-50 hover:bg-sky-100 px-4 py-2 rounded-xl transition-colors">
            Review Intelligence Analyzer →
          </Link>
        </div>
      </div>
    </div>
  );
}
