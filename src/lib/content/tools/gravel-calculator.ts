import { Tool } from "../types";

export const gravelCalculator: Tool = {
  type: "tool",
  slug: "gravel-calculator",
  path: "/gravel-calculator",
  title: "Gravel Calculator – Tons, Cubic Yards & Cost (Free)",
  description:
    "Calculate gravel in tons and cubic yards for driveways, paths and patios. Pick your gravel type for an accurate weight and compare prices per ton vs per yard.",
  category: "home",
  subcategory: "Landscaping & Yard",
  accentColor: "emerald",
  hero: {
    badge: "Landscaping & Yard Math",
    titleMain: "Gravel",
    titleHighlight: "Calculator",
    subtitle:
      "Calculate tons, cubic yards, and 50 lb bags of gravel for driveways, walkways, French drains, and patio bases with density selection.",
  },
  keywords: [
    "gravel calculator",
    "gravel calculator in tons",
    "cubic yards of gravel",
    "how much does a yard of gravel weigh",
    "gravel cost per ton",
    "how much area does a ton of gravel cover",
  ],
  intro:
    "Use this gravel calculator to find the exact tonnage and cubic yards of gravel, crushed stone, or rock required for your driveway, patio base, or drainage trench. Gravel is almost always sold by the ton at quarries and landscape supply yards. Select your specific aggregate type below to calculate accurate weight based on genuine stone densities.",
  howToUseHeading: "How to Calculate Gravel in Tons and Yards",
  howToUse: [
    {
      step: "Enter your project dimensions",
      detail:
        "Input the length and width of your driveway, path, or patio area. For curved beds or circular fire pit pads, choose the circle shape.",
    },
    {
      step: "Choose gravel depth",
      detail:
        "Select recommended depth: 2 to 3 inches for pedestrian paths and decorative mulch; 4 inches for a standard driveway surface; 6 to 8 inches for structural paver bases.",
    },
    {
      step: "Pick your gravel aggregate type",
      detail:
        "Density varies significantly between stones. Select Crushed Stone #57 (1.35 tons/yd), Crusher Run (1.43 tons/yd), Pea Gravel (1.30 tons/yd), River Rock, or Lightweight Lava Rock.",
    },
    {
      step: "Estimate total project cost",
      detail:
        "Enter your supplier's price per ton or price per cubic yard, along with delivery fees, to budget your delivery.",
    },
  ],
  formulas: [
    {
      id: "gravel-volume-formula",
      label: "Gravel Volume Formula",
      title: "Cubic Yards Calculation",
      expression: "Cubic Yards = Length (ft) × Width (ft) × Depth (in) ÷ 324",
      example:
        "A 20 × 10 ft patio base at 4 inches depth: 200 sq ft × 4 ÷ 324 = 2.47 cubic yards.",
    },
    {
      id: "gravel-tons-formula",
      label: "Gravel Tonnage Formula",
      title: "Converting Yards to Tons",
      expression: "Tons = Cubic Yards × Stone Density (tons/yd) × 1.10 (compaction)",
      example:
        "2.47 cubic yards × 1.35 tons/yd (#57 stone) × 1.10 = 3.67 tons (7,336 lbs).",
    },
  ],
  workedExamples: {
    heading: "Gravel Coverage and Tonnage Examples",
    intro:
      "Estimated tonnage and cubic yards for common landscaping projects using Crushed Stone #57 (1.35 tons per cubic yard with 10% compaction):",
    columns: ["Project", "Dimensions", "Depth", "Cubic Yards", "Total Tons", "50 lb Bags"],
    rows: [
      ["Walkway / Path", "3' × 30' (90 sq ft)", "3 inches", "0.92 cu yd", "1.24 tons", "50 bags"],
      ["Fire Pit Patio", "14' Circle (154 sq ft)", "3 inches", "1.57 cu yd", "2.12 tons", "85 bags"],
      ["Paver Base Subgrade", "12' × 16' (192 sq ft)", "4 inches", "2.61 cu yd", "3.52 tons", "141 bags"],
      ["Driveway Top Layer", "10' × 50' (500 sq ft)", "3 inches", "5.09 cu yd", "6.87 tons", "275 bags"],
      ["Two-Car Driveway Base", "20' × 40' (800 sq ft)", "6 inches", "16.30 cu yd", "22.01 tons", "880 bags"],
    ],
    note: "Tonnage calculations include 10% compaction allowance typical of crushed angular stone.",
  },
  faqs: [
    {
      q: "How many tons of gravel are in a cubic yard?",
      a: "On average, one cubic yard of gravel weighs between 1.3 and 1.45 tons (2,600 to 2,900 pounds). For example, 1 cubic yard of #57 crushed limestone weighs approximately 1.35 tons (2,700 lbs), while dense crusher run base weighs about 1.43 tons (2,850 lbs).",
    },
    {
      q: "How much area does a ton of gravel cover?",
      a: "At a standard 2-inch depth, one ton of gravel covers approximately 100 to 110 square feet. At a 3-inch depth, a ton covers about 70 to 80 square feet. At a 4-inch depth (driveway thickness), one ton covers roughly 50 to 55 square feet.",
    },
    {
      q: "How much does a ton of gravel cost?",
      a: "Bulk gravel typically costs between $30 and $65 per ton picked up at the quarry or supplier. With delivery, expect to pay $45 to $85 per ton depending on distance, with most suppliers charging a flat $50 to $100 delivery fee.",
    },
    {
      q: "What is the best gravel for a driveway?",
      a: "The most durable gravel driveway consists of three layers: a 4-to-6 inch base of Crusher Run / Dense Grade (#21A or #3 stone) for stability; a 2-to-3 inch middle layer of #57 crushed stone for drainage; and a 1-to-2 inch top dressing of pea gravel or #8 stone.",
    },
    {
      q: "How do I convert cubic yards of gravel to tons?",
      a: "Multiply the cubic yards by the stone's density factor in tons. For standard 3/4\" crushed stone, multiply cubic yards by 1.35. For crusher run or dense base, multiply by 1.43. For smooth pea gravel, multiply by 1.30.",
    },
    {
      q: "How many 50 lb bags of gravel make a ton?",
      a: "There are exactly 40 bags of 50 lbs in one US short ton (2,000 lbs ÷ 50 lbs = 40 bags). Retail 50 lb bags are convenient for small flowerbed edging or pipe bedding, but bulk delivery is drastically cheaper for any job over 1 ton.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Ignoring gravel compaction during installation",
      detail:
        "When gravel is compacted with a plate compactor or driven over by vehicles, it compresses by 10% to 20% in volume. If you need 4 inches finished depth, order 4.5 to 5 inches worth of material.",
    },
    {
      mistake: "Using rounded river stone for a sloping driveway",
      detail:
        "Smooth pea gravel or river rock rolls under car tires like ball bearings. Always use angular crushed aggregate (#57 or crusher run) for driveways so the sharp edges interlock firmly.",
    },
    {
      mistake: "Skipping geotextile landscape fabric underneath gravel",
      detail:
        "Without heavy-duty woven geotextile fabric beneath gravel, the heavy stones sink into the soft native subsoil over time while mud and weeds push upward.",
    },
  ],
  relatedToolsHeading: "Related Aggregates & Driveway Calculators",
  relatedTools: [
    "pea-gravel-calculator",
    "gravel-driveway-calculator",
    "sand-calculator",
    "paver-calculator",
  ],
  lastUpdated: "2026-11-19",
};
