"use client";

import React, { useState, useMemo } from "react";
import ShoppingListActions from "@/components/tools/yard-ui/ShoppingListActions";
import { calculateRetainingWall } from "@/lib/calculators/yard-materials/calculators";

export default function RetainingWallCalculatorClient() {
  const [lengthFt, setLengthFt] = useState<number>(30);
  const [heightFt, setHeightFt] = useState<number>(3);
  const [blockSize, setBlockSize] = useState<string>("16x6");
  const [includeCaps, setIncludeCaps] = useState<boolean>(true);

  // Pricing
  const [blockPrice, setBlockPrice] = useState<number>(4.5);
  const [capPrice, setCapPrice] = useState<number>(3.75);
  const [gravelPricePerTon, setGravelPricePerTon] = useState<number>(45);

  const { blockL, blockH } = useMemo(() => {
    if (blockSize === "12x4") return { blockL: 12, blockH: 4 };
    if (blockSize === "18x8") return { blockL: 18, blockH: 8 };
    return { blockL: 16, blockH: 6 };
  }, [blockSize]);

  const result = useMemo(() => {
    return calculateRetainingWall({
      lengthFt,
      heightFt,
      blockLengthInches: blockL,
      blockHeightInches: blockH,
      includeCapstones: includeCaps,
      capLengthInches: 12,
      blockPrice,
      capPrice,
      drainageGravelPricePerTon: gravelPricePerTon,
    });
  }, [lengthFt, heightFt, blockL, blockH, includeCaps, blockPrice, capPrice, gravelPricePerTon]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 space-y-8">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-emerald-950 text-sm leading-relaxed shadow-sm">
        <strong className="font-semibold text-emerald-900 block mb-0.5">Quick Answer:</strong>
        A 30 ft long by 3 ft high retaining wall requires{" "}
        <strong className="font-bold underline decoration-emerald-500">{result.grossBlocks} blocks</strong>{" "}
        ({result.totalCourses} courses including 1 buried base course), {result.capstones} capstones, and{" "}
        <strong>{result.gravelTons} tons</strong> of crushed drainage gravel backfill.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
            1. Wall Dimensions
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Wall Length (feet)
              </label>
              <input
                type="number"
                inputMode="decimal"
                min="1"
                value={lengthFt || ""}
                onChange={(e) => setLengthFt(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                placeholder="e.g. 30"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Visible Height (feet above ground)
              </label>
              <input
                type="number"
                inputMode="decimal"
                min="0.5"
                max="4"
                step="0.5"
                value={heightFt || ""}
                onChange={(e) => setHeightFt(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                placeholder="e.g. 3"
              />
              <span className="text-[11px] text-slate-500">Max recommended gravity wall height is 4 ft</span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-4">
            <h2 className="text-base font-bold text-slate-900">
              2. Block Sizing & Caps
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Block Size
                </label>
                <select
                  value={blockSize}
                  onChange={(e) => setBlockSize(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="16x6">16&quot; W × 6&quot; H (Standard)</option>
                  <option value="12x4">12&quot; W × 4&quot; H (Small Garden)</option>
                  <option value="18x8">18&quot; W × 8&quot; H (Heavy Commercial)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Include Top Capstones
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIncludeCaps(true)}
                    className={`flex-1 rounded-lg border py-2 text-xs font-semibold ${
                      includeCaps
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    Yes (Caps)
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeCaps(false)}
                    className={`flex-1 rounded-lg border py-2 text-xs font-semibold ${
                      !includeCaps
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    No Caps
                  </button>
                </div>
              </div>
            </div>

            {/* Optional Pricing */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
              <div>
                <label className="text-slate-500 text-[11px] block">Block Price ($/ea)</label>
                <input
                  type="number"
                  min="0"
                  value={blockPrice || ""}
                  onChange={(e) => setBlockPrice(parseFloat(e.target.value) || 0)}
                  className="w-full rounded border border-slate-300 px-2 py-1 text-xs"
                />
              </div>
              <div>
                <label className="text-slate-500 text-[11px] block">Cap Price ($/ea)</label>
                <input
                  type="number"
                  min="0"
                  value={capPrice || ""}
                  onChange={(e) => setCapPrice(parseFloat(e.target.value) || 0)}
                  className="w-full rounded border border-slate-300 px-2 py-1 text-xs"
                />
              </div>
              <div>
                <label className="text-slate-500 text-[11px] block">Gravel ($/ton)</label>
                <input
                  type="number"
                  min="0"
                  value={gravelPricePerTon || ""}
                  onChange={(e) => setGravelPricePerTon(parseFloat(e.target.value) || 0)}
                  className="w-full rounded border border-slate-300 px-2 py-1 text-xs"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 text-white p-6 shadow-md relative overflow-hidden">
            <div className="text-xs uppercase tracking-wider text-emerald-300 font-bold mb-1">
              Wall Blocks to Order
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-white tracking-tight">
                {result.grossBlocks}
              </span>
              <span className="text-xl text-emerald-200 font-semibold">Blocks</span>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              {result.totalCourses} total rows ({result.totalCourses - result.buriedCourses} above ground + {result.buriedCourses} buried base course)
            </p>

            <div className="mt-4 space-y-2 border-t border-emerald-800/80 pt-4 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-white/10">
                <span className="text-slate-300">Blocks per Row:</span>
                <strong className="text-white font-bold">{result.blocksPerRow} blocks</strong>
              </div>
              {includeCaps && (
                <div className="flex justify-between items-center py-1 border-b border-white/10">
                  <span className="text-slate-300">Capstones (12&quot; caps):</span>
                  <strong className="text-white font-bold">{result.capstones} caps</strong>
                </div>
              )}
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-300">Drainage Gravel (1 ft backfill):</span>
                <strong className="text-white font-bold">{result.gravelTons} tons ({result.gravelCubicYards} cu yd)</strong>
              </div>
            </div>

            {result.costs.total > 0 && (
              <div className="mt-4 rounded-xl bg-emerald-500/20 p-3.5 border border-emerald-500/30">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-emerald-100">Estimated Materials:</span>
                  <span className="text-2xl font-black text-white">${result.costs.total.toFixed(2)}</span>
                </div>
                <p className="text-[11px] text-emerald-200/80 mt-1">
                  Blocks: ${result.costs.blocks.toFixed(0)} | Caps: ${result.costs.caps.toFixed(0)} | Gravel: ${result.costs.gravel.toFixed(0)}
                </p>
              </div>
            )}

            <div className="mt-4">
              <ShoppingListActions
                toolName="Retaining Wall Calculator"
                items={[
                  { label: "Total Blocks (+10%)", value: `${result.grossBlocks} blocks` },
                  { label: "Capstones", value: `${result.capstones} caps` },
                  { label: "Drainage Gravel", value: `${result.gravelTons} tons (${result.gravelCubicYards} cu yd)` },
                  { label: "Total Cost", value: `$${result.costs.total.toFixed(2)}` },
                ]}
                shareParams={{ l: lengthFt, h: heightFt, b: blockSize }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
