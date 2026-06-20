"use client";

import { useMemo, useState } from "react";
import { Ruler, AlertTriangle, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import CopyButton from "@/components/tools/CopyButton";

type Shape = "rectangle" | "triangle" | "circle" | "lshape" | "custom";

const SHAPES: { id: Shape; label: string }[] = [
  { id: "rectangle", label: "Rectangle" },
  { id: "triangle", label: "Triangle" },
  { id: "circle", label: "Circle" },
  { id: "lshape", label: "L-Shape" },
  { id: "custom", label: "Custom Polygon" },
];

const SQFT_TO_SQM = 0.092903;
const SQFT_TO_SQYD = 1 / 9;
const SQFT_TO_ACRE = 1 / 43560;

interface Segment {
  id: number;
  length: number;
  width: number;
}

export default function SquareFootageClient() {
  const [shape, setShape] = useState<Shape>("rectangle");

  const [rectLength, setRectLength] = useState(12);
  const [rectWidth, setRectWidth] = useState(10);

  const [triBase, setTriBase] = useState(12);
  const [triHeight, setTriHeight] = useState(8);

  const [circleRadius, setCircleRadius] = useState(6);

  const [lLength1, setLLength1] = useState(12);
  const [lWidth1, setLWidth1] = useState(10);
  const [lLength2, setLLength2] = useState(6);
  const [lWidth2, setLWidth2] = useState(5);

  const [segments, setSegments] = useState<Segment[]>([
    { id: 1, length: 12, width: 10 },
    { id: 2, length: 6, width: 5 },
  ]);

  const addSegment = () => {
    setSegments((prev) => [...prev, { id: Date.now(), length: 5, width: 5 }]);
  };
  const removeSegment = (id: number) => {
    setSegments((prev) => prev.filter((s) => s.id !== id));
  };
  const updateSegment = (id: number, field: "length" | "width", value: number) => {
    setSegments((prev) => prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
  };

  const result = useMemo(() => {
    let areaSqFt = 0;

    if (shape === "rectangle") {
      if (rectLength <= 0 || rectWidth <= 0) return { error: "Length and width must be greater than zero." };
      areaSqFt = rectLength * rectWidth;
    } else if (shape === "triangle") {
      if (triBase <= 0 || triHeight <= 0) return { error: "Base and height must be greater than zero." };
      areaSqFt = 0.5 * triBase * triHeight;
    } else if (shape === "circle") {
      if (circleRadius <= 0) return { error: "Radius must be greater than zero." };
      areaSqFt = Math.PI * circleRadius * circleRadius;
    } else if (shape === "lshape") {
      if (lLength1 <= 0 || lWidth1 <= 0 || lLength2 <= 0 || lWidth2 <= 0) {
        return { error: "All L-shape dimensions must be greater than zero." };
      }
      areaSqFt = lLength1 * lWidth1 + lLength2 * lWidth2;
    } else {
      if (segments.length === 0) return { error: "Add at least one rectangle segment." };
      for (const s of segments) {
        if (s.length <= 0 || s.width <= 0) return { error: "All segment dimensions must be greater than zero." };
      }
      areaSqFt = segments.reduce((sum, s) => sum + s.length * s.width, 0);
    }

    return {
      error: null,
      sqft: areaSqFt,
      sqm: areaSqFt * SQFT_TO_SQM,
      sqyd: areaSqFt * SQFT_TO_SQYD,
      acres: areaSqFt * SQFT_TO_ACRE,
    };
  }, [shape, rectLength, rectWidth, triBase, triHeight, circleRadius, lLength1, lWidth1, lLength2, lWidth2, segments]);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 space-y-10">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Inputs */}
        <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-800">Room Shape</h2>

          <div className="flex flex-wrap gap-2">
            {SHAPES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setShape(s.id)}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  shape === s.id ? "bg-amber-500 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {shape === "rectangle" && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2">Length (ft)</label>
                <input type="number" value={rectLength} onChange={(e) => setRectLength(Number(e.target.value))} min={0} step={0.5} placeholder="12" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-amber-400 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2">Width (ft)</label>
                <input type="number" value={rectWidth} onChange={(e) => setRectWidth(Number(e.target.value))} min={0} step={0.5} placeholder="10" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-amber-400 transition-colors" />
              </div>
            </div>
          )}

          {shape === "triangle" && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2">Base (ft)</label>
                <input type="number" value={triBase} onChange={(e) => setTriBase(Number(e.target.value))} min={0} step={0.5} placeholder="12" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-amber-400 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2">Height (ft)</label>
                <input type="number" value={triHeight} onChange={(e) => setTriHeight(Number(e.target.value))} min={0} step={0.5} placeholder="8" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-amber-400 transition-colors" />
              </div>
            </div>
          )}

          {shape === "circle" && (
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-2">Radius (ft)</label>
              <input type="number" value={circleRadius} onChange={(e) => setCircleRadius(Number(e.target.value))} min={0} step={0.5} placeholder="6" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-amber-400 transition-colors" />
            </div>
          )}

          {shape === "lshape" && (
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Main Rectangle</p>
                <div className="grid grid-cols-2 gap-4">
                  <input type="number" value={lLength1} onChange={(e) => setLLength1(Number(e.target.value))} min={0} step={0.5} placeholder="Length (ft)" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-amber-400 transition-colors" />
                  <input type="number" value={lWidth1} onChange={(e) => setLWidth1(Number(e.target.value))} min={0} step={0.5} placeholder="Width (ft)" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-amber-400 transition-colors" />
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Extension Rectangle</p>
                <div className="grid grid-cols-2 gap-4">
                  <input type="number" value={lLength2} onChange={(e) => setLLength2(Number(e.target.value))} min={0} step={0.5} placeholder="Length (ft)" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-amber-400 transition-colors" />
                  <input type="number" value={lWidth2} onChange={(e) => setLWidth2(Number(e.target.value))} min={0} step={0.5} placeholder="Width (ft)" className="w-full border-2 border-slate-100 rounded-xl py-3 px-4 text-slate-800 font-semibold focus:outline-none focus:border-amber-400 transition-colors" />
                </div>
              </div>

              {/* L-shape diagram */}
              <svg viewBox="0 0 160 120" className="w-full max-w-[200px] mx-auto">
                <polygon points="10,10 100,10 100,60 150,60 150,110 10,110" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
                <text x="50" y="95" fontSize="10" fill="#92400e">{lLength1} x {lWidth1}</text>
                <text x="110" y="85" fontSize="10" fill="#92400e">{lLength2} x {lWidth2}</text>
              </svg>
            </div>
          )}

          {shape === "custom" && (
            <div className="space-y-4">
              <p className="text-[11px] text-slate-400">Break your irregular room into rectangle segments and add up their areas.</p>
              {segments.map((s, i) => (
                <div key={s.id} className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-400 w-12">Seg {i + 1}</span>
                  <input type="number" value={s.length} onChange={(e) => updateSegment(s.id, "length", Number(e.target.value))} min={0} step={0.5} placeholder="Length" className="w-full border-2 border-slate-100 rounded-xl py-2.5 px-3 text-slate-800 font-semibold focus:outline-none focus:border-amber-400 transition-colors text-sm" />
                  <input type="number" value={s.width} onChange={(e) => updateSegment(s.id, "width", Number(e.target.value))} min={0} step={0.5} placeholder="Width" className="w-full border-2 border-slate-100 rounded-xl py-2.5 px-3 text-slate-800 font-semibold focus:outline-none focus:border-amber-400 transition-colors text-sm" />
                  <button type="button" onClick={() => removeSegment(s.id)} className="text-slate-400 hover:text-red-500 p-2">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button type="button" onClick={addSegment} className="flex items-center gap-1.5 text-sm font-bold text-amber-600 hover:text-amber-800">
                <Plus className="w-4 h-4" /> Add segment
              </button>
            </div>
          )}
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
              <div className="border-2 border-amber-200 bg-amber-50 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <Ruler className="w-5 h-5 text-amber-600" />
                    <span className="text-sm font-bold text-amber-600">Total Square Footage</span>
                  </div>
                  <CopyButton value={`${result.sqft!.toFixed(2)} sq ft`} />
                </div>
                <p className="text-4xl font-bold text-slate-900">{result.sqft!.toFixed(2)}<span className="text-lg font-semibold text-slate-400"> sq ft</span></p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white rounded-2xl p-4 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Sq Meters</p>
                  <p className="text-lg font-bold text-slate-800">{result.sqm!.toFixed(2)}</p>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Sq Yards</p>
                  <p className="text-lg font-bold text-slate-800">{result.sqyd!.toFixed(2)}</p>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Acres</p>
                  <p className="text-lg font-bold text-slate-800">{result.acres!.toFixed(4)}</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Related Tools</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/tools/decimal-to-fraction-calculator" className="text-sm font-semibold text-yellow-600 hover:text-yellow-800 bg-yellow-50 hover:bg-yellow-100 px-4 py-2 rounded-xl transition-colors">
            Decimal to Fraction Calculator →
          </Link>
          <Link href="/tools/percentage-increase-calculator" className="text-sm font-semibold text-fuchsia-600 hover:text-fuchsia-800 bg-fuchsia-50 hover:bg-fuchsia-100 px-4 py-2 rounded-xl transition-colors">
            Percentage Increase Calculator →
          </Link>
          <Link href="/tools/temperature-converter" className="text-sm font-semibold text-cyan-600 hover:text-cyan-800 bg-cyan-50 hover:bg-cyan-100 px-4 py-2 rounded-xl transition-colors">
            Temperature Converter →
          </Link>
        </div>
      </div>
    </div>
  );
}
