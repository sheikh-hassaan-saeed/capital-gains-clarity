import { getMaterial, MATERIALS } from "./materials";
import {
  calculateVolume,
  compareBulkVsBags,
  round,
  LBS_PER_TON,
} from "./math";

// ---------------------------------------------------------------------------
// 1. Mulch Calculator
// ---------------------------------------------------------------------------
export function calculateMulch({
  squareFeet,
  depthInches = 3,
  extraWastePercent = 0,
  materialId = "bark-mulch",
  bulkPricePerYard = 0,
  bagPrice = 0,
  bagSizeCuFt = 2,
  deliveryFee = 0,
}: {
  squareFeet: number;
  depthInches?: number;
  extraWastePercent?: number;
  materialId?: string;
  bulkPricePerYard?: number;
  bagPrice?: number;
  bagSizeCuFt?: number;
  deliveryFee?: number;
}) {
  const vol = calculateVolume({ squareFeet, depthInches, extraWastePercent });
  const material = getMaterial(materialId);

  const bags2CuFt = Math.ceil(vol.cubicFeet / 2);
  const bags3CuFt = Math.ceil(vol.cubicFeet / 3);
  const bagsCustom = Math.ceil(vol.cubicFeet / (bagSizeCuFt || 2));

  const totalLbs = round(vol.cubicYards * material.lbsPerCubicYard, 0);
  const totalTons = round(totalLbs / LBS_PER_TON, 2);

  const costComp = compareBulkVsBags({
    cubicYards: vol.cubicYards,
    cubicFeet: vol.cubicFeet,
    bulkPricePerYard,
    bagPrice,
    bagSizeCuFt,
    deliveryFee,
  });

  return {
    ...vol,
    material,
    bags2CuFt,
    bags3CuFt,
    bagsCustom,
    totalLbs,
    totalTons,
    ...costComp,
  };
}

// ---------------------------------------------------------------------------
// 2. Topsoil Calculator
// ---------------------------------------------------------------------------
export function calculateTopsoil({
  squareFeet,
  depthInches = 4,
  extraWastePercent = 10,
  materialId = "topsoil-moist",
  bulkPricePerYard = 0,
  bagPrice = 0,
  bagSizeCuFt = 0.75, // 40lb bags ~0.75 cu ft
  deliveryFee = 0,
}: {
  squareFeet: number;
  depthInches?: number;
  extraWastePercent?: number;
  materialId?: string;
  bulkPricePerYard?: number;
  bagPrice?: number;
  bagSizeCuFt?: number;
  deliveryFee?: number;
}) {
  const vol = calculateVolume({ squareFeet, depthInches, extraWastePercent });
  const material = getMaterial(materialId);

  const totalLbs = round(vol.cubicYards * material.lbsPerCubicYard, 0);
  const totalTons = round(totalLbs / LBS_PER_TON, 2);
  const bags40Lb = Math.ceil(totalLbs / 40);
  const bagsCustom = Math.ceil(vol.cubicFeet / (bagSizeCuFt || 0.75));

  const costComp = compareBulkVsBags({
    cubicYards: vol.cubicYards,
    cubicFeet: vol.cubicFeet,
    bulkPricePerYard,
    bagPrice,
    bagSizeCuFt,
    deliveryFee,
  });

  return {
    ...vol,
    material,
    totalLbs,
    totalTons,
    bags40Lb,
    bagsCustom,
    ...costComp,
  };
}

