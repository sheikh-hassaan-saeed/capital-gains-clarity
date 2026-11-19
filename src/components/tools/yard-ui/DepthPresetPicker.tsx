"use client";

import React from "react";

interface DepthPreset {
  value: number; // inches
  label: string;
  tip?: string;
}

interface DepthPresetPickerProps {
  depthInches: number;
  onDepthChange: (val: number) => void;
  presets?: DepthPreset[];
  isMetric?: boolean;
}

const DEFAULT_PRESETS: DepthPreset[] = [
  { value: 2, label: "2 in", tip: "Topdressing / refreshing existing mulch" },
  { value: 3, label: "3 in", tip: "Standard garden bed depth" },
  { value: 4, label: "4 in", tip: "Heavy weed suppression or playground" },
  { value: 6, label: "6 in", tip: "New lawn prep or deep base gravel" },
];

export default function DepthPresetPicker({
  depthInches,
  onDepthChange,
  presets = DEFAULT_PRESETS,
  isMetric = false,
}: DepthPresetPickerProps) {
  const activePreset = presets.find((p) => Math.abs(p.value - depthInches) < 0.05);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-slate-700">
          Layer Depth {isMetric ? "(cm)" : "(inches)"}
        </label>
        {activePreset?.tip && (
          <span className="text-[11px] text-emerald-700 font-medium truncate max-w-[240px]">
            {activePreset.tip}
          </span>
        )}
      </div>

      {/* Preset Pills */}
      <div className="grid grid-cols-4 gap-2">
        {presets.map((preset) => {
          const isSelected = Math.abs(preset.value - depthInches) < 0.05;
          const displayVal = isMetric ? `${(preset.value * 2.54).toFixed(0)} cm` : `${preset.value}"`;
          return (
            <button
              key={preset.value}
              type="button"
              onClick={() => onDepthChange(preset.value)}
              className={`rounded-lg border px-2 py-2 text-xs font-semibold text-center transition ${
                isSelected
                  ? "border-emerald-600 bg-emerald-600 text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {displayVal}
            </button>
          );
        })}
      </div>

      {/* Custom depth input */}
      <div className="flex items-center gap-2 pt-1">
        <span className="text-xs text-slate-500 whitespace-nowrap">Or custom:</span>
        <div className="relative flex-1">
          <input
            type="number"
            inputMode="decimal"
            min="0.1"
            step="0.25"
            value={isMetric ? (depthInches * 2.54).toFixed(1) : depthInches || ""}
            onChange={(e) => {
              const val = parseFloat(e.target.value) || 0;
              onDepthChange(isMetric ? val / 2.54 : val);
            }}
            className="w-full rounded-md border border-slate-300 py-1.5 pl-3 pr-8 text-xs text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
            placeholder="Custom depth"
          />
          <span className="absolute right-2.5 top-1.5 text-xs text-slate-400">
            {isMetric ? "cm" : "in"}
          </span>
        </div>
      </div>
    </div>
  );
}
