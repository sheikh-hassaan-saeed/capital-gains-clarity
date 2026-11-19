"use client";

import React from "react";
import { AreaShape } from "@/lib/calculators/yard-materials/types";

interface AreaShapePickerProps {
  shape: AreaShape;
  onShapeChange: (shape: AreaShape) => void;
  lengthFt: number;
  onLengthChange: (val: number) => void;
  widthFt: number;
  onWidthChange: (val: number) => void;
  diameterFt: number;
  onDiameterChange: (val: number) => void;
  baseFt: number;
  onBaseChange: (val: number) => void;
  heightFt: number;
  onHeightChange: (val: number) => void;
  isMetric: boolean;
  onUnitToggle: (metric: boolean) => void;
  totalSqFt: number;
}

export default function AreaShapePicker({
  shape,
  onShapeChange,
  lengthFt,
  onLengthChange,
  widthFt,
  onWidthChange,
  diameterFt,
  onDiameterChange,
  baseFt,
  onBaseChange,
  heightFt,
  onHeightChange,
  isMetric,
  onUnitToggle,
  totalSqFt,
}: AreaShapePickerProps) {
  const lengthUnit = isMetric ? "m" : "ft";
  const areaUnit = isMetric ? "m²" : "sq ft";
  const displayArea = isMetric ? (totalSqFt * 0.092903).toFixed(1) : totalSqFt.toFixed(1);

  return (
    <div className="space-y-4">
      {/* Top Bar: Shape Tabs & Metric Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <div className="inline-flex rounded-lg bg-slate-100 p-1 text-xs font-medium text-slate-600">
          <button
            type="button"
            onClick={() => onShapeChange("rectangle")}
            className={`rounded-md px-3 py-1.5 transition ${
              shape === "rectangle" ? "bg-white text-emerald-700 shadow-sm font-semibold" : "hover:text-slate-900"
            }`}
          >
            Rectangle
          </button>
          <button
            type="button"
            onClick={() => onShapeChange("circle")}
            className={`rounded-md px-3 py-1.5 transition ${
              shape === "circle" ? "bg-white text-emerald-700 shadow-sm font-semibold" : "hover:text-slate-900"
            }`}
          >
            Circle
          </button>
          <button
            type="button"
            onClick={() => onShapeChange("triangle")}
            className={`rounded-md px-3 py-1.5 transition ${
              shape === "triangle" ? "bg-white text-emerald-700 shadow-sm font-semibold" : "hover:text-slate-900"
            }`}
          >
            Triangle
          </button>
        </div>

        {/* Units Toggle */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <span>Units:</span>
          <button
            type="button"
            onClick={() => onUnitToggle(false)}
            className={`px-2 py-1 rounded ${!isMetric ? "bg-emerald-100 text-emerald-800 font-bold" : "hover:bg-slate-100"}`}
          >
            Feet (ft)
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => onUnitToggle(true)}
            className={`px-2 py-1 rounded ${isMetric ? "bg-emerald-100 text-emerald-800 font-bold" : "hover:bg-slate-100"}`}
          >
            Meters (m)
          </button>
        </div>
      </div>

      {/* Inputs per shape */}
      {shape === "rectangle" && (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Length ({lengthUnit})
            </label>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={lengthFt || ""}
              onChange={(e) => onLengthChange(parseFloat(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              placeholder="e.g. 12"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Width ({lengthUnit})
            </label>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={widthFt || ""}
              onChange={(e) => onWidthChange(parseFloat(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              placeholder="e.g. 8"
            />
          </div>
        </div>
      )}

      {shape === "circle" && (
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Diameter ({lengthUnit})
          </label>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={diameterFt || ""}
            onChange={(e) => onDiameterChange(parseFloat(e.target.value) || 0)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
            placeholder="e.g. 10"
          />
          <p className="mt-1 text-[11px] text-slate-500">Measure across the widest part of your circular bed or fire pit.</p>
        </div>
      )}

      {shape === "triangle" && (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Base ({lengthUnit})
            </label>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={baseFt || ""}
              onChange={(e) => onBaseChange(parseFloat(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              placeholder="e.g. 10"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Height ({lengthUnit})
            </label>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={heightFt || ""}
              onChange={(e) => onHeightChange(parseFloat(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              placeholder="e.g. 6"
            />
          </div>
        </div>
      )}

      {/* Live Calculated Area Tag */}
      <div className="flex items-center justify-between rounded-lg bg-emerald-50/60 border border-emerald-100 px-3 py-2 text-xs">
        <span className="text-slate-600 font-medium">Calculated Area:</span>
        <span className="font-bold text-emerald-900 text-sm">
          {displayArea} {areaUnit}
          {isMetric && <span className="text-xs text-slate-500 ml-1 font-normal">({totalSqFt.toFixed(1)} sq ft)</span>}
        </span>
      </div>
    </div>
  );
}