// ---------------------------------------------------------------------------
// 3. Gravel Calculator
// ---------------------------------------------------------------------------
export function calculateGravel({
  squareFeet,
  depthInches = 4,
  extraWastePercent = 10,
  materialId = "crushed-stone-57",
  pricePerTon = 0,
  pricePerYard = 0,
  bagPrice = 0,
  deliveryFee = 0,
}: {
  squareFeet: number;
  depthInches?: number;
  extraWastePercent?: number;
  materialId?: string;
  pricePerTon?: number;
  pricePerYard?: number;
  bagPrice?: number;
  deliveryFee?: number;
}) {
  const vol = calculateVolume({ squareFeet, depthInches, extraWastePercent });
  const material = getMaterial(materialId);

  const totalLbs = round(vol.cubicYards * material.lbsPerCubicYard, 0);
  const totalTons = round(totalLbs / LBS_PER_TON, 2);
  const bags50Lb = Math.ceil(totalLbs / 50);

  const bulkByTonTotal = pricePerTon > 0 ? round(totalTons * pricePerTon + deliveryFee, 2) : 0;
  const bulkByYardTotal = pricePerYard > 0 ? round(vol.cubicYards * pricePerYard + deliveryFee, 2) : 0;
  const baggedTotal = bagPrice > 0 ? round(bags50Lb * bagPrice, 2) : 0;

  return {
    ...vol,
    material,
    totalLbs,
    totalTons,
    bags50Lb,
    bulkByTonTotal,
    bulkByYardTotal,
    baggedTotal,
  };
}

// ---------------------------------------------------------------------------
// 4. Pea Gravel Calculator
// ---------------------------------------------------------------------------
export function calculatePeaGravel({
  squareFeet,
  depthInches = 3,
  extraWastePercent = 10,
  bagPrice = 0,
  pricePerTon = 0,
  deliveryFee = 0,
}: {
  squareFeet: number;
  depthInches?: number;
  extraWastePercent?: number;
  bagPrice?: number;
  pricePerTon?: number;
  deliveryFee?: number;
}) {
  return calculateGravel({
    squareFeet,
    depthInches,
    extraWastePercent,
    materialId: "pea-gravel",
    pricePerTon,
    bagPrice,
    deliveryFee,
  });
}

// ---------------------------------------------------------------------------
// 5. Gravel Driveway Calculator (3 Layers)
// ---------------------------------------------------------------------------
export interface DrivewayLayerSpec {
  name: string;
  materialId: string;
  depthInches: number;
  pricePerTon?: number;
}

export function calculateGravelDriveway({
  lengthFt,
  widthFt,
  baseDepthIn = 5,
  middleDepthIn = 3,
  topDepthIn = 2,
  basePricePerTon = 0,
  middlePricePerTon = 0,
  topPricePerTon = 0,
  deliveryFee = 0,
}: {
  lengthFt: number;
  widthFt: number;
  baseDepthIn?: number;
  middleDepthIn?: number;
  topDepthIn?: number;
  basePricePerTon?: number;
  middlePricePerTon?: number;
  topPricePerTon?: number;
  deliveryFee?: number;
}) {
  const sqFt = lengthFt * widthFt;

  const baseMat = getMaterial("crusher-run"); // #21A / #3 / #4
  const middleMat = getMaterial("crushed-stone-57"); // #57 stone
  const topMat = getMaterial("pea-gravel"); // 3/8" or #8

  const baseVol = calculateVolume({ squareFeet: sqFt, depthInches: baseDepthIn, extraWastePercent: 10 });
  const baseTons = round((baseVol.cubicYards * baseMat.lbsPerCubicYard) / LBS_PER_TON, 2);
  const baseCost = basePricePerTon > 0 ? round(baseTons * basePricePerTon, 2) : 0;

  const middleVol = calculateVolume({ squareFeet: sqFt, depthInches: middleDepthIn, extraWastePercent: 10 });
  const middleTons = round((middleVol.cubicYards * middleMat.lbsPerCubicYard) / LBS_PER_TON, 2);
  const middleCost = middlePricePerTon > 0 ? round(middleTons * middlePricePerTon, 2) : 0;

  const topVol = calculateVolume({ squareFeet: sqFt, depthInches: topDepthIn, extraWastePercent: 10 });
  const topTons = round((topVol.cubicYards * topMat.lbsPerCubicYard) / LBS_PER_TON, 2);
  const topCost = topPricePerTon > 0 ? round(topTons * topPricePerTon, 2) : 0;

  const totalDepthIn = baseDepthIn + middleDepthIn + topDepthIn;
  const totalCubicYards = round(baseVol.cubicYards + middleVol.cubicYards + topVol.cubicYards, 2);
  const totalTons = round(baseTons + middleTons + topTons, 2);
  const totalMaterialsCost = round(baseCost + middleCost + topCost, 2);
  const totalCostWithDelivery = round(totalMaterialsCost + deliveryFee, 2);

  return {
    squareFeet: round(sqFt, 2),
    totalDepthIn,
    totalCubicYards,
    totalTons,
    totalCostWithDelivery,
    baseLayer: { name: "Base Layer (Crusher Run #21A)", depthIn: baseDepthIn, ...baseVol, tons: baseTons, cost: baseCost },
    middleLayer: { name: "Middle Layer (#57 Clean Stone)", depthIn: middleDepthIn, ...middleVol, tons: middleTons, cost: middleCost },
    topLayer: { name: "Surface Layer (Pea Gravel / #8)", depthIn: topDepthIn, ...topVol, tons: topTons, cost: topCost },
  };
}

