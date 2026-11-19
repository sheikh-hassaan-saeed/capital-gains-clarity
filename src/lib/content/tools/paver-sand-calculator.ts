import { Tool } from "../types";

export const paverSandCalculator: Tool = {
  type: "tool",
  slug: "paver-sand-calculator",
  path: "/paver-sand-calculator",
  title: "Paver Sand Calculator – Bedding & Joint Sand",
  description:
    "Find how much bedding sand and joint sand your paver patio or path needs. Calculates coarse screed sand in tons/yards and joint sand in 50 lb bags.",
  category: "home",
  subcategory: "Landscaping & Yard",
  accentColor: "emerald",
  hero: {
    badge: "Landscaping & Yard Math",
    titleMain: "Paver Sand",
    titleHighlight: "Calculator",
    subtitle:
      "Calculate coarse bedding sand in tons and cubic yards, plus joint sand bags needed for any paver patio, walkway, or driveway.",
  },
  keywords: [
    "paving sand calculator",
    "sand calculator for pavers",
    "sand for paving",
    "how much sand under pavers",
    "paving sand vs polymeric sand",
  ],
  intro:
    "Installing interlocking pavers requires two distinct types of sand: a 1-inch coarse bedding layer (ASTM C33 concrete sand) screeded over your gravel base, and fine joint sand swept into the cracks to lock pavers in place. This paver sand calculator calculates both layers separately with exact tonnage, cubic yards, and bags.",
  howToUseHeading: "How to Calculate Paver Bedding and Joint Sand",
  howToUse: [
    {
      step: "Input your patio or walkway square footage",
      detail:
        "Enter length and width to find the total square footage of your paved area.",
    },
    {
      step: "Set bedding sand depth",
      detail:
        "Standard ICPI specification is strictly 1 inch of uncompacted coarse concrete sand. Never exceed 1.5 inches, as excessive bedding sand causes pavers to shift and sink unevenly.",
    },
    {
      step: "Choose your paver size and joint width",
      detail:
        "Select your paver dimensions (standard 4\"×8\" brick, 6\"×6\", or large 12\"×12\") and joint spacing (standard 1/8\" or wide 1/4\"). Joint volume is computed automatically.",
    },
    {
      step: "Review your shopping list",
      detail:
        "Get total coarse concrete sand for the base in tons or cubic yards, plus the exact count of 50 lb joint sand bags needed to fill the surface joints.",
    },
  ],
  formulas: [
    {
      id: "bedding-sand-formula",
      label: "Bedding Sand Volume Formula",
      title: "1-Inch Bedding Screed Layer",
      expression: "Bedding Cubic Yards = Area (sq ft) × 1 (in) ÷ 324 × 1.10 (compaction)",
      example:
        "A 200 sq ft patio: 200 × 1 ÷ 324 = 0.62 cu yd × 1.10 = 0.68 cu yd (0.95 tons).",
    },
    {
      id: "joint-sand-formula",
      label: "Joint Sand Bag Formula",
      title: "Surface Joint Filling",
      expression: "Joint Sand Bags (50 lb) = (Linear Feet of Joints × Joint Width × Paver Thickness) ÷ Bag Volume",
      example:
        "For standard 4×8 brick pavers with 1/8\" joints, 1 bag of 50 lb joint sand covers roughly 75 to 100 sq ft.",
    },
  ],
  workedExamples: {
    heading: "Paver Sand Requirements by Project Size",
    intro:
      "Calculated bedding sand (1\" ASTM C33 sand) and joint sand (standard 1/8\" joints on 4×8 brick pavers):",
    columns: ["Project Area", "Bedding Cu Yds", "Bedding Tons", "Bedding 50 lb Bags", "Joint Sand Bags"],
    rows: [
      ["100 sq ft (Walkway)", "0.34 cu yd", "0.48 tons", "19 bags", "1–2 bags"],
      ["200 sq ft (Small Patio)", "0.68 cu yd", "0.95 tons", "38 bags", "2–3 bags"],
      ["400 sq ft (20'×20' Patio)", "1.36 cu yd", "1.90 tons", "76 bags", "4–5 bags"],
      ["600 sq ft (Large Patio)", "2.04 cu yd", "2.85 tons", "114 bags", "6–8 bags"],
      ["1,000 sq ft (Driveway)", "3.40 cu yd", "4.75 tons", "190 bags", "10–13 bags"],
    ],
    note: "Bedding sand assumes coarse concrete sand at ~2,800 lbs/yd with 10% compaction allowance.",
  },
  faqs: [
    {
      q: "How much sand do I need under pavers?",
      a: "The Interlocking Concrete Pavement Institute (ICPI) standard calls for exactly 1 inch (25 mm) of coarse bedding sand spread evenly across a compacted gravel base. Using less than 1 inch makes leveling pavers difficult; using more than 1.5 inches causes pavers to sink under vehicle or foot traffic.",
    },
    {
      q: "What kind of sand should be used under pavers?",
      a: "You must use coarse concrete sand conforming to ASTM C33 specifications (also called screed sand or builder's sand). Do not use play sand, mason sand, or stone dust for bedding: fine sands wash out with rain, retain water, and cause pavers to settle unevenly.",
    },
    {
      q: "What is the difference between paver sand and polymeric sand?",
      a: "Standard paver joint sand is dry, fine silica sand swept between joints to create friction between pavers. Polymeric sand contains chemical polymers that activate with water to harden like mortar, locking pavers firmly while blocking weeds and insect burrowing.",
    },
    {
      q: "How many bags of joint sand do I need for a patio?",
      a: "For standard 4\" × 8\" brick pavers with narrow 1/8\" joints, one 50 lb bag of joint sand covers roughly 75 to 100 square feet. For larger 12\" × 12\" or 16\" × 16\" pavers (which have fewer joint lines per square foot), one bag covers 100 to 150 square feet.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Compacting the bedding sand before laying pavers",
      detail:
        "Bedding sand must be screeded smooth and left loose. You only compact after the pavers are laid on top; running a plate compactor over the pavers beds them into the sand and forces sand upward into the joints.",
    },
    {
      mistake: "Using limestone screening or stone dust as a bedding layer",
      detail:
        "Stone dust holds moisture and breaks down over winter freeze-thaw cycles. Quality paver installations always use washed ASTM C33 angular concrete sand.",
    },
  ],
  relatedToolsHeading: "Related Hardscape & Paver Calculators",
  relatedTools: [
    "polymeric-sand-calculator",
    "paver-calculator",
    "gravel-calculator",
    "sand-calculator",
  ],
  lastUpdated: "2026-11-19",
};
