"use client";

import React, { useState, useMemo } from "react";
import ShoppingListActions from "@/components/tools/yard-ui/ShoppingListActions";
import { calculateRaisedBedProject } from "@/lib/calculators/yard-materials/calculators";

export default function RaisedBedProjectClient() {
  const [lengthFt, setLengthFt] = useState<number>(8);
  const [widthFt, setWidthFt] = useState<number>(4);
  const [depthInches, setDepthInches] = useState<number>(12);
  const [numberOfBeds, setNumberOfBeds] = useState<number>(2);
  const [soilRatio, setSoilRatio] = useState<"60-topsoil-40-compost" | "mels-mix" | "100-topsoil">("60-topsoil-40-compost");
  const [mulchTopLayerInches, setMulchTopLayerInches] = useState<number>(2);

  const result = useMemo(() => {
    return calculateRaisedBedProject({
      lengthFt,
      widthFt,
      depthInches,
      numberOfBeds,
      soilRatio,
      mulchTopLayerInches,
    });
  }, [lengthFt, widthFt, depthInches, numberOfBeds, soilRatio, mulchTopLayerInches]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 space-y-8">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-emerald-950 text-sm leading-relaxed shadow-sm">
        <strong className="font-semibold text-emerald-900 block mb-0.5">Project Overview:</strong>
        Filling {numberOfBeds} raised garden {numberOfBeds === 1 ? "bed" : "beds"} ({result.singleBedDimensions}) requires a total of{" "}
        <strong className="font-bold underline decoration-emerald-500">{result.totalSoilCubicYards} cubic yards</strong> of soil mix{" "}
        ({result.totalSoilCubicFeet} cu ft), plus <strong>{result.mulch.cubicYards} cu yds</strong> ({result.mulch.bags2CuFt} bags) of mulch topdressing.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
            Bed Dimensions & Soil Mix
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Length (feet)</label>
              <input
                type="number"
                min="1"
                value={lengthFt || ""}
                onChange={(e) => setLengthFt(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Width (feet)</label>
              <input
                type="number"
                min="1"
                value={widthFt || ""}
                onChange={(e) => setWidthFt(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Depth (inches)</label>
              <input
                type="number"
                min="6"
                max="36"
                value={depthInches || ""}
                onChange={(e) => setDepthInches(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Number of Beds</label>
              <input
                type="number"
                min="1"
                value={numberOfBeds || ""}
                onChange={(e) => setNumberOfBeds(parseInt(e.target.value) || 1)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Soil Recipe Formula</label>
              <select
                value={soilRatio}
                onChange={(e) => setSoilRatio(e.target.value as any)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              >
                <option value="60-topsoil-40-compost">60% Screened Topsoil / 40% Organic Compost (Standard Bed Mix)</option>
                <option value="mels-mix">Mel&apos;s Mix 1/3 Compost, 1/3 Peat Moss, 1/3 Vermiculite (Square Foot Gardening)</option>
                <option value="100-topsoil">100% Screened Topsoil (Economic)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Mulch Top Layer (Moisture Retention)</label>
              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMulchTopLayerInches(m)}
                    className={`rounded-lg border py-1.5 text-xs font-semibold ${
                      mulchTopLayerInches === m
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {m === 0 ? "No Mulch" : `${m}" Mulch`}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Master Shopping List */}
        <div className="lg:col-span-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
            Soil Ingredients Shopping List
          </h2>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-600 font-medium">Total Soil Volume Needed:</span>
              <strong className="text-emerald-700 font-bold">{result.totalSoilCubicYards} cu yd ({result.totalSoilCubicFeet} cu ft)</strong>
            </div>

            {soilRatio === "60-topsoil-40-compost" && (
              <>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-600 font-medium">1. Screened Topsoil (60%):</span>
                  <strong className="text-slate-900">
                    {result.soilBreakdown.topsoilYards} cu yd ({result.soilBreakdown.topsoilBags40Lb} bags of 40 lb)
                  </strong>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-600 font-medium">2. Organic Compost (40%):</span>
                  <strong className="text-slate-900">
                    {result.soilBreakdown.compostYards} cu yd ({result.soilBreakdown.compostBags1CuFt} bags of 1 cu ft)
                  </strong>
                </div>
              </>
            )}

            {soilRatio === "mels-mix" && (
              <>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-600 font-medium">1. Compost (1/3):</span>
                  <strong className="text-slate-900">{result.soilBreakdown.compostYards} cu yd</strong>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-600 font-medium">2. Peat Moss / Coco Coir (1/3):</span>
                  <strong className="text-slate-900">{result.soilBreakdown.topsoilYards} cu yd</strong>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-600 font-medium">3. Coarse Vermiculite (1/3):</span>
                  <strong className="text-slate-900">{result.soilBreakdown.aerationYards} cu yd</strong>
                </div>
              </>
            )}

            {mulchTopLayerInches > 0 && (
              <div className="flex justify-between py-1.5">
                <span className="text-slate-600 font-medium">Topdressing Mulch ({mulchTopLayerInches}&quot;):</span>
                <strong className="text-emerald-700 font-bold">{result.mulch.cubicYards} cu yd ({result.mulch.bags2CuFt} bags of 2 cu ft)</strong>
              </div>
            )}
          </div>

          <div className="pt-2">
            <ShoppingListActions
              toolName="Raised Bed Soil Planner"
              items={[
                { label: "Total Soil Needed", value: `${result.totalSoilCubicYards} cu yd (${result.totalSoilCubicFeet} cu ft)` },
                { label: "Topsoil Portion", value: `${result.soilBreakdown.topsoilYards} cu yd` },
                { label: "Compost Portion", value: `${result.soilBreakdown.compostYards} cu yd` },
                { label: "Surface Mulch", value: `${result.mulch.bags2CuFt} bags (2 cu ft)` },
              ]}
              shareParams={{ l: lengthFt, w: widthFt, d: depthInches, n: numberOfBeds }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
