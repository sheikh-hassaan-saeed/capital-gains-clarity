"use client";

import { useMemo, useState } from "react";
import { HeartPulse, AlertTriangle } from "lucide-react";
import Link from "next/link";
import CopyButton from "@/components/tools/CopyButton";

type UnitSystem = "imperial" | "metric";
type Sex = "female" | "male";

function categoryFor(bmi: number): { label: string; color: string; position: number } {
  if (bmi < 18.5) return { label: "Underweight", color: "text-blue-600 bg-blue-50", position: (bmi / 18.5) * 25 };
  if (bmi < 25) return { label: "Normal", color: "text-emerald-600 bg-emerald-50", position: 25 + ((bmi - 18.5) / 6.5) * 25 };
  if (bmi < 30) return { label: "Overweight", color: "text-amber-600 bg-amber-50", position: 50 + ((bmi - 25) / 5) * 25 };
  return { label: "Obese", color: "text-red-600 bg-red-50", position: Math.min(100, 75 + ((bmi - 30) / 10) * 25) };
}

export default function BMIClient() {
  const [unit, setUnit] = useState<UnitSystem>("imperial");
  const [feet, setFeet] = useState(5);
  const [inches, setInches] = useState(7);
  const [lbs, setLbs] = useState(150);
  const [cm, setCm] = useState(170);
  const [kg, setKg] = useState(68);
  const [age, setAge] = useState(30);
  const [sex, setSex] = useState<Sex>("female");

  const result = useMemo(() => {
    if (age < 0 || age > 120) return { error: "Enter a valid age between 0 and 120." };

    let bmi: number;
    let heightInches = 0;
    let heightCm = 0;

    if (unit === "imperial") {
      if (feet <= 0 || inches < 0 || lbs <= 0) return { error: "Height and weight must be greater than zero." };
      heightInches = feet * 12 + inches;
      bmi = (703 * lbs) / (heightInches * heightInches);
    } else {
      if (cm <= 0 || kg <= 0) return { error: "Height and weight must be greater than zero." };
      heightCm = cm;
      const heightM = cm / 100;
      bmi = kg / (heightM * heightM);
    }

    const category = categoryFor(bmi);

    let minWeight: number;
    let maxWeight: number;
    let weightUnit: string;

    if (unit === "imperial") {
      minWeight = (18.5 * heightInches * heightInches) / 703;
      maxWeight = (24.9 * heightInches * heightInches) / 703;
      weightUnit = "lb";
    } else {
      const heightM = heightCm / 100;
      minWeight = 18.5 * heightM * heightM;
      maxWeight = 24.9 * heightM * heightM;
      weightUnit = "kg";
    }

    return { error: null, bmi, category, minWeight, maxWeight, weightUnit };
  }, [unit, feet, inches, lbs, cm, kg, age]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 space-y-10">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Inputs */}
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-800">Your Details</h2>
            <div className="flex gap-2">
              <button type="button" onClick={() => setUnit("imperial")} className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${unit === "imperial" ? "bg-pink-500 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"}`}>
                Imperial
              </button>
              <button type="button" onClick={() => setUnit("metric")} className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${unit === "metric" ? "bg-pink-500 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"}`}>
                Metric
              </button>
            </div>
          </div>

          {unit === "imperial" ? (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2">Height</label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative">
                    <input type="number" value={feet} onChange={(e) => setFeet(Number(e.target.value))} min={0} placeholder="5" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-pink-400 transition-colors" />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">ft</span>
                  </div>
                  <div className="relative">
                    <input type="number" value={inches} onChange={(e) => setInches(Number(e.target.value))} min={0} max={11} placeholder="7" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-pink-400 transition-colors" />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">in</span>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2">Weight (lbs)</label>
                <input type="number" value={lbs} onChange={(e) => setLbs(Number(e.target.value))} min={0} placeholder="150" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-pink-400 transition-colors" />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2">Height (cm)</label>
                <input type="number" value={cm} onChange={(e) => setCm(Number(e.target.value))} min={0} placeholder="170" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-pink-400 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2">Weight (kg)</label>
                <input type="number" value={kg} onChange={(e) => setKg(Number(e.target.value))} min={0} placeholder="68" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-pink-400 transition-colors" />
              </div>
            </>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-2">Age</label>
              <input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} min={0} max={120} placeholder="30" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-pink-400 transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-2">Sex</label>
              <div className="flex gap-2">
                <button type="button" onClick={() => setSex("female")} className={`flex-1 px-3 py-3 rounded-xl text-sm font-bold transition-colors ${sex === "female" ? "bg-pink-500 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"}`}>
                  Female
                </button>
                <button type="button" onClick={() => setSex("male")} className={`flex-1 px-3 py-3 rounded-xl text-sm font-bold transition-colors ${sex === "male" ? "bg-pink-500 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"}`}>
                  Male
                </button>
              </div>
            </div>
          </div>
          <p className="text-[11px] text-slate-400">Age and sex are recorded for context only. The standard BMI formula does not adjust based on these inputs.</p>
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
              <div className="border-2 border-pink-200 bg-pink-50 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <HeartPulse className="w-5 h-5 text-pink-600" />
                    <span className="text-sm font-bold text-pink-600">Your BMI</span>
                  </div>
                  <CopyButton value={`BMI ${result.bmi!.toFixed(1)} (${result.category!.label})`} />
                </div>
                <p className="text-4xl font-bold text-slate-900">{result.bmi!.toFixed(1)}</p>
                <span className={`inline-block mt-2 text-xs font-bold px-2.5 py-1 rounded-full ${result.category!.color}`}>{result.category!.label}</span>

                {/* Gauge */}
                <div className="mt-6">
                  <div
                    className="relative h-3 rounded-full"
                    style={{ background: "linear-gradient(to right, #60a5fa, #34d399, #fbbf24, #ef4444)" }}
                  >
                    <div
                      className="absolute -top-1.5 w-1 h-6 bg-slate-900 rounded-full shadow"
                      style={{ left: `${Math.min(100, Math.max(0, result.category!.position))}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1.5">
                    <span>Underweight</span>
                    <span>Normal</span>
                    <span>Overweight</span>
                    <span>Obese</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Healthy Weight Range</p>
                <p className="text-2xl font-bold text-slate-800">{result.minWeight!.toFixed(1)} – {result.maxWeight!.toFixed(1)} <span className="text-sm font-medium text-slate-400">{result.weightUnit}</span></p>
                <p className="text-[11px] text-slate-400 mt-1">Based on a BMI between 18.5 and 24.9 for your height</p>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Related Tools</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/tools/temperature-converter" className="text-sm font-semibold text-cyan-600 hover:text-cyan-800 bg-cyan-50 hover:bg-cyan-100 px-4 py-2 rounded-xl transition-colors">
            Temperature Converter →
          </Link>
          <Link href="/tools/age-calculator" className="text-sm font-semibold text-purple-600 hover:text-purple-800 bg-purple-50 hover:bg-purple-100 px-4 py-2 rounded-xl transition-colors">
            Age Calculator →
          </Link>
          <Link href="/tools/percentage-increase-calculator" className="text-sm font-semibold text-fuchsia-600 hover:text-fuchsia-800 bg-fuchsia-50 hover:bg-fuchsia-100 px-4 py-2 rounded-xl transition-colors">
            Percentage Increase Calculator →
          </Link>
        </div>
      </div>
    </div>
  );
}
