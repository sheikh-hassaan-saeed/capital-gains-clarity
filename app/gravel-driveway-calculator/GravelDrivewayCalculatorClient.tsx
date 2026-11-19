"use client";

import React, { useState, useMemo } from "react";
import LiveShapeSvg from "@/components/tools/yard-ui/LiveShapeSvg";
import ShoppingListActions from "@/components/tools/yard-ui/ShoppingListActions";
import { calculateGravelDriveway } from "@/lib/calculators/yard-materials/calculators";

export default function GravelDrivewayCalculatorClient() {
  const [lengthFt, setLengthFt] = useState<number>(50);
  const [widthFt, setWidthFt] = useState<number>(10);
  const [baseDepthIn, setBaseDepthIn] = useState<number>(5);
  const [middleDepthIn, setMiddleDepthIn] = useState<number>(3);
  const [topDepthIn, setTopDepthIn] = useState<number>(2);

  const [basePrice, setBasePrice] = useState<number>(38);
  const [middlePrice, setMiddlePrice] = useState<number>(42);
  const [topPrice, setTopPrice] = useState<number>(45);
  const [deliveryFee, setDeliveryFee] = useState<number>(75);

  const result = useMemo(() => {
    return calculateGravelDriveway({
      lengthFt,
      widthFt,
      baseDepthIn,
      middleDepthIn,
      topDepthIn,
      basePricePerTon: basePrice,
      middlePricePerTon: middlePrice,
      topPricePerTon: topPrice,
      deliveryFee,
    });
  }, [lengthFt, widthFt, baseDepthIn, middleDepthIn, topDepthIn, basePrice, middlePrice, topPrice, deliveryFee]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 space-y-8">
      {/* Featured Snippet Box */}
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-emerald-950 text-sm leading-relaxed shadow-sm">
        <strong className="font-semibold text-emerald-900 block mb-0.5">Quick Answer:</strong>
        A standard single-car driveway (50 × 10 ft, 500 sq ft) with a 3-layer system (5&quot; base + 3&quot; middle + 2&quot; top) requires{" "}
        <strong className="font-bold underline decoration-emerald-500">{result.totalTons} tons</strong> of stone ({result.totalCubicYards} cu yds) across all three courses.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Inputs (7 Cols) */}
        <div className="lg:col-span-7 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
            1. Driveway Dimensions
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Driveway Length (feet)
              </label>
              <input
                type="number"
                inputMode="decimal"
                min="1"
                value={lengthFt || ""}
                onChange={(e) => setLengthFt(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                placeholder="e.g. 50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Driveway Width (feet)
              </label>
              <input
                type="number"
                inputMode="decimal"
                min="1"
                value={widthFt || ""}
                onChange={(e) => setWidthFt(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                placeholder="e.g. 10 (single) or 20 (double)"
              />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg bg-emerald-50/70 border border-emerald-100 px-3 py-2 text-xs">
            <span className="text-slate-600 font-medium">Driveway Area:</span>
            <span className="font-bold text-emerald-900 text-sm">{result.squareFeet} sq ft</span>
          </div>

          {/* Layer Customizer */}
          <div className="pt-2 border-t border-slate-100 space-y-4">
            <h2 className="text-base font-bold text-slate-900">
              2. Layer Depths & Pricing
            </h2>

            {/* Base Layer */}
            <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-3 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-800">1. Sub-Base (Crusher Run #21A / #3 Stone)</span>
                <span className="text-emerald-700 font-semibold">{result.baseLayer.tons} Tons</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="text-slate-500 text-[11px] block">Depth (inches)</label>
                  <input
                    type="number"
                    min="2"
                    max="10"
                    step="0.5"
                    value={baseDepthIn}
                    onChange={(e) => setBaseDepthIn(parseFloat(e.target.value) || 0)}
                    className="w-full rounded border border-slate-300 px-2 py-1 bg-white"
                  />
                </div>
                <div>
                  <label className="text-slate-500 text-[11px] block">Price ($/ton)</label>
                  <input
                    type="number"
                    min="0"
                    value={basePrice}
                    onChange={(e) => setBasePrice(parseFloat(e.target.value) || 0)}
                    className="w-full rounded border border-slate-300 px-2 py-1 bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Middle Layer */}
            <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-3 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-800">2. Drainage Middle Course (#57 Clean Stone)</span>
                <span className="text-emerald-700 font-semibold">{result.middleLayer.tons} Tons</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="text-slate-500 text-[11px] block">Depth (inches)</label>
                  <input
                    type="number"
                    min="1"
                    max="6"
                    step="0.5"
                    value={middleDepthIn}
                    onChange={(e) => setMiddleDepthIn(parseFloat(e.target.value) || 0)}
                    className="w-full rounded border border-slate-300 px-2 py-1 bg-white"
                  />
                </div>
                <div>
                  <label className="text-slate-500 text-[11px] block">Price ($/ton)</label>
                  <input
                    type="number"
                    min="0"
                    value={middlePrice}
                    onChange={(e) => setMiddlePrice(parseFloat(e.target.value) || 0)}
                    className="w-full rounded border border-slate-300 px-2 py-1 bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Top Layer */}
            <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-3 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-800">3. Surface Topping (#8 Stone / Pea Gravel)</span>
                <span className="text-emerald-700 font-semibold">{result.topLayer.tons} Tons</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="text-slate-500 text-[11px] block">Depth (inches)</label>
                  <input
                    type="number"
                    min="1"
                    max="4"
                    step="0.5"
                    value={topDepthIn}
                    onChange={(e) => setTopDepthIn(parseFloat(e.target.value) || 0)}
                    className="w-full rounded border border-slate-300 px-2 py-1 bg-white"
                  />
                </div>
                <div>
                  <label className="text-slate-500 text-[11px] block">Price ($/ton)</label>
                  <input
                    type="number"
                    min="0"
                    value={topPrice}
                    onChange={(e) => setTopPrice(parseFloat(e.target.value) || 0)}
                    className="w-full rounded border border-slate-300 px-2 py-1 bg-white"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Estimated Delivery Fee ($)
              </label>
              <input
                type="number"
                min="0"
                value={deliveryFee}
                onChange={(e) => setDeliveryFee(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900"
              />
            </div>
          </div>
        </div>

        {/* Right Output Hero (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 text-white p-6 shadow-md relative overflow-hidden">
            <div className="text-xs uppercase tracking-wider text-emerald-300 font-bold mb-1">
              Total Driveway Material
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-white tracking-tight">
                {result.totalTons}
              </span>
              <span className="text-xl text-emerald-200 font-semibold">Tons Total</span>
            </div>

            <p className="text-xs text-emerald-200/90 mt-1">
              Total Profile: <strong>{result.totalDepthIn} inches deep</strong> ({result.totalCubicYards} cu yds)
            </p>

            {/* Layer Breakdown Summary */}
            <div className="mt-4 space-y-2 border-t border-emerald-800/80 pt-4 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-white/10">
                <span className="text-slate-300">1. Base ({baseDepthIn}&quot; Crusher Run):</span>
                <span className="font-bold text-white">{result.baseLayer.tons} tons (${result.baseLayer.cost.toFixed(0)})</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-white/10">
                <span className="text-slate-300">2. Middle ({middleDepthIn}&quot; #57 Stone):</span>
                <span className="font-bold text-white">{result.middleLayer.tons} tons (${result.middleLayer.cost.toFixed(0)})</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-300">3. Surface ({topDepthIn}&quot; Topping):</span>
                <span className="font-bold text-white">{result.topLayer.tons} tons (${result.topLayer.cost.toFixed(0)})</span>
              </div>
            </div>

            {/* Cost Hero */}
            <div className="mt-4 rounded-xl bg-emerald-500/20 p-3.5 border border-emerald-500/30">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-emerald-100">Estimated Project Total:</span>
                <span className="text-2xl font-black text-white">${result.totalCostWithDelivery.toFixed(2)}</span>
              </div>
              <p className="text-[11px] text-emerald-200/80 mt-1">
                Includes all materials + ${deliveryFee} delivery. Approx {Math.ceil(result.totalTons / 15)} tandem dump truckloads.
              </p>
            </div>

            <div className="mt-4">
              <ShoppingListActions
                toolName="Gravel Driveway Calculator"
                items={[
                  { label: "Base Layer Crusher Run", value: `${result.baseLayer.tons} tons (${baseDepthIn} in)` },
                  { label: "Middle Drainage Stone", value: `${result.middleLayer.tons} tons (${middleDepthIn} in)` },
                  { label: "Surface Topping", value: `${result.topLayer.tons} tons (${topDepthIn} in)` },
                  { label: "Total Aggregate", value: `${result.totalTons} tons` },
                  { label: "Total Cost", value: `$${result.totalCostWithDelivery.toFixed(2)}` },
                ]}
                shareParams={{ l: lengthFt, w: widthFt, b: baseDepthIn, m: middleDepthIn, t: topDepthIn }}
              />
            </div>
          </div>

          <LiveShapeSvg
            shape="rectangle"
            dim1={lengthFt}
            dim2={widthFt}
            depthInches={result.totalDepthIn}
            materialName="3-Layer Driveway Stone"
          />
        </div>
      </div>
    </div>
  );
}
