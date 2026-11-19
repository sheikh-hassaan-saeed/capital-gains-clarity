import { Tool } from "../types";

export const peaGravelCalculator: Tool = {
  type: "tool",
  slug: "pea-gravel-calculator",
  path: "/pea-gravel-calculator",
  title: "Pea Gravel Calculator – Tons, Yards & Bags",
  description:
    "Find how much pea gravel you need for paths, play areas and patios, in tons, yards or bags. Accurately estimate 50 lb bags, depth, and costs.",
  category: "home",
  subcategory: "Landscaping & Yard",
  accentColor: "emerald",
  hero: {
    badge: "Landscaping & Yard Math",
    titleMain: "Pea Gravel",
    titleHighlight: "Calculator",
    subtitle:
      "Calculate 50 lb bags, tons, and cubic yards of pea gravel for walkways, dog runs, fire pit areas, and playground groundcover.",
  },
  keywords: [
    "pea gravel calculator",
    "p gravel calculator",
    "pea gravel per square foot",
    "bags of pea gravel",
    "how deep should pea gravel be",
  ],
  intro:
    "Use this pea gravel calculator to determine the exact amount of smooth 3/8-inch pea gravel needed for garden walkways, dog runs, fire pits, and play areas. Get immediate answers in tons, cubic yards, and 50-pound retail bags based on exact aggregate weight benchmarks.",
  howToUseHeading: "How to Use the Pea Gravel Calculator",
  howToUse: [
    {
      step: "Enter your area dimensions",
      detail:
        "Input the length and width of your path or patio, or choose circle for fire pits and tree rings.",
    },
    {
      step: "Select depth based on your application",
      detail:
        "For decorative garden paths and walkways, 2 to 3 inches is ideal. For dog runs or playgrounds, select 3 to 4 inches.",
    },
    {
      step: "View tons, cubic yards, and 50 lb bags",
      detail:
        "The calculator automatically factors in standard pea gravel density (1.3 tons or 2,600 lbs per cubic yard).",
    },
    {
      step: "Calculate estimated budget",
      detail:
        "Enter your local garden supplier's price per ton or bag price to see the total estimated project cost.",
    },
  ],
  formulas: [
    {
      id: "pea-gravel-formula",
      label: "Pea Gravel Formula",
      title: "Volume and Tonnage Equations",
      expression: "Cubic Yards = Area (sq ft) × Depth (in) ÷ 324   |   Tons = Cubic Yards × 1.30",
      example:
        "A 150 sq ft path at 2.5 inches depth: 150 × 2.5 ÷ 324 = 1.16 cubic yards. 1.16 × 1.30 = 1.51 tons.",
    },
  ],
  workedExamples: {
    heading: "Pea Gravel Coverage Examples",
    intro:
      "Common residential project estimates with pea gravel (3/8\" smooth stone, 1.3 tons/yd with 10% allowance):",
    columns: ["Application", "Dimensions", "Depth", "Cubic Yards", "Tons", "50 lb Bags"],
    rows: [
      ["Garden Stepping Path", "3' × 25' (75 sq ft)", "2.5 inches", "0.64 cu yd", "0.83 tons", "33 bags"],
      ["Circular Fire Pit", "12' Circle (113 sq ft)", "3 inches", "1.15 cu yd", "1.50 tons", "60 bags"],
      ["Backyard Dog Run", "10' × 20' (200 sq ft)", "3 inches", "2.04 cu yd", "2.65 tons", "106 bags"],
      ["Flagstone Patio Infill", "300 sq ft patio", "1 inch", "1.02 cu yd", "1.33 tons", "53 bags"],
    ],
    note: "Values based on rounded 3/8-inch pea gravel weighing ~2,600 lbs per cubic yard.",
  },
  faqs: [
    {
      q: "How many bags of pea gravel do I need for a 10 × 10 area?",
      a: "A 10 × 10 ft area is 100 square feet. At a standard 2.5-inch depth, you need approximately 0.85 cubic yards of pea gravel. That weighs roughly 1.1 tons, requiring 44 bags of 50 lbs each.",
    },
    {
      q: "How deep should pea gravel be for a walkway?",
      a: "A depth of 2.5 to 3 inches is optimal for walkways. If pea gravel is deeper than 3 inches, your feet will sink in, making walking difficult (similar to walking in dry beach sand). If shallower than 2 inches, the underlying landscape fabric will show through.",
    },
    {
      q: "How much does a cubic yard of pea gravel weigh?",
      a: "A cubic yard of pea gravel weighs approximately 2,600 pounds, or 1.3 US short tons. One ton of pea gravel yields roughly 0.77 cubic yards.",
    },
    {
      q: "Do I need landscape fabric under pea gravel?",
      a: "Yes. Always install high-grade non-woven or woven geotextile landscape fabric beneath pea gravel. Without fabric, the stones quickly sink into the dirt below, and weeds will invade the surface.",
    },
    {
      q: "Can pea gravel be used for a driveway?",
      a: "Pea gravel is generally not recommended as the main driveway surface because smooth, rounded stones do not interlock and shift under car tires. Angular crushed stone like #57 limestone or crusher run is much more durable for vehicles.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Pouring pea gravel too deep on pedestrian walkways",
      detail:
        "Applying pea gravel 4+ inches deep makes walking unstable. Keep walkway depth to 2.5–3 inches max.",
    },
    {
      mistake: "Failing to install sturdy edge restraints",
      detail:
        "Because pea gravel is smooth and round, it easily spills into adjacent grass without solid metal, plastic, or timber edging.",
    },
  ],
  relatedToolsHeading: "Related Gravel & Stone Calculators",
  relatedTools: [
    "gravel-calculator",
    "gravel-driveway-calculator",
    "sand-calculator",
    "paver-sand-calculator",
  ],
  lastUpdated: "2026-11-19",
};
