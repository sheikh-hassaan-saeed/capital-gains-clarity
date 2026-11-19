"use client";

import React, { useState, useMemo } from "react";
import ShoppingListActions from "@/components/tools/yard-ui/ShoppingListActions";
import { calculatePatioProject } from "@/lib/calculators/yard-materials/calculators";

export default function PatioProjectClient() {
  const [lengthFt, setLengthFt] = useState<number>(15);
  const [widthFt, setWidthFt] = useState<number>(10);
  const [paverType, setPaverType] = useState<"4x8-brick" | "6x6" | "12x12">("4x8-brick");
  const [baseDepthInches, setBaseDepthInches] = useState<number>(4);

  const result = useMemo(() => {
    return calculatePatioProject({
      lengthFt,
      widthFt,
      paverType,
      baseDepthInches,
    });
  }, [lengthFt, widthFt, paverType, baseDepthInches]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 space-y-8">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-emerald-950 text-sm leading-relaxed shadow-sm">
        <strong className="font-semibold text-emerald-900 block mb-0.5">Project Overview:</strong>
        Building a {result.dimensions} patio requires excavating {result.excavation.cubicYards} cu yds of soil ({result.excavation.depthInches}&quot; deep),{" "}
        installing <strong>{result.baseGravel.tons} tons</strong> of base gravel, <strong>{result.beddingSand.tons} tons</strong> of bedding sand,{" "}
        <strong>{result.pavers.grossCount} pavers</strong>, and <strong>{result.polymericSand.bags} bags</strong> of polymeric sand.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
            Patio Dimensions & Specifications
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Length (feet)</label>
              <input
                type="number"
                min="2"
                value={lengthFt || ""}
                onChange={(e) => setLengthFt(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Width (feet)</label>
              <input
                type="number"
                min="2"
                value={widthFt || ""}
                onChange={(e) => setWidthFt(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Paver Type</label>
              <select
                value={paverType}
                onChange={(e) => setPaverType(e.target.value as any)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              >
                <option value="4x8-brick">4&quot; × 8&quot; Classic Brick</option>
                <option value="6x6">6&quot; × 6&quot; Square</option>
                <option value="12x12">12&quot; × 12&quot; Large Tile</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Base Gravel Depth</label>
              <select
                value={baseDepthInches}
                onChange={(e) => setBaseDepthInches(parseFloat(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              >
                <option value={4}>4&quot; (Standard Walk / Patio)</option>
                <option value={6}>6&quot; (Heavy / Wet Ground)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Master Shopping List */}
        <div className="lg:col-span-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
            Complete Patio Material Shopping List
          </h2>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-600 font-medium">1. Excavation Volume:</span>
              <strong className="text-slate-900">{result.excavation.cubicYards} cu yd ({result.excavation.depthInches}&quot; deep)</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-600 font-medium">2. Geotextile Fabric:</span>
              <strong className="text-slate-900">{result.fabricSqFt} sq ft (with overlap)</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-600 font-medium">3. Base Gravel (Crusher Run):</span>
              <strong className="text-emerald-700 font-bold">{result.baseGravel.tons} tons ({result.baseGravel.cubicYards} cu yd)</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-600 font-medium">4. Bedding Sand (ASTM C33):</span>
              <strong className="text-emerald-700 font-bold">{result.beddingSand.tons} tons ({result.beddingSand.cubicYards} cu yd)</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-600 font-medium">5. Concrete Pavers (+10% cuts):</span>
              <strong className="text-emerald-700 font-bold">{result.pavers.grossCount} units</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-600 font-medium">6. Polymeric Joint Sand:</span>
              <strong className="text-emerald-700 font-bold">{result.polymericSand.bags} bags (50 lb)</strong>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-slate-600 font-medium">7. Snap Edge Restraints & Spikes:</span>
              <strong className="text-slate-900">{result.edgeRestraints.linearFt} lin ft + {result.edgeRestraints.spikes} spikes</strong>
            </div>
          </div>

          <div className="pt-2">
            <ShoppingListActions
              toolName="Patio Project Planner"
              items={[
                { label: "Excavation", value: `${result.excavation.cubicYards} cu yd (${result.excavation.depthInches} in)` },
                { label: "Geotextile Fabric", value: `${result.fabricSqFt} sq ft` },
                { label: "Base Gravel", value: `${result.baseGravel.tons} tons` },
                { label: "Bedding Sand", value: `${result.beddingSand.tons} tons` },
                { label: "Pavers", value: `${result.pavers.grossCount} units` },
                { label: "Polymeric Sand", value: `${result.polymericSand.bags} bags` },
                { label: "Edge Restraint", value: `${result.edgeRestraints.linearFt} ft` },
              ]}
              shareParams={{ l: lengthFt, w: widthFt, p: paverType, b: baseDepthInches }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
