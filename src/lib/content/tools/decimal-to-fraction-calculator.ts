import { Tool } from "../types";

export const decimalToFractionCalculator: Tool = {
  type: "tool",
  slug: "decimal-to-fraction-calculator",
  path: "/tools/decimal-to-fraction-calculator",
  title: "Decimal to Fraction Calculator – Free Online Converter",
  description: "Free decimal to fraction calculator with simplification steps shown. Convert decimals to simplified fractions, mixed numbers, or reverse fractions to decimals.",
  category: "math",
  subcategory: "Math & Percentages",
  accentColor: "yellow",
  hero: {
    badge: "Math & Percentages",
    titleMain: "Decimal to Fraction",
    titleHighlight: "Calculator",
    subtitle: "Convert any decimal into a simplified fraction and mixed number, with the simplification steps shown.",
  },
  intro:
    "Converting a decimal measurement into a usable fraction comes up constantly in woodworking, cooking, sewing, and math homework, and doing it by hand means finding a common denominator and simplifying correctly. This decimal to fraction calculator takes any decimal number and instantly returns the simplified fraction, the unsimplified version before reducing, and a mixed number when the value is greater than one. It is built for students checking their work, carpenters converting tape measure readings, and anyone who needs an exact fraction rather than a rounded decimal. A step-by-step breakdown shows exactly how the fraction was simplified, including the greatest common divisor used to reduce it. A reverse mode flips the process, converting any fraction back into its decimal equivalent. It also helps translate measurements between trades, since a contractor's tape measure reading in decimal inches often needs to be expressed as a fraction for lumber or hardware specifications. A common fractions reference table at the bottom lists frequently used conversions like 1/3, 1/8, and 1/16 for quick lookup.",
  howToUse: [
    { step: "1. Choose a mode", detail: "Use Decimal to Fraction or switch to Fraction to Decimal." },
    { step: "2. Enter your number", detail: "Type a decimal value, or a numerator and denominator in reverse mode." },
    { step: "3. Read the simplified and unsimplified fractions", detail: "Both forms display along with a mixed number when applicable." },
    { step: "4. Review the simplification steps", detail: "See exactly how the greatest common divisor was used to reduce the fraction." },
  ],
  formulas: [
    {
      label: "How It Works",
      expression: "Fraction = Decimal × 10^(decimal places) ÷ 10^(decimal places), then divide by the GCD",
      example: "Example: 0.625 has 3 decimal places, so it becomes 625/1000. The greatest common divisor of 625 and 1000 is 125. Dividing both by 125 gives 5/8, the simplified fraction.",
    },
  ],
  faqs: [
    { q: "How do I convert a decimal to a fraction?", a: "Write the decimal as a fraction with a power of 10 as the denominator, matching the number of decimal places. Then divide the numerator and denominator by their greatest common divisor to simplify. For example, 0.625 becomes 625/1000, which simplifies to 5/8." },
    { q: "What is the difference between a simplified and unsimplified fraction?", a: "An unsimplified fraction is the direct result of placing the decimal over a power of 10, such as 625/1000. A simplified fraction divides both numbers by their greatest common divisor to reach the smallest equivalent form, such as 5/8." },
    { q: "What is a mixed number?", a: "A mixed number expresses a value greater than 1 as a whole number plus a fraction, such as 1 5/8 instead of 13/8. This calculator shows the mixed number whenever the decimal has a whole number part and a fractional remainder." },
    { q: "How do I convert a fraction to a decimal?", a: "Divide the numerator by the denominator. Switch to Fraction to Decimal mode, enter your numerator and denominator, and the result appears instantly along with the simplified fraction." },
    { q: "Can this calculator handle repeating decimals?", a: "It converts up to 12 decimal places entered directly. For known repeating fractions like 1/3, the reference table below shows the common decimal approximation." },
  ],
  relatedTools: ["percentage-increase-calculator", "percentage-decrease-calculator", "square-footage-calculator"],
};
