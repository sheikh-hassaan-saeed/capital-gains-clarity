"use client";

import { useState, useMemo } from "react";
import { Zap, AlertTriangle, CheckCircle, Info } from "lucide-react";
import Link from "next/link";

const MODELS = [
  { id: "gpt-4o", name: "GPT-4o", provider: "OpenAI", limit: 128000 },
  { id: "gpt-4-turbo", name: "GPT-4 Turbo", provider: "OpenAI", limit: 128000 },
  { id: "claude-opus-4", name: "Claude Opus 4", provider: "Anthropic", limit: 200000 },
  { id: "claude-sonnet-4", name: "Claude Sonnet 4", provider: "Anthropic", limit: 200000 },
  { id: "gemini-1-5-pro", name: "Gemini 1.5 Pro", provider: "Google", limit: 1000000 },
  { id: "gemini-2-flash", name: "Gemini 2.0 Flash", provider: "Google", limit: 1000000 },
  { id: "deepseek-v3", name: "DeepSeek V3", provider: "DeepSeek", limit: 128000 },
  { id: "llama-3-70b", name: "Llama 3 70B", provider: "Meta", limit: 128000 },
];

const WORDS_TO_TOKENS = 1.35;

function wordsToTokens(words: number) {
  return Math.ceil(words * WORDS_TO_TOKENS);
}

function charsToTokens(chars: number) {
  return Math.ceil(chars / 4);
}

