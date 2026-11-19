import { Tool } from "../types";

export const cubicYardCalculator: Tool = {
  type: "tool",
  slug: "cubic-yard-calculator",
  path: "/cubic-yard-calculator",
  title: "Cubic Yard Calculator – Any Shape, Any Material",
  description:
    "Convert length, width and depth into cubic yards for soil, mulch, gravel, sand or concrete. Easy square feet to cubic yards conversion with material weight in tons.",
  category: "home",
  subcategory: "Landscaping & Yard",
  accentColor: "emerald",
  hero: {
    badge: "Landscaping & Yard Math",
    titleMain: "Cubic Yard",
    titleHighlight: "Calculator",
    subtitle:
      "Convert square feet, length, width, and depth into cubic yards, cubic feet, and tons for any landscaping or construction material.",
  },
  keywords: [
    "cubic yard calculator",
    "square feet to cubic yards",
    "how to calculate cubic yards",
    "cubic yards formula",
    "calculate cubic yards",
  ],
  intro:
    "Use this universal cubic yard calculator to quickly convert length, width, and depth into cubic yards, cubic feet, and total weight in tons. Whether calculating mulch, topsoil, gravel, crushed stone, sand, or concrete, get instant volume and tonnage for rectangles, circles, or triangles.",
  howToUseHeading: "How to Calculate Cubic Yards",
  howToUse: [
    {
      step: "Enter your area dimensions",
      detail:
        "Input length and width in feet or meters, or enter diameter for circular areas.",
    },
    {
      step: "Specify your depth",
      detail:
        "Enter depth in inches or centimeters (or pick from common depth presets like 2\", 3\", 4\", or 6\").",
    },
    {
      step: "Select material for weight conversion",
      detail:
        "Choose any material (topsoil, mulch, gravel, sand, concrete) to see the exact estimated weight in pounds and US short tons.",
    },
    {
      step: "Review your volume results",
      detail:
        "Results update live showing cubic yards, cubic feet, and cubic meters with no calculate button required.",
    },
  ],
  formulas: [
    {
      id: "cubic-yard-standard-formula",
      label: "Standard Cubic Yard Formula",
      title: "Imperial Calculation",
      expression: "Cubic Yards = Length (ft) × Width (ft) × Depth (in) ÷ 324",
      example:
        "An area of 18 × 18 ft at 3 inches deep: 324 sq ft × 3 in ÷ 324 = exactly 3.00 cubic yards (81 cubic feet).",
    },
    {
      id: "square-feet-to-yards",
      label: "Square Feet to Cubic Yards Formula",
      title: "Area to Volume Conversion",
      expression: "Cubic Yards = Area (sq ft) × (Depth in ÷ 12) ÷ 27",
      example:
        "1,000 sq ft at 4 inches deep: 1,000 × 0.333 ft = 333.3 cu ft ÷ 27 = 12.35 cubic yards.",
    },
  ],
  workedExamples: {
    heading: "Square Feet to Cubic Yards Conversion Matrix",
    intro:
      "Cubic yard requirements for standard project sizes across multiple depths:",
    columns: ["Square Feet", "1 Inch Deep", "2 Inches Deep", "3 Inches Deep", "4 Inches Deep", "6 Inches Deep"],
    rows: [
      ["100 sq ft", "0.31 cu yd", "0.62 cu yd", "0.93 cu yd", "1.23 cu yd", "1.85 cu yd"],
      ["250 sq ft", "0.77 cu yd", "1.54 cu yd", "2.31 cu yd", "3.09 cu yd", "4.63 cu yd"],
      ["500 sq ft", "1.54 cu yd", "3.09 cu yd", "4.63 cu yd", "6.17 cu yd", "9.26 cu yd"],
      ["1,000 sq ft", "3.09 cu yd", "6.17 cu yd", "9.26 cu yd", "12.35 cu yd", "18.52 cu yd"],
      ["2,000 sq ft", "6.17 cu yd", "12.35 cu yd", "18.52 cu yd", "24.69 cu yd", "37.04 cu yd"],
    ],
    note: "Formula used: Square Feet × Depth in Inches ÷ 324 = Cubic Yards.",
  },
  faqs: [
    {
      q: "How do you calculate cubic yards?",
      a: "Multiply the length in feet by the width in feet to get square feet. Multiply by the depth in inches, then divide by 324 (or divide depth by 12 to get feet, and divide the total cubic feet by 27). Formula: Length (ft) × Width (ft) × Depth (in) ÷ 324 = Cubic Yards.",
    },
    {
      q: "Why do you divide by 324 for cubic yards?",
      a: "Because one cubic yard contains 27 cubic feet (3' × 3' × 3' = 27), and each foot contains 12 inches. Multiplying 27 cubic feet by 12 inches per foot equals 324. Dividing (Square Feet × Depth in Inches) by 324 gives cubic yards directly.",
    },
    {
      q: "How many square feet does 1 cubic yard cover?",
      a: "One cubic yard covers: 324 sq ft at 1 inch deep; 162 sq ft at 2 inches deep; 108 sq ft at 3 inches deep; 81 sq ft at 4 inches deep; 54 sq ft at 6 inches deep; and 27 sq ft at 12 inches deep.",
    },
    {
      q: "How many cubic feet are in a cubic yard?",
      a: "There are exactly 27 cubic feet in one cubic yard (3 ft × 3 ft × 3 ft = 27 cu ft).",
    },
    {
      q: "How many wheelbarrows are in a cubic yard?",
      a: "A standard homeowner wheelbarrow holds 3 cubic feet, meaning there are 9 full wheelbarrows in one cubic yard. A large contractor wheelbarrow holds 6 cubic feet, requiring 4.5 wheelbarrow loads per cubic yard.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Multiplying feet by inches without converting units",
      detail:
        "If you have a 10 × 10 ft area and multiply by 3 inches directly (10 × 10 × 3 = 300), you must divide by 324, NOT by 27. Dividing 300 by 27 produces an answer that is 12 times too large.",
    },
    {
      mistake: "Assuming all cubic yards weigh the same",
      detail:
        "A cubic yard is a measure of volume (space), not weight. 1 cubic yard of dry bark mulch weighs ~700 lbs (0.35 tons), whereas 1 cubic yard of crushed gravel weighs ~2,700 lbs (1.35 tons) and concrete weighs ~4,000 lbs (2 tons).",
    },
  ],
  relatedToolsHeading: "Related Volume & Material Calculators",
  relatedTools: [
    "yards-to-tons",
    "mulch-calculator",
    "topsoil-calculator",
    "gravel-calculator",
  ],
  lastUpdated: "2026-11-19",
};