// ---------------------------------------------------------------------------
// 6. Sand Calculator
// ---------------------------------------------------------------------------
export function calculateSand({
  squareFeet,
  depthInches = 2,
  extraWastePercent = 10,
  materialId = "play-sand",
  pricePerTon = 0,
  pricePerYard = 0,
  bagPrice = 0,
  deliveryFee = 0,
}: {
  squareFeet: number;
  depthInches?: number;
  extraWastePercent?: number;
  materialId?: string;
  pricePerTon?: number;
  pricePerYard?: number;
  bagPrice?: number;
  deliveryFee?: number;
}) {
  return calculateGravel({
    squareFeet,
    depthInches,
    extraWastePercent,
    materialId,
    pricePerTon,
    pricePerYard,
    bagPrice,
    deliveryFee,
  });
}

// ---------------------------------------------------------------------------
// 7. Paver Sand Calculator (Bedding Sand + Joint Sand)
// ---------------------------------------------------------------------------
export function calculatePaverSand({
  squareFeet,
  beddingDepthInches = 1, // Standard 1 inch screed
  includeJointSand = true,
  jointWidthInches = 0.125, // 1/8 inch
  paverLengthInches = 8,
  paverWidthInches = 4,
  paverThicknessInches = 2.375,
  beddingPricePerTon = 0,
  jointBagPrice = 0,
}: {
  squareFeet: number;
  beddingDepthInches?: number;
  includeJointSand?: boolean;
  jointWidthInches?: number;
  paverLengthInches?: number;
  paverWidthInches?: number;
  paverThicknessInches?: number;
  beddingPricePerTon?: number;
  jointBagPrice?: number;
}) {
  // 1. Bedding Sand (Coarse concrete sand)
  const beddingVol = calculateVolume({ squareFeet, depthInches: beddingDepthInches, extraWastePercent: 10 });
  const concreteSand = getMaterial("concrete-sand");
  const beddingTons = round((beddingVol.cubicYards * concreteSand.lbsPerCubicYard) / LBS_PER_TON, 2);
  const bedding50LbBags = Math.ceil((beddingTons * 2000) / 50);
  const beddingCost = beddingPricePerTon > 0 ? round(beddingTons * beddingPricePerTon, 2) : 0;

  // 2. Joint Sand
  let jointSandBags = 0;
  let jointCost = 0;
  if (includeJointSand) {
    // Estimator formula based on joint volume:
    // Paver area in sq ft
    const paverAreaSqFt = (paverLengthInches * paverWidthInches) / 144;
    const paverCount = Math.ceil(squareFeet / paverAreaSqFt);
    // Linear feet of joint per paver approx: 2 * (L + W) / 2 / 12 = (L+W)/12
    const linearFtJoints = paverCount * ((paverLengthInches + paverWidthInches) / 24);
    // Joint Volume in cu ft: Linear Ft * (jointWidth / 12) * (thickness / 12)
    const jointVolCuFt = linearFtJoints * (jointWidthInches / 12) * (paverThicknessInches / 12);
    // 50lb bag is approx 0.45 cu ft compacted
    jointSandBags = Math.max(1, Math.ceil((jointVolCuFt * 1.15) / 0.45));
    jointCost = jointBagPrice > 0 ? round(jointSandBags * jointBagPrice, 2) : 0;
  }

  return {
    squareFeet: round(squareFeet, 2),
    bedding: {
      ...beddingVol,
      tons: beddingTons,
      bags50Lb: bedding50LbBags,
      cost: beddingCost,
    },
    jointSand: {
      bags50Lb: jointSandBags,
      cost: jointCost,
    },
    totalCost: round(beddingCost + jointCost, 2),
  };
}

