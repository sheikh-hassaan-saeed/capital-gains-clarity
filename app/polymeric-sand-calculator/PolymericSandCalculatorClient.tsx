"use client";

import React, { useState, useMemo } from "react";
import AreaShapePicker from "@/components/tools/yard-ui/AreaShapePicker";
import ShoppingListActions from "@/components/tools/yard-ui/ShoppingListActions";
import { AreaShape } from "@/lib/calculators/yard-materials/types";
import { calculatePolymericSand } from "@/lib/calculators/yard-materials/calculators";
import { rectangleArea, circleArea, triangleArea } from "@/lib/calculators/yard-materials/math";

export default function PolymericSandCalculatorClient() {
  const [shape, setShape] = useState<AreaShape>("rectangle");
  const [lengthFt, setLengthFt] = useState<number>(20);
  const [widthFt, setWidthFt] = useState<number>(15); // 300 sq ft benchmark
  const [diameterFt, setDiameterFt] = useState<number>(20);
  const [baseFt, setBaseFt] = useState<number>(20);
  const [heightFt, setHeightFt] = useState<number>(15);
  const [isMetric, setIsMetric] = useState<boolean>(false);

  // Paver parameters
  const [paverSize, setPaverSize] = useState<string>("4x8");
  const [jointWidthInches, setJointWidthInches] = useState<number>(0.125); // 1/8"
  const [bagPrice, setBagPrice] = useState<number>(28);

  const totalSqFt = useMemo(() => {
    if (shape === "rectangle") return rectangleArea(lengthFt, widthFt);
    if (shape === "circle") return circleArea(diameterFt);
    if (shape === "triangle") return triangleArea(baseFt, heightFt);
    return 0;
  }, [shape, lengthFt, widthFt, diameterFt, baseFt, heightFt]);

  const { paverL, paverW, paverT } = useMemo(() => {
    if (paverSize === "6x6") return { paverL: 6, paverW: 6, paverT: 2.375 };
    if (paverSize === "12x12") return { paverL: 12, paverW: 12, paverT: 2 };
    if (paverSize === "16x16") return { paverL: 16, paverW: 16, paverT: 2 };
    return { paverL: 8, paverW: 4, paverT: 2.375 };
  }, [paverSize]);

  const result = useMemo(() => {
    return calculatePolymericSand({
      squareFeet: totalSqFt,
      paverLengthInches: paverL,
      paverWidthInches: paverW,
      paverThicknessInches: paverT,
      jointWidthInches,
      bagPrice,
    });
  }, [totalSqFt, paverL, paverW, paverT, jointWidthInches, bagPrice]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 space-y-8">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-emerald-950 text-sm leading-relaxed shadow-sm">
        <strong className="font-semibold text-emerald-900 block mb-0.5">Quick Answer:</strong>
        A 300 sq ft patio with 4×8 brick pavers and standard 1/8&quot; joints requires{" "}
        <strong className="font-bold underline decoration-emerald-500">{result.bagsNeeded} bags</strong> of polymeric sand (50 lbs each), covering approx {result.coveragePerBagSqFt} sq ft per bag.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
            1. Patio Dimensions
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
              2. Paver Size & Joint Width
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Paver Size
                </label>
                <select
                  value={paverSize}
                  onChange={(e) => setPaverSize(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="4x8">4&quot; × 8&quot; Brick Paver</option>
                  <option value="6x6">6&quot; × 6&quot; Square</option>
                  <option value="12x12">12&quot; × 12&quot; Large Paver</option>
                  <option value="16x16">16&quot; × 16&quot; Patio Slab</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Joint Width
                </label>
                <select
                  value={jointWidthInches}
                  onChange={(e) => setJointWidthInches(parseFloat(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                >
                  <option value={0.125}>1/8&quot; (Standard Tight)</option>
                  <option value={0.25}>1/4&quot; (Wide Joint)</option>
                  <option value={0.375}>3/8&quot; (Cobblestone)</option>
                  <option value={0.5}>1/2&quot; (Extra Wide / Flagstone)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Polymeric Sand Bag Price ($ / 50 lb bag)
              </label>
              <input
                type="number"
                min="0"
                value={bagPrice || ""}
                onChange={(e) => setBagPrice(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900"
                placeholder="e.g. 28"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 text-white p-6 shadow-md relative overflow-hidden">
            <div className="text-xs uppercase tracking-wider text-emerald-300 font-bold mb-1">
              Polymeric Sand Needed
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-white tracking-tight">
                {result.bagsNeeded}
              </span>
              <span className="text-xl text-emerald-200 font-semibold">Bags (50 lb)</span>
            </div>

            <div className="mt-4 space-y-2 border-t border-emerald-800/80 pt-4 text-xs">
              <div className="flex justify-between items-center text-slate-200">
                <span>Avg. Coverage per Bag:</span>
                <strong className="text-white font-bold">{result.coveragePerBagSqFt} sq ft / bag</strong>
              </div>
              <div className="flex justify-between items-center text-slate-200">
                <span>Total Sand Weight:</span>
                <strong className="text-white font-bold">{(result.bagsNeeded * 50).toLocaleString()} lbs</strong>
              </div>
              {bagPrice > 0 && (
                <div className="flex justify-between items-center pt-2 border-t border-white/10 text-emerald-200">
                  <span className="font-semibold">Estimated Sand Cost:</span>
                  <strong className="text-lg font-extrabold text-white">${result.totalCost.toFixed(2)}</strong>
                </div>
              )}
            </div>

            <div className="mt-4">
              <ShoppingListActions
                toolName="Polymeric Sand Calculator"
                items={[
                  { label: "50 lb Bags", value: `${result.bagsNeeded} bags` },
                  { label: "Total Weight", value: `${result.bagsNeeded * 50} lbs` },
                  { label: "Coverage per Bag", value: `${result.coveragePerBagSqFt} sq ft` },
                  { label: "Estimated Cost", value: `$${result.totalCost.toFixed(2)}` },
                ]}
                shareParams={{ l: lengthFt, w: widthFt, p: paverSize, j: jointWidthInches }}
              />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs space-y-2 text-slate-600">
            <strong className="font-bold text-slate-800 block">Pro Installation Tips:</strong>
            <ul className="list-disc pl-4 space-y-1">
              <li>Pavers must be 100% dry before sweeping sand.</li>
              <li>Vibrate the patio with a rubber-padded plate compactor to eliminate air pockets.</li>
              <li>Blow off all excess surface dust before misting with water.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
