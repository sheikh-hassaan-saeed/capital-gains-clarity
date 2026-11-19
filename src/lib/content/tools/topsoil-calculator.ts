import { Tool } from "../types";

export const topsoilCalculator: Tool = {
  type: "tool",
  slug: "topsoil-calculator",
  path: "/topsoil-calculator",
  title: "Topsoil Calculator – Cubic Yards, Tons & Bags (Free)",
  description:
    "Work out how much topsoil you need in yards, tons or bags. Depth presets for new lawns, garden beds and levelling. Compare bulk delivery vs 40 lb bags.",
  category: "home",
  subcategory: "Landscaping & Yard",
  accentColor: "emerald",
  hero: {
    badge: "Landscaping & Yard Math",
    titleMain: "Topsoil",
    titleHighlight: "Calculator",
    subtitle:
      "Estimate cubic yards, total weight in tons, and 40 lb bags of topsoil with project depth presets for lawns, garden beds, and grading.",
  },
  keywords: [
    "topsoil calculator",
    "topsoil calculator in yards",
    "topsoil calculator square feet",
    "online topsoil calculator",
    "how much does a yard of topsoil weigh",
    "how deep should topsoil be for grass",
  ],
  intro:
    "Calculate the exact amount of screened topsoil you need for a new lawn, raised garden bed, or yard levelling project. This free online topsoil calculator converts your square footage and depth into cubic yards, tons, and retail bags. Compare bulk delivery with 40-pound bags instantly to find the best price for your landscape project.",
  howToUseHeading: "How to Use the Topsoil Calculator",
  howToUse: [
    {
      step: "Enter your project area",
      detail:
        "Input the length and width of your yard or garden bed, or enter circular dimensions for round planters and tree rings.",
    },
    {
      step: "Select a depth preset or enter custom depth",
      detail:
        "Pick our recommended presets: 4 to 6 inches for preparing a new lawn, 8 to 12 inches for raised garden beds, or 0.5 to 1 inch for lawn topdressing and levelling.",
    },
    {
      step: "Review yards, tons, and bags",
      detail:
        "View results in both volume (cubic yards) and weight (tons and pounds), calibrated to standard moist screened topsoil (~2,200 lbs per cubic yard).",
    },
    {
      step: "Compare delivery vs. bags",
      detail:
        "Enter your local soil supplier's bulk delivery quote and local home center bag prices to find the most cost-effective option.",
    },
  ],
  formulas: [
    {
      id: "topsoil-volume-formula",
      label: "Topsoil Volume Formula",
      title: "Cubic Yards Calculation",
      expression: "Cubic Yards = Area (sq ft) × Depth (in) ÷ 324",
      example:
        "A 500 sq ft lawn needing 4 inches of topsoil: 500 × 4 ÷ 324 = 6.17 cubic yards. Adding 10% for settling: 6.79 cubic yards.",
    },
    {
      id: "topsoil-weight-formula",
      label: "Topsoil Weight Formula",
      title: "Weight in Tons & 40 lb Bags",
      expression: "Tons = Cubic Yards × 1.1 tons/yd   |   40 lb Bags = Total Pounds ÷ 40",
      example:
        "6.79 cubic yards × 2,200 lbs = 14,938 lbs (7.47 tons) = 374 bags (40 lbs each).",
    },
  ],
  workedExamples: {
    heading: "Topsoil Requirements by Project Type",
    intro:
      "Calculated topsoil quantities for typical home improvement projects with a 10% settling factor:",
    columns: ["Project", "Typical Area", "Recommended Depth", "Cubic Yards", "Tons", "40 lb Bags"],
    rows: [
      ["Lawn Topdressing", "1,000 sq ft", "0.5 inch", "1.70 cu yd", "1.87 tons", "94 bags"],
      ["Garden Bed Prep", "200 sq ft", "6 inches", "4.07 cu yd", "4.48 tons", "224 bags"],
      ["New Lawn Base", "500 sq ft", "4 inches", "6.79 cu yd", "7.47 tons", "374 bags"],
      ["New Lawn (Full Yard)", "2,500 sq ft", "4 inches", "33.95 cu yd", "37.35 tons", "1,867 bags"],
      ["Raised Garden Bed", "32 sq ft (4'×8')", "10 inches", "1.09 cu yd", "1.20 tons", "60 bags"],
    ],
    note: "Values assume screened loam at 2,200 lbs/yd with 10% settling allowance.",
  },
  faqs: [
    {
      q: "How many cubic yards of topsoil do I need for 1,000 sq ft?",
      a: "For 1,000 square feet, the amount depends on depth: at 1 inch depth you need 3.09 cubic yards; at 2 inches you need 6.17 cubic yards; at 4 inches you need 12.35 cubic yards. Always add 10% to account for settling and surface compaction.",
    },
    {
      q: "How much does a cubic yard of topsoil weigh?",
      a: "A cubic yard of dry screened topsoil weighs about 2,000 pounds (1.0 ton). Standard moist topsoil from a local landscape yard typically weighs between 2,200 and 2,400 pounds (1.1 to 1.2 tons). Extremely wet topsoil can exceed 2,600 pounds.",
    },
    {
      q: "How deep should topsoil be for a new lawn?",
      a: "A new lawn needs at least 4 to 6 inches of quality topsoil to allow turfgrass roots to establish deep root systems. If your native ground is heavy clay or rock, aim for a full 6 inches of screened topsoil before laying sod or seeding.",
    },
    {
      q: "How many 40 lb bags of topsoil are in a cubic yard?",
      a: "There are approximately 50 to 55 bags (40 lbs each) in one cubic yard of topsoil, assuming an average density of 2,100 to 2,200 pounds per yard. If the bags are sold by volume (0.75 cu ft), 36 bags equal one cubic yard (27 cu ft ÷ 0.75 cu ft).",
    },
    {
      q: "What is the difference between topsoil and garden soil?",
      a: "Topsoil is the uppermost natural layer of earth, screened to remove stones and roots. Garden soil is topsoil enriched with organic matter like compost, peat moss, and aged bark to improve water retention and nutrients for flowers and vegetables.",
    },
    {
      q: "Should I buy topsoil in bulk or bagged?",
      a: "If your project requires more than 2 cubic yards (roughly 100 bags of 40 lbs), bulk delivery is significantly cheaper and saves hours of heavy lifting. Bagged soil is best for small container gardens, minor patches, or sites where a dump truck cannot access.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Not accounting for soil settling after watering",
      detail:
        "Fluffed topsoil settles by 10% to 20% once tilled, rolled, or soaked by rain. Calculate with our 10% waste/settling switch to prevent your lawn from sitting below adjacent walkways.",
    },
    {
      mistake: "Placing topsoil directly over hardpan clay without tilling",
      detail:
        "Spreading topsoil over smooth, compacted clay creates a hard shear plane where water pools and roots cannot penetrate. Always till the first 2 inches of new topsoil into your existing subsoil.",
    },
    {
      mistake: "Using unscreened fill dirt instead of screened topsoil",
      detail:
        "Fill dirt contains clay, rocks, and weed seeds and lacks organic nutrients. Always order 'screened topsoil' or 'loam' for turf and planting beds.",
    },
  ],
  relatedToolsHeading: "Related Soil & Landscaping Calculators",
  relatedTools: [
    "mulch-calculator",
    "sod-calculator",
    "sand-calculator",
    "cubic-yard-calculator",
  ],
  lastUpdated: "2026-11-19",
};