// ---------------------------------------------------------------------------
// 8. Polymeric Sand Calculator
// ---------------------------------------------------------------------------
export function calculatePolymericSand({
  squareFeet,
  paverLengthInches = 8,
  paverWidthInches = 4,
  paverThicknessInches = 2.375,
  jointWidthInches = 0.125, // 1/8", 1/4", 1/2"
  bagPrice = 28, // typical 50 lb polymeric sand bag
}: {
  squareFeet: number;
  paverLengthInches?: number;
  paverWidthInches?: number;
  paverThicknessInches?: number;
  jointWidthInches?: number;
  bagPrice?: number;
}) {
  const paverAreaSqFt = (paverLengthInches * paverWidthInches) / 144;
  const paverCount = Math.ceil(squareFeet / paverAreaSqFt);
  const linearFtJoints = paverCount * ((paverLengthInches + paverWidthInches) / 24);
  const jointVolCuFt = linearFtJoints * (jointWidthInches / 12) * (paverThicknessInches / 12);
  
  // 50 lb bag of polymeric sand gives approx 0.48 cu ft
  // Add 10% for spillage and sweeping waste
  const bagsNeeded = Math.max(1, Math.ceil((jointVolCuFt * 1.1) / 0.48));
  const coveragePerBagSqFt = round(squareFeet / bagsNeeded, 1);
  const totalCost = bagPrice > 0 ? round(bagsNeeded * bagPrice, 2) : 0;

  return {
    squareFeet: round(squareFeet, 2),
    paverDimensions: `${paverLengthInches}" × ${paverWidthInches}" × ${paverThicknessInches}"`,
    jointWidth: `${jointWidthInches}"`,
    bagsNeeded,
    coveragePerBagSqFt,
    totalCost,
  };
}

