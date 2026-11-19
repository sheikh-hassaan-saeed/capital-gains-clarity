import { Tool } from "../types";

export const yardsToTonsConverter: Tool = {
  type: "tool",
  slug: "yards-to-tons",
  path: "/yards-to-tons",
  title: "Cubic Yards to Tons Converter (20+ Materials)",
  description:
    "Convert cubic yards to tons, and tons to yards, for gravel, sand, soil, mulch and more. Complete density table and weight conversion factors for 20+ materials.",
  category: "home",
  subcategory: "Landscaping & Yard",
  accentColor: "emerald",
  hero: {
    badge: "Landscaping & Yard Math",
    titleMain: "Yards to Tons",
    titleHighlight: "Converter",
    subtitle:
      "Convert cubic yards to US tons and tons to cubic yards for gravel, topsoil, sand, crushed stone, mulch, and asphalt with verified material densities.",
  },
  keywords: [
    "yards to tons",
    "tons to cubic yards",
    "cubic yards to tons",
    "convert yards to tons",
    "gravel yards to tons",
    "soil yards to tons",
  ],
  intro:
    "Convert instantly between cubic yards and US short tons with this bidirectional materials converter. Because bulk quarries sell by the ton while landscaping plans are calculated in cubic yards, this tool uses verified bulk densities for over 20 landscape and construction aggregates to give you precise order numbers.",
  howToUseHeading: "How to Convert Cubic Yards and Tons",
  howToUse: [
    {
      step: "Choose conversion direction",
      detail:
        "Select whether you want to convert from Cubic Yards to Tons, or from Tons to Cubic Yards.",
    },
    {
      step: "Enter your quantity",
      detail:
        "Input the number of yards or tons you have measured or were quoted.",
    },
    {
      step: "Select your material",
      detail:
        "Choose from over 20 materials including Crushed Stone #57, Pea Gravel, Topsoil, River Rock, Play Sand, Decomposed Granite, and Mulch.",
    },
    {
      step: "Review the full breakdown",
      detail:
        "Get instant conversions in tons, cubic yards, total pounds, cubic feet, and metric equivalents.",
    },
  ],
  formulas: [
    {
      id: "yards-to-tons-formula",
      label: "Yards to Tons Conversion Formula",
      title: "Direct Conversion",
      expression: "Tons = Cubic Yards × (Material Density lbs/yd ÷ 2,000)   |   Cubic Yards = Tons ÷ Density (tons/yd)",
      example:
        "Converting 10 cubic yards of #57 Crushed Stone: 10 cu yd × 1.35 tons/yd = exactly 13.5 US tons (27,000 lbs).",
    },
  ],
  workedExamples: {
    heading: "Material Conversion Table (10 Cubic Yards Example)",
    intro:
      "Tonnage and weight comparison for 10 cubic yards across common landscape materials:",
    columns: ["Material", "Cubic Yards", "Density (tons/yd)", "Total Tons", "Total Pounds"],
    rows: [
      ["Wood Bark Mulch", "10 cu yd", "0.35 tons/yd", "3.50 tons", "7,000 lbs"],
      ["Compost", "10 cu yd", "0.55 tons/yd", "5.50 tons", "11,000 lbs"],
      ["Screened Topsoil", "10 cu yd", "1.10 tons/yd", "11.00 tons", "22,000 lbs"],
      ["Pea Gravel (3/8\")", "10 cu yd", "1.30 tons/yd", "13.00 tons", "26,000 lbs"],
      ["Crushed Stone #57", "10 cu yd", "1.35 tons/yd", "13.50 tons", "27,000 lbs"],
      ["Crusher Run Base", "10 cu yd", "1.43 tons/yd", "14.25 tons", "28,500 lbs"],
      ["Coarse Sand (Wet)", "10 cu yd", "1.50 tons/yd", "15.00 tons", "30,000 lbs"],
    ],
    note: "1 US Short Ton = 2,000 pounds.",
  },
  faqs: [
    {
      q: "How many tons are in a cubic yard of gravel?",
      a: "One cubic yard of standard 3/4\" crushed gravel (#57 stone) weighs approximately 1.35 tons (2,700 lbs). Dense crusher run with stone dust weighs 1.43 tons (2,850 lbs), while smooth pea gravel weighs about 1.30 tons (2,600 lbs).",
    },
    {
      q: "How many cubic yards are in 1 ton?",
      a: "For gravel (density 1.35 tons/yd), 1 ton equals approximately 0.74 cubic yards. For topsoil (1.10 tons/yd), 1 ton equals roughly 0.91 cubic yards. For lightweight mulch (0.35 tons/yd), 1 ton equals 2.85 cubic yards.",
    },
    {
      q: "How much does a yard of dirt weigh?",
      a: "Dry screened topsoil weighs about 2,000 lbs (1.0 ton) per cubic yard. Average moist topsoil from a landscape supply yard weighs between 2,200 and 2,400 lbs (1.1 to 1.2 tons). Heavy clay subsoil or saturated dirt can weigh up to 2,600 lbs (1.3 tons) per yard.",
    },
    {
      q: "Why do quarries sell gravel in tons instead of cubic yards?",
      a: "Quarries use truck drive-on scale platforms to weigh trucks before and after loading, which is much faster, more legally verifiable, and more accurate than estimating volume visually in a truck bed.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Assuming all materials have a 1:1 ratio between yards and tons",
      detail:
        "A cubic yard is volume and a ton is weight. Ten yards of mulch weighs only 3.5 tons, whereas ten yards of crushed rock weighs 13.5 tons—nearly 4 times as heavy!",
    },
  ],
  relatedToolsHeading: "Related Conversion Calculators",
  relatedTools: [
    "cubic-yard-calculator",
    "gravel-calculator",
    "topsoil-calculator",
    "mulch-calculator",
  ],
  lastUpdated: "2026-11-19",
};
