"use client";

import React, { useState } from "react";

interface BulkVsBagComparisonProps {
  cubicYards: number;
  cubicFeet: number;
  bagSizeCuFt?: number;
  defaultBulkPrice?: number;
  defaultBagPrice?: number;
}

export default function BulkVsBagComparison({
  cubicYards,
  cubicFeet,
  bagSizeCuFt = 2,
  defaultBulkPrice = 45,
  defaultBagPrice = 4.5,
}: BulkVsBagComparisonProps) {
  const [bulkPrice, setBulkPrice] = useState<number>(defaultBulkPrice);
  const [deliveryFee, setDeliveryFee] = useState<number>(50);
  const [bagPrice, setBagPrice] = useState<number>(defaultBagPrice);

  const bagsNeeded = Math.ceil(cubicFeet / (bagSizeCuFt || 2));
  const bulkTotal = bulkPrice > 0 ? cubicYards * bulkPrice + deliveryFee : 0;
  const baggedTotal = bagPrice > 0 ? bagsNeeded * bagPrice : 0;

  const isBulkCheaper = bulkTotal > 0 && baggedTotal > 0 && bulkTotal < baggedTotal;
  const isBaggedCheaper = bulkTotal > 0 && baggedTotal > 0 && baggedTotal < bulkTotal;
  const savings = Math.abs(bulkTotal - baggedTotal);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <h3 className="text-sm font-bold text-slate-800">Bags vs. Bulk Cost Comparison</h3>
          <p className="text-xs text-slate-500">Find the tipping point between picking up bags or ordering truck delivery</p>
        </div>
        {bulkTotal > 0 && baggedTotal > 0 && (
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-bold ${
              isBulkCheaper
                ? "bg-emerald-100 text-emerald-800"
                : isBaggedCheaper
                ? "bg-blue-100 text-blue-800"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            {isBulkCheaper ? `Bulk saves $${savings.toFixed(2)}` : isBaggedCheaper ? `Bags save $${savings.toFixed(2)}` : "Equal Cost"}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Bulk Price ($ / cu yd)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-2 text-xs text-slate-400">$</span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              value={bulkPrice || ""}
              onChange={(e) => setBulkPrice(parseFloat(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 py-1.5 pl-6 pr-3 text-xs text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              placeholder="e.g. 45"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Delivery Fee ($)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-2 text-xs text-slate-400">$</span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              value={deliveryFee || ""}
              onChange={(e) => setDeliveryFee(parseFloat(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 py-1.5 pl-6 pr-3 text-xs text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              placeholder="e.g. 50"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Bag Price ($ / {bagSizeCuFt} cu ft)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-2 text-xs text-slate-400">$</span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              value={bagPrice || ""}
              onChange={(e) => setBagPrice(parseFloat(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 py-1.5 pl-6 pr-3 text-xs text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              placeholder="e.g. 4.50"
            />
          </div>
        </div>
      </div>

      {/* Comparison Result Cards */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        <div
          className={`rounded-lg border p-3 transition ${
            isBulkCheaper
              ? "border-emerald-500 bg-emerald-50/70 ring-1 ring-emerald-500"
              : "border-slate-200 bg-slate-50"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">Bulk Delivery</span>
            {isBulkCheaper && <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">Cheaper</span>}
          </div>
          <div className="text-lg font-bold text-slate-900 mt-1">
            ${bulkTotal.toFixed(2)}
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {cubicYards} yds @ ${bulkPrice} + ${deliveryFee} delivery
          </p>
        </div>

        <div
          className={`rounded-lg border p-3 transition ${
            isBaggedCheaper
              ? "border-blue-500 bg-blue-50/70 ring-1 ring-blue-500"
              : "border-slate-200 bg-slate-50"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">Bagged Retail</span>
            {isBaggedCheaper && <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-1.5 py-0.5 rounded">Cheaper</span>}
          </div>
          <div className="text-lg font-bold text-slate-900 mt-1">
            ${baggedTotal.toFixed(2)}
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {bagsNeeded} bags ({bagSizeCuFt} cu ft) @ ${bagPrice}
          </p>
        </div>
      </div>
    </div>
  );
}