// ---------------------------------------------------------------------------
// 9. Paver Calculator (Complete System: Pavers, Gravel Base, Bedding Sand)
// ---------------------------------------------------------------------------
export function calculatePaver({
  squareFeet,
  paverLengthInches = 8,
  paverWidthInches = 4,
  paverThicknessInches = 2.375,
  wastePercent = 10,
  baseDepthInches = 4, // 4" walkway, 6" patio, 8-10" driveway
  beddingDepthInches = 1,
  paverPricePerUnit = 0,
  basePricePerTon = 0,
  sandPricePerTon = 0,
  polymericBagPrice = 0,
}: {
  squareFeet: number;
  paverLengthInches?: number;
  paverWidthInches?: number;
  paverThicknessInches?: number;
  wastePercent?: number;
  baseDepthInches?: number;
  beddingDepthInches?: number;
  paverPricePerUnit?: number;
  basePricePerTon?: number;
  sandPricePerTon?: number;
  polymericBagPrice?: number;
}) {
  // Paver Count
  const paverSqFt = (paverLengthInches * paverWidthInches) / 144;
  const netPavers = Math.ceil(squareFeet / paverSqFt);
  const grossPavers = Math.ceil(netPavers * (1 + wastePercent / 100));
  const paverCost = paverPricePerUnit > 0 ? round(grossPavers * paverPricePerUnit, 2) : 0;

  // Base Gravel (Crusher Run)
  const baseVol = calculateVolume({ squareFeet, depthInches: baseDepthInches, extraWastePercent: 10 });
  const crusherRun = getMaterial("crusher-run");
  const baseTons = round((baseVol.cubicYards * crusherRun.lbsPerCubicYard) / LBS_PER_TON, 2);
  const baseCost = basePricePerTon > 0 ? round(baseTons * basePricePerTon, 2) : 0;

  // Bedding Sand
  const sandVol = calculateVolume({ squareFeet, depthInches: beddingDepthInches, extraWastePercent: 10 });
  const concreteSand = getMaterial("concrete-sand");
  const sandTons = round((sandVol.cubicYards * concreteSand.lbsPerCubicYard) / LBS_PER_TON, 2);
  const sandCost = sandPricePerTon > 0 ? round(sandTons * sandPricePerTon, 2) : 0;

  // Polymeric Sand
  const poly = calculatePolymericSand({
    squareFeet,
    paverLengthInches,
    paverWidthInches,
    paverThicknessInches,
    bagPrice: polymericBagPrice,
  });

  const totalCost = round(paverCost + baseCost + sandCost + poly.totalCost, 2);

  return {
    squareFeet: round(squareFeet, 2),
    pavers: {
      netCount: netPavers,
      grossCount: grossPavers,
      wastePercent,
      cost: paverCost,
    },
    baseGravel: {
      depthInches: baseDepthInches,
      cubicYards: baseVol.cubicYards,
      tons: baseTons,
      cost: baseCost,
    },
    beddingSand: {
      depthInches: beddingDepthInches,
      cubicYards: sandVol.cubicYards,
      tons: sandTons,
      cost: sandCost,
    },
    polymericSand: {
      bags: poly.bagsNeeded,
      cost: poly.totalCost,
    },
    totalCost,
  };
}

// ---------------------------------------------------------------------------
// 10. Sod Calculator
// ---------------------------------------------------------------------------
export function calculateSod({
  squareFeet,
  wastePercent = 10,
  palletSqFt = 450, // Standard 450-500 sq ft
  rollSqFt = 10, // 2' x 5' = 10 sq ft
  slabSqFt = 2.67, // 16" x 24" = 2.67 sq ft
  pricePerPallet = 0,
  pricePerSqFt = 0,
  deliveryFee = 0,
}: {
  squareFeet: number;
  wastePercent?: number;
  palletSqFt?: number;
  rollSqFt?: number;
  slabSqFt?: number;
  pricePerPallet?: number;
  pricePerSqFt?: number;
  deliveryFee?: number;
}) {
  const grossSqFt = Math.ceil(squareFeet * (1 + wastePercent / 100));
  const rolls = Math.ceil(grossSqFt / rollSqFt);
  const slabs = Math.ceil(grossSqFt / slabSqFt);
  const pallets = round(grossSqFt / palletSqFt, 1);
  const wholePallets = Math.ceil(grossSqFt / palletSqFt);

  let totalCost = 0;
  if (pricePerPallet > 0) {
    totalCost = round(wholePallets * pricePerPallet + deliveryFee, 2);
  } else if (pricePerSqFt > 0) {
    totalCost = round(grossSqFt * pricePerSqFt + deliveryFee, 2);
  }

  return {
    netSquareFeet: round(squareFeet, 2),
    grossSquareFeet: grossSqFt,
    wastePercent,
    rolls,
    slabs,
    palletsExact: pallets,
    wholePallets,
    totalCost,
  };
}

