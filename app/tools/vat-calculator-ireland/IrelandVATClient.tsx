"use client";

import { useEffect, useMemo, useState } from "react";
import { 
  Calculator, 
  Euro, 
  HelpCircle, 
  RotateCcw, 
  Copy, 
  Check, 
  Share2, 
  Printer,
  Info,
  TrendingUp
} from "lucide-react";

export default function IrelandVATClient() {
  // Input states
  const [amount, setAmount] = useState<number>(100);
  const [vatRate, setVatRate] = useState<number>(23);
  const [mode, setMode] = useState<string>("add"); // "add" or "remove"

  // UI States
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);
  const [copiedShare, setCopiedShare] = useState<boolean>(false);

  // Load URL parameters on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const amt = params.get("amount");
      const rate = params.get("rate");
      const md = params.get("mode");
      
      if (amt) setAmount(Number(amt));
      if (rate) setVatRate(Number(rate));
      if (md && ["add", "remove"].includes(md)) setMode(md);
    }
  }, []);

  // Main Calculations
  const calc = useMemo(() => {
    const rateFactor = vatRate / 100;
    let net = 0;
    let vat = 0;
    let gross = 0;

    if (mode === "add") {
      net = amount;
      vat = amount * rateFactor;
      gross = amount + vat;
    } else {
      net = amount / (1 + rateFactor);
      vat = amount - net;
      gross = amount;
    }

    // Comparative calculation across all Irish rates for the same amount/mode
    const IrishRates = [23, 13.5, 9, 4.8, 0];
    const comparison = IrishRates.map((rate) => {
      const rf = rate / 100;
      let compNet = 0;
      let compVat = 0;
      let compGross = 0;

      if (mode === "add") {
        compNet = amount;
        compVat = amount * rf;
        compGross = amount + compVat;
      } else {
        compNet = amount / (1 + rf);
        compVat = amount - compNet;
        compGross = amount;
      }

      return {
        rate,
        net: compNet,
        vat: compVat,
        gross: compGross,
      };
    });

    return {
      net,
      vat,
      gross,
      comparison,
    };
  }, [amount, vatRate, mode]);

  // Utility Actions
  const handleCopySummary = () => {
    const currency = (val: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "EUR" }).format(val);
    
    const summaryText = `Ireland VAT Calculation Summary
--------------------------------------------
Starting Amount: ${currency(amount)}
Calculation Mode: ${mode === "add" ? "Add VAT (Net → Gross)" : "Remove VAT (Gross → Net)"}
VAT Rate: ${vatRate}%

RESULTS:
- Net Price (Excl. VAT): ${currency(calc.net)}
- VAT Amount: ${currency(calc.vat)}
- Gross Price (Incl. VAT): ${currency(calc.gross)}

Calculated instantly via Utilitymania VAT Calculator Ireland.`;

    navigator.clipboard.writeText(summaryText);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  const handleCopyShare = () => {
    const baseUrl = window.location.origin + window.location.pathname;
    const shareUrl = `${baseUrl}?amount=${amount}&rate=${vatRate}&mode=${mode}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleReset = () => {
    setAmount(100);
    setVatRate(23);
    setMode("add");
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "EUR"
    }).format(val);
  };

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 space-y-8">
      {/* Primary result banner */}
      <div className="p-8 rounded-3xl border-2 border-teal-200/80 bg-teal-50/70 flex flex-col md:flex-row items-center justify-between gap-6 print:border-slate-300 print:bg-white">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-teal-100 text-teal-800 uppercase tracking-wider">
            <TrendingUp className="w-3.5 h-3.5" />
            Irish Revenue Standards
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight">
            {mode === "add" 
              ? `Gross Price: ${formatCurrency(calc.gross)}`
              : `Net Price: ${formatCurrency(calc.net)}`
            }
          </h2>
          <p className="text-slate-500 text-sm max-w-xl leading-relaxed">
            {mode === "add"
              ? `Added ${vatRate}% VAT (${formatCurrency(calc.vat)}) to the Net amount of ${formatCurrency(calc.net)}.`
              : `Extracted ${vatRate}% VAT (${formatCurrency(calc.vat)}) from the Gross amount of ${formatCurrency(calc.gross)}.`
            }
          </p>
        </div>
        <div className="text-center md:text-right shrink-0">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
            {mode === "add" ? "Gross (Incl. VAT)" : "Net (Excl. VAT)"}
          </div>
          <div className="text-4xl md:text-5xl font-black text-teal-600">
            {mode === "add" ? formatCurrency(calc.gross) : formatCurrency(calc.net)}
          </div>
          <div className="text-xs text-slate-400 mt-1.5">VAT portion: {formatCurrency(calc.vat)}</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: INPUTS (lg:col-span-5) */}
        <div className="lg:col-span-5 bg-white border-2 border-slate-100 rounded-3xl p-6 shadow-sm space-y-6 print:hidden">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-base font-bold text-slate-800">Calculator Settings</h2>
            <button 
              onClick={handleReset}
              className="text-xs flex items-center gap-1 font-semibold text-slate-400 hover:text-slate-600 transition-colors"
              aria-label="Reset fields"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>

          {/* Mode Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600">Calculation Mode</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setMode("add")}
                className={`py-3 px-3 rounded-xl text-xs font-bold border transition-all ${
                  mode === "add"
                    ? "bg-teal-50 text-teal-600 border-teal-200 shadow-sm"
                    : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
                }`}
              >
                Add VAT
                <span className="block text-[9px] font-normal text-slate-400 mt-0.5">Net → Gross</span>
              </button>
              <button
                onClick={() => setMode("remove")}
                className={`py-3 px-3 rounded-xl text-xs font-bold border transition-all ${
                  mode === "remove"
                    ? "bg-teal-50 text-teal-600 border-teal-200 shadow-sm"
                    : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
                }`}
              >
                Remove VAT
                <span className="block text-[9px] font-normal text-slate-400 mt-0.5">Gross → Net</span>
              </button>
            </div>
          </div>

          {/* Amount input */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label htmlFor="amount-input" className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                Amount (€)
                <div className="group relative">
                  <HelpCircle className="w-3.5 h-3.5 text-slate-300 hover:text-slate-400 cursor-pointer" />
                  <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 rounded bg-slate-800 p-2 text-[10px] font-medium text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-10 leading-normal">
                    The starting cash amount. Net if adding VAT; Gross if extracting VAT.
                  </span>
                </div>
              </label>
              <span className="text-sm font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-lg border border-teal-100">
                {formatCurrency(amount)}
              </span>
            </div>
            <input 
              id="amount-slider"
              type="range"
              min="5"
              max="1000"
              step="5"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full accent-teal-500 cursor-pointer h-1.5 bg-slate-100 rounded-lg appearance-none"
            />
            <div className="relative rounded-xl border border-slate-200">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Euro className="h-4 w-4 text-slate-400" />
              </div>
              <input
                id="amount-input"
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full border-0 focus:ring-0 rounded-xl py-2.5 pl-8 pr-4 text-sm text-slate-800 font-semibold focus:outline-teal-400"
                placeholder="100"
              />
            </div>
          </div>

          {/* VAT Rate Selection Buttons */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600">Irish VAT Rate Band</label>
            <div className="flex flex-col gap-2">
              {[
                { rate: 23, label: "23% Standard Rate", desc: "Electronics, adult clothing, professional fees, alcohol" },
                { rate: 13.5, label: "13.5% Reduced Rate", desc: "Construction, housing, hotel bookings, car rentals" },
                { rate: 9, label: "9% Reduced Rate", desc: "Gas, electricity, restaurant meals, hairdressing (2026 update)" },
                { rate: 4.8, label: "4.8% Special Rate", desc: "Livestock and agriculture" },
                { rate: 0, label: "0% Zero Rate", desc: "Standard groceries, printed books, children's clothes" },
              ].map((item) => (
                <button
                  key={item.rate}
                  onClick={() => setVatRate(item.rate)}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold transition-all border text-left flex justify-between items-center ${
                    vatRate === item.rate
                      ? "bg-teal-50 text-teal-600 border-teal-200 shadow-sm"
                      : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div>
                    <span>{item.label}</span>
                    <span className="block text-[9px] font-normal text-slate-400 mt-0.5">{item.desc}</span>
                  </div>
                  {vatRate === item.rate && <Check className="w-4 h-4 text-teal-600 shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          {/* July 2026 hospitality alert banner */}
          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex gap-2.5 items-start">
            <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-[10px] text-amber-800 leading-normal">
              <strong>July 2026 Update:</strong> Under the latest Revenue schedules, restaurant dining, catering meals, and hairdressing services are reduced to the <strong>9% rate</strong> (down from 13.5%). soft drinks and alcohol remain at 23%.
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: RESULTS (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Action Buttons Toolbar */}
          <div className="flex flex-wrap gap-2 justify-end print:hidden">
            <button 
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-colors"
            >
              {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedSummary ? "Summary Copied!" : "Copy Summary"}
            </button>
            <button 
              onClick={handleCopyShare}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-colors"
            >
              {copiedShare ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
              {copiedShare ? "Link Copied!" : "Share Link"}
            </button>
            <button 
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Report
            </button>
          </div>

          {/* Side-by-side core cards */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Net Price</span>
              <p className="text-lg font-black text-slate-800">{formatCurrency(calc.net)}</p>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">VAT ({vatRate}%)</span>
              <p className="text-lg font-black text-teal-600">{formatCurrency(calc.vat)}</p>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Gross Price</span>
              <p className="text-lg font-black text-slate-800">{formatCurrency(calc.gross)}</p>
            </div>
          </div>

          {/* Interactive Step-by-Step Mathematical Explanation */}
          <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 space-y-4">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-widest">Mathematical Formula Breakdown</h4>
            <div className="text-xs text-slate-500 space-y-3 leading-relaxed">
              {mode === "add" ? (
                <>
                  <p>
                    <strong>1. Calculate the VAT portion:</strong>
                    <br />
                    Multiply the Net price ({formatCurrency(calc.net)}) by the VAT rate ({vatRate}% or {vatRate / 100}):
                    <br />
                    <code className="inline-block bg-slate-200/50 px-1.5 py-0.5 rounded font-mono text-[10px] mt-1 text-slate-700">
                      {formatCurrency(calc.net)} × {vatRate / 100} = {formatCurrency(calc.vat)} VAT
                    </code>
                  </p>
                  <p>
                    <strong>2. Calculate the final Gross price:</strong>
                    <br />
                    Add the VAT portion ({formatCurrency(calc.vat)}) to the Net price ({formatCurrency(calc.net)}):
                    <br />
                    <code className="inline-block bg-slate-200/50 px-1.5 py-0.5 rounded font-mono text-[10px] mt-1 text-slate-700">
                      {formatCurrency(calc.net)} + {formatCurrency(calc.vat)} = {formatCurrency(calc.gross)} Gross
                    </code>
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong>1. Calculate the Net price (extract tax base):</strong>
                    <br />
                    Divide the Gross price ({formatCurrency(calc.gross)}) by 1 plus the VAT rate ({vatRate}% or {vatRate / 100}):
                    <br />
                    <code className="inline-block bg-slate-200/50 px-1.5 py-0.5 rounded font-mono text-[10px] mt-1 text-slate-700">
                      {formatCurrency(calc.gross)} ÷ {1 + vatRate / 100} = {formatCurrency(calc.net)} Net
                    </code>
                  </p>
                  <p>
                    <strong>2. Calculate the VAT portion:</strong>
                    <br />
                    Subtract the Net price ({formatCurrency(calc.net)}) from the Gross price ({formatCurrency(calc.gross)}):
                    <br />
                    <code className="inline-block bg-slate-200/50 px-1.5 py-0.5 rounded font-mono text-[10px] mt-1 text-slate-700">
                      {formatCurrency(calc.gross)} − {formatCurrency(calc.net)} = {formatCurrency(calc.vat)} VAT
                    </code>
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Comparative Table across all Irish VAT rates */}
          <div className="bg-white border-2 border-slate-100 rounded-3xl overflow-hidden shadow-sm">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h3 className="text-sm font-bold text-slate-800">Irish VAT Rate Comparison Table</h3>
              <span className="text-[10px] font-bold uppercase text-slate-400 bg-white border border-slate-150 px-2 py-0.5 rounded-md">
                Comparative
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-150 font-bold text-slate-700 bg-slate-100/50">
                    <th className="p-4">VAT rate band</th>
                    <th className="p-4">Net Price (Excl.)</th>
                    <th className="p-4">VAT Amount</th>
                    <th className="p-4 text-right">Gross Price (Incl.)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {calc.comparison.map((item) => (
                    <tr 
                      key={item.rate}
                      className={vatRate === item.rate ? "bg-teal-50/40 font-bold text-slate-800" : ""}
                    >
                      <td className="p-4">
                        {item.rate}% 
                        {item.rate === 23 && " (Standard)"}
                        {item.rate === 13.5 && " (Hotel/Build)"}
                        {item.rate === 9 && " (Meals/Energy)"}
                        {item.rate === 4.8 && " (Livestock)"}
                        {item.rate === 0 && " (Zero)"}
                      </td>
                      <td className="p-4">{formatCurrency(item.net)}</td>
                      <td className="p-4 text-teal-600">{formatCurrency(item.vat)}</td>
                      <td className="p-4 text-right text-slate-800">{formatCurrency(item.gross)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
