import { Tool } from "../types";

export const squareFootageCalculator: Tool = {
  type: "tool",
  slug: "square-footage-calculator",
  path: "/tools/square-footage-calculator",
  title: "Square Footage Calculator – Free Online Area Calculator",
  description: "Free square footage calculator for irregular rooms. Supports rectangles, triangles, circles, and L-shapes, with results in sq ft, sq meters, sq yards, and acres.",
  category: "home",
  subcategory: "Home & Construction",
  accentColor: "amber",
  hero: {
    badge: "Home & Construction",
    titleMain: "Square Footage Calculator",
    titleHighlight: "for Irregular Rooms",
    subtitle: "Calculate area for rectangles, triangles, circles, and L-shaped rooms, with results in square feet, meters, yards, and acres.",
  },
  intro:
    "Measuring a room for flooring, paint, or real estate listings starts with knowing the exact area, but most rooms are not perfect rectangles. This square footage calculator handles rectangles, triangles, circles, and L-shaped rooms, then converts the result into square meters, square yards, and acres automatically. It is built for homeowners planning renovations, contractors estimating materials, real estate agents listing square footage, and students working through geometry problems. For irregular spaces like L-shaped living rooms or multi-room layouts, the custom polygon mode lets you break the area into rectangle segments and add them together, with a visual diagram showing how the shape is constructed. Getting this number right also matters when ordering flooring, paint, or carpet, since underestimating leads to mid-project shortages and overestimating wastes money on unused material. Every input updates the result instantly, so you can experiment with dimensions without resetting the form. Once you have a final number, copy it directly to your clipboard for quotes, listings, or purchase orders.",
  howToUse: [
    { step: "1. Choose your room shape", detail: "Select Rectangle, Triangle, Circle, L-Shape, or Custom Polygon." },
    { step: "2. Enter the dimensions", detail: "Use feet for all measurements. L-shapes and custom rooms use multiple rectangle segments." },
    { step: "3. Review the diagram", detail: "L-shaped rooms show a visual diagram so you can confirm the layout matches your space." },
    { step: "4. Copy your result", detail: "Use the copy button to paste the square footage into a quote, listing, or order form." },
  ],
  // NOTE: The original "How It Works" section has four sub-cards, each with its
  // own title (Rectangle/Triangle/Circle/L-Shape) above the formula. The shared
  // FormulaBlock component only renders one overall heading (from formulas[0].label)
  // and has no slot for a per-item title, so encoding this as `formulas` would
  // silently drop the four sub-headings. Rendered verbatim via `extraContent` in
  // page.tsx instead to preserve the exact original layout/copy.
  faqs: [
    { q: "How do I calculate square footage for an irregular room?", a: "Break the room into smaller rectangles, calculate the area of each one, then add the areas together. The custom polygon mode in this calculator does this automatically when you enter each segment's length and width." },
    { q: "How do I calculate square footage for an L-shaped room?", a: "Split the L-shape into two rectangles, the main section and the extension. Multiply length by width for each rectangle, then add the two results together. For example, a 12x10 main section and a 6x5 extension gives 120 + 30 = 150 square feet." },
    { q: "How many square feet are in an acre?", a: "One acre equals 43,560 square feet. This calculator converts your entered area into acres automatically alongside square meters and square yards." },
    { q: "How do I convert square feet to square meters?", a: "Multiply square feet by 0.092903 to get square meters. For example, 150 square feet equals approximately 13.94 square meters." },
    { q: "What is the formula for a circular area in square feet?", a: "Area equals pi multiplied by the radius squared (π × r²). A circle with a 6 foot radius has an area of about 113.1 square feet." },
  ],
  relatedTools: ["decimal-to-fraction-calculator", "percentage-increase-calculator", "temperature-converter"],
};
