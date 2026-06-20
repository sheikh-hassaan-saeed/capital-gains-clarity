"use client";

import { useMemo, useState } from "react";
import { Thermometer, AlertTriangle } from "lucide-react";
import Link from "next/link";
import CopyButton from "@/components/tools/CopyButton";

type Unit = "C" | "F" | "K";

const UNIT_LABEL: Record<Unit, string> = { C: "Celsius", F: "Fahrenheit", K: "Kelvin" };

function toCelsius(value: number, unit: Unit): number {
  if (unit === "C") return value;
  if (unit === "F") return (value - 32) * (5 / 9);
  return value - 273.15;
}

function fromCelsius(celsius: number, unit: Unit): number {
  if (unit === "C") return celsius;
  if (unit === "F") return celsius * (9 / 5) + 32;
  return celsius + 273.15;
}

const BODY_TEMP_CHART = [
  { range: "Below 95°F (35°C)", label: "Hypothermia", color: "bg-blue-100 text-blue-700" },
  { range: "97°F – 99°F (36.1°C – 37.2°C)", label: "Normal Range", color: "bg-emerald-100 text-emerald-700" },
  { range: "99°F – 100.4°F (37.2°C – 38°C)", label: "Low-Grade Fever", color: "bg-amber-100 text-amber-700" },
  { range: "100.4°F – 103°F (38°C – 39.4°C)", label: "Fever", color: "bg-orange-100 text-orange-700" },
  { range: "Above 103°F (39.4°C)", label: "Danger Zone, Seek Care", color: "bg-red-100 text-red-700" },
];

const COOKING_TEMP_CHART = [
  { food: "Simmer", f: "180–190°F", c: "82–88°C" },
  { food: "Boiling Water", f: "212°F", c: "100°C" },
  { food: "Bake (Standard)", f: "350°F", c: "177°C" },
  { food: "Roast", f: "400°F", c: "204°C" },
  { food: "Deep Fry", f: "375°F", c: "190°C" },
  { food: "Safe Cooked Chicken", f: "165°F", c: "74°C" },
];

export default function TemperatureClient() {
  const [value, setValue] = useState(98.6);
  const [fromUnit, setFromUnit] = useState<Unit>("F");

  const result = useMemo(() => {
    const celsius = toCelsius(value, fromUnit);
    if (celsius < -273.15) {
      return { error: "Temperature cannot be below absolute zero (-273.15°C)." };
    }
    return {
      error: null,
      celsius: fromCelsius(celsius, "C"),
      fahrenheit: fromCelsius(celsius, "F"),
      kelvin: fromCelsius(celsius, "K"),
    };
  }, [value, fromUnit]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 space-y-10">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Inputs */}
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-800">Convert Temperature</h2>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">Temperature Value</label>
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              placeholder="98.6"
              className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-2">From Unit</label>
            <div className="flex gap-2">
              {(["C", "F", "K"] as Unit[]).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setFromUnit(u)}
                  className={`flex-1 px-3 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                    fromUnit === u ? "bg-cyan-500 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {UNIT_LABEL[u]}
                </button>
              ))}
            </div>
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
              <div className="border-2 border-cyan-200 bg-cyan-50 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <Thermometer className="w-5 h-5 text-cyan-600" />
                    <span className="text-sm font-bold text-cyan-600">All Scales</span>
                  </div>
                  <CopyButton value={`${result.celsius!.toFixed(2)}°C / ${result.fahrenheit!.toFixed(2)}°F / ${result.kelvin!.toFixed(2)}K`} />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest mb-1">Celsius</p>
                    <p className="text-2xl font-bold text-slate-900">{result.celsius!.toFixed(2)}°</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest mb-1">Fahrenheit</p>
                    <p className="text-2xl font-bold text-slate-900">{result.fahrenheit!.toFixed(2)}°</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest mb-1">Kelvin</p>
                    <p className="text-2xl font-bold text-slate-900">{result.kelvin!.toFixed(2)}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm">
                <h3 className="text-sm font-bold text-slate-700 mb-3">Body Temperature Reference</h3>
                <div className="space-y-2">
                  {BODY_TEMP_CHART.map((b) => (
                    <div key={b.label} className="flex items-center justify-between text-sm">
                      <span className="text-slate-500">{b.range}</span>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${b.color}`}>{b.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Cooking reference */}
      <div className="bg-white border-2 border-slate-100 rounded-3xl overflow-hidden shadow-sm">
        <div className="px-8 py-6 border-b border-slate-100">
          <h3 className="text-sm font-bold text-slate-700">Cooking Temperature Reference</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {["Use", "Fahrenheit", "Celsius"].map((h) => (
                  <th key={h} className="text-left px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {COOKING_TEMP_CHART.map((row) => (
                <tr key={row.food} className="hover:bg-slate-50/50">
                  <td className="px-6 py-3 font-semibold text-slate-600">{row.food}</td>
                  <td className="px-6 py-3 font-mono text-cyan-600">{row.f}</td>
                  <td className="px-6 py-3 font-mono text-slate-500">{row.c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Related Tools</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/tools/bmi-calculator" className="text-sm font-semibold text-pink-600 hover:text-pink-800 bg-pink-50 hover:bg-pink-100 px-4 py-2 rounded-xl transition-colors">
            BMI Calculator →
          </Link>
          <Link href="/tools/square-footage-calculator" className="text-sm font-semibold text-amber-600 hover:text-amber-800 bg-amber-50 hover:bg-amber-100 px-4 py-2 rounded-xl transition-colors">
            Square Footage Calculator →
          </Link>
          <Link href="/tools/decimal-to-fraction-calculator" className="text-sm font-semibold text-yellow-600 hover:text-yellow-800 bg-yellow-50 hover:bg-yellow-100 px-4 py-2 rounded-xl transition-colors">
            Decimal to Fraction Calculator →
          </Link>
        </div>
      </div>
    </div>
  );
}