// ---------------------------------------------------------------------------
// 11. Retaining Wall Calculator
// ---------------------------------------------------------------------------
export function calculateRetainingWall({
  lengthFt,
  heightFt,
  blockLengthInches = 16,
  blockHeightInches = 6,
  includeCapstones = true,
  capLengthInches = 12,
  blockPrice = 0,
  capPrice = 0,
  drainageGravelPricePerTon = 0,
}: {
  lengthFt: number;
  heightFt: number;
  blockLengthInches?: number;
  blockHeightInches?: number;
  includeCapstones?: boolean;
  capLengthInches?: number;
  blockPrice?: number;
  capPrice?: number;
  drainageGravelPricePerTon?: number;
}) {
  // Add 1 buried base course for walls over 1.5 ft
  const heightInches = heightFt * 12;
  const buriedCourses = heightFt >= 1.5 ? 1 : 0;
  const visibleCourses = Math.ceil(heightInches / blockHeightInches);
  const totalCourses = visibleCourses + buriedCourses;

  const blocksPerRow = Math.ceil((lengthFt * 12) / blockLengthInches);
  const netBlocks = totalCourses * blocksPerRow;
  // Add 10% for cuts and corners
  const grossBlocks = Math.ceil(netBlocks * 1.1);
  const blocksCost = blockPrice > 0 ? round(grossBlocks * blockPrice, 2) : 0;

  // Capstones
  const capstones = includeCapstones ? Math.ceil((lengthFt * 12) / capLengthInches * 1.05) : 0;
  const capsCost = capPrice > 0 ? round(capstones * capPrice, 2) : 0;

  // Backfill Drainage Gravel: 12" wide trench behind wall along full length
  // Depth = height of wall
  const gravelSqFt = lengthFt * 1.0; // 1 ft width
  const gravelVol = calculateVolume({ squareFeet: gravelSqFt, depthInches: heightInches, extraWastePercent: 10 });
  const stoneMat = getMaterial("crushed-stone-57");
  const gravelTons = round((gravelVol.cubicYards * stoneMat.lbsPerCubicYard) / LBS_PER_TON, 2);
  const gravelCost = drainageGravelPricePerTon > 0 ? round(gravelTons * drainageGravelPricePerTon, 2) : 0;

  const totalCost = round(blocksCost + capsCost + gravelCost, 2);

  return {
    lengthFt,
    heightFt,
    totalCourses,
    buriedCourses,
    blocksPerRow,
    netBlocks,
    grossBlocks,
    capstones,
    gravelCubicYards: gravelVol.cubicYards,
    gravelTons,
    costs: {
      blocks: blocksCost,
      caps: capsCost,
      gravel: gravelCost,
      total: totalCost,
    },
  };
}

// ---------------------------------------------------------------------------
// 12. Cubic Yard Calculator (Any Shape / Any Material)
// ---------------------------------------------------------------------------
export function calculateCubicYard({
  squareFeet,
  depthInches,
  extraWastePercent = 0,
  materialId = "crushed-stone-57",
}: {
  squareFeet: number;
  depthInches: number;
  extraWastePercent?: number;
  materialId?: string;
}) {
  const vol = calculateVolume({ squareFeet, depthInches, extraWastePercent });
  const material = getMaterial(materialId);
  const totalLbs = round(vol.cubicYards * material.lbsPerCubicYard, 0);
  const totalTons = round(totalLbs / LBS_PER_TON, 2);

  return {
    ...vol,
    material,
    totalLbs,
    totalTons,
  };
}

// ---------------------------------------------------------------------------
// 13. Yards to Tons Converter (Bidirectional, 20+ Materials)
// ---------------------------------------------------------------------------
export function convertYardsAndTons({
  value,
  direction,
  materialId,
}: {
  value: number;
  direction: "yards-to-tons" | "tons-to-yards";
  materialId: string;
}) {
  const material = getMaterial(materialId);
  const densityTonsPerYard = material.tonsPerCubicYard;

  let cubicYards = 0;
  let tons = 0;

  if (direction === "yards-to-tons") {
    cubicYards = round(value, 2);
    tons = round(value * densityTonsPerYard, 2);
  } else {
    tons = round(value, 2);
    cubicYards = round(value / (densityTonsPerYard || 1), 2);
  }

  const lbs = round(tons * LBS_PER_TON, 0);
  const cubicFeet = round(cubicYards * 27, 1);
  const cubicMeters = round(cubicYards * 0.764555, 2);

  return {
    cubicYards,
    tons,
    lbs,
    cubicFeet,
    cubicMeters,
    material,
  };
}

