"use client";

import { useState } from "react";
import { Copy, Check, X } from "lucide-react";

function legacyCopy(value: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

export default function CopyButton({ value, className = "" }: { value: string; className?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const handleCopy = async () => {
    // The async Clipboard API needs a secure context and can be blocked by
    // permissions policy (e.g. inside some embeds) — falling back to the
    // legacy execCommand path covers those cases instead of failing silently.
    let result: "copied" | "failed";
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(value);
      result = "copied";
    } catch {
      result = legacyCopy(value) ? "copied" : "failed";
    }
    setState(result);
    setTimeout(() => setState("idle"), result === "failed" ? 2500 : 1800);
  };

  const label = state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : "Copy";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${
        state === "copied" ? "bg-emerald-100 text-emerald-700" : state === "failed" ? "bg-red-100 text-red-700" : "bg-white/80 hover:bg-white text-slate-600"
      } ${className}`}
    >
      {state === "copied" ? <Check className="w-3.5 h-3.5" /> : state === "failed" ? <X className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      {label}
    </button>
  );
}
