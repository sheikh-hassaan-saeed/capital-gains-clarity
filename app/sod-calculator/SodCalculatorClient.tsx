"use client";

import React, { useState, useMemo } from "react";
import AreaShapePicker from "@/components/tools/yard-ui/AreaShapePicker";
import LiveShapeSvg from "@/components/tools/yard-ui/LiveShapeSvg";
import ShoppingListActions from "@/components/tools/yard-ui/ShoppingListActions";
import { AreaShape } from "@/lib/calculators/yard-materials/types";
import { calculateSod } from "@/lib/calculators/yard-materials/calculators";
import { rectangleArea, circleArea, triangleArea } from "@/lib/calculators/yard-materials/math";

export default function SodCalculatorClient() {
  const [shape, setShape] = useState<AreaShape>("rectangle");
  const [lengthFt, setLengthFt] = useState<number>(40);
  const [widthFt, setWidthFt] = useState<number>(25); // 1,000 sq ft benchmark
  const [diameterFt, setDiameterFt] = useState<number>(36);
  const [baseFt, setBaseFt] = useState<number>(40);
  const [heightFt, setHeightFt] = useState<number>(25);
  const [isMetric, setIsMetric] = useState<boolean>(false);

  // Sod params
  const [wastePercent, setWastePercent] = useState<number>(10);
  const [palletSqFt, setPalletSqFt] = useState<number>(450);
  const [pricePerPallet, setPricePerPallet] = useState<number>(300);
  const [deliveryFee, setDeliveryFee] = useState<number>(85);

  const totalSqFt = useMemo(() => {
    if (shape === "rectangle") return rectangleArea(lengthFt, widthFt);
    if (shape === "circle") return circleArea(diameterFt);
    if (shape === "triangle") return triangleArea(baseFt, heightFt);
    return 0;
  }, [shape, lengthFt, widthFt, diameterFt, baseFt, heightFt]);

  const result = useMemo(() => {
    return calculateSod({
      squareFeet: totalSqFt,
      wastePercent,
      palletSqFt,
      pricePerPallet,
      deliveryFee,
    });
  }, [totalSqFt, wastePercent, palletSqFt, pricePerPallet, deliveryFee]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 space-y-8">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-emerald-950 text-sm leading-relaxed shadow-sm">
        <strong className="font-semibold text-emerald-900 block mb-0.5">Quick Answer:</strong>
        A 1,000 sq ft lawn requires{" "}
        <strong className="font-bold underline decoration-emerald-500">{result.wholePallets} pallets</strong> of sod{" "}
        ({result.rolls} standard rolls or {result.grossSquareFeet} gross sq ft), including {wastePercent}% cutting allowance.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
            1. Lawn Dimensions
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
              2. Sod Pallet & Cutting Options
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Cutting & Trimming Waste
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[5, 10, 15].map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setWastePercent(w)}
                      className={`rounded-lg border px-2 py-1.5 text-xs font-semibold ${
                        wastePercent === w
                          ? "border-emerald-600 bg-emerald-600 text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      +{w}%
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Supplier Pallet Size
                </label>
                <select
                  value={palletSqFt}
                  onChange={(e) => setPalletSqFt(parseInt(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                >
                  <option value={450}>450 sq ft / pallet (Standard South/West)</option>
                  <option value={500}>500 sq ft / pallet (Standard North/Midwest)</option>
                  <option value={400}>400 sq ft / pallet (Slabs)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Price ($ / Pallet)
                </label>
                <input
                  type="number"
                  min="0"
                  value={pricePerPallet || ""}
                  onChange={(e) => setPricePerPallet(parseFloat(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900"
                  placeholder="e.g. 300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Delivery Fee ($)
                </label>
                <input
                  type="number"
                  min="0"
                  value={deliveryFee || ""}
                  onChange={(e) => setDeliveryFee(parseFloat(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900"
                  placeholder="e.g. 85"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 text-white p-6 shadow-md relative overflow-hidden">
            <div className="text-xs uppercase tracking-wider text-emerald-300 font-bold mb-1">
              Order Quantity
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-white tracking-tight">
                {result.wholePallets}
              </span>
              <span className="text-xl text-emerald-200 font-semibold">Pallets</span>
              <span className="text-xs text-slate-300">({result.palletsExact} exact)</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-800/80 pt-4 text-xs">
              <div>
                <span className="text-emerald-300/80 block">Standard Rolls (10 sq ft):</span>
                <span className="text-base font-bold text-white">{result.rolls} rolls</span>
              </div>
              <div>
                <span className="text-emerald-300/80 block">Total Grass Area:</span>
                <span className="text-base font-bold text-white">{result.grossSquareFeet} sq ft</span>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-white/10 p-3 backdrop-blur-sm border border-white/10 flex justify-between items-center text-xs">
              <span className="text-slate-200">If ordered in slabs (16&quot;×24&quot;):</span>
              <strong className="text-white font-bold">{result.slabs} slabs</strong>
            </div>

            {pricePerPallet > 0 && (
              <div className="mt-3 rounded-xl bg-emerald-500/20 p-3 border border-emerald-500/30 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-emerald-100 font-semibold">Estimated Total Cost:</span>
                  <span className="text-lg font-extrabold text-white">${result.totalCost.toFixed(2)}</span>
                </div>
                <div className="text-[11px] text-emerald-200/80 mt-0.5">
                  Includes {result.wholePallets} pallets @ ${pricePerPallet} + ${deliveryFee} delivery
                </div>
              </div>
            )}

            <div className="mt-4">
              <ShoppingListActions
                toolName="Sod Calculator"
                items={[
                  { label: "Whole Pallets", value: `${result.wholePallets} pallets (${palletSqFt} sq ft each)` },
                  { label: "Gross Area", value: `${result.grossSquareFeet} sq ft` },
                  { label: "Standard Rolls", value: `${result.rolls} rolls` },
                  { label: "Estimated Total Cost", value: `$${result.totalCost.toFixed(2)}` },
                ]}
                shareParams={{ l: lengthFt, w: widthFt, wP: wastePercent }}
              />
            </div>
          </div>

          <LiveShapeSvg
            shape={shape}
            dim1={shape === "circle" ? diameterFt : shape === "triangle" ? baseFt : lengthFt}
            dim2={shape === "circle" ? 0 : shape === "triangle" ? heightFt : widthFt}
            depthInches={1.5}
            materialName="Fresh Turfgrass Sod"
          />
        </div>
      </div>
    </div>
  );
}
