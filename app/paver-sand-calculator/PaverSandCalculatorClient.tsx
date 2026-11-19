"use client";

import React, { useState, useMemo } from "react";
import AreaShapePicker from "@/components/tools/yard-ui/AreaShapePicker";
import LiveShapeSvg from "@/components/tools/yard-ui/LiveShapeSvg";
import ShoppingListActions from "@/components/tools/yard-ui/ShoppingListActions";
import { AreaShape } from "@/lib/calculators/yard-materials/types";
import { calculatePaverSand } from "@/lib/calculators/yard-materials/calculators";
import { rectangleArea, circleArea, triangleArea } from "@/lib/calculators/yard-materials/math";

export default function PaverSandCalculatorClient() {
  const [shape, setShape] = useState<AreaShape>("rectangle");
  const [lengthFt, setLengthFt] = useState<number>(20);
  const [widthFt, setWidthFt] = useState<number>(10);
  const [diameterFt, setDiameterFt] = useState<number>(16);
  const [baseFt, setBaseFt] = useState<number>(20);
  const [heightFt, setHeightFt] = useState<number>(10);
  const [isMetric, setIsMetric] = useState<boolean>(false);

  // Bedding & Joint options
  const [beddingDepthInches, setBeddingDepthInches] = useState<number>(1);
  const [paverSize, setPaverSize] = useState<string>("4x8");
  const [jointWidthInches, setJointWidthInches] = useState<number>(0.125); // 1/8"

  const totalSqFt = useMemo(() => {
    if (shape === "rectangle") return rectangleArea(lengthFt, widthFt);
    if (shape === "circle") return circleArea(diameterFt);
    if (shape === "triangle") return triangleArea(baseFt, heightFt);
    return 0;
  }, [shape, lengthFt, widthFt, diameterFt, baseFt, heightFt]);

  const { paverL, paverW, paverT } = useMemo(() => {
    if (paverSize === "6x6") return { paverL: 6, paverW: 6, paverT: 2.375 };
    if (paverSize === "12x12") return { paverL: 12, paverW: 12, paverT: 2 };
    return { paverL: 8, paverW: 4, paverT: 2.375 };
  }, [paverSize]);

  const result = useMemo(() => {
    return calculatePaverSand({
      squareFeet: totalSqFt,
      beddingDepthInches,
      includeJointSand: true,
      jointWidthInches,
      paverLengthInches: paverL,
      paverWidthInches: paverW,
      paverThicknessInches: paverT,
    });
  }, [totalSqFt, beddingDepthInches, jointWidthInches, paverL, paverW, paverT]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 space-y-8">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-emerald-950 text-sm leading-relaxed shadow-sm">
        <strong className="font-semibold text-emerald-900 block mb-0.5">Quick Answer:</strong>
        A 200 sq ft patio needs{" "}
        <strong className="font-bold underline decoration-emerald-500">{result.bedding.tons} tons</strong>{" "}
        ({result.bedding.cubicYards} cu yd or {result.bedding.bags50Lb} bags) of coarse concrete sand for the 1&quot; bedding base, plus{" "}
        <strong>{result.jointSand.bags50Lb} bags (50 lbs each)</strong> of joint sand to sweep between paver joints.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
            1. Paved Area Dimensions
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
              2. Sand Specifications
            </h2>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Bedding Sand Depth (Standard ICPI Spec is 1&quot;)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[1, 1.25, 1.5].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setBeddingDepthInches(d)}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
                      beddingDepthInches === d
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {d}&quot; {d === 1 && "(Recommended)"}
                  </button>
                ))}
              </div>
            </div>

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
                  <option value="4x8">4&quot; × 8&quot; Standard Brick</option>
                  <option value="6x6">6&quot; × 6&quot; Square</option>
                  <option value="12x12">12&quot; × 12&quot; Large Tile</option>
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
                  <option value={0.125}>1/8&quot; (Standard Tight Joint)</option>
                  <option value={0.25}>1/4&quot; (Wide Joint)</option>
                  <option value={0.375}>3/8&quot; (Rustic / Cobblestone)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 text-white p-6 shadow-md relative overflow-hidden">
            <div className="text-xs uppercase tracking-wider text-emerald-300 font-bold mb-1">
              Paver Sand Requirements
            </div>

            {/* Bedding sand breakdown */}
            <div className="mt-2 rounded-xl bg-white/10 p-4 border border-white/10">
              <span className="text-xs font-bold text-emerald-300 block mb-1">
                1. Bedding Sand (Coarse ASTM C33)
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-white">{result.bedding.tons}</span>
                <span className="text-base font-semibold text-emerald-200">Tons</span>
                <span className="text-xs text-slate-300">({result.bedding.cubicYards} cu yd)</span>
              </div>
              <p className="text-[11px] text-slate-300 mt-1">
                If buying retail bags: <strong>{result.bedding.bags50Lb} bags (50 lbs each)</strong>
              </p>
            </div>

            {/* Joint sand breakdown */}
            <div className="mt-3 rounded-xl bg-white/10 p-4 border border-white/10">
              <span className="text-xs font-bold text-emerald-300 block mb-1">
                2. Joint Sand (For Surface Gaps)
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-white">{result.jointSand.bags50Lb}</span>
                <span className="text-base font-semibold text-emerald-200">Bags</span>
                <span className="text-xs text-slate-300">(50 lbs each)</span>
              </div>
              <p className="text-[11px] text-slate-300 mt-1">
                Based on {paverSize}&quot; pavers with {jointWidthInches}&quot; joints
              </p>
            </div>

            <div className="mt-4">
              <ShoppingListActions
                toolName="Paver Sand Calculator"
                items={[
                  { label: "Bedding Sand Tonnage", value: `${result.bedding.tons} tons` },
                  { label: "Bedding Sand Volume", value: `${result.bedding.cubicYards} cu yd` },
                  { label: "Bedding 50 lb Bags", value: `${result.bedding.bags50Lb} bags` },
                  { label: "Joint Sand 50 lb Bags", value: `${result.jointSand.bags50Lb} bags` },
                ]}
                shareParams={{ l: lengthFt, w: widthFt, p: paverSize, j: jointWidthInches }}
              />
            </div>
          </div>

          <LiveShapeSvg
            shape={shape}
            dim1={shape === "circle" ? diameterFt : shape === "triangle" ? baseFt : lengthFt}
            dim2={shape === "circle" ? 0 : shape === "triangle" ? heightFt : widthFt}
            depthInches={beddingDepthInches}
            materialName="Paver Sand System"
          />
        </div>
      </div>
    </div>
  );
}
