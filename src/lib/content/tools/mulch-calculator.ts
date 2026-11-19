import { Tool } from "../types";

export const mulchCalculator: Tool = {
  type: "tool",
  slug: "mulch-calculator",
  path: "/mulch-calculator",
  title: "Mulch Calculator – Cubic Yards, Bags & Cost (Free)",
  description:
    "Find how much mulch you need in cubic yards and bags, for any bed shape and depth. Compare bulk vs bagged cost, and calculate rubber or wood mulch instantly.",
  category: "home",
  subcategory: "Landscaping & Yard",
  accentColor: "emerald",
  hero: {
    badge: "Landscaping & Yard Math",
    titleMain: "Mulch",
    titleHighlight: "Calculator",
    subtitle:
      "Calculate cubic yards, bags, and total cost for any garden bed or playground. Compare bulk delivery vs. bagged retail to save money.",
  },
  keywords: [
    "mulch calculator",
    "yard of mulch calculator",
    "mulch calculator yards",
    "cubic yard mulch calculator",
    "rubber mulch calculator",
    "bags of mulch in a yard",
    "how much mulch do i need",
  ],
  intro:
    "Use this mulch calculator to find how many cubic yards or bags of mulch you need for any bed shape and depth. It also compares the cost of bulk delivery with bagged mulch, so you can see which is cheaper for your project. Simply enter your dimensions and depth below to get an instant answer with no sign-up required.",
  howToUseHeading: "How to Calculate Mulch Needed",
  howToUse: [
    {
      step: "Select your garden bed shape",
      detail:
        "Choose between rectangular, circular, or triangular beds. If you have multiple beds, enter each one to get a combined total for your mulch order.",
    },
    {
      step: "Enter length, width, and desired depth",
      detail:
        "Enter dimensions in feet or meters. For garden beds, standard depth is 2 to 3 inches. For weed suppression or playground rubber mulch, choose 3 to 4 inches.",
    },
    {
      step: "Pick your mulch type",
      detail:
        "Select shredded hardwood, pine bark nuggets, cedar wood chips, or rubber mulch. Densities and bag weights update automatically.",
    },
    {
      step: "Compare bulk vs. bagged costs",
      detail:
        "Enter your local garden center's price per cubic yard and price per bag to see whether bulk truck delivery or bagging your own is cheaper.",
    },
  ],
  formulas: [
    {
      id: "mulch-cubic-yards",
      label: "Mulch Volume Formula",
      title: "Imperial Formula (Square Feet & Inches)",
      expression: "Cubic Yards = Length (ft) × Width (ft) × Depth (in) ÷ 12 ÷ 27",
      example:
        "A 12 × 8 ft bed at 3 inches: 96 sq ft × 0.25 ft = 24 cu ft. 24 ÷ 27 = 0.89 cubic yards.",
    },
    {
      id: "bags-per-yard",
      label: "Bags of Mulch per Cubic Yard",
      title: "Bags Conversion",
      expression: "2 cu ft bags = Cubic Feet ÷ 2   |   3 cu ft bags = Cubic Feet ÷ 3",
      example:
        "One cubic yard is 27 cu ft = 13.5 bags (2 cu ft each) or 9 bags (3 cu ft each). Always round up to whole bags.",
    },
  ],
  workedExamples: {
    heading: "Common Mulch Calculations",
    intro:
      "Here is how much mulch standard residential flower beds and yard projects require at a 3-inch depth:",
    columns: ["Bed Area", "Depth", "Cubic Feet", "Cubic Yards", "2 cu ft Bags", "3 cu ft Bags"],
    rows: [
      ["50 sq ft (5' × 10')", "3 inches", "12.5 cu ft", "0.46 cu yd", "7 bags", "5 bags"],
      ["100 sq ft (10' × 10')", "3 inches", "25.0 cu ft", "0.93 cu yd", "13 bags", "9 bags"],
      ["200 sq ft (10' × 20')", "3 inches", "50.0 cu ft", "1.85 cu yd", "25 bags", "17 bags"],
      ["500 sq ft (Full yard)", "3 inches", "125.0 cu ft", "4.63 cu yd", "63 bags", "42 bags"],
      ["1,000 sq ft (Large)", "3 inches", "250.0 cu ft", "9.26 cu yd", "125 bags", "84 bags"],
    ],
    note: "Values include rounding up to whole bags for retail purchase.",
  },
  faqs: [
    {
      q: "How many bags of mulch do I need for a 10 × 10 area?",
      a: "A 10 × 10 ft area is 100 square feet. At the recommended 3-inch depth, you need 25 cubic feet of mulch. That equals approximately 0.93 cubic yards, which is 13 bags of 2 cubic feet or 9 bags of 3 cubic feet.",
    },
    {
      q: "How many cubic feet are in a yard of mulch?",
      a: "There are exactly 27 cubic feet in one cubic yard of mulch (3 ft × 3 ft × 3 ft = 27 cu ft). If you purchase standard 2-cubic-foot bags from Home Depot or Lowe's, you need 13.5 bags (round up to 14 bags) to make one cubic yard.",
    },
    {
      q: "How deep should mulch be in flower beds?",
      a: "For most flower and shrub beds, a depth of 2 to 3 inches is ideal. Finer shredded hardwood packs down neatly at 2 inches. Coarser bark nuggets need 3 to 4 inches to effectively block light and weeds. Never pile mulch higher than 4 inches, and keep mulch 2 inches away from tree trunks ('mulch volcanoes' cause root rot).",
    },
    {
      q: "Is it cheaper to buy mulch in bulk or in bags?",
      a: "Bagged mulch is typically cheaper and much easier for small jobs under 2 to 3 cubic yards (less than 40 bags) because you avoid a $40 to $70 truck delivery fee. For projects needing 4 cubic yards or more, bulk mulch delivery is almost always significantly cheaper per yard.",
    },
    {
      q: "How much does a cubic yard of mulch weigh?",
      a: "A cubic yard of dry wood mulch weighs between 600 and 800 pounds (0.3 to 0.4 tons). Saturated or wet mulch can weigh 1,000 to 1,200 pounds per cubic yard. Rubber mulch is lighter at around 450 pounds per yard.",
    },
    {
      q: "What is rubber mulch, and how do I calculate it?",
      a: "Rubber mulch is made from 100% recycled tires and does not decompose. It is commonly used in playgrounds and commercial landscaping. Because rubber mulch does not settle like organic wood, use our material picker to select Rubber Mulch for weight and bag specifications.",
    },
    {
      q: "How often should mulch be replaced?",
      a: "Shredded organic mulch typically lasts 1 to 2 years before breaking down into soil. Most gardeners apply a 1-inch fresh topdressing layer each spring to replenish color and weed suppression. Rubber mulch lasts 10+ years without replacing.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Creating 'mulch volcanoes' against tree trunks",
      detail:
        "Piling mulch up against tree bark traps moisture, attracts wood-boring insects, and causes trunk rot. Always maintain a 2- to 3-inch gap around tree bases in a donut shape.",
    },
    {
      mistake: "Forgetting to account for settling and slope",
      detail:
        "Fresh organic mulch settles by 10% to 15% within the first month. Always add 10% extra to your calculated cubic yards.",
    },
    {
      mistake: "Applying mulch too deep over perennial roots",
      detail:
        "Spreading mulch deeper than 4 inches can suffocate shallow plant root systems by restricting oxygen and water penetration.",
    },
  ],
  relatedToolsHeading: "Related Yard & Landscaping Calculators",
  relatedTools: [
    "topsoil-calculator",
    "gravel-calculator",
    "sand-calculator",
    "sod-calculator",
  ],
  lastUpdated: "2026-11-19",
};
