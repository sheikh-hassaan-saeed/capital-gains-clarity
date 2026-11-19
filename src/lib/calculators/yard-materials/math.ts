/**
 * Geometry, Volume, and Unit Conversion Formulas for YardMath
 */

export function round(value: number, decimals: number = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

// ---------------------------------------------------------------------------
// Area Calculations (returns Square Feet)
// ---------------------------------------------------------------------------

export function rectangleArea(lengthFt: number, widthFt: number): number {
  return Math.max(0, lengthFt) * Math.max(0, widthFt);
}

export function circleArea(diameterFt: number): number {
  const radius = Math.max(0, diameterFt) / 2;
  return Math.PI * radius * radius;
}

export function triangleArea(baseFt: number, heightFt: number): number {
  return 0.5 * Math.max(0, baseFt) * Math.max(0, heightFt);
}

export function trapezoidArea(base1Ft: number, base2Ft: number, heightFt: number): number {
  return 0.5 * (Math.max(0, base1Ft) + Math.max(0, base2Ft)) * Math.max(0, heightFt);
}

// ---------------------------------------------------------------------------
// Unit Conversions
// ---------------------------------------------------------------------------

export const METERS_TO_FEET = 3.28084;
export const FEET_TO_METERS = 0.3048;
export const CM_TO_INCHES = 0.393701;
export const INCHES_TO_CM = 2.54;
export const SQ_METERS_TO_SQ_FEET = 10.7639;
export const SQ_FEET_TO_SQ_METERS = 0.092903;
export const CU_METERS_TO_CU_YARDS = 1.30795;
export const CU_YARDS_TO_CU_METERS = 0.764555;
export const LBS_PER_TON = 2000; // US Short Ton

export function convertLengthToFeet(value: number, isMetric: boolean): number {
  return isMetric ? value * METERS_TO_FEET : value;
}

export function convertDepthToInches(value: number, isMetric: boolean): number {
  return isMetric ? value * CM_TO_INCHES : value;
}

// ---------------------------------------------------------------------------
// Volume Calculations
// ---------------------------------------------------------------------------

/**
 * Standard cubic yards formula:
 * Area (sq ft) × Depth (in) ÷ 12 (in/ft) ÷ 27 (cu ft/cu yd)
 * Simplified: Area (sq ft) × Depth (in) ÷ 324
 */
export function calculateVolume({
  squareFeet,
  depthInches,
  extraWastePercent = 0,
}: {
  squareFeet: number;
  depthInches: number;
  extraWastePercent?: number; // e.g. 10 for 10% extra
}) {
  const sqFt = Math.max(0, squareFeet);
  const depthIn = Math.max(0, depthInches);
  const wasteMultiplier = 1 + Math.max(0, extraWastePercent) / 100;

  const rawCubicFeet = (sqFt * depthIn) / 12;
  const cubicFeet = rawCubicFeet * wasteMultiplier;
  const cubicYards = cubicFeet / 27;
  const cubicMeters = cubicYards * CU_YARDS_TO_CU_METERS;
  const squareMeters = sqFt * SQ_FEET_TO_SQ_METERS;
  const depthCm = depthIn * INCHES_TO_CM;

  return {
    squareFeet: round(sqFt, 2),
    squareMeters: round(squareMeters, 2),
    depthInches: round(depthIn, 2),
    depthCm: round(depthCm, 2),
    cubicFeet: round(cubicFeet, 2),
    cubicYards: round(cubicYards, 2),
    cubicMeters: round(cubicMeters, 2),
  };
}

/**
 * Coverage per cubic yard for a given depth in inches.
 * Formula: 324 ÷ depth (inches)
 */
export function coveragePerCubicYard(depthInches: number): number {
  if (depthInches <= 0) return 0;
  return round(324 / depthInches, 1);
}

/**
 * Precomputed coverage matrix (100 to 1,000 sq ft at 1, 2, 3, 4, 6 inches depth)
 */
export function getCoverageTable(): {
  sqFt: number;
  depth1in: number;
  depth2in: number;
  depth3in: number;
  depth4in: number;
  depth6in: number;
}[] {
  const areas = [50, 100, 200, 300, 400, 500, 600, 800, 1000, 1500, 2000];
  return areas.map((sqFt) => ({
    sqFt,
    depth1in: round((sqFt * 1) / 324, 2),
    depth2in: round((sqFt * 2) / 324, 2),
    depth3in: round((sqFt * 3) / 324, 2),
    depth4in: round((sqFt * 4) / 324, 2),
    depth6in: round((sqFt * 6) / 324, 2),
  }));
}

// ---------------------------------------------------------------------------
// Cost Comparison: Bulk vs Bags
// ---------------------------------------------------------------------------

export function compareBulkVsBags({
  cubicYards,
  cubicFeet,
  bulkPricePerYard,
  bagPrice,
  bagSizeCuFt = 2,
  deliveryFee = 0,
}: {
  cubicYards: number;
  cubicFeet: number;
  bulkPricePerYard: number;
  bagPrice: number;
  bagSizeCuFt?: number;
  deliveryFee?: number;
}) {
  const bagsNeeded = Math.ceil(cubicFeet / (bagSizeCuFt || 2));
  const bulkTotal = bulkPricePerYard > 0 ? round(cubicYards * bulkPricePerYard + deliveryFee, 2) : 0;
  const baggedTotal = bagPrice > 0 ? round(bagsNeeded * bagPrice, 2) : 0;

  let cheaper: "bulk" | "bagged" | "equal" | "none" = "none";
  let savings = 0;

  if (bulkTotal > 0 && baggedTotal > 0) {
    if (bulkTotal < baggedTotal) {
      cheaper = "bulk";
      savings = round(baggedTotal - bulkTotal, 2);
    } else if (baggedTotal < bulkTotal) {
      cheaper = "bagged";
      savings = round(bulkTotal - baggedTotal, 2);
    } else {
      cheaper = "equal";
      savings = 0;
    }
  }

  return {
    bagsNeeded,
    bulkTotal,
    baggedTotal,
    cheaper,
    savings,
  };
}
