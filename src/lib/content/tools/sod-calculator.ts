import { Tool } from "../types";

export const sodCalculator: Tool = {
  type: "tool",
  slug: "sod-calculator",
  path: "/sod-calculator",
  title: "Sod Calculator – Rolls, Pallets & Cost (Free)",
  description:
    "Find how much sod you need in square feet, rolls, slabs and pallets, and what it will cost. Instant sod grass calculator with waste and delivery estimates.",
  category: "home",
  subcategory: "Landscaping & Yard",
  accentColor: "emerald",
  hero: {
    badge: "Landscaping & Yard Math",
    titleMain: "Sod",
    titleHighlight: "Calculator",
    subtitle:
      "Calculate total square footage, standard rolls, slabs, and pallets of sod needed for a new lawn, with price estimates.",
  },
  keywords: [
    "sod calculator",
    "cost of sod calculator",
    "sod calculator pallets",
    "how many square feet in a pallet of sod",
    "sod vs seed",
  ],
  intro:
    "Planning a new lawn with fresh turfgrass? Use this sod calculator to convert your lawn dimensions into exact square feet, pallets, standard rolls, and slabs. Easily factor in cutting waste for irregular edges and calculate total material costs before ordering from your local turf farm.",
  howToUseHeading: "How to Use the Sod Calculator",
  howToUse: [
    {
      step: "Measure your lawn's length and width",
      detail:
        "Break irregular or curved lawns into simple rectangles, circles, or triangles, and measure each section.",
    },
    {
      step: "Add cutting and trimming waste",
      detail:
        "Select 5% for simple square lawns, or 10% to 15% for curved lawns with trees, walkways, and flower beds that require extensive trimming.",
    },
    {
      step: "Choose pallet size (450 or 500 sq ft)",
      detail:
        "Most regional turf farms stack pallets at 450 or 500 square feet. Check with your local sod supplier to verify their exact pallet sizing.",
    },
    {
      step: "Estimate total project cost",
      detail:
        "Enter your supplier's price per pallet (typically $250 to $450) or price per square foot, plus delivery.",
    },
  ],
  formulas: [
    {
      id: "sod-rolls-formula",
      label: "Sod Rolls and Pallet Formulas",
      title: "Turfgrass Units",
      expression: "Gross Sq Ft = Net Area × 1.10   |   Pallets = Gross Sq Ft ÷ Pallet Size (450–500 sq ft)",
      example:
        "A 1,000 sq ft lawn + 10% waste = 1,100 gross sq ft. 1,100 ÷ 450 = 2.44 pallets (order 3 whole pallets) or 110 standard rolls (10 sq ft each).",
    },
  ],
  workedExamples: {
    heading: "Sod Requirements for Common Yard Sizes",
    intro:
      "Estimated pallets, rolls, and slabs based on standard 450 sq ft pallets with 10% cutting waste:",
    columns: ["Yard Size", "Net Area", "Gross Sq Ft (+10%)", "Standard Rolls (10 sq ft)", "Whole Pallets (450 sq ft)"],
    rows: [
      ["Small Townhouse Lawn", "300 sq ft", "330 sq ft", "33 rolls", "1 pallet"],
      ["Front Yard Prep", "750 sq ft", "825 sq ft", "83 rolls", "2 pallets"],
      ["Medium Suburban Lawn", "1,500 sq ft", "1,650 sq ft", "165 rolls", "4 pallets"],
      ["Half-Acre Backyard", "3,000 sq ft", "3,300 sq ft", "330 rolls", "8 pallets"],
      ["Full Suburban Lot", "5,000 sq ft", "5,500 sq ft", "550 rolls", "13 pallets"],
    ],
    note: "Whole pallets round up to prevent running short on job day.",
  },
  faqs: [
    {
      q: "How many square feet are in a pallet of sod?",
      a: "A standard pallet of sod typically contains between 450 and 500 square feet of turfgrass. Most sod farms in the southern and western US stack 450 sq ft pallets, while northern growers often supply 500 sq ft pallets. Slabs (16\"×24\") usually come packed at 400 to 450 sq ft per pallet.",
    },
    {
      q: "How much does a pallet of sod cost?",
      a: "A pallet of sod generally costs between $200 and $400 for common turf varieties such as Bermuda, Fescue, or Kentucky Bluegrass. Premium varieties like Zoysia or St. Augustine cost between $350 and $550 per pallet. Delivery fees typically range from $75 to $150.",
    },
    {
      q: "How much sod do I need for a 1,000 sq ft lawn?",
      a: "For 1,000 square feet, add 10% for cutting waste (total 1,100 sq ft). That requires 110 standard 2'×5' rolls, or 2.44 pallets (order 3 full pallets).",
    },
    {
      q: "Is it better to sod or seed a lawn?",
      a: "Sod provides an instant, lush, weed-free lawn that can be lightly walked on within 2 to 3 weeks and prevents slope erosion immediately. Grass seed costs 70% to 80% less than sod, but takes 8 to 12 weeks of daily watering and careful weed management to establish.",
    },
    {
      q: "How long can sod sit on a pallet before laying?",
      a: "Sod is a living, perishable plant that must be installed within 24 to 48 hours of delivery, especially in warm weather above 70°F (21°C). If left rolled on pallets, the interior grass heats up, ferments, turns yellow, and dies.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Letting delivered sod sit on pallets in the sun",
      detail:
        "Sod generates intense internal heat inside the stack. Always install sod the same day it is delivered, starting with shaded areas first.",
    },
    {
      mistake: "Laying sod with overlapping seams or gaps",
      detail:
        "Lay sod like brickwork in a staggered pattern, butting edges tightly together without stretching or overlapping edges, which causes ridges.",
    },
  ],
  relatedToolsHeading: "Related Lawn & Yard Calculators",
  relatedTools: [
    "topsoil-calculator",
    "mulch-calculator",
    "gravel-calculator",
    "sand-calculator",
  ],
  lastUpdated: "2026-11-19",
};