export default function ContextWindowClient() {
  const [selectedModelId, setSelectedModelId] = useState(MODELS[0].id);
  const [systemPromptWords, setSystemPromptWords] = useState(200);
  const [historyMessages, setHistoryMessages] = useState(10);
  const [wordsPerMessage, setWordsPerMessage] = useState(150);
  const [ragChunks, setRagChunks] = useState(5);
  const [wordsPerChunk, setWordsPerChunk] = useState(300);
  const [currentPromptWords, setCurrentPromptWords] = useState(500);
  const [reservedOutputTokens, setReservedOutputTokens] = useState(2000);

  const model = MODELS.find((m) => m.id === selectedModelId) || MODELS[0];

  const breakdown = useMemo(() => {
    const systemTokens = wordsToTokens(systemPromptWords);
    const historyTokens = wordsToTokens(historyMessages * wordsPerMessage);
    const ragTokens = wordsToTokens(ragChunks * wordsPerChunk);
    const promptTokens = wordsToTokens(currentPromptWords);
    const outputReserve = reservedOutputTokens;

    const totalUsed = systemTokens + historyTokens + ragTokens + promptTokens + outputReserve;
    const remaining = model.limit - totalUsed;
    const usagePct = Math.min((totalUsed / model.limit) * 100, 100);

    return {
      systemTokens,
      historyTokens,
      ragTokens,
      promptTokens,
      outputReserve,
      totalUsed,
      remaining,
      usagePct,
    };
  }, [
    selectedModelId,
    systemPromptWords,
    historyMessages,
    wordsPerMessage,
    ragChunks,
    wordsPerChunk,
    currentPromptWords,
    reservedOutputTokens,
    model.limit,
  ]);

  const status =
    breakdown.usagePct >= 95
      ? "overflow"
      : breakdown.usagePct >= 75
      ? "warning"
      : "safe";

  const statusConfig = {
    overflow: {
      color: "text-red-600",
      bg: "bg-red-50",
      border: "border-red-200",
      bar: "bg-red-500",
      icon: AlertTriangle,
      label: "Context Overflow Risk",
    },
    warning: {
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-200",
      bar: "bg-amber-400",
      icon: AlertTriangle,
      label: "Approaching Limit",
    },
    safe: {
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      bar: "bg-emerald-500",
      icon: CheckCircle,
      label: "Context OK",
    },
  }[status];

  const segments = [
    { label: "System Prompt", tokens: breakdown.systemTokens, color: "bg-violet-500" },
    { label: "Chat History", tokens: breakdown.historyTokens, color: "bg-indigo-500" },
    { label: "RAG Chunks", tokens: breakdown.ragTokens, color: "bg-sky-500" },
    { label: "Current Prompt", tokens: breakdown.promptTokens, color: "bg-teal-500" },
    { label: "Output Reserve", tokens: breakdown.outputReserve, color: "bg-slate-400" },
  ];

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 space-y-10">
      {/* Model selector */}
      <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm">
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
          Target Model
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {MODELS.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedModelId(m.id)}
              className={`p-3 rounded-2xl border-2 text-left transition-all ${
                selectedModelId === m.id
                  ? "border-violet-500 bg-violet-50"
                  : "border-slate-100 hover:border-slate-200 bg-white"
              }`}
            >
              <p className={`text-xs font-bold truncate ${selectedModelId === m.id ? "text-violet-700" : "text-slate-700"}`}>
                {m.name}
              </p>
              <p className="text-[10px] text-slate-400 mt-0.5">{(m.limit / 1000).toFixed(0)}k tokens</p>
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-800">Payload Breakdown</h2>

          {[
            {
              label: "System Prompt (words)",
              value: systemPromptWords,
              set: setSystemPromptWords,
              min: 0, max: 5000, step: 50,
              hint: `≈ ${wordsToTokens(systemPromptWords).toLocaleString()} tokens`,
            },
            {
              label: "Chat History Messages",
              value: historyMessages,
              set: setHistoryMessages,
              min: 0, max: 200, step: 1,
              hint: `${historyMessages} msgs × ${wordsPerMessage} words/msg`,
            },
            {
              label: "Words per History Message",
              value: wordsPerMessage,
              set: setWordsPerMessage,
              min: 10, max: 1000, step: 10,
              hint: `History total: ≈ ${wordsToTokens(historyMessages * wordsPerMessage).toLocaleString()} tokens`,
            },
            {
              label: "RAG Chunks",
              value: ragChunks,
              set: setRagChunks,
              min: 0, max: 100, step: 1,
              hint: `${ragChunks} chunks × ${wordsPerChunk} words`,
            },
            {
              label: "Words per RAG Chunk",
              value: wordsPerChunk,
              set: setWordsPerChunk,
              min: 50, max: 2000, step: 50,
              hint: `RAG total: ≈ ${wordsToTokens(ragChunks * wordsPerChunk).toLocaleString()} tokens`,
            },
            {
              label: "Current Prompt (words)",
              value: currentPromptWords,
              set: setCurrentPromptWords,
              min: 0, max: 10000, step: 50,
              hint: `≈ ${wordsToTokens(currentPromptWords).toLocaleString()} tokens`,
            },
            {
              label: "Reserved Output Tokens",
              value: reservedOutputTokens,
              set: setReservedOutputTokens,
              min: 0, max: 32000, step: 100,
              hint: "Space held for model response",
            },
          ].map((field) => (
            <div key={field.label}>
              <div className="flex justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-500">{field.label}</label>
                <span className="text-xs text-slate-400">{field.hint}</span>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  value={field.value}
                  onChange={(e) => field.set(Number(e.target.value))}
                  className="flex-1 accent-violet-500"
                />
                <input
                  type="number"
                  min={field.min}
                  max={field.max}
                  value={field.value}
                  onChange={(e) => field.set(Number(e.target.value))}
                  className="w-20 text-right text-sm font-mono border border-slate-200 rounded-lg px-2 py-1 focus:outline-none focus:border-violet-400"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Results */}
        <div className="space-y-6">
          {/* Status card */}
          <div className={`border-2 ${statusConfig.border} ${statusConfig.bg} rounded-3xl p-8`}>
            <div className="flex items-center gap-3 mb-6">
              <statusConfig.icon className={`w-5 h-5 ${statusConfig.color}`} />
              <span className={`text-sm font-bold ${statusConfig.color}`}>{statusConfig.label}</span>
            </div>

            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-sm font-semibold text-slate-700">
                <span>{breakdown.totalUsed.toLocaleString()} used</span>
                <span>{model.limit.toLocaleString()} limit</span>
              </div>
              <div className="h-4 bg-white rounded-full overflow-hidden border border-slate-200">
                <div
                  className={`h-full ${statusConfig.bar} transition-all duration-500 rounded-full`}
                  style={{ width: `${breakdown.usagePct}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 text-right">
                {breakdown.usagePct.toFixed(1)}% of {model.name} context used
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-4 border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tokens Used</p>
                <p className="text-2xl font-bold text-slate-800">{breakdown.totalUsed.toLocaleString()}</p>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tokens Remaining</p>
                <p className={`text-2xl font-bold ${breakdown.remaining < 0 ? "text-red-600" : "text-slate-800"}`}>
                  {breakdown.remaining < 0 ? `-${Math.abs(breakdown.remaining).toLocaleString()}` : breakdown.remaining.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Segment breakdown */}
          <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm">
            <h3 className="text-sm font-bold text-slate-700 mb-5">Token Breakdown by Segment</h3>
            <div className="space-y-3">
              {segments.map((seg) => {
                const pct = breakdown.totalUsed > 0 ? (seg.tokens / breakdown.totalUsed) * 100 : 0;
                return (
                  <div key={seg.label}>
                    <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                      <span>{seg.label}</span>
                      <span className="font-mono">{seg.tokens.toLocaleString()} tkns ({pct.toFixed(0)}%)</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${seg.color} rounded-full transition-all duration-300`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Stacked bar */}
            <div className="mt-6 h-3 rounded-full overflow-hidden flex">
              {segments.map((seg) => {
                const pct = breakdown.totalUsed > 0 ? (seg.tokens / model.limit) * 100 : 0;
                return (
                  <div
                    key={seg.label}
                    className={`${seg.color} h-full transition-all duration-300`}
                    style={{ width: `${Math.min(pct, 100)}%` }}
                    title={`${seg.label}: ${seg.tokens.toLocaleString()} tokens`}
                  />
                );
              })}
            </div>
            <p className="text-[10px] text-slate-400 mt-1.5">Proportional context usage across all segments</p>
          </div>

          {/* Info tip */}
          {status === "overflow" && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-5 flex gap-3">
              <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-red-700 mb-1">Context overflow detected</p>
                <p className="text-xs text-red-600 leading-relaxed">
                  Your payload exceeds the {model.name} limit. Reduce history messages, shrink RAG chunks, or switch to a model with a larger context window.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related tools */}
      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Related Tools</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/tools/ai-token-calculator" className="text-sm font-semibold text-violet-600 hover:text-violet-800 bg-violet-50 hover:bg-violet-100 px-4 py-2 rounded-xl transition-colors">
            AI Token & Cost Calculator →
          </Link>
          <Link href="/tools/saas-calculator" className="text-sm font-semibold text-emerald-600 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-4 py-2 rounded-xl transition-colors">
            SaaS Unit Economics →
          </Link>
          <Link href="/tools/burn-rate-simulator" className="text-sm font-semibold text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-4 py-2 rounded-xl transition-colors">
            Burn Rate & Runway →
          </Link>
        </div>
      </div>
    </div>
  );
}
