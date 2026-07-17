import { Tool } from "../types";

export const temperatureConverter: Tool = {
  type: "tool",
  slug: "temperature-converter",
  path: "/tools/temperature-converter",
  title: "Temperature Converter – Free Celsius to Fahrenheit Tool",
  description: "Free temperature converter for Celsius to Fahrenheit and Kelvin. Includes a body temperature fever chart and cooking temperature reference table.",
  category: "unit-conversion",
  subcategory: "Unit Conversion",
  accentColor: "cyan",
  hero: {
    badge: "Unit Conversion",
    titleMain: "Temperature",
    titleHighlight: "Converter",
    subtitle: "Convert Celsius to Fahrenheit, Fahrenheit to Celsius, and Kelvin instantly, with body temperature and cooking reference charts.",
  },
  intro:
    "Switching between temperature scales comes up constantly, whether you are reading a weather report, checking a fever, or following a recipe from another country. This temperature converter takes any value in Celsius, Fahrenheit, or Kelvin and instantly shows the equivalent in all three scales at once. It is built for travelers, students learning the conversion formulas, parents checking a child's temperature, and home cooks working from international recipes. Below the converter, a body temperature reference chart shows where a reading falls between hypothermia, normal range, low-grade fever, fever, and the danger zone, and a cooking temperature chart lists common oven and food-safety temperatures in both Fahrenheit and Celsius. Because the three scales are used differently around the world, with Fahrenheit common in the United States and Celsius standard almost everywhere else, having an instant converter on hand avoids constant manual recalculation. There is no submit button required: change any input and every scale updates immediately, and you can copy the full conversion to your clipboard with one click.",
  howToUse: [
    { step: "1. Enter your temperature value", detail: "Type any number, including decimals and negative values." },
    { step: "2. Select the unit you are converting from", detail: "Choose Celsius, Fahrenheit, or Kelvin." },
    { step: "3. Read all three converted scales", detail: "Results for Celsius, Fahrenheit, and Kelvin appear at the same time." },
    { step: "4. Check the reference charts", detail: "Compare your result against body temperature or cooking temperature benchmarks." },
  ],
  // NOTE: The original "How It Works" section has three sub-cards, each with its
  // own title (Celsius to Fahrenheit / Fahrenheit to Celsius / Celsius to Kelvin)
  // above the formula. The shared FormulaBlock component only renders one overall
  // heading (from formulas[0].label) and has no slot for a per-item title, so
  // encoding this as `formulas` would silently drop the three sub-headings.
  // Rendered verbatim via `extraContent` in page.tsx instead to preserve the
  // exact original layout/copy.
  faqs: [
    { q: "How do I convert Celsius to Fahrenheit?", a: "Multiply the Celsius value by 9/5, then add 32. For example, 37°C × 9/5 = 66.6, plus 32 equals 98.6°F." },
    { q: "How do I convert Fahrenheit to Celsius?", a: "Subtract 32 from the Fahrenheit value, then multiply by 5/9. For example, (98.6 − 32) × 5/9 = 37°C." },
    { q: "What temperature is considered a fever?", a: "A temperature of 100.4°F (38°C) or higher is generally considered a fever. The body temperature reference chart on this page breaks down hypothermia, normal range, low-grade fever, fever, and danger zone thresholds." },
    { q: "What is absolute zero in each scale?", a: "Absolute zero is 0 Kelvin, which equals -273.15°C and -459.67°F. This calculator shows an error if you enter a temperature below this threshold." },
    { q: "What temperature should I bake at in Celsius?", a: "A standard 350°F oven setting equals approximately 177°C. See the cooking temperature reference table for more common conversions used in recipes." },
  ],
  relatedTools: ["bmi-calculator", "square-footage-calculator", "decimal-to-fraction-calculator"],
};
