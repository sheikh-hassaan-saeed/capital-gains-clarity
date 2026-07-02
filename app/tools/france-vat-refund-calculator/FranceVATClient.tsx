"use client";

import { useEffect, useMemo, useState } from "react";
import { 
  ShoppingBag, 
  Euro, 
  HelpCircle, 
  AlertTriangle, 
  Check, 
  Copy, 
  Printer, 
  Share2, 
  RotateCcw, 
  Info,
  CheckCircle,
  XCircle,
  ChevronDown,
  ChevronUp
} from "lucide-react";

export default function FranceVATClient() {
  // Input states
  const [purchasePrice, setPurchasePrice] = useState<number>(250);
  const [vatRate, setVatRate] = useState<number>(20);
  const [refundMethod, setRefundMethod] = useState<string>("CreditCard");

  // Eligibility Checklist States
  const [nonEuResident, setNonEuResident] = useState<boolean>(true);
  const [age16OrOver, setAge16OrOver] = useState<boolean>(true);
  const [shortStay, setShortStay] = useState<boolean>(true);
  const [exportWithin3Months, setExportWithin3Months] = useState<boolean>(true);
  const [personalUse, setPersonalUse] = useState<boolean>(true);

  // UI States
  const [showChecklist, setShowChecklist] = useState<boolean>(true);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);
  const [copiedShare, setCopiedShare] = useState<boolean>(false);

  // Load URL parameters on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const price = params.get("price");
      const rate = params.get("rate");
      const method = params.get("method");
      
      if (price) setPurchasePrice(Number(price));
      if (rate) setVatRate(Number(rate));
      if (method) setRefundMethod(method);
    }
  }, []);

  // Calculations
  const calc = useMemo(() => {
    const rateFactor = vatRate / 100;
    const vatPaid = purchasePrice * (rateFactor / (1 + rateFactor));
    const netPrice = purchasePrice / (1 + rateFactor);

    // Refund calculations based on processing method and gross purchase price
    let estimatedRefund = 0;
    let feeKept = 0;

    if (refundMethod === "CreditCard") {
      // Standard Agent Credit Card: approx 12% of purchase price
      estimatedRefund = purchasePrice * 0.12;
      feeKept = vatPaid - estimatedRefund;
    } else if (refundMethod === "Cash") {
      // Standard Agent Cash: approx 10.8% of purchase price, minus a €3 processing fee per form
      estimatedRefund = Math.max(0, purchasePrice * 0.108 - 3);
      feeKept = vatPaid - estimatedRefund;
    } else if (refundMethod === "DigitalApp") {
      // Digital Tax App (ZappTax/SkipTax): approx 14.5% of purchase price (87% of VAT)
      estimatedRefund = purchasePrice * 0.145;
      feeKept = vatPaid - estimatedRefund;
    } else {
      // Full VAT refund (Merchant handles directly)
      estimatedRefund = vatPaid;
      feeKept = 0;
    }

    // Safety checks for negative or invalid outcomes
    if (estimatedRefund > vatPaid) {
      estimatedRefund = vatPaid;
      feeKept = 0;
    }

    const netCost = purchasePrice - estimatedRefund;
    const refundPercentageOfVat = vatPaid > 0 ? (estimatedRefund / vatPaid) * 100 : 0;
    const refundPercentageOfGross = purchasePrice > 0 ? (estimatedRefund / purchasePrice) * 100 : 0;

    // Minimum transaction limit check
    const isAboveMinSpend = purchasePrice > 100.0;
    const isEligible = nonEuResident && age16OrOver && shortStay && exportWithin3Months && personalUse && isAboveMinSpend;

    return {
      vatPaid,
      netPrice,
      estimatedRefund,
      feeKept,
      netCost,
      refundPercentageOfVat,
      refundPercentageOfGross,
      isAboveMinSpend,
      isEligible,
    };
  }, [purchasePrice, vatRate, refundMethod, nonEuResident, age16OrOver, shortStay, exportWithin3Months, personalUse]);

  // Utility Actions
  const handleCopySummary = () => {
    const currency = (val: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "EUR" }).format(val);
    const pct = (val: number) => val.toFixed(1) + "%";

    const summaryText = `France VAT Refund (Détaxe) Summary
--------------------------------------------
Gross Purchase Price: ${currency(purchasePrice)}
VAT Rate Applied: ${vatRate}%
Refund Method: ${refundMethod}

CALCULATION DETAILS:
- Total VAT Paid: ${currency(calc.vatPaid)}
- Agency Processing Fee: ${currency(calc.feeKept)}
- Estimated Net Refund: ${currency(calc.estimatedRefund)} (${pct(calc.refundPercentageOfVat)} of VAT)
- Final Net Cost of Goods: ${currency(calc.netCost)}

ELIGIBILITY:
- Minimum Spend Met (> €100.00): ${calc.isAboveMinSpend ? "Yes" : "No (VAT refunds require spend over €100.01)"}
- Meets Tourist Residency/Age Rules: ${calc.isEligible ? "Yes - Fully Eligible" : "No - Check checklist requirements"}

Calculated instantly via Utilitymania France VAT Refund Calculator.`;

    navigator.clipboard.writeText(summaryText);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  const handleCopyShare = () => {
    const baseUrl = window.location.origin + window.location.pathname;
    const shareUrl = `${baseUrl}?price=${purchasePrice}&rate=${vatRate}&method=${refundMethod}`;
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
    setPurchasePrice(250);
    setVatRate(20);
    setRefundMethod("CreditCard");
    setNonEuResident(true);
    setAge16OrOver(true);
    setShortStay(true);
    setExportWithin3Months(true);
    setPersonalUse(true);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "EUR"
    }).format(val);
  };

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 space-y-8">
      {/* Payout Savings Card Banner */}
      <div className={`p-8 rounded-3xl border-2 transition-all flex flex-col md:flex-row items-center justify-between gap-6 print:border-slate-300 print:bg-white ${
        calc.isEligible 
          ? "bg-rose-50/70 border-rose-200/80" 
          : "bg-amber-50/70 border-amber-200/80"
      }`}>
        <div className="space-y-2 text-center md:text-left">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
            calc.isEligible ? "bg-rose-100 text-rose-800" : "bg-amber-100 text-amber-800"
          }`}>
            <ShoppingBag className="w-3.5 h-3.5" />
            2026 Customs Rules
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight">
            {calc.isEligible 
              ? `Estimated Net Refund: ${formatCurrency(calc.estimatedRefund)}`
              : "Incomplete Refund Eligibility"
            }
          </h2>
          <p className="text-slate-500 text-sm max-w-xl leading-relaxed">
            {calc.isEligible 
              ? `You are projected to recover ${formatCurrency(calc.estimatedRefund)} (${calc.refundPercentageOfVat.toFixed(0)}% of VAT paid). Scan the PABLO barcode at your EU departure gate.`
              : "Please verify that your transaction exceeds €100.01 and that you meet all French customs eligibility requirements listed in the checklist below."
            }
          </p>
        </div>
        <div className="text-center md:text-right shrink-0">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Estimated Payout</div>
          <div className={`text-4xl md:text-5xl font-black ${calc.isEligible ? "text-rose-600" : "text-amber-600"}`}>
            {calc.isEligible ? "+" : ""}{formatCurrency(calc.estimatedRefund)}
          </div>
          <div className="text-xs text-slate-400 mt-1.5">net tax return post-fees</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: INPUTS (lg:col-span-5) */}
        <div className="lg:col-span-5 bg-white border-2 border-slate-100 rounded-3xl p-6 shadow-sm space-y-6 print:hidden">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-base font-bold text-slate-800">Purchase Details</h2>
            <button 
              onClick={handleReset}
              className="text-xs flex items-center gap-1 font-semibold text-slate-400 hover:text-slate-600 transition-colors"
              aria-label="Reset fields"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>

          {/* Gross Purchase Price */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label htmlFor="price-input" className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                Total Purchase Price (VAT Inc.)
                <div className="group relative">
                  <HelpCircle className="w-3.5 h-3.5 text-slate-300 hover:text-slate-400 cursor-pointer" />
                  <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 rounded bg-slate-800 p-2 text-[10px] font-medium text-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-10 leading-normal">
                    The total gross amount on your retail receipt (including French TVA/VAT).
                  </span>
                </div>
              </label>
              <span className="text-sm font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-lg border border-rose-100">
                {formatCurrency(purchasePrice)}
              </span>
            </div>
            <input 
              id="price-slider"
              type="range"
              min="20"
              max="2000"
              step="10"
              value={purchasePrice}
              onChange={(e) => setPurchasePrice(Number(e.target.value))}
              className="w-full accent-rose-500 cursor-pointer h-1.5 bg-slate-100 rounded-lg appearance-none"
            />
            <div className="relative rounded-xl border border-slate-200">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Euro className="h-4 w-4 text-slate-400" />
              </div>
              <input
                id="price-input"
                type="number"
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(Number(e.target.value))}
                className="w-full border-0 focus:ring-0 rounded-xl py-2.5 pl-8 pr-4 text-sm text-slate-800 font-semibold focus:outline-rose-400"
                placeholder="250"
              />
            </div>
            {!calc.isAboveMinSpend && (
              <p className="text-[11px] text-amber-600 bg-amber-50 border border-amber-100/50 p-2.5 rounded-xl leading-relaxed flex gap-1.5 items-start">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-500" />
                Détaxe is only available for purchases over €100.01 in the same store on the same day.
              </p>
            )}
          </div>

          {/* VAT Rate Applied */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600">VAT (TVA) Rate</label>
            <div className="grid grid-cols-4 gap-1">
              {[
                { label: "20%", val: 20, desc: "Standard" },
                { label: "10%", val: 10, desc: "Reduced" },
                { label: "5.5%", val: 5.5, desc: "Books/Groceries" },
                { label: "2.1%", val: 2.1, desc: "Special" },
              ].map((item) => (
                <button
                  key={item.val}
                  onClick={() => setVatRate(item.val)}
                  className={`py-2 px-1 rounded-xl text-xs font-bold transition-all border ${
                    vatRate === item.val
                      ? "bg-rose-50 text-rose-600 border-rose-200"
                      : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
                  }`}
                  title={item.desc}
                >
                  {item.label}
                  <span className="block text-[8px] font-normal text-slate-400">{item.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Refund Method */}
          <div className="space-y-2">
            <label htmlFor="refund-select" className="text-xs font-bold text-slate-600">Payout Method</label>
            <select
              id="refund-select"
              value={refundMethod}
              onChange={(e) => setRefundMethod(e.target.value)}
              className="w-full border border-slate-200 rounded-xl py-2.5 px-3 text-sm text-slate-800 font-semibold focus:outline-none focus:border-rose-400"
            >
              <option value="CreditCard">Credit Card Refund (~12.0%)</option>
              <option value="Cash">Cash Payout Airport (~10.8% - €3 fee)</option>
              <option value="DigitalApp">Digital Tax App (~14.5%)</option>
              <option value="FullRefund">Full VAT Return (Direct/Custom)</option>
            </select>
          </div>

          {/* Tourist Eligibility Checklist */}
          <div className="border-t border-slate-100 pt-4">
            <button
              onClick={() => setShowChecklist(!showChecklist)}
              className="w-full flex items-center justify-between text-xs font-bold text-slate-500 hover:text-slate-700 transition-colors"
              aria-expanded={showChecklist}
            >
              <span>TOURIST ELIGIBILITY CHECKLIST</span>
              {showChecklist ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {showChecklist && (
              <div className="space-y-3 pt-3 mt-2 border-t border-dashed border-slate-100">
                {[
                  { label: "Non-EU permanent resident?", state: nonEuResident, setter: setNonEuResident },
                  { label: "At least 16 years of age?", state: age16OrOver, setter: setAge16OrOver },
                  { label: "EU stay is less than 6 months?", state: shortStay, setter: setShortStay },
                  { label: "Exporting goods within 3 months?", state: exportWithin3Months, setter: setExportWithin3Months },
                  { label: "Goods are for personal/gift use?", state: personalUse, setter: setPersonalUse },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-slate-500">{item.label}</span>
                    <input 
                      type="checkbox"
                      checked={item.state}
                      onChange={(e) => item.setter(e.target.checked)}
                      className="accent-rose-500 rounded border-slate-300"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: RESULTS (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Action Buttons */}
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

          {/* Core Payout Metrics */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Total VAT Paid</span>
              <p className="text-lg font-black text-slate-800">{formatCurrency(calc.vatPaid)}</p>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Intermediary Fee</span>
              <p className="text-lg font-black text-rose-600">{formatCurrency(calc.feeKept)}</p>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Final Net Cost</span>
              <p className="text-lg font-black text-slate-800">{formatCurrency(calc.netCost)}</p>
            </div>
          </div>

          {/* VAT Payout Efficiency Bar */}
          {calc.vatPaid > 0 && (
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Refund Efficiency</h3>
                <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md">
                  You keep {calc.refundPercentageOfVat.toFixed(0)}% of VAT
                </span>
              </div>

              {/* Stacked Progress Bar */}
              <div className="h-5 w-full bg-slate-100 rounded-lg overflow-hidden flex">
                <div 
                  style={{ width: `${calc.refundPercentageOfVat}%` }}
                  className="bg-rose-500 h-full transition-all"
                  title={`Your refund: ${calc.refundPercentageOfVat.toFixed(1)}%`}
                />
                <div 
                  style={{ width: `${100 - calc.refundPercentageOfVat}%` }}
                  className="bg-rose-100 h-full transition-all"
                  title={`Agency fee: ${(100 - calc.refundPercentageOfVat).toFixed(1)}%`}
                />
              </div>

              <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                <div className="flex items-center gap-1">
                  <div className="w-2.5 h-2.5 rounded bg-rose-500" />
                  <span>Tourist Net Refund ({formatCurrency(calc.estimatedRefund)})</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2.5 h-2.5 rounded bg-rose-100" />
                  <span>Agent Admin Fee ({formatCurrency(calc.feeKept)})</span>
                </div>
              </div>
            </div>
          )}

          {/* Interactive Calculation Steps Table */}
          <div className="bg-white border-2 border-slate-100 rounded-3xl overflow-hidden shadow-sm">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h3 className="text-sm font-bold text-slate-800">Détaxe Invoice Calculations</h3>
              <span className="text-[10px] font-bold uppercase text-slate-400 bg-white border border-slate-150 px-2 py-0.5 rounded-md">
                EUR (€)
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-500 border-collapse">
                <thead>
                  <tr className="border-b border-slate-150 font-bold text-slate-700 bg-slate-100/50">
                    <th className="p-4">Billing Item</th>
                    <th className="p-4">Formula</th>
                    <th className="p-4 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-4 font-semibold text-slate-700">Gross Price (VAT Included)</td>
                    <td className="p-4 text-slate-400">Merchant receipt total</td>
                    <td className="p-4 text-right font-medium text-slate-800">{formatCurrency(purchasePrice)}</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-700">Net price (VAT Excluded)</td>
                    <td className="p-4 font-mono text-[10px]">Price ÷ (1 + {vatRate/100})</td>
                    <td className="p-4 text-right">{formatCurrency(calc.netPrice)}</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="p-4 font-bold text-slate-800">Total VAT Paid (TVA)</td>
                    <td className="p-4 font-mono text-[10px] text-slate-500">Gross Price − Net Price</td>
                    <td className="p-4 text-right font-bold text-slate-800">{formatCurrency(calc.vatPaid)}</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-700">Intermediary Commission kept</td>
                    <td className="p-4 text-slate-400">Operator administrative fee</td>
                    <td className="p-4 text-right text-rose-600 font-semibold">−{formatCurrency(calc.feeKept)}</td>
                  </tr>
                  <tr className="bg-rose-50 text-rose-900 font-bold text-sm border-t border-slate-200">
                    <td className="p-4">Estimated Tax Refund</td>
                    <td className="p-4 text-[10px] font-normal text-rose-700">
                      Validated barcode return ({calc.refundPercentageOfGross.toFixed(1)}% of purchase)
                    </td>
                    <td className="p-4 text-right text-rose-600 text-sm font-black">{formatCurrency(calc.estimatedRefund)}</td>
                  </tr>
                  <tr className="bg-slate-900 text-white font-black text-sm">
                    <td className="p-4">Net Cost of Goods</td>
                    <td className="p-4 text-[10px] font-normal text-slate-400">Price paid minus net refund</td>
                    <td className="p-4 text-right text-emerald-400 font-black">{formatCurrency(calc.netCost)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Checklist Feedback */}
          <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 space-y-4">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-widest">Eligibility Summary</h4>
            <div className="text-xs space-y-3 leading-relaxed">
              <div className="flex items-center gap-2">
                {calc.isEligible ? (
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-amber-500 shrink-0" />
                )}
                <p className={`font-bold ${calc.isEligible ? "text-emerald-700" : "text-amber-700"}`}>
                  {calc.isEligible 
                    ? "Based on your inputs, you are FULLY ELIGIBLE for a VAT refund." 
                    : "Eligibility issues detected. You cannot claim a refund if:"
                  }
                </p>
              </div>

              {!calc.isEligible && (
                <ul className="list-disc pl-5 space-y-1.5 text-slate-500">
                  {!calc.isAboveMinSpend && <li>Your transaction total is under the **€100.01** minimum spending threshold.</li>}
                  {!nonEuResident && <li>You reside inside the European Union.</li>}
                  {!age16OrOver && <li>You are under the minimum age of 16 years.</li>}
                  {!shortStay && <li>Your stay in the EU exceeds the 6-month limit.</li>}
                  {!exportWithin3Months && <li>You fail to export the goods outside the EU within 3 calendar months.</li>}
                  {!personalUse && <li>The goods are for commercial/business import rather than personal use.</li>}
                </ul>
              )}

              {calc.isEligible && (
                <p className="text-slate-500">
                  Ensure you obtain your printed détaxe form with the PABLO logo from the cashier at checkout. When departing, locate a PABLO kiosk at the airport (e.g. CDG Airport Terminal 1, 2, or 3) and scan the barcode *before* baggage drop.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
