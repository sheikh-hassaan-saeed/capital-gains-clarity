"use client";

import React, { useState, useMemo } from "react";
import AreaShapePicker from "@/components/tools/yard-ui/AreaShapePicker";
import DepthPresetPicker from "@/components/tools/yard-ui/DepthPresetPicker";
import LiveShapeSvg from "@/components/tools/yard-ui/LiveShapeSvg";
import BulkVsBagComparison from "@/components/tools/yard-ui/BulkVsBagComparison";
import CoverageTable from "@/components/tools/yard-ui/CoverageTable";
import ShoppingListActions from "@/components/tools/yard-ui/ShoppingListActions";
import { AreaShape } from "@/lib/calculators/yard-materials/types";
import { calculateMulch } from "@/lib/calculators/yard-materials/calculators";
import { rectangleArea, circleArea, triangleArea } from "@/lib/calculators/yard-materials/math";

export default function MulchCalculatorClient() {
  const [shape, setShape] = useState<AreaShape>("rectangle");
  const [lengthFt, setLengthFt] = useState<number>(10);
  const [widthFt, setWidthFt] = useState<number>(10);
  const [diameterFt, setDiameterFt] = useState<number>(10);
  const [baseFt, setBaseFt] = useState<number>(10);
  const [heightFt, setHeightFt] = useState<number>(6);
  const [isMetric, setIsMetric] = useState<boolean>(false);
  const [depthInches, setDepthInches] = useState<number>(3);
  const [materialId, setMaterialId] = useState<string>("bark-mulch");
  const [addSettlingWaste, setAddSettlingWaste] = useState<boolean>(false);

  // Compute total area in sq ft
  const totalSqFt = useMemo(() => {
    if (shape === "rectangle") return rectangleArea(lengthFt, widthFt);
    if (shape === "circle") return circleArea(diameterFt);
    if (shape === "triangle") return triangleArea(baseFt, heightFt);
    return 0;
  }, [shape, lengthFt, widthFt, diameterFt, baseFt, heightFt]);

  // Compute mulch volume and outputs
  const result = useMemo(() => {
    return calculateMulch({
      squareFeet: totalSqFt,
      depthInches,
      extraWastePercent: addSettlingWaste ? 10 : 0,
      materialId,
    });
  }, [totalSqFt, depthInches, addSettlingWaste, materialId]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 space-y-8">
      {/* Quick Answer Snippet Box (Targets Google Featured Snippet) */}
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-emerald-950 text-sm leading-relaxed shadow-sm">
        <strong className="font-semibold text-emerald-900 block mb-0.5">Quick Answer:</strong>
        A standard 10 × 10 ft garden bed (100 sq ft) at a 3-inch depth requires{" "}
        <strong className="font-bold underline decoration-emerald-500">0.93 cubic yards</strong> of mulch, which equals{" "}
        <strong>25 cubic feet</strong> or <strong>13 bags (2 cu ft each)</strong>.
      </div>

      {/* Main Two-Column Calculator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Inputs (7 Cols) */}
        <div className="lg:col-span-7 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
            1. Bed Dimensions & Area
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
              2. Mulch Depth & Material
            </h2>

            <DepthPresetPicker
              depthInches={depthInches}
              onDepthChange={setDepthInches}
              isMetric={isMetric}
            />

            {/* Material Picker */}
            <div className="mt-4">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Mulch Material Type
              </label>
              <select
                value={materialId}
                onChange={(e) => setMaterialId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              >
                <option value="bark-mulch">Shredded Hardwood / Bark (~700 lbs/yd)</option>
                <option value="wood-chips">Cedar Wood Chips (~500 lbs/yd)</option>
                <option value="pine-bark-nuggets">Pine Bark Nuggets (~600 lbs/yd)</option>
                <option value="rubber-mulch">Rubber Playground Mulch (~450 lbs/yd)</option>
              </select>
            </div>

            {/* 10% Waste Switch */}
            <div className="mt-4 flex items-center justify-between rounded-lg bg-slate-50 p-3 border border-slate-200">
              <div className="pr-4">
                <span className="text-xs font-semibold text-slate-800 block">Add 10% for Settling & Slopes</span>
                <span className="text-[11px] text-slate-500">Recommended for fresh wood bark mulch</span>
              </div>
              <button
                type="button"
                onClick={() => setAddSettlingWaste(!addSettlingWaste)}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  addSettlingWaste ? "bg-emerald-600" : "bg-slate-300"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    addSettlingWaste ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Live Results Hero & Diagram (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Primary Result Hero */}
          <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-900 to-slate-900 text-white p-6 shadow-md relative overflow-hidden">
            <div className="text-xs uppercase tracking-wider text-emerald-300 font-bold mb-1">
              Estimated Mulch Needed
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-white tracking-tight">
                {result.cubicYards}
              </span>
              <span className="text-xl text-emerald-200 font-semibold">Cubic Yards</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-800/80 pt-4 text-xs">
              <div>
                <span className="text-emerald-300/80 block">Cubic Feet:</span>
                <span className="text-base font-bold text-white">{result.cubicFeet} cu ft</span>
              </div>
              <div>
                <span className="text-emerald-300/80 block">Est. Total Weight:</span>
                <span className="text-base font-bold text-white">
                  {result.totalLbs.toLocaleString()} lbs ({result.totalTons} tons)
                </span>
              </div>
            </div>

            {/* Bag Breakdown */}
            <div className="mt-4 rounded-xl bg-white/10 p-3 backdrop-blur-sm border border-white/10">
              <span className="text-xs font-semibold text-emerald-200 block mb-1">
                If buying retail bags:
              </span>
              <div className="flex justify-between items-center text-xs font-medium text-slate-100">
                <span>Standard 2 cu ft Bags:</span>
                <strong className="text-sm font-bold text-white">{result.bags2CuFt} bags</strong>
              </div>
              <div className="flex justify-between items-center text-xs font-medium text-slate-100 mt-1">
                <span>Large 3 cu ft Bags:</span>
                <strong className="text-sm font-bold text-white">{result.bags3CuFt} bags</strong>
              </div>
            </div>

            {/* Shopping actions */}
            <div className="mt-4">
              <ShoppingListActions
                toolName="Mulch Calculator"
                items={[
                  { label: "Cubic Yards", value: `${result.cubicYards} cu yd` },
                  { label: "Cubic Feet", value: `${result.cubicFeet} cu ft` },
                  { label: "2 cu ft Bags", value: `${result.bags2CuFt} bags` },
                  { label: "Estimated Weight", value: `${result.totalLbs} lbs` },
                ]}
                shareParams={{
                  l: lengthFt,
                  w: widthFt,
                  d: depthInches,
                  shape,
                }}
              />
            </div>
          </div>

          {/* Live SVG Schematic */}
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

      {/* Bags vs Bulk Interactive Cost Comparison */}
      <BulkVsBagComparison
        cubicYards={result.cubicYards}
        cubicFeet={result.cubicFeet}
        bagSizeCuFt={2}
        defaultBulkPrice={45}
        defaultBagPrice={4.5}
      />

      {/* Precomputed Coverage Grid */}
      <CoverageTable materialName="Mulch" />
    </div>
  );
}
