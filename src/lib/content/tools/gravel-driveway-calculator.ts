import { Tool } from "../types";

export const gravelDrivewayCalculator: Tool = {
  type: "tool",
  slug: "gravel-driveway-calculator",
  path: "/gravel-driveway-calculator",
  title: "Gravel Driveway Calculator – Base, Middle & Top Layers",
  description:
    "Plan every layer of a gravel driveway and get tons, yards and cost per layer. Calculates base, middle and surface stone with compaction allowances.",
  category: "home",
  subcategory: "Landscaping & Yard",
  accentColor: "emerald",
  hero: {
    badge: "Landscaping & Yard Math",
    titleMain: "Gravel Driveway",
    titleHighlight: "Calculator",
    subtitle:
      "Plan all three layers of a durable gravel driveway: compact sub-base, drainage middle layer, and surface topping with tons and cost estimates.",
  },
  keywords: [
    "gravel driveway calculator",
    "how much gravel for a driveway",
    "driveway gravel layers",
    "best gravel for driveways",
    "driveway base layers",
  ],
  intro:
    "A long-lasting gravel driveway requires a proper 3-layer system rather than dumping stone on top of dirt. This gravel driveway calculator estimates the exact tonnage, cubic yards, and costs for each layer: the dense base foundation, the drainage middle course, and the smooth top driving surface.",
  howToUseHeading: "How to Build and Calculate a 3-Layer Gravel Driveway",
  howToUse: [
    {
      step: "Measure driveway length and width",
      detail:
        "Input the length and width of your driveway. A standard single-car driveway is 10 to 12 feet wide, while a two-car driveway is 20 to 24 feet wide.",
    },
    {
      step: "Configure the 3 aggregate layers",
      detail:
        "Customize thickness for each layer: Base Layer (4-6\" crusher run or #3 stone), Middle Layer (2-4\" of #57 crushed stone), and Top Layer (1-2\" of smaller #8 or pea gravel).",
    },
    {
      step: "Review tons and truckloads needed",
      detail:
        "Quarries deliver by the dump truck load (typically 12 to 18 tons per tandem truck). Check total tons per layer to plan your delivery schedule.",
    },
    {
      step: "Estimate total project cost",
      detail:
        "Enter supplier price per ton for each material plus flat delivery charges to budget the entire installation.",
    },
  ],
  formulas: [
    {
      id: "driveway-layer-formula",
      label: "Driveway Layer Volume & Tonnage Formula",
      title: "Layer Equations",
      expression: "Tons per Layer = (Length × Width × Layer Depth in ÷ 324) × Density (tons/yd) × 1.15 (compaction)",
      example:
        "A 50 × 10 ft driveway with a 5\" base layer: 500 sq ft × 5 ÷ 324 = 7.72 cu yd × 1.43 tons/yd × 1.10 = 12.1 tons of Crusher Run.",
    },
  ],
  workedExamples: {
    heading: "Standard Driveway Gravel Calculations (3-Layer System)",
    intro:
      "Material requirements for typical residential driveway dimensions with 5\" base, 3\" middle, and 2\" top dressing:",
    columns: ["Driveway Size", "Base (Crusher Run)", "Middle (#57 Stone)", "Top Surface (#8 / Pea)", "Total Tons"],
    rows: [
      ["10' × 30' (Single Short)", "7.26 tons", "4.12 tons", "2.65 tons", "14.03 tons"],
      ["10' × 50' (Single Standard)", "12.10 tons", "6.87 tons", "4.42 tons", "23.39 tons"],
      ["12' × 100' (Long Single)", "29.04 tons", "16.49 tons", "10.60 tons", "56.13 tons"],
      ["20' × 40' (Double Car)", "19.36 tons", "10.99 tons", "7.07 tons", "37.42 tons"],
      ["20' × 60' (Large Double)", "29.04 tons", "16.49 tons", "10.60 tons", "56.13 tons"],
    ],
    note: "Values include 10%–15% compaction factor from rolling and vehicle traffic.",
  },
  faqs: [
    {
      q: "How many tons of gravel do I need for a 100-foot driveway?",
      a: "A 100 × 10 ft single-car driveway (1,000 sq ft) built with a proper 8-inch total 3-layer system requires approximately 46 to 50 tons of aggregate in total: ~24 tons of crusher run base, ~14 tons of #57 clean middle stone, and ~9 tons of surface stone.",
    },
    {
      q: "What are the 3 layers of a gravel driveway?",
      a: "The standard civil engineering driveway structure consists of: 1) Base Course (4–6\" of #3 or Crusher Run #21A stone that locks together into concrete-like strength); 2) Middle Drainage Course (2–4\" of clean #57 angular stone that allows water to drain off without eroding); 3) Surface Course (1–2\" of #8 stone or pea gravel for smooth vehicle tires).",
    },
    {
      q: "How thick should a gravel driveway be?",
      a: "A durable gravel driveway should be between 8 and 12 inches deep in total. A driveway over solid, stable ground can get by with 8 inches (4\" base + 2.5\" middle + 1.5\" top). A driveway over wet soil or heavy clay needs at least 10 to 12 inches of base aggregate.",
    },
    {
      q: "How much does it cost to gravel a driveway?",
      a: "The material cost for driveway gravel ranges from $1.50 to $3.50 per square foot for all three layers. A standard 50-foot driveway (500 sq ft) typically costs $750 to $1,500 in rock and delivery. Professional installation with grading and tamping costs between $3 and $6 per square foot total.",
    },
    {
      q: "How many cubic yards are in a tri-axle dump truck?",
      a: "A standard tri-axle dump truck carries between 12 and 14 cubic yards of gravel, or roughly 16 to 20 tons of rock depending on highway axle weight limits in your state.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Pouring surface gravel directly over raw dirt without a base layer",
      detail:
        "Tires will push top gravel down into the mud after a few rainy days, forming deep ruts and potholes. The heavy crusher run base layer is what supports car weight.",
    },
    {
      mistake: "Building a flat driveway without a crown in the center",
      detail:
        "A gravel driveway must be crowned (1/2 inch of slope per foot from the centerline to each edge) so rainwater sheds quickly into side swales instead of creating standing puddles.",
    },
  ],
  relatedToolsHeading: "Related Gravel & Driveway Calculators",
  relatedTools: [
    "gravel-calculator",
    "pea-gravel-calculator",
    "sand-calculator",
    "retaining-wall-calculator",
  ],
  lastUpdated: "2026-11-19",
};
