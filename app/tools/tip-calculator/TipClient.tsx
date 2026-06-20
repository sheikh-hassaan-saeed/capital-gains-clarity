"use client";

import { useMemo, useState } from "react";
import { Receipt, AlertTriangle } from "lucide-react";
import Link from "next/link";
import CopyButton from "@/components/tools/CopyButton";

const PRESET_TIPS = [10, 15, 18, 20, 25];

const ETIQUETTE_GUIDE = [
  { service: "Sit-Down Restaurant", range: "15% – 20%" },
  { service: "Bar / Bartender", range: "15% – 20%, or $1–2 per drink" },
  { service: "Food Delivery", range: "10% – 15%, $5 minimum" },
  { service: "Hair Salon / Barber", range: "15% – 20%" },
  { service: "Taxi / Rideshare", range: "10% – 15%" },
  { service: "Hotel Housekeeping", range: "$2 – $5 per night" },
];

export default function TipClient() {
  const [bill, setBill] = useState(86.5);
  const [tipPercent, setTipPercent] = useState(18);
  const [customTip, setCustomTip] = useState("");
  const [people, setPeople] = useState(2);

  const activeTipPercent = customTip !== "" ? Number(customTip) : tipPercent;

  const result = useMemo(() => {
    if (bill < 0) return { error: "Bill amount cannot be negative." };
    if (activeTipPercent < 0) return { error: "Tip percentage cannot be negative." };
    if (people < 1) return { error: "Number of people must be at least 1." };

    const tipAmount = bill * (activeTipPercent / 100);
    const total = bill + tipAmount;
    const perPerson = total / people;
    const tipPerPerson = tipAmount / people;

    return { error: null, tipAmount, total, perPerson, tipPerPerson };
  }, [bill, activeTipPercent, people]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 space-y-10">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Inputs */}
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-800">Bill Details</h2>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Bill Amount ($)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">$</span>
              <input
                type="number"
                value={bill}
                onChange={(e) => setBill(Number(e.target.value))}
                min={0}
                step={0.01}
                placeholder="86.50"
                className="w-full border-2 border-slate-100 rounded-xl py-3 pl-8 pr-4 text-slate-800 font-semibold focus:outline-none focus:border-lime-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Tip Percentage</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {PRESET_TIPS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => { setTipPercent(p); setCustomTip(""); }}
                  className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-colors ${
                    customTip === "" && tipPercent === p ? "bg-lime-500 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {p}%
                </button>
              ))}
            </div>
            <input
              type="number"
              value={customTip}
              onChange={(e) => setCustomTip(e.target.value)}
              min={0}
              placeholder="Custom %"
              className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-lime-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Number of People</label>
            <input
              type="number"
              value={people}
              onChange={(e) => setPeople(Number(e.target.value))}
              min={1}
              placeholder="2"
              className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-lime-500 transition-colors"
            />
          </div>
        </div>

        {/* Results */}
        <div className="space-y-5">
          {result.error ? (
            <div className="border-2 border-red-200 bg-red-50 rounded-3xl p-8 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-red-700">{result.error}</p>
            </div>
          ) : (
            <>
              <div className="border-2 border-lime-200 bg-lime-50 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <Receipt className="w-5 h-5 text-lime-700" />
                    <span className="text-sm font-bold text-lime-700">Total Per Person</span>
                  </div>
                  <CopyButton value={`$${result.perPerson!.toFixed(2)}`} />
                </div>
                <p className="text-4xl font-bold text-slate-900">${result.perPerson!.toFixed(2)}</p>
                <p className="text-sm text-slate-500 mt-1">Includes ${result.tipPerPerson!.toFixed(2)} tip per person</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-5 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tip Amount</p>
                  <p className="text-2xl font-bold text-slate-800">${result.tipAmount!.toFixed(2)}</p>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Bill</p>
                  <p className="text-2xl font-bold text-slate-800">${result.total!.toFixed(2)}</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Etiquette guide */}
      <div className="bg-white border-2 border-slate-100 rounded-3xl overflow-hidden shadow-sm">
        <div className="px-8 py-6 border-b border-slate-100">
          <h3 className="text-sm font-bold text-slate-700">Tipping Etiquette Guide</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {["Service", "Typical Tip"].map((h) => (
                  <th key={h} className="text-left px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {ETIQUETTE_GUIDE.map((row) => (
                <tr key={row.service} className="hover:bg-slate-50/50">
                  <td className="px-6 py-3 font-semibold text-slate-600">{row.service}</td>
                  <td className="px-6 py-3 font-mono text-lime-700">{row.range}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Related Tools</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/tools/percentage-increase-calculator" className="text-sm font-semibold text-fuchsia-600 hover:text-fuchsia-800 bg-fuchsia-50 hover:bg-fuchsia-100 px-4 py-2 rounded-xl transition-colors">
            Percentage Increase Calculator →
          </Link>
          <Link href="/tools/work-hours-calculator" className="text-sm font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-xl transition-colors">
            Work Hours Calculator →
          </Link>
          <Link href="/tools/days-between-dates" className="text-sm font-semibold text-teal-600 hover:text-teal-800 bg-teal-50 hover:bg-teal-100 px-4 py-2 rounded-xl transition-colors">
            Days Between Dates Calculator →
          </Link>
        </div>
      </div>
    </div>
  );
}
