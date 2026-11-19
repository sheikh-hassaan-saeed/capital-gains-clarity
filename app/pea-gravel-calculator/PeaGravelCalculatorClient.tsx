"use client";

import React, { useState, useMemo } from "react";
import AreaShapePicker from "@/components/tools/yard-ui/AreaShapePicker";
import DepthPresetPicker from "@/components/tools/yard-ui/DepthPresetPicker";
import LiveShapeSvg from "@/components/tools/yard-ui/LiveShapeSvg";
import BulkVsBagComparison from "@/components/tools/yard-ui/BulkVsBagComparison";
import CoverageTable from "@/components/tools/yard-ui/CoverageTable";
import ShoppingListActions from "@/components/tools/yard-ui/ShoppingListActions";
import { AreaShape } from "@/lib/calculators/yard-materials/types";
import { calculatePeaGravel } from "@/lib/calculators/yard-materials/calculators";
import { rectangleArea, circleArea, triangleArea } from "@/lib/calculators/yard-materials/math";

const PEA_GRAVEL_PRESETS = [
  { value: 2, label: "2 in", tip: "Light decorative cover & stepping stones" },
  { value: 2.5, label: "2.5 in", tip: "Recommended walkway & path depth" },
  { value: 3, label: "3 in", tip: "Fire pit patio or dog run" },
  { value: 4, label: "4 in", tip: "Playground impact surface" },
];

export default function PeaGravelCalculatorClient() {
  const [shape, setShape] = useState<AreaShape>("rectangle");
  const [lengthFt, setLengthFt] = useState<number>(15);
  const [widthFt, setWidthFt] = useState<number>(10);
  const [diameterFt, setDiameterFt] = useState<number>(12);
  const [baseFt, setBaseFt] = useState<number>(15);
  const [heightFt, setHeightFt] = useState<number>(10);
  const [isMetric, setIsMetric] = useState<boolean>(false);
  const [depthInches, setDepthInches] = useState<number>(2.5);
  const [addWaste, setAddWaste] = useState<boolean>(true);

  const totalSqFt = useMemo(() => {
    if (shape === "rectangle") return rectangleArea(lengthFt, widthFt);
    if (shape === "circle") return circleArea(diameterFt);
    if (shape === "triangle") return triangleArea(baseFt, heightFt);
    return 0;
  }, [shape, lengthFt, widthFt, diameterFt, baseFt, heightFt]);

  const result = useMemo(() => {
    return calculatePeaGravel({
      squareFeet: totalSqFt,
      depthInches,
      extraWastePercent: addWaste ? 10 : 0,
    });
  }, [totalSqFt, depthInches, addWaste]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 space-y-8">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-emerald-950 text-sm leading-relaxed shadow-sm">
        <strong className="font-semibold text-emerald-900 block mb-0.5">Quick Answer:</strong>
        A 150 sq ft path at 2.5 inches depth needs{" "}
        <strong className="font-bold underline decoration-emerald-500">{result.totalTons} tons</strong>{" "}
        ({result.cubicYards} cubic yards) of pea gravel, or approximately <strong>{result.bags50Lb} bags (50 lbs each)</strong> with 10% extra.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
            1. Path & Area Dimensions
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
              2. Pea Gravel Depth
            </h2>

            <DepthPresetPicker
              depthInches={depthInches}
              onDepthChange={setDepthInches}
              presets={PEA_GRAVEL_PRESETS}
              isMetric={isMetric}
            />

            <div className="mt-4 flex items-center justify-between rounded-lg bg-slate-50 p-3 border border-slate-200">
              <div className="pr-4">
                <span className="text-xs font-semibold text-slate-800 block">Include 10% Extra for Settling</span>
                <span className="text-[11px] text-slate-500">Accounts for uneven sub-base and stone compaction</span>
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
              Pea Gravel Needed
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
                <span className="text-emerald-300/80 block">50 lb Bags:</span>
                <span className="text-base font-bold text-white">{result.bags50Lb} bags</span>
              </div>
            </div>

            <div className="mt-4">
              <ShoppingListActions
                toolName="Pea Gravel Calculator"
                items={[
                  { label: "Total Tons", value: `${result.totalTons} tons` },
                  { label: "Cubic Yards", value: `${result.cubicYards} cu yd` },
                  { label: "50 lb Bags", value: `${result.bags50Lb} bags` },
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
            materialName="Pea Gravel (3/8 in)"
          />
        </div>
      </div>

      <BulkVsBagComparison
        cubicYards={result.cubicYards}
        cubicFeet={result.cubicFeet}
        bagSizeCuFt={0.5}
        defaultBulkPrice={50}
        defaultBagPrice={4.8}
      />

      <CoverageTable materialName="Pea Gravel" />
    </div>
  );
}
