import { Tool } from "../types";

export const paverCalculator: Tool = {
  type: "tool",
  slug: "paver-calculator",
  path: "/paver-calculator",
  title: "Paver Calculator – Pavers, Base Gravel & Sand",
  description:
    "Count pavers for a patio, walkway or driveway, plus the base gravel and sand underneath. Instant complete material estimates with 10% cut waste.",
  category: "home",
  subcategory: "Landscaping & Yard",
  accentColor: "emerald",
  hero: {
    badge: "Landscaping & Yard Math",
    titleMain: "Paver",
    titleHighlight: "Calculator",
    subtitle:
      "Calculate total pavers needed, plus gravel sub-base, bedding sand, and polymeric joint sand all in one comprehensive plan.",
  },
  keywords: [
    "paver calculator",
    "how many pavers do i need",
    "patio paver calculator",
    "paver base depth",
    "stone paver",
    "patio paver",
  ],
  intro:
    "Building a paver patio or walkway involves more than just bricks. You need crushed stone for the sub-base, coarse sand for the screed bed, and polymeric sand for the joints. This all-in-one paver calculator counts your pavers (with 10% cut waste) and simultaneously estimates all gravel and sand layers required for a professional installation.",
  howToUseHeading: "How to Calculate Pavers and Base Materials",
  howToUse: [
    {
      step: "Input your paved area dimensions",
      detail:
        "Enter the length and width of your patio, walkway, or driveway.",
    },
    {
      step: "Select your paver brick size",
      detail:
        "Choose standard 4\"×8\" brick, 6\"×6\" square, 6\"×9\" modular, or 12\"×12\" large format pavers.",
    },
    {
      step: "Choose application depth",
      detail:
        "Walkways typically require a 4-inch gravel base; patios need 4 to 6 inches; driveways supporting vehicle traffic need 8 to 10 inches.",
    },
    {
      step: "Review your complete material list",
      detail:
        "Get total paver units, base gravel tonnage, bedding sand tonnage, and polymeric sand bags in one consolidated summary.",
    },
  ],
  formulas: [
    {
      id: "paver-count-formula",
      label: "Paver Count Formula",
      title: "Paver Units Equation",
      expression: "Paver Count = (Project Area sq ft ÷ Paver Area sq ft) × 1.10 (cut waste)",
      example:
        "A 120 sq ft patio with 4×8 pavers (32 sq in = 0.222 sq ft): 120 ÷ 0.222 = 540 pavers × 1.10 = 594 pavers.",
    },
  ],
  workedExamples: {
    heading: "Complete Paver Patio Material Lists",
    intro:
      "All materials needed for typical patio sizes with standard 4×8 brick pavers, 4\" gravel base, and 1\" bedding sand:",
    columns: ["Patio Size", "Pavers (4×8 Brick)", "Base Gravel (Tons)", "Bedding Sand (Tons)", "Polymeric Sand (Bags)"],
    rows: [
      ["10' × 10' (100 sq ft)", "495 pavers", "1.74 tons", "0.48 tons", "2 bags"],
      ["10' × 12' (120 sq ft)", "594 pavers", "2.09 tons", "0.57 tons", "2 bags"],
      ["12' × 16' (192 sq ft)", "951 pavers", "3.34 tons", "0.91 tons", "3 bags"],
      ["15' × 20' (300 sq ft)", "1,485 pavers", "5.23 tons", "1.43 tons", "4 bags"],
      ["20' × 20' (400 sq ft)", "1,980 pavers", "6.97 tons", "1.90 tons", "5–6 bags"],
    ],
    note: "Includes 10% paver cut waste and 10% base gravel compaction allowance.",
  },
  faqs: [
    {
      q: "How many 4x8 pavers do I need for 100 square feet?",
      a: "A 4\" × 8\" paver is 32 square inches (0.222 square feet). To cover 100 square feet, you need 450 pavers net. With the recommended 10% allowance for cuts and edge trimming, order 495 pavers (approx 500 pavers).",
    },
    {
      q: "How deep should the base be for a paver patio?",
      a: "A pedestrian walkway or backyard patio requires 4 to 6 inches of compacted crushed stone base (such as Crusher Run or #21A) plus 1 inch of uncompacted coarse bedding sand. Driveways that support cars and trucks require 8 to 10 inches of compacted stone base.",
    },
    {
      q: "How many square feet are in a pallet of pavers?",
      a: "A standard pallet of concrete pavers typically contains between 100 and 120 square feet of material (about 450 to 540 bricks of 4×8 size), weighing between 2,800 and 3,300 pounds per pallet.",
    },
    {
      q: "Why do I need 10% extra pavers?",
      a: "Cutting pavers to fit perimeter edges, curves, and corners produces waste pieces that cannot always be reused. Ordering 10% extra ensures you don't run short at the end of the job and provides spare pavers matching the dye lot for future repairs.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Skipping edge restraints along the patio perimeter",
      detail:
        "Without heavy-duty plastic or aluminum edge restraints spiked into the gravel base, the outer row of pavers will drift outward into the lawn over time, opening wide joints.",
    },
    {
      mistake: "Laying pavers directly on soil without a gravel sub-base",
      detail:
        "Pavers laid on bare ground or thin sand will quickly sink, tilt, and heave as winter freeze-thaw cycles shift the wet native soil underneath.",
    },
  ],
  relatedToolsHeading: "Related Paving Calculators",
  relatedTools: [
    "paver-sand-calculator",
    "polymeric-sand-calculator",
    "gravel-calculator",
    "sand-calculator",
  ],
  lastUpdated: "2026-11-19",
};
