"use client";

import React from "react";
import { AreaShape } from "@/lib/calculators/yard-materials/types";

interface LiveShapeSvgProps {
  shape: AreaShape;
  dim1: number; // length or diameter or base
  dim2?: number; // width or height
  depthInches: number;
  isMetric?: boolean;
  materialName?: string;
  fillColor?: string; // hex or tailwind class
}

export default function LiveShapeSvg({
  shape,
  dim1,
  dim2 = 0,
  depthInches,
  isMetric = false,
  materialName = "Material",
  fillColor = "#10b981", // emerald
}: LiveShapeSvgProps) {
  const lengthUnit = isMetric ? "m" : "ft";
  const depthUnit = isMetric ? "cm" : "in";
  const displayDim1 = isMetric ? (dim1 * 0.3048).toFixed(1) : dim1.toFixed(1);
  const displayDim2 = isMetric ? (dim2 * 0.3048).toFixed(1) : dim2.toFixed(1);
  const displayDepth = isMetric ? (depthInches * 2.54).toFixed(0) : depthInches.toFixed(1);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute top-2.5 left-3 flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        Live Area Blueprint
      </div>

      <div className="w-full max-w-[280px] h-[160px] flex items-center justify-center mt-3">
        <svg viewBox="0 0 300 160" className="w-full h-full drop-shadow-sm select-none" xmlns="http://www.w3.org/2000/svg">
          {/* Subtle grid pattern */}
          <defs>
            <pattern id="blueprint-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.8" />
            </pattern>
            <linearGradient id="yard-material-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.95" />
            </linearGradient>
          </defs>

          <rect width="300" height="160" fill="url(#blueprint-grid)" rx="8" />

          {shape === "rectangle" && (
            <g transform="translate(45, 25)">
              {/* Isometric 3D Slab */}
              {/* Depth bottom shadow */}
              <polygon points="15,75 195,75 220,55 40,55" fill="#047857" opacity="0.3" />
              {/* Main Top Face */}
              <polygon points="15,65 195,65 225,25 45,25" fill="url(#yard-material-grad)" stroke="#065f46" strokeWidth="1.5" />
              {/* Front depth side */}
              <polygon points="15,65 195,65 195,75 15,75" fill="#065f46" opacity="0.85" />
              {/* Right depth side */}
              <polygon points="195,65 225,25 225,35 195,75" fill="#047857" opacity="0.9" />

              {/* Length label (front) */}
              <text x="105" y="92" textAnchor="middle" className="text-xs font-bold fill-slate-700" fontSize="12">
                Length: {displayDim1} {lengthUnit}
              </text>
              {/* Width label (slant) */}
              <text x="235" y="45" textAnchor="start" className="text-xs font-bold fill-slate-700" fontSize="12">
                Width: {displayDim2} {lengthUnit}
              </text>
              {/* Depth badge */}
              <rect x="5" y="10" width="85" height="18" rx="4" fill="#1e293b" opacity="0.85" />
              <text x="47" y="23" textAnchor="middle" className="text-[10px] font-bold fill-white" fontSize="10">
                Depth: {displayDepth} {depthUnit}
              </text>
            </g>
          )}

          {shape === "circle" && (
            <g transform="translate(150, 80)">
              {/* Circle 3D Cylinder */}
              <ellipse cx="0" cy="8" rx="75" ry="42" fill="#047857" opacity="0.4" />
              <ellipse cx="0" cy="0" rx="75" ry="42" fill="url(#yard-material-grad)" stroke="#065f46" strokeWidth="1.5" />
              {/* Diameter line */}
              <line x1="-75" y1="0" x2="75" y2="0" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="0" cy="0" r="3" fill="#ffffff" />
              <text x="0" y="-8" textAnchor="middle" className="text-xs font-bold fill-white drop-shadow" fontSize="11">
                ⌀ {displayDim1} {lengthUnit}
              </text>
              {/* Depth badge */}
              <rect x="-45" y="48" width="90" height="18" rx="4" fill="#1e293b" opacity="0.85" />
              <text x="0" y="61" textAnchor="middle" className="text-[10px] font-bold fill-white" fontSize="10">
                Depth: {displayDepth} {depthUnit}
              </text>
            </g>
          )}

          {shape === "triangle" && (
            <g transform="translate(50, 25)">
              <polygon points="10,85 190,85 100,15" fill="url(#yard-material-grad)" stroke="#065f46" strokeWidth="1.5" />
              <line x1="100" y1="15" x2="100" y2="85" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 3" />
              <text x="100" y="100" textAnchor="middle" className="text-xs font-bold fill-slate-700" fontSize="12">
                Base: {displayDim1} {lengthUnit}
              </text>
              <text x="110" y="52" textAnchor="start" className="text-xs font-bold fill-slate-800" fontSize="11">
                Height: {displayDim2} {lengthUnit}
              </text>
              <rect x="5" y="10" width="85" height="18" rx="4" fill="#1e293b" opacity="0.85" />
              <text x="47" y="23" textAnchor="middle" className="text-[10px] font-bold fill-white" fontSize="10">
                Depth: {displayDepth} {depthUnit}
              </text>
            </g>
          )}
        </svg>
      </div>
      <div className="mt-2 text-center text-xs text-slate-500">
        Configured for <strong className="text-slate-700">{materialName}</strong>
      </div>
    </div>
  );
}
