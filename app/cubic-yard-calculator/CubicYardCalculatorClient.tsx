"use client";

import React, { useState, useMemo } from "react";
import AreaShapePicker from "@/components/tools/yard-ui/AreaShapePicker";
import DepthPresetPicker from "@/components/tools/yard-ui/DepthPresetPicker";
import LiveShapeSvg from "@/components/tools/yard-ui/LiveShapeSvg";
import CoverageTable from "@/components/tools/yard-ui/CoverageTable";
import ShoppingListActions from "@/components/tools/yard-ui/ShoppingListActions";
import { AreaShape } from "@/lib/calculators/yard-materials/types";
import { calculateCubicYard } from "@/lib/calculators/yard-materials/calculators";
import { rectangleArea, circleArea, triangleArea } from "@/lib/calculators/yard-materials/math";
import { MATERIALS } from "@/lib/calculators/yard-materials/materials";

export default function CubicYardCalculatorClient() {
  const [shape, setShape] = useState<AreaShape>("rectangle");
  const [lengthFt, setLengthFt] = useState<number>(18);
  const [widthFt, setWidthFt] = useState<number>(18); // 324 sq ft benchmark
  const [diameterFt, setDiameterFt] = useState<number>(20);
  const [baseFt, setBaseFt] = useState<number>(20);
  const [heightFt, setHeightFt] = useState<number>(15);
  const [isMetric, setIsMetric] = useState<boolean>(false);
  const [depthInches, setDepthInches] = useState<number>(3);
  const [materialId, setMaterialId] = useState<string>("topsoil-moist");

  const totalSqFt = useMemo(() => {
    if (shape === "rectangle") return rectangleArea(lengthFt, widthFt);
    if (shape === "circle") return circleArea(diameterFt);
    if (shape === "triangle") return triangleArea(baseFt, heightFt);
    return 0;
  }, [shape, lengthFt, widthFt, diameterFt, baseFt, heightFt]);

  const result = useMemo(() => {
    return calculateCubicYard({
      squareFeet: totalSqFt,
      depthInches,
      materialId,
    });
  }, [totalSqFt, depthInches, materialId]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 space-y-8">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-emerald-950 text-sm leading-relaxed shadow-sm">
        <strong className="font-semibold text-emerald-900 block mb-0.5">Quick Answer:</strong>
        An area of {result.squareFeet} sq ft at {depthInches} inches deep requires{" "}
        <strong className="font-bold underline decoration-emerald-500">{result.cubicYards} cubic yards</strong>{" "}
        ({result.cubicFeet} cubic feet or {result.cubicMeters} m³), weighing approximately <strong>{result.totalTons} tons</strong> ({result.totalLbs.toLocaleString()} lbs) for {result.material.name}.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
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

          <div className="pt-2 border-t border-slate-100 space-y-4">
            <h2 className="text-base font-bold text-slate-900">
              2. Depth & Material Conversion
            </h2>

            <DepthPresetPicker
              depthInches={depthInches}
              onDepthChange={setDepthInches}
              isMetric={isMetric}
            />

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Material (Estimates Weight in Tons)
              </label>
              <select
                value={materialId}
                onChange={(e) => setMaterialId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              >
                {MATERIALS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} (~{m.lbsPerCubicYard.toLocaleString()} lbs/yd)
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 text-white p-6 shadow-md relative overflow-hidden">
            <div className="text-xs uppercase tracking-wider text-emerald-300 font-bold mb-1">
              Calculated Volume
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
                <span className="text-emerald-300/80 block">Cubic Meters:</span>
                <span className="text-base font-bold text-white">{result.cubicMeters} m³</span>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-white/10 p-3 backdrop-blur-sm border border-white/10 flex justify-between items-center text-xs">
              <span className="text-slate-200">Total Material Weight:</span>
              <strong className="text-white font-bold text-sm">
                {result.totalTons} Tons ({result.totalLbs.toLocaleString()} lbs)
              </strong>
            </div>

            <div className="mt-4">
              <ShoppingListActions
                toolName="Cubic Yard Calculator"
                items={[
                  { label: "Cubic Yards", value: `${result.cubicYards} cu yd` },
                  { label: "Cubic Feet", value: `${result.cubicFeet} cu ft` },
                  { label: "Material Weight", value: `${result.totalTons} tons (${result.totalLbs} lbs)` },
                ]}
                shareParams={{ l: lengthFt, w: widthFt, d: depthInches, m: materialId }}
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

      <CoverageTable materialName="Universal Volume" />
    </div>
  );
}
