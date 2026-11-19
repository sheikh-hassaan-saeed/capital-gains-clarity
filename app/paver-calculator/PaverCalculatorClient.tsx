"use client";

import React, { useState, useMemo } from "react";
import AreaShapePicker from "@/components/tools/yard-ui/AreaShapePicker";
import LiveShapeSvg from "@/components/tools/yard-ui/LiveShapeSvg";
import ShoppingListActions from "@/components/tools/yard-ui/ShoppingListActions";
import { AreaShape } from "@/lib/calculators/yard-materials/types";
import { calculatePaver } from "@/lib/calculators/yard-materials/calculators";
import { rectangleArea, circleArea, triangleArea } from "@/lib/calculators/yard-materials/math";

export default function PaverCalculatorClient() {
  const [shape, setShape] = useState<AreaShape>("rectangle");
  const [lengthFt, setLengthFt] = useState<number>(12);
  const [widthFt, setWidthFt] = useState<number>(10); // 120 sq ft benchmark
  const [diameterFt, setDiameterFt] = useState<number>(14);
  const [baseFt, setBaseFt] = useState<number>(15);
  const [heightFt, setHeightFt] = useState<number>(12);
  const [isMetric, setIsMetric] = useState<boolean>(false);

  // Paver params
  const [paverType, setPaverType] = useState<string>("4x8");
  const [baseDepthInches, setBaseDepthInches] = useState<number>(4);
  const [wastePercent, setWastePercent] = useState<number>(10);

  const totalSqFt = useMemo(() => {
    if (shape === "rectangle") return rectangleArea(lengthFt, widthFt);
    if (shape === "circle") return circleArea(diameterFt);
    if (shape === "triangle") return triangleArea(baseFt, heightFt);
    return 0;
  }, [shape, lengthFt, widthFt, diameterFt, baseFt, heightFt]);

  const { paverL, paverW, paverT } = useMemo(() => {
    if (paverType === "6x6") return { paverL: 6, paverW: 6, paverT: 2.375 };
    if (paverType === "6x9") return { paverL: 9, paverW: 6, paverT: 2.375 };
    if (paverType === "12x12") return { paverL: 12, paverW: 12, paverT: 2 };
    return { paverL: 8, paverW: 4, paverT: 2.375 };
  }, [paverType]);

  const result = useMemo(() => {
    return calculatePaver({
      squareFeet: totalSqFt,
      paverLengthInches: paverL,
      paverWidthInches: paverW,
      paverThicknessInches: paverT,
      wastePercent,
      baseDepthInches,
      beddingDepthInches: 1,
    });
  }, [totalSqFt, paverL, paverW, paverT, wastePercent, baseDepthInches]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 space-y-8">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-emerald-950 text-sm leading-relaxed shadow-sm">
        <strong className="font-semibold text-emerald-900 block mb-0.5">Quick Answer:</strong>
        A 120 sq ft patio with 4×8 brick pavers needs{" "}
        <strong className="font-bold underline decoration-emerald-500">{result.pavers.grossCount} pavers</strong>{" "}
        (including {wastePercent}% cut waste), plus <strong>{result.baseGravel.tons} tons</strong> of base gravel and{" "}
        <strong>{result.beddingSand.tons} tons</strong> of bedding sand.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
            1. Paved Dimensions & Area
          </h2>

          <AreaShapePicker
            shape={shape}
            onShapeChange={setShape}
            lengthFt={lengthFt}
            onLengthChange={setLengthFt}
            widthFt={widthFt}
            onWidthChange={setWidthFt}
            diameterFt={diameterFt}
            onDiameterChange={setDiameterFt}
            baseFt={baseFt}
            onBaseChange={setBaseFt}
            heightFt={heightFt}
            onHeightChange={setHeightFt}
            isMetric={isMetric}
            onUnitToggle={setIsMetric}
            totalSqFt={totalSqFt}
          />

          <div className="pt-2 border-t border-slate-100 space-y-4">
            <h2 className="text-base font-bold text-slate-900">
              2. Paver & Base Specifications
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Paver Size
                </label>
                <select
                  value={paverType}
                  onChange={(e) => setPaverType(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="4x8">4&quot; × 8&quot; Standard Brick</option>
                  <option value="6x6">6&quot; × 6&quot; Square</option>
                  <option value="6x9">6&quot; × 9&quot; Modular</option>
                  <option value="12x12">12&quot; × 12&quot; Large Paver</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Base Gravel Depth
                </label>
                <select
                  value={baseDepthInches}
                  onChange={(e) => setBaseDepthInches(parseFloat(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                >
                  <option value={4}>4&quot; (Standard Patio / Walkway)</option>
                  <option value={6}>6&quot; (Heavy Patio / Soft Ground)</option>
                  <option value={8}>8&quot; (Driveway Vehicle Sub-Base)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Cutting & Edge Waste Allowance
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[5, 10, 15].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWastePercent(w)}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
                      wastePercent === w
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    +{w}% {w === 10 && "(Recommended)"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 text-white p-6 shadow-md relative overflow-hidden">
            <div className="text-xs uppercase tracking-wider text-emerald-300 font-bold mb-1">
              Pavers to Order
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-white tracking-tight">
                {result.pavers.grossCount}
              </span>
              <span className="text-xl text-emerald-200 font-semibold">Pavers</span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Net count: {result.pavers.netCount} + {wastePercent}% for cut edges ({result.pavers.grossCount - result.pavers.netCount} spare)
            </p>

            {/* Complete Layers Breakdown */}
            <div className="mt-4 space-y-2 border-t border-emerald-800/80 pt-4 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-white/10">
                <span className="text-slate-300">Crushed Stone Base ({baseDepthInches}&quot;):</span>
                <strong className="text-white font-bold">{result.baseGravel.tons} tons ({result.baseGravel.cubicYards} cu yd)</strong>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-white/10">
                <span className="text-slate-300">Coarse Bedding Sand (1&quot;):</span>
                <strong className="text-white font-bold">{result.beddingSand.tons} tons ({result.beddingSand.cubicYards} cu yd)</strong>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-300">Polymeric Joint Sand:</span>
                <strong className="text-white font-bold">{result.polymericSand.bags} bags (50 lb)</strong>
              </div>
            </div>

            <div className="mt-4">
              <ShoppingListActions
                toolName="Paver Calculator"
                items={[
                  { label: "Total Pavers", value: `${result.pavers.grossCount} units` },
                  { label: "Base Gravel (Crusher Run)", value: `${result.baseGravel.tons} tons` },
                  { label: "Bedding Sand", value: `${result.beddingSand.tons} tons` },
                  { label: "Polymeric Sand", value: `${result.polymericSand.bags} bags` },
                ]}
                shareParams={{ l: lengthFt, w: widthFt, p: paverType, b: baseDepthInches }}
              />
            </div>
          </div>

          <LiveShapeSvg
            shape={shape}
            dim1={shape === "circle" ? diameterFt : shape === "triangle" ? baseFt : lengthFt}
            dim2={shape === "circle" ? 0 : shape === "triangle" ? heightFt : widthFt}
            depthInches={baseDepthInches + 1 + paverT}
            materialName="Complete Paver Assembly"
          />
        </div>
      </div>
    </div>
  );
}
