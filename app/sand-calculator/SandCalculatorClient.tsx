"use client";

import React, { useState, useMemo } from "react";
import AreaShapePicker from "@/components/tools/yard-ui/AreaShapePicker";
import DepthPresetPicker from "@/components/tools/yard-ui/DepthPresetPicker";
import LiveShapeSvg from "@/components/tools/yard-ui/LiveShapeSvg";
import BulkVsBagComparison from "@/components/tools/yard-ui/BulkVsBagComparison";
import CoverageTable from "@/components/tools/yard-ui/CoverageTable";
import ShoppingListActions from "@/components/tools/yard-ui/ShoppingListActions";
import { AreaShape } from "@/lib/calculators/yard-materials/types";
import { calculateSand } from "@/lib/calculators/yard-materials/calculators";
import { rectangleArea, circleArea, triangleArea } from "@/lib/calculators/yard-materials/math";

const SAND_PRESETS = [
  { value: 1, label: "1 in", tip: "Standard paver screed bedding layer" },
  { value: 2, label: "2 in", tip: "Above-ground pool sand base" },
  { value: 4, label: "4 in", tip: "Shallow sandbox or pipe bedding" },
  { value: 6, label: "6 in", tip: "Deep sandbox or volleyball court" },
];

export default function SandCalculatorClient() {
  const [shape, setShape] = useState<AreaShape>("rectangle");
  const [lengthFt, setLengthFt] = useState<number>(8);
  const [widthFt, setWidthFt] = useState<number>(8); // 64 sq ft sandbox benchmark
  const [diameterFt, setDiameterFt] = useState<number>(15);
  const [baseFt, setBaseFt] = useState<number>(10);
  const [heightFt, setHeightFt] = useState<number>(8);
  const [isMetric, setIsMetric] = useState<boolean>(false);
  const [depthInches, setDepthInches] = useState<number>(6);
  const [materialId, setMaterialId] = useState<string>("play-sand");
  const [addWaste, setAddWaste] = useState<boolean>(true);

  const totalSqFt = useMemo(() => {
    if (shape === "rectangle") return rectangleArea(lengthFt, widthFt);
    if (shape === "circle") return circleArea(diameterFt);
    if (shape === "triangle") return triangleArea(baseFt, heightFt);
    return 0;
  }, [shape, lengthFt, widthFt, diameterFt, baseFt, heightFt]);

  const result = useMemo(() => {
    return calculateSand({
      squareFeet: totalSqFt,
      depthInches,
      extraWastePercent: addWaste ? 10 : 0,
      materialId,
    });
  }, [totalSqFt, depthInches, addWaste, materialId]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 space-y-8">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-emerald-950 text-sm leading-relaxed shadow-sm">
        <strong className="font-semibold text-emerald-900 block mb-0.5">Quick Answer:</strong>
        An 8 × 8 ft sandbox at 6 inches deep requires{" "}
        <strong className="font-bold underline decoration-emerald-500">{result.cubicYards} cubic yards</strong>{" "}
        of sand ({result.totalTons} tons), which equals approximately <strong>{result.bags50Lb} bags (50 lbs each)</strong> with 10% allowance.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
            1. Area Dimensions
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
              2. Sand Depth & Variety
            </h2>

            <DepthPresetPicker
              depthInches={depthInches}
              onDepthChange={setDepthInches}
              presets={SAND_PRESETS}
              isMetric={isMetric}
            />

            <div className="mt-4">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Sand Type (Density Selection)
              </label>
              <select
                value={materialId}
                onChange={(e) => setMaterialId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              >
                <option value="play-sand">Play Sand - Washed Fine (~2,700 lbs/yd)</option>
                <option value="mason-sand">Mason Sand - Smooth Pools/Mortar (~2,600 lbs/yd)</option>
                <option value="concrete-sand">Coarse Concrete Bedding Sand (~2,800 lbs/yd)</option>
                <option value="sand-wet">Compacted Wet Sand (~3,000 lbs/yd)</option>
              </select>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-lg bg-slate-50 p-3 border border-slate-200">
              <div className="pr-4">
                <span className="text-xs font-semibold text-slate-800 block">Include 10% Extra for Grading</span>
                <span className="text-[11px] text-slate-500">Accounts for uneven base ground and edge spillage</span>
              </div>
              <button
                type="button"
                onClick={() => setAddWaste(!addWaste)}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  addWaste ? "bg-emerald-600" : "bg-slate-300"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    addWaste ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 text-white p-6 shadow-md relative overflow-hidden">
            <div className="text-xs uppercase tracking-wider text-emerald-300 font-bold mb-1">
              Sand Required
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
                <span className="text-emerald-300/80 block">Cubic Feet:</span>
                <span className="text-base font-bold text-white">{result.cubicFeet} cu ft</span>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-white/10 p-3 backdrop-blur-sm border border-white/10 flex justify-between items-center text-xs">
              <div>
                <span className="text-emerald-200 block">50 lb Store Bags:</span>
                <span className="text-[11px] text-slate-300">Quikrete / Sakrete size</span>
              </div>
              <strong className="text-base font-bold text-white">{result.bags50Lb} bags</strong>
            </div>

            <div className="mt-4">
              <ShoppingListActions
                toolName="Sand Calculator"
                items={[
                  { label: "Total Tons", value: `${result.totalTons} tons` },
                  { label: "Cubic Yards", value: `${result.cubicYards} cu yd` },
                  { label: "50 lb Bags", value: `${result.bags50Lb} bags` },
                  { label: "Sand Type", value: result.material.name },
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

      <BulkVsBagComparison
        cubicYards={result.cubicYards}
        cubicFeet={result.cubicFeet}
        bagSizeCuFt={0.5}
        defaultBulkPrice={42}
        defaultBagPrice={4.75}
      />

      <CoverageTable materialName="Sand" />
    </div>
  );
}
