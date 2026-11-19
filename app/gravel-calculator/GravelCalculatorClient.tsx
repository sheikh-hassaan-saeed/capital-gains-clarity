"use client";

import React, { useState, useMemo } from "react";
import AreaShapePicker from "@/components/tools/yard-ui/AreaShapePicker";
import DepthPresetPicker from "@/components/tools/yard-ui/DepthPresetPicker";
import LiveShapeSvg from "@/components/tools/yard-ui/LiveShapeSvg";
import CoverageTable from "@/components/tools/yard-ui/CoverageTable";
import ShoppingListActions from "@/components/tools/yard-ui/ShoppingListActions";
import { AreaShape } from "@/lib/calculators/yard-materials/types";
import { calculateGravel } from "@/lib/calculators/yard-materials/calculators";
import { rectangleArea, circleArea, triangleArea } from "@/lib/calculators/yard-materials/math";

const GRAVEL_PRESETS = [
  { value: 2, label: "2 in", tip: "Light walkway, path or mulch bed" },
  { value: 3, label: "3 in", tip: "Patio surface or French drain trench" },
  { value: 4, label: "4 in", tip: "Standard driveway surface or base" },
  { value: 6, label: "6 in", tip: "Heavy vehicle driveway sub-base" },
];

export default function GravelCalculatorClient() {
  const [shape, setShape] = useState<AreaShape>("rectangle");
  const [lengthFt, setLengthFt] = useState<number>(20);
  const [widthFt, setWidthFt] = useState<number>(10); // 200 sq ft benchmark
  const [diameterFt, setDiameterFt] = useState<number>(16);
  const [baseFt, setBaseFt] = useState<number>(20);
  const [heightFt, setHeightFt] = useState<number>(10);
  const [isMetric, setIsMetric] = useState<boolean>(false);
  const [depthInches, setDepthInches] = useState<number>(4);
  const [materialId, setMaterialId] = useState<string>("crushed-stone-57");
  const [addCompaction, setAddCompaction] = useState<boolean>(true);

  // Pricing inputs
  const [pricePerTon, setPricePerTon] = useState<number>(45);
  const [deliveryFee, setDeliveryFee] = useState<number>(65);

  const totalSqFt = useMemo(() => {
    if (shape === "rectangle") return rectangleArea(lengthFt, widthFt);
    if (shape === "circle") return circleArea(diameterFt);
    if (shape === "triangle") return triangleArea(baseFt, heightFt);
    return 0;
  }, [shape, lengthFt, widthFt, diameterFt, baseFt, heightFt]);

  const result = useMemo(() => {
    return calculateGravel({
      squareFeet: totalSqFt,
      depthInches,
      extraWastePercent: addCompaction ? 10 : 0,
      materialId,
      pricePerTon,
      deliveryFee,
    });
  }, [totalSqFt, depthInches, addCompaction, materialId, pricePerTon, deliveryFee]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 space-y-8">
      {/* Featured Snippet Box */}
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-emerald-950 text-sm leading-relaxed shadow-sm">
        <strong className="font-semibold text-emerald-900 block mb-0.5">Quick Answer:</strong>
        A 200 sq ft area at 4 inches deep needs{" "}
        <strong className="font-bold underline decoration-emerald-500">{result.totalTons} tons</strong>{" "}
        ({result.cubicYards} cubic yards) of crushed gravel ({result.bags50Lb} bags of 50 lbs), including 10% compaction.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Inputs */}
        <div className="lg:col-span-7 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
            1. Dimensions & Area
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

          <div className="pt-2 border-t border-slate-100">
            <h2 className="text-base font-bold text-slate-900 mb-3">
              2. Gravel Depth & Aggregate Type
            </h2>

            <DepthPresetPicker
              depthInches={depthInches}
              onDepthChange={setDepthInches}
              presets={GRAVEL_PRESETS}
              isMetric={isMetric}
            />

            <div className="mt-4">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Gravel Aggregate Type (Adjusts Density)
              </label>
              <select
                value={materialId}
                onChange={(e) => setMaterialId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              >
                <option value="crushed-stone-57">Crushed Stone #57 - 3/4&quot; Clean (1.35 tons/yd)</option>
                <option value="crusher-run">Crusher Run / Dense Grade Base (1.43 tons/yd)</option>
                <option value="pea-gravel">Pea Gravel - 3/8&quot; Smooth (1.30 tons/yd)</option>
                <option value="river-rock">River Rock - 1&quot;–3&quot; Round (1.35 tons/yd)</option>
                <option value="decomposed-granite">Decomposed Granite DG (1.40 tons/yd)</option>
                <option value="lava-rock">Lightweight Lava Rock (0.60 tons/yd)</option>
              </select>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-lg bg-slate-50 p-3 border border-slate-200">
              <div className="pr-4">
                <span className="text-xs font-semibold text-slate-800 block">Include 10% Extra for Compaction</span>
                <span className="text-[11px] text-slate-500">Crushed stone compresses when rolled or tamped</span>
              </div>
              <button
                type="button"
                onClick={() => setAddCompaction(!addCompaction)}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  addCompaction ? "bg-emerald-600" : "bg-slate-300"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    addCompaction ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {/* Price Estimator Inputs */}
            <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Price ($ / Ton)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-xs text-slate-400">$</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    value={pricePerTon || ""}
                    onChange={(e) => setPricePerTon(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-lg border border-slate-300 py-1.5 pl-6 pr-3 text-xs text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                    placeholder="e.g. 45"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Delivery Fee ($)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-xs text-slate-400">$</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    value={deliveryFee || ""}
                    onChange={(e) => setDeliveryFee(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-lg border border-slate-300 py-1.5 pl-6 pr-3 text-xs text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                    placeholder="e.g. 65"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Output Hero */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 text-white p-6 shadow-md relative overflow-hidden">
            <div className="text-xs uppercase tracking-wider text-emerald-300 font-bold mb-1">
              Gravel Order Quantity
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-white tracking-tight">
                {result.totalTons}
              </span>
              <span className="text-xl text-emerald-200 font-semibold">Tons</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-800/80 pt-4 text-xs">
              <div>
                <span className="text-emerald-300/80 block">Cubic Yards:</span>
                <span className="text-base font-bold text-white">{result.cubicYards} cu yd</span>
              </div>
              <div>
                <span className="text-emerald-300/80 block">Total Weight (lbs):</span>
                <span className="text-base font-bold text-white">{result.totalLbs.toLocaleString()} lbs</span>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-white/10 p-3 backdrop-blur-sm border border-white/10 flex justify-between items-center text-xs">
              <div>
                <span className="text-emerald-200 block">50 lb Retail Bags:</span>
                <span className="text-[11px] text-slate-300">If buying from store</span>
              </div>
              <strong className="text-base font-bold text-white">{result.bags50Lb} bags</strong>
            </div>

            {pricePerTon > 0 && (
              <div className="mt-3 rounded-xl bg-emerald-500/20 p-3 border border-emerald-500/30 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-emerald-100 font-semibold">Estimated Total Cost:</span>
                  <span className="text-lg font-extrabold text-white">${result.bulkByTonTotal.toFixed(2)}</span>
                </div>
                <div className="text-[11px] text-emerald-200/80 mt-0.5">
                  Includes {result.totalTons} tons @ ${pricePerTon}/ton + ${deliveryFee} delivery
                </div>
              </div>
            )}

            <div className="mt-4">
              <ShoppingListActions
                toolName="Gravel Calculator"
                items={[
                  { label: "Total Tons", value: `${result.totalTons} tons` },
                  { label: "Cubic Yards", value: `${result.cubicYards} cu yd` },
                  { label: "50 lb Bags", value: `${result.bags50Lb} bags` },
                  { label: "Material", value: result.material.name },
                ]}
                shareParams={{ l: lengthFt, w: widthFt, d: depthInches, shape }}
              />
            </div>
          </div>

          <LiveShapeSvg
            shape={shape}
            dim1={shape === "circle" ? diameterFt : shape === "triangle" ? baseFt : lengthFt}
            dim2={shape === "circle" ? 0 : shape === "triangle" ? heightFt : widthFt}
            depthInches={depthInches}
            isMetric={isMetric}
            materialName={result.material.name}
          />
        </div>
      </div>

      <CoverageTable materialName="Gravel" />
    </div>
  );
}