// ---------------------------------------------------------------------------
// Project Planner 1: Patio Planner
// ---------------------------------------------------------------------------
export function calculatePatioProject({
  lengthFt,
  widthFt,
  paverType = "4x8-brick", // or 6x6, 12x12
  baseDepthInches = 4,
}: {
  lengthFt: number;
  widthFt: number;
  paverType?: "4x8-brick" | "6x6" | "12x12";
  baseDepthInches?: number;
}) {
  const sqFt = lengthFt * widthFt;
  const perimeter = 2 * (lengthFt + widthFt);

  let paverL = 8, paverW = 4, paverT = 2.375;
  if (paverType === "6x6") { paverL = 6; paverW = 6; }
  else if (paverType === "12x12") { paverL = 12; paverW = 12; paverT = 2; }

  const paverCalc = calculatePaver({
    squareFeet: sqFt,
    paverLengthInches: paverL,
    paverWidthInches: paverW,
    paverThicknessInches: paverT,
    baseDepthInches,
    beddingDepthInches: 1,
    wastePercent: 10,
  });

  // Excavation Depth = Base + Bedding + Paver Thickness
  const totalExcavationDepthIn = baseDepthInches + 1 + paverT;
  const excavationVol = calculateVolume({ squareFeet: sqFt, depthInches: totalExcavationDepthIn, extraWastePercent: 0 });

  // Geotextile Fabric = Area + 10% overlap
  const fabricSqFt = Math.ceil(sqFt * 1.15);

  // Edge Restraint = Perimeter in linear feet + spikes (1 spike every 1.5 ft)
  const edgeLinearFt = Math.ceil(perimeter);
  const edgeSpikes = Math.ceil(edgeLinearFt / 1.5);

  return {
    dimensions: `${lengthFt} ft × ${widthFt} ft (${sqFt} sq ft)`,
    excavation: {
      depthInches: round(totalExcavationDepthIn, 1),
      cubicYards: excavationVol.cubicYards,
    },
    pavers: paverCalc.pavers,
    baseGravel: paverCalc.baseGravel,
    beddingSand: paverCalc.beddingSand,
    polymericSand: paverCalc.polymericSand,
    fabricSqFt,
    edgeRestraints: {
      linearFt: edgeLinearFt,
      spikes: edgeSpikes,
    },
  };
}

