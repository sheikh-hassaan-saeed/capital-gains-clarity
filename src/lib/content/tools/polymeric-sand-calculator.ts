import { Tool } from "../types";

export const polymericSandCalculator: Tool = {
  type: "tool",
  slug: "polymeric-sand-calculator",
  path: "/polymeric-sand-calculator",
  title: "Polymeric Sand Calculator – Bags by Joint Size",
  description:
    "Work out how many bags of polymeric sand you need from your paver size and joint width. Accurately calculates 50 lb bags for patios, paths and driveways.",
  category: "home",
  subcategory: "Landscaping & Yard",
  accentColor: "emerald",
  hero: {
    badge: "Landscaping & Yard Math",
    titleMain: "Polymeric Sand",
    titleHighlight: "Calculator",
    subtitle:
      "Calculate 50 lb bags of polymeric sand based on your paver dimensions, patio square footage, and joint width.",
  },
  keywords: [
    "polymeric sand calculator",
    "bags of polymeric sand",
    "how much polymeric sand per square foot",
    "coverage per bag polymeric sand",
  ],
  intro:
    "Polymeric sand is formulated with special polymers that harden when misted with water, locking your pavers firmly in place while stopping weed growth and ant infestation. Because coverage varies dramatically based on joint width and paver dimensions, use this polymeric sand calculator to get an exact bag count before visiting your supplier.",
  howToUseHeading: "How to Calculate Bags of Polymeric Sand",
  howToUse: [
    {
      step: "Enter total paved patio or walkway area",
      detail:
        "Input your patio's square footage or measure dimensions in feet or meters.",
    },
    {
      step: "Select your paver brick size",
      detail:
        "Smaller pavers (such as standard 4\"×8\" bricks) have far more linear feet of joints per square foot than large 16\"×16\" or 24\"×24\" slabs, requiring more bags.",
    },
    {
      step: "Specify your joint width and depth",
      detail:
        "Standard tight joints are 1/8\" wide. False joints or tumbled cobblestone joints can be 1/4\" to 1/2\" wide.",
    },
    {
      step: "Check bag count and estimated cost",
      detail:
        "See total 50 lb bags required including 10% for spillage and tamping consolidation, along with estimated total cost.",
    },
  ],
  formulas: [
    {
      id: "polymeric-bag-formula",
      label: "Polymeric Sand Bag Formula",
      title: "Volume and Joint Coverage",
      expression: "Bags (50 lb) = (Linear Ft Joints × Joint Width ft × Paver Thickness ft ÷ 0.48 cu ft/bag) × 1.10",
      example:
        "A 300 sq ft patio with 4×8 pavers and 1/8\" joints needs approximately 3 to 4 bags (50 lbs each).",
    },
  ],
  workedExamples: {
    heading: "Polymeric Sand Coverage Guide (50 lb Bags)",
    intro:
      "Approximate 50 lb bag requirements for typical residential patio sizes with standard 2-3/8\" thick pavers:",
    columns: ["Patio Area", "4×8 Brick (1/8\" Joint)", "6×6 Pavers (1/8\" Joint)", "12×12 Pavers (1/8\" Joint)", "Cobblestone (1/4\" Joint)"],
    rows: [
      ["100 sq ft", "1–2 bags", "1–2 bags", "1 bag", "2–3 bags"],
      ["200 sq ft", "2–3 bags", "2–3 bags", "1–2 bags", "4–5 bags"],
      ["300 sq ft", "3–4 bags", "3–4 bags", "2 bags", "6–7 bags"],
      ["500 sq ft", "6–7 bags", "5–6 bags", "3–4 bags", "10–12 bags"],
      ["800 sq ft", "9–11 bags", "8–10 bags", "5–6 bags", "16–19 bags"],
    ],
    note: "Coverage based on industry standard 50 lb polymeric sand bags covering 40–85 sq ft per bag.",
  },
  faqs: [
    {
      q: "How much polymeric sand do I need per square foot?",
      a: "For standard 4\" × 8\" brick pavers with 1/8\" joints, you need roughly 0.6 to 0.75 pounds of polymeric sand per square foot (one 50 lb bag covers 65 to 85 sq ft). For wide joints (1/4\" to 3/8\"), you need 1.5 to 2.5 pounds per square foot (one 50 lb bag covers 20 to 35 sq ft).",
    },
    {
      q: "How many square feet does a 50 lb bag of polymeric sand cover?",
      a: "Coverage per 50 lb bag depends entirely on paver size: for 4×8 brick with narrow 1/8\" joints, expect 60 to 85 sq ft; for 12×12 or larger pavers with narrow joints, expect 100 to 125 sq ft; for irregular flagstone with wide joints up to 1 inch, a bag covers only 15 to 25 sq ft.",
    },
    {
      q: "Can you put polymeric sand on wet pavers?",
      a: "NO! Pavers must be 100% dry before sweeping polymeric sand into the joints. If the surface is damp or wet, the polymers will activate on the face of the pavers, leaving permanent milky white polymer hazing and staining.",
    },
    {
      q: "How long does polymeric sand take to dry and cure?",
      a: "Polymeric sand sets within 15 to 30 minutes after misting with water, but requires 24 to 48 hours of warm, dry weather (no rain) to fully cure and achieve maximum hardness before pedestrian or vehicle use.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Applying polymeric sand when rain is forecasted within 24 hours",
      detail:
        "Heavy rain before polymeric sand has fully cured will wash the binding polymers out of the joints, ruining the application and staining the pavers.",
    },
    {
      mistake: "Failing to blow all residual sand dust off paver surfaces before watering",
      detail:
        "Always use a leaf blower on low throttle to blow every trace of sand dust off the tops of pavers before wetting, otherwise the polymer glues to the brick surface.",
    },
  ],
  relatedToolsHeading: "Related Paving & Hardscape Calculators",
  relatedTools: [
    "paver-sand-calculator",
    "paver-calculator",
    "sand-calculator",
    "gravel-calculator",
  ],
  lastUpdated: "2026-11-19",
};
