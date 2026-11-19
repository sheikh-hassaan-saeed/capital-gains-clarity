import { Tool } from "../types";

export const retainingWallCalculator: Tool = {
  type: "tool",
  slug: "retaining-wall-calculator",
  path: "/retaining-wall-calculator",
  title: "Retaining Wall Calculator – Blocks, Caps & Gravel",
  description:
    "Count blocks, caps and backfill gravel for a retaining wall, and estimate the cost. Accurate calculation includes buried base course and drainage rock.",
  category: "home",
  subcategory: "Landscaping & Yard",
  accentColor: "emerald",
  hero: {
    badge: "Landscaping & Yard Math",
    titleMain: "Retaining Wall",
    titleHighlight: "Calculator",
    subtitle:
      "Estimate concrete retaining wall blocks, capstones, and drainage gravel backfill in tons and cubic yards with cost breakdowns.",
  },
  keywords: [
    "retaining wall calculator",
    "block retaining wall",
    "retaining wall cost",
    "how many blocks per square foot",
    "retaining wall gravel backfill",
  ],
  intro:
    "Planning a block retaining wall? This retaining wall calculator estimates everything required for a sturdy installation: the total retaining wall blocks (including the essential buried base course), matching capstones, and the critical crushed stone drainage backfill that prevents hydrostatic wall collapse.",
  howToUseHeading: "How to Calculate Retaining Wall Materials",
  howToUse: [
    {
      step: "Enter wall length and exposed height",
      detail:
        "Input the total linear length and desired visible finished height above grade in feet.",
    },
    {
      step: "Select block dimensions",
      detail:
        "Select standard garden wall blocks (4\" H × 12\" W), medium blocks (6\" H × 16\" W), or commercial segmental blocks (8\" H × 18\" W).",
    },
    {
      step: "Account for the buried base course",
      detail:
        "Any wall over 1.5 feet high requires at least one complete row buried underground on a compacted gravel leveling pad for structural shear resistance.",
    },
    {
      step: "Review drainage gravel backfill",
      detail:
        "A 12-inch wide vertical layer of #57 clean crushed stone behind the entire wall is automatically calculated in tons and cubic yards.",
    },
  ],
  formulas: [
    {
      id: "retaining-blocks-formula",
      label: "Retaining Wall Block Formula",
      title: "Block and Course Count",
      expression: "Total Courses = (Wall Height in ÷ Block Height in) + 1 Buried Course   |   Blocks per Row = (Length ft × 12) ÷ Block Width in",
      example:
        "A 30 ft long, 3 ft high wall with 6\"×16\" blocks: 6 visible courses + 1 buried = 7 courses. 7 × 23 blocks/row = 161 blocks × 1.10 = 178 blocks.",
    },
    {
      id: "gravel-backfill-formula",
      label: "Drainage Gravel Backfill Formula",
      title: "Drainage Trench Volume",
      expression: "Gravel Cu Yds = Length (ft) × 1 ft (width) × Height (ft) ÷ 27 × 1.10",
      example:
        "30 ft × 1 ft × 3 ft = 90 cu ft ÷ 27 = 3.33 cu yd × 1.10 = 3.67 cu yd (4.95 tons).",
    },
  ],
  workedExamples: {
    heading: "Material Quantities for Common Wall Sizes",
    intro:
      "Calculated blocks, caps, and drainage gravel using standard 6\" H × 16\" W retaining wall blocks:",
    columns: ["Wall Size (L × H)", "Total Courses", "Wall Blocks (+10%)", "Capstones (12\" caps)", "Drainage Gravel (Tons)"],
    rows: [
      ["20' × 2' Wall", "5 courses (4+1)", "77 blocks", "21 caps", "2.20 tons"],
      ["30' × 3' Wall", "7 courses (6+1)", "178 blocks", "32 caps", "4.95 tons"],
      ["40' × 3' Wall", "7 courses (6+1)", "238 blocks", "42 caps", "6.60 tons"],
      ["50' × 4' Wall", "9 courses (8+1)", "432 blocks", "53 caps", "11.00 tons"],
    ],
    note: "Values include 1 buried base row and 1-foot drainage gravel zone behind the wall.",
  },
  faqs: [
    {
      q: "How many retaining wall blocks do I need per square foot?",
      a: "For standard 6\" high × 16\" wide blocks, each block is 0.67 square feet, meaning you need approximately 1.5 blocks per square foot of wall face (plus 10% for cuts and the buried base row). For small 4\" × 12\" blocks, you need 3.0 blocks per square foot.",
    },
    {
      q: "Why do you have to bury the first row of retaining wall blocks?",
      a: "Burying the first course (at least 6 inches) in a compacted gravel trench locks the base of the wall into the earth. If you build directly on top of the ground, the lateral pressure of the soil behind the wall will slide the bottom blocks forward, causing the entire wall to fail.",
    },
    {
      q: "How much gravel is needed behind a retaining wall?",
      a: "You need a continuous 12-inch (1-foot) wide vertical chimney of clean, free-draining crushed stone (#57 stone) from the base leveling pad up to 4 inches below the top cap along the entire length of the wall. This lets groundwater drain safely down to a perforated drain pipe instead of building hydrostatic pressure.",
    },
    {
      q: "How high can I build a retaining wall without an engineer?",
      a: "In most building jurisdictions across the United States, gravity block retaining walls can be built up to 4 feet high (including the buried base row) without structural engineering or municipal permits. Walls exceeding 4 feet require geogrid reinforcement and certified engineering.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Backfilling directly with native clay or dirt instead of clean gravel",
      detail:
        "Native clay expands when saturated with water, exerting tremendous hydrostatic force that tilts and bows retaining walls. Always backfill the first 12 inches with clean gravel.",
    },
    {
      mistake: "Forgetting the perforated drain pipe at the wall base",
      detail:
        "A 4-inch perforated drain pipe wrapped in landscape fabric must run along the gravel base behind the bottom course to daylight water away from the wall.",
    },
  ],
  relatedToolsHeading: "Related Hardscape Calculators",
  relatedTools: [
    "paver-calculator",
    "gravel-calculator",
    "sand-calculator",
    "cubic-yard-calculator",
  ],
  lastUpdated: "2026-11-19",
};
