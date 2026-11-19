import { Tool } from "../types";

export const sandCalculator: Tool = {
  type: "tool",
  slug: "sand-calculator",
  path: "/sand-calculator",
  title: "Sand Calculator – Cubic Yards, Tons & Bags (Free)",
  description:
    "Work out how much sand you need in yards, tons or bags. Choose play, mason or fill sand. Accurately calculate weight and compare bulk vs 50 lb bags.",
  category: "home",
  subcategory: "Landscaping & Yard",
  accentColor: "emerald",
  hero: {
    badge: "Landscaping & Yard Math",
    titleMain: "Sand",
    titleHighlight: "Calculator",
    subtitle:
      "Calculate cubic yards, weight in tons, and 50 lb bags of sand for sandboxes, pavers, pool bases, and mortar with exact sand-type density selection.",
  },
  keywords: [
    "sand calculator",
    "sand calculator in tons",
    "sand in tons",
    "how much does a yard of sand weigh",
    "bags of sand per cubic yard",
  ],
  intro:
    "Use this sand calculator to determine exactly how much sand you need in cubic yards, tons, and 50-pound bags. Whether filling a backyard children's sandbox, laying an above-ground pool base, or screeding bedding for pavers, our calculator lets you choose between Play Sand, Mason Sand, and Coarse Concrete Sand for true density precision.",
  howToUseHeading: "How to Use the Sand Calculator",
  howToUse: [
    {
      step: "Select your project shape",
      detail:
        "Choose rectangle for sandboxes and patios, or circle for round above-ground swimming pools and fire pit rings.",
    },
    {
      step: "Enter dimensions and sand depth",
      detail:
        "Standard depth is 1 inch for paver bedding, 2 to 3 inches for swimming pool liner pads, and 4 to 8 inches for children's sandboxes.",
    },
    {
      step: "Select your sand type",
      detail:
        "Select Play Sand (washed fine silica, ~2,700 lbs/yd), Mason Sand (ultra-fine for mortar and pools, ~2,600 lbs/yd), or Coarse Concrete Sand (~2,800 lbs/yd).",
    },
    {
      step: "Compare bulk vs. bag purchase",
      detail:
        "Easily view how many 50 lb store bags are required versus ordering bulk delivery by the ton or cubic yard.",
    },
  ],
  formulas: [
    {
      id: "sand-volume-formula",
      label: "Sand Volume and Weight Formulas",
      title: "Cubic Yards & Tons",
      expression: "Cubic Yards = Area (sq ft) × Depth (in) ÷ 324   |   Tons = Cubic Yards × Sand Density (tons/yd)",
      example:
        "An 8 × 8 ft sandbox at 6 inches deep: 64 sq ft × 6 ÷ 324 = 1.19 cubic yards. 1.19 × 1.35 tons/yd = 1.61 tons (64 bags of 50 lbs).",
    },
  ],
  workedExamples: {
    heading: "Common Sand Requirements by Project",
    intro:
      "Calculated sand volume and tonnage for typical residential installations (includes 10% allowance for leveling):",
    columns: ["Project", "Dimensions", "Depth", "Cubic Yards", "Total Tons", "50 lb Bags"],
    rows: [
      ["Small Sandbox", "4' × 4' (16 sq ft)", "4 inches", "0.22 cu yd", "0.30 tons", "12 bags"],
      ["Standard Sandbox", "8' × 8' (64 sq ft)", "6 inches", "1.30 cu yd", "1.76 tons", "70 bags"],
      ["Paver Bedding Layer", "15' × 20' (300 sq ft)", "1 inch", "1.02 cu yd", "1.43 tons", "57 bags"],
      ["Round Pool Base (15')", "15' Circle (177 sq ft)", "2 inches", "1.20 cu yd", "1.56 tons", "63 bags"],
      ["Round Pool Base (24')", "24' Circle (452 sq ft)", "2 inches", "3.07 cu yd", "3.99 tons", "160 bags"],
    ],
    note: "Tonnage calculations based on dry washed play/mason sand at ~2,600–2,700 lbs/cu yd.",
  },
  faqs: [
    {
      q: "How many 50 lb bags of sand are in a cubic yard?",
      a: "There are approximately 52 to 56 bags (50 lbs each) of dry sand in one cubic yard, assuming an average density of 2,600 to 2,800 pounds per cubic yard. If the sand is wet, it can weigh over 3,000 pounds per yard (60 bags).",
    },
    {
      q: "How much does a cubic yard of sand weigh?",
      a: "A cubic yard of dry sand weighs approximately 2,600 to 2,700 pounds (1.3 to 1.35 tons). Damp or wet sand weighs significantly more, usually between 2,900 and 3,200 pounds (1.45 to 1.6 tons) per cubic yard due to absorbed water.",
    },
    {
      q: "What kind of sand goes under a swimming pool?",
      a: "Mason sand (also called mortar sand or pool sand) is the standard choice for above-ground pool installations. It is washed and screened to remove all pebbles and sharp debris that could puncture or wear through the vinyl liner.",
    },
    {
      q: "What is the difference between play sand and builder's sand?",
      a: "Play sand is washed, dried, and sub-rounded to make it soft, dust-free, and safe for children's skin. Builder's sand (or concrete sand) is coarser with angular grains designed to interlock in concrete or under paver stones, making it unsuitable for sandboxes.",
    },
    {
      q: "How many bags of sand do I need for an 8x8 sandbox?",
      a: "An 8 × 8 ft sandbox filled to a depth of 6 inches needs approximately 1.2 cubic yards of sand. That weighs about 3,200 lbs, requiring 64 to 70 bags (50 lbs each).",
    },
  ],
  commonMistakes: [
    {
      mistake: "Using fine play sand as a paver bedding layer",
      detail:
        "Fine play sand washes out easily during heavy rains and does not allow water drainage. Pavers require coarse washed concrete sand (ASTM C33) for the 1-inch bedding layer.",
    },
    {
      mistake: "Underestimating the weight of sand in a pickup truck",
      detail:
        "A single cubic yard of sand weighs over 2,600 lbs—more than the payload capacity of most standard half-ton pickup trucks (Ford F-150, Chevy Silverado 1500). Have anything over 0.75 yards delivered by dump truck.",
    },
  ],
  relatedToolsHeading: "Related Sand & Paving Calculators",
  relatedTools: [
    "paver-sand-calculator",
    "polymeric-sand-calculator",
    "paver-calculator",
    "gravel-calculator",
  ],
  lastUpdated: "2026-11-19",
};
