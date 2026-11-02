"use client";

import { ReactNode } from "react";
import CopyButton from "./CopyButton";

/**
 * Small building blocks shared by the paycheck & work-time calculators. Tailwind
 * only sees full class names, so each accent is spelled out rather than built
 * from a template string.
 */
export type Accent = "emerald" | "blue" | "rose" | "indigo" | "sky" | "amber" | "violet";

export const ACCENT: Record<Accent, { focus: string; active: string; soft: string; text: string; bar: string }> = {
  emerald: { focus: "focus:border-emerald-400", active: "bg-emerald-500 text-white", soft: "border-emerald-200 bg-emerald-50", text: "text-emerald-600", bar: "bg-emerald-500" },
  blue: { focus: "focus:border-blue-400", active: "bg-blue-500 text-white", soft: "border-blue-200 bg-blue-50", text: "text-blue-600", bar: "bg-blue-500" },
  rose: { focus: "focus:border-rose-400", active: "bg-rose-500 text-white", soft: "border-rose-200 bg-rose-50", text: "text-rose-600", bar: "bg-rose-500" },
  indigo: { focus: "focus:border-indigo-400", active: "bg-indigo-500 text-white", soft: "border-indigo-200 bg-indigo-50", text: "text-indigo-600", bar: "bg-indigo-500" },
  sky: { focus: "focus:border-sky-400", active: "bg-sky-500 text-white", soft: "border-sky-200 bg-sky-50", text: "text-sky-600", bar: "bg-sky-500" },
  amber: { focus: "focus:border-amber-400", active: "bg-amber-500 text-white", soft: "border-amber-200 bg-amber-50", text: "text-amber-600", bar: "bg-amber-500" },
  violet: { focus: "focus:border-violet-400", active: "bg-violet-500 text-white", soft: "border-violet-200 bg-violet-50", text: "text-violet-600", bar: "bg-violet-500" },
};

const inputBase = "w-full border-2 border-slate-100 rounded-xl py-3 text-slate-800 font-semibold focus:outline-none transition-colors bg-white";

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`min-w-0 bg-white border-2 border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-5 ${className}`}>{children}</div>;
}

interface TextFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  accent: Accent;
  prefix?: string;
  suffix?: string;
  hint?: string;
  placeholder?: string;
}

export function TextField({ id, label, value, onChange, accent, prefix, suffix, hint, placeholder }: TextFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-slate-500 mb-2">{label}</label>
      <div className="relative">
        {prefix && <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">{prefix}</span>}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`${inputBase} ${ACCENT[accent].focus} ${prefix ? "pl-8" : "pl-4"} ${suffix ? "pr-12" : "pr-4"}`}
        />
        {suffix && <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-semibold">{suffix}</span>}
      </div>
      {hint && <p className="text-[11px] text-slate-400 mt-1.5">{hint}</p>}
    </div>
  );
}

interface SelectFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  accent: Accent;
  options: { value: string; label: string }[];
  hint?: string;
}

export function SelectField({ id, label, value, onChange, accent, options, hint }: SelectFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-slate-500 mb-2">{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`${inputBase} ${ACCENT[accent].focus} px-4`}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {hint && <p className="text-[11px] text-slate-400 mt-1.5">{hint}</p>}
    </div>
  );
}

interface ToggleProps {
  label?: string;
  value: string;
  onChange: (v: string) => void;
  accent: Accent;
  options: { value: string; label: string }[];
}

export function ToggleGroup({ label, value, onChange, accent, options }: ToggleProps) {
  return (
    <div>
      {label && <p className="text-xs font-semibold text-slate-500 mb-2">{label}</p>}
      <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${value === o.value ? ACCENT[accent].active : "bg-slate-50 text-slate-600 hover:bg-slate-100"}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** The headline number of a result, with a copy button. */
export function ResultHero({ label, value, accent, copyValue, sub }: { label: string; value: string; accent: Accent; copyValue?: string; sub?: string }) {
  return (
    <div className={`border-2 rounded-3xl p-6 md:p-8 ${ACCENT[accent].soft}`}>
      <div className="flex items-center justify-between mb-4 gap-3">
        <span className={`text-sm font-bold ${ACCENT[accent].text}`}>{label}</span>
        <CopyButton value={copyValue ?? value} />
      </div>
      <p className="text-4xl md:text-5xl font-bold text-slate-900 font-mono break-words" aria-live="polite">{value}</p>
      {sub && <p className="text-sm text-slate-500 mt-2">{sub}</p>}
    </div>
  );
}

export function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-100">
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-xl md:text-2xl font-bold text-slate-800 font-mono break-words">{value}</p>
    </div>
  );
}

export function Notice({ tone, title, children }: { tone: "info" | "warn" | "error"; title?: string; children: ReactNode }) {
  const styles = {
    info: "border-slate-200 bg-slate-50 text-slate-600",
    warn: "border-amber-200 bg-amber-50 text-amber-800",
    error: "border-red-200 bg-red-50 text-red-700",
  }[tone];
  return (
    <div className={`rounded-2xl border-2 p-5 text-sm leading-relaxed ${styles}`} role={tone === "error" ? "alert" : undefined}>
      {title && <p className="font-bold mb-1">{title}</p>}
      {children}
    </div>
  );
}

export function FormulaLine({ children, accent }: { children: ReactNode; accent: Accent }) {
  return <code className={`block font-mono text-sm px-3 py-2.5 rounded-lg overflow-x-auto ${ACCENT[accent].soft} ${ACCENT[accent].text} border`}>{children}</code>;
}
