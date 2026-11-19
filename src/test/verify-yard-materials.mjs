/**
 * Yard Materials Unit Tests & Math Verification Script
 * Validates all 13 tools and 3 project planners against the spec benchmarks.
 */

import {
  calculateMulch,
  calculateTopsoil,
  calculateGravel,
  calculatePeaGravel,
  calculateGravelDriveway,
  calculateSand,
  calculatePaverSand,
  calculatePolymericSand,
  calculatePaver,
  calculateSod,
  calculateRetainingWall,
  calculateCubicYard,
  convertYardsAndTons,
  calculatePatioProject,
  calculateRaisedBedProject,
  calculateNewLawnProject,
} from "../lib/calculators/yard-materials/calculators.js";

import {
  coveragePerCubicYard,
  rectangleArea,
  circleArea,
  triangleArea,
} from "../lib/calculators/yard-materials/math.js";

let passed = 0;
let failed = 0;

function assertClose(name, actual, expected, maxDiff = 0.05) {
  if (Math.abs(actual - expected) <= maxDiff) {
    console.log(`  ✓ ${name}: ${actual} (expected ~${expected})`);
    passed++;
  } else {
    console.error(`  ✗ FAIL ${name}: got ${actual}, expected ${expected}`);
    failed++;
  }
}

function assertEqual(name, actual, expected) {
  if (actual === expected) {
    console.log(`  ✓ ${name}: ${actual}`);
    passed++;
  } else {
    console.error(`  ✗ FAIL ${name}: got ${actual}, expected ${expected}`);
    failed++;
  }
}

console.log("--- 1. Geometry & Coverage Benchmarks ---");
assertClose("Rectangle 12x8", rectangleArea(12, 8), 96);
assertClose("Circle d=10", circleArea(10), 78.54, 0.1);
assertClose("Triangle b=10, h=6", triangleArea(10, 6), 30);
assertClose("Coverage 1 in", coveragePerCubicYard(1), 324);
assertClose("Coverage 2 in", coveragePerCubicYard(2), 162);
assertClose("Coverage 3 in", coveragePerCubicYard(3), 108);
assertClose("Coverage 4 in", coveragePerCubicYard(4), 81);

console.log("\n--- 2. Tool 1: Mulch Calculator (Spec Benchmarks) ---");
// 10x10 bed at 3 inches: 0.93 cu yd, 25 cu ft, 13 bags of 2 cu ft
const mulch1 = calculateMulch({ squareFeet: 100, depthInches: 3 });
assertClose("10x10 @ 3in cu yds", mulch1.cubicYards, 0.93);
assertClose("10x10 @ 3in cu ft", mulch1.cubicFeet, 25.0);
assertEqual("10x10 @ 3in bags (2 cu ft)", mulch1.bags2CuFt, 13);

// 12x8 bed at 3 inches: 0.89 cu yd, 24 cu ft, 12 bags of 2 cu ft
const mulch2 = calculateMulch({ squareFeet: 96, depthInches: 3 });
assertClose("12x8 @ 3in cu yds", mulch2.cubicYards, 0.89);
assertClose("12x8 @ 3in cu ft", mulch2.cubicFeet, 24.0);
assertEqual("12x8 @ 3in bags (2 cu ft)", mulch2.bags2CuFt, 12);

console.log("\n--- 3. Tool 2: Topsoil Calculator ---");
// 500 sq ft at 4 inches deep, 10% settling
const topsoil1 = calculateTopsoil({ squareFeet: 500, depthInches: 4, extraWastePercent: 10 });
// 500 * 4 / 324 * 1.10 = 6.17 cu yd * 1.1 tons/yd = 6.79 tons
assertClose("Topsoil cu yds (500 sqft @ 4in +10%)", topsoil1.cubicYards, 6.79, 0.1);
assertClose("Topsoil tons", topsoil1.totalTons, 7.47, 0.2);

console.log("\n--- 4. Tool 3: Gravel Calculator ---");
// 200 sq ft at 3 inches deep, #57 stone (1.35 tons/yd)
const gravel1 = calculateGravel({ squareFeet: 200, depthInches: 3, extraWastePercent: 10, materialId: "crushed-stone-57" });
assertClose("Gravel cu yds", gravel1.cubicYards, 2.04, 0.05);
assertClose("Gravel tons", gravel1.totalTons, 2.75, 0.1);

console.log("\n--- 5. Tool 4: Pea Gravel Calculator ---");
const peaGravel1 = calculatePeaGravel({ squareFeet: 150, depthInches: 2, extraWastePercent: 10 });
assertClose("Pea gravel cu yds", peaGravel1.cubicYards, 1.02, 0.05);
assertClose("Pea gravel tons", peaGravel1.totalTons, 1.32, 0.1);

