/**
 * Yard Materials Calculator Engine - Type Definitions
 * Brand: YardMath
 */

export type UnitSystem = "imperial" | "metric";

export type AreaShape = "rectangle" | "circle" | "triangle" | "custom";

export interface AreaItem {
  id: string;
  name: string;
  shape: AreaShape;
  length: number; // ft or m
  width: number;  // ft or m
  diameter: number; // ft or m
  base: number;   // ft or m
  height: number; // ft or m
  customArea: number; // sq ft or sq m
}

export interface MaterialDensity {
  id: string;
  name: string;
  category: "soil" | "mulch" | "gravel" | "sand" | "decorative" | "other";
  lbsPerCubicYard: number;
  tonsPerCubicYard: number; // lbs / 2000
  kgPerCubicMeter: number;
  defaultDepthInches: number;
  standardBagCuFt?: number;
  standardBagLbs?: number;
  description: string;
  compactionFactor?: number; // e.g. 1.15 for 15% settling/compaction
}

export interface CalculationResult {
  squareFeet: number;
  squareMeters: number;
  depthInches: number;
  depthCm: number;
  cubicFeet: number;
  cubicYards: number;
  cubicMeters: number;
  totalTons: number;
  totalLbs: number;
  bags2CuFt: number;
  bags3CuFt: number;
  bagsCustom: number;
  bulkCost: number;
  baggedCost: number;
  cheaperOption: "bulk" | "bagged" | "equal" | "none";
  savings: number;
}