// ---------------------------------------------------------------------------
// Project Planner 2: Raised Bed / Garden Bed Planner
// ---------------------------------------------------------------------------
export function calculateRaisedBedProject({
  lengthFt,
  widthFt,
  depthInches,
  numberOfBeds = 1,
  soilRatio = "60-topsoil-40-compost", // or "mels-mix" (33/33/33) or "100-topsoil"
  mulchTopLayerInches = 2,
}: {
  lengthFt: number;
  widthFt: number;
  depthInches: number;
  numberOfBeds?: number;
  soilRatio?: "60-topsoil-40-compost" | "mels-mix" | "100-topsoil";
  mulchTopLayerInches?: number;
}) {
  const singleAreaSqFt = lengthFt * widthFt;
  const totalAreaSqFt = singleAreaSqFt * numberOfBeds;

  // Bed Soil Volume
  const soilVol = calculateVolume({ squareFeet: totalAreaSqFt, depthInches, extraWastePercent: 10 });

  let topsoilYards = 0, compostYards = 0, aerationYards = 0;
  if (soilRatio === "60-topsoil-40-compost") {
    topsoilYards = round(soilVol.cubicYards * 0.6, 2);
    compostYards = round(soilVol.cubicYards * 0.4, 2);
  } else if (soilRatio === "mels-mix") {
    // 1/3 compost, 1/3 peat moss / coco coir, 1/3 vermiculite / perlite
    topsoilYards = round(soilVol.cubicYards * 0.333, 2);
    compostYards = round(soilVol.cubicYards * 0.333, 2);
    aerationYards = round(soilVol.cubicYards * 0.333, 2);
  } else {
    topsoilYards = soilVol.cubicYards;
  }

  // Mulch Top Layer
  let mulchYards = 0;
  let mulch2CuFtBags = 0;
  if (mulchTopLayerInches > 0) {
    const mulchVol = calculateVolume({ squareFeet: totalAreaSqFt, depthInches: mulchTopLayerInches, extraWastePercent: 0 });
    mulchYards = mulchVol.cubicYards;
    mulch2CuFtBags = Math.ceil(mulchVol.cubicFeet / 2);
  }

  return {
    singleBedDimensions: `${lengthFt} ft × ${widthFt} ft × ${depthInches} in`,
    numberOfBeds,
    totalAreaSqFt,
    totalSoilCubicYards: soilVol.cubicYards,
    totalSoilCubicFeet: soilVol.cubicFeet,
    soilBreakdown: {
      topsoilYards,
      topsoilBags40Lb: Math.ceil((topsoilYards * 2000) / 40),
      compostYards,
      compostBags1CuFt: Math.ceil(compostYards * 27),
      aerationYards,
    },
    mulch: {
      depthInches: mulchTopLayerInches,
      cubicYards: mulchYards,
      bags2CuFt: mulch2CuFtBags,
    },
  };
}

// ---------------------------------------------------------------------------
// Project Planner 3: New Lawn Planner (Topsoil + Sod or Seed)
// ---------------------------------------------------------------------------
export function calculateNewLawnProject({
  squareFeet,
  method = "sod", // or "seed"
  topsoilAmendDepthInches = 2,
  seedType = "fescue", // fescue, bluegrass, bermuda
}: {
  squareFeet: number;
  method?: "sod" | "seed";
  topsoilAmendDepthInches?: number;
  seedType?: "fescue" | "bluegrass" | "bermuda";
}) {
  // Topsoil prep
  const topsoilVol = calculateVolume({ squareFeet, depthInches: topsoilAmendDepthInches, extraWastePercent: 10 });
  const topsoilTons = round((topsoilVol.cubicYards * 1.1), 2); // 1.1 tons/yd

  // Starter Fertilizer (typically 1 lb nitrogen per 1,000 sq ft -> ~4 lbs starter fert per 1,000 sq ft)
  const fertilizerLbs = round((squareFeet / 1000) * 4, 1);

  if (method === "sod") {
    const sod = calculateSod({ squareFeet, wastePercent: 10 });
    return {
      squareFeet,
      method: "sod" as const,
      topsoil: {
        depthInches: topsoilAmendDepthInches,
        cubicYards: topsoilVol.cubicYards,
        tons: topsoilTons,
      },
      fertilizerLbs,
      sod,
    };
  } else {
    // Grass Seed Rate:
    // Fescue: 8-10 lbs/1,000 sq ft
    // Bluegrass: 2-3 lbs/1,000 sq ft
    // Bermuda: 2-3 lbs/1,000 sq ft
    let ratePer1000 = 8;
    if (seedType === "bluegrass" || seedType === "bermuda") ratePer1000 = 3;

    const seedLbs = Math.ceil((squareFeet / 1000) * ratePer1000);
    // Straw erosion blanket / bales: 1 bale per 1,000 sq ft
    const strawBales = Math.ceil(squareFeet / 1000);

    return {
      squareFeet,
      method: "seed" as const,
      topsoil: {
        depthInches: topsoilAmendDepthInches,
        cubicYards: topsoilVol.cubicYards,
        tons: topsoilTons,
      },
      fertilizerLbs,
      seed: {
        type: seedType,
        ratePer1000,
        lbsNeeded: seedLbs,
        strawBales,
      },
    };
  }
}