console.log("\n--- 6. Tool 5: Gravel Driveway Calculator ---");
// 50 ft x 10 ft driveway (500 sq ft)
const driveway = calculateGravelDriveway({ lengthFt: 50, widthFt: 10, baseDepthIn: 5, middleDepthIn: 3, topDepthIn: 2 });
assertClose("Driveway sq ft", driveway.squareFeet, 500);
assertEqual("Driveway total depth in", driveway.totalDepthIn, 10);
assertClose("Driveway base tons", driveway.baseLayer.tons, 12.06, 0.3);
assertClose("Driveway middle tons", driveway.middleLayer.tons, 6.88, 0.3);
assertClose("Driveway top tons", driveway.topLayer.tons, 4.41, 0.3);

console.log("\n--- 7. Tool 6: Sand Calculator ---");
const sand1 = calculateSand({ squareFeet: 100, depthInches: 2, materialId: "play-sand" });
assertClose("Sand cu yds", sand1.cubicYards, 0.68, 0.05);
assertClose("Sand tons", sand1.totalTons, 0.92, 0.1);

console.log("\n--- 8. Tool 7: Paver Sand Calculator ---");
const paverSand = calculatePaverSand({ squareFeet: 200, beddingDepthInches: 1, includeJointSand: true });
assertClose("Bedding sand cu yds", paverSand.bedding.cubicYards, 0.68, 0.05);
assertEqual("Joint sand bags > 0", paverSand.jointSand.bags50Lb > 0, true);

console.log("\n--- 9. Tool 8: Polymeric Sand Calculator ---");
const polySand = calculatePolymericSand({ squareFeet: 300, paverLengthInches: 8, paverWidthInches: 4, jointWidthInches: 0.125 });
assertEqual("Polymeric sand bags > 0", polySand.bagsNeeded > 0, true);

console.log("\n--- 10. Tool 9: Paver Calculator ---");
// 10x12 patio (120 sq ft) with 4x8 pavers
const paverProject = calculatePaver({ squareFeet: 120, paverLengthInches: 8, paverWidthInches: 4, wastePercent: 10 });
// 120 / (32/144) = 540 pavers * 1.1 = 594 pavers
assertClose("Paver count", paverProject.pavers.grossCount, 594, 2);

console.log("\n--- 11. Tool 10: Sod Calculator ---");
// 1,000 sq ft with 10% waste -> 1,100 sq ft
const sod1 = calculateSod({ squareFeet: 1000, wastePercent: 10, palletSqFt: 450, rollSqFt: 10 });
assertEqual("Sod gross sq ft", sod1.grossSquareFeet, 1100);
assertEqual("Sod rolls", sod1.rolls, 110);
assertEqual("Sod whole pallets", sod1.wholePallets, 3);

console.log("\n--- 12. Tool 11: Retaining Wall Calculator ---");
// 30 ft length, 3 ft height, 16x6 blocks
const wall = calculateRetainingWall({ lengthFt: 30, heightFt: 3 });
assertEqual("Wall courses (6 visible + 1 buried)", wall.totalCourses, 7);
assertEqual("Blocks per row (30*12/16)", wall.blocksPerRow, 23);
assertEqual("Gross blocks (+10%)", wall.grossBlocks, 178);

console.log("\n--- 13. Tool 12: Cubic Yard Calculator ---");
const cy = calculateCubicYard({ squareFeet: 324, depthInches: 1 });
assertClose("324 sq ft @ 1 in = 1 cu yd", cy.cubicYards, 1.0);

console.log("\n--- 14. Tool 13: Yards to Tons Converter ---");
const y2t = convertYardsAndTons({ value: 10, direction: "yards-to-tons", materialId: "crushed-stone-57" });
assertClose("10 yards #57 stone to tons", y2t.tons, 13.5);
const t2y = convertYardsAndTons({ value: 13.5, direction: "tons-to-yards", materialId: "crushed-stone-57" });
assertClose("13.5 tons #57 stone to yards", t2y.cubicYards, 10.0);

console.log("\n--- 15. Project Planners ---");
const patioPlan = calculatePatioProject({ lengthFt: 15, widthFt: 10, baseDepthInches: 4 });
assertClose("Patio excavation cu yds", patioPlan.excavation.cubicYards, 3.42, 0.3);
assertEqual("Patio edge linear ft", patioPlan.edgeRestraints.linearFt, 50);

const raisedBedPlan = calculateRaisedBedProject({ lengthFt: 8, widthFt: 4, depthInches: 12, numberOfBeds: 2 });
assertClose("Raised beds total soil cu yds", raisedBedPlan.totalSoilCubicYards, 2.61, 0.1);

const lawnPlan = calculateNewLawnProject({ squareFeet: 2500, method: "sod" });
assertEqual("Lawn sod pallets", lawnPlan.sod?.wholePallets, 7);

console.log(`\n==================================================`);
console.log(`Test Results: ${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
