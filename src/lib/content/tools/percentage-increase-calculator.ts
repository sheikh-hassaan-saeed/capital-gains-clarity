import { Tool } from "../types";

export const percentageIncreaseCalculator: Tool = {
  type: "tool",
  slug: "percentage-increase-calculator",
  path: "/tools/percentage-increase-calculator",
  title: "Percentage Increase Calculator – Free Online Percent Tool",
  description: "Free percentage increase calculator and percentage change calculator. Enter two values to get percent change, absolute change, and direction instantly.",
  category: "math",
  subcategory: "Math & Percentages",
  accentColor: "fuchsia",
  hero: {
    badge: "Math & Percentages",
    titleMain: "Percentage Increase",
    titleHighlight: "Calculator",
    subtitle: "Calculate percentage increase, decrease, and absolute change between two values, or find a new value from a percentage.",
  },
  intro:
    "Comparing two numbers to see how much something grew or shrank is one of the most common calculations in business, school, and everyday budgeting. This percentage increase calculator takes an original value and a new value and instantly returns the percent change, the absolute change, and whether it is an increase or a decrease. It is built for students checking homework, analysts comparing sales figures, shoppers comparing prices, and anyone who needs a quick, accurate answer without doing the math by hand. A second mode flips the calculation around: enter an original value and a percentage, and the tool tells you the resulting new value, useful for applying a raise, a discount, or a markup. This kind of comparison also comes up frequently in finance, retail pricing, and performance reviews, wherever two numbers need to be compared over time. Every result shows the formula with your actual numbers substituted in, so you can see exactly how the answer was reached, and you can copy the final figure with one click. Percentage growth, percent gain, uplift, and improvement percentage all use this same calculation — only the label changes depending on whether you are comparing revenue, prices, investments, or scores.",
  howToUse: [
    { step: "1. Choose a calculation mode", detail: "Use Find % Change to compare two known values, or Find New Value to apply a percentage to a starting value." },
    { step: "2. Enter your values", detail: "Type the original value and either the new value or the percentage change." },
    { step: "3. Read the result", detail: "The calculator shows the percentage, the absolute change, and the direction (increase or decrease)." },
    { step: "4. Copy the formula or result", detail: "Use the copy button to grab the final number for a report, spreadsheet, or assignment." },
  ],
  formulas: [
    {
      label: "How It Works",
      title: "Percentage increase between two values",
      expression: "Percentage Change = ((New Value − Original Value) ÷ Original Value) × 100",
      example: "Example: if a product price moves from $120 to $150, the change is ((150 − 120) ÷ 120) × 100 = 25%. Since the result is positive, this is a 25% increase, with an absolute change of $30.",
    },
    {
      label: "How It Works",
      title: "Increase a number by a percentage",
      expression: "New Value = Original × (1 + Percentage ÷ 100)",
      example: "Example: increasing 540 by 12.5% gives 540 × 1.125 = 607.50, an increase of 67.50.",
    },
    {
      label: "How It Works",
      title: "Percentage decrease",
      expression: "Percentage Decrease = ((Original − New) ÷ Original) × 100",
      example: "Example: falling from 150 to 120 is a 20% decrease, because (30 ÷ 150) × 100 = 20.",
    },
  ],
  faqs: [
    { q: "How do you calculate percentage increase?", a: "Subtract the original value from the new value, divide by the original value, then multiply by 100. For example, going from 120 to 150 is ((150 − 120) ÷ 120) × 100 = 25% increase." },
    { q: "What is the difference between percentage increase and percentage change?", a: "Percentage change is the general term covering both increases and decreases. Percentage increase specifically describes a positive change, while percentage decrease describes a negative one. This calculator reports the direction automatically." },
    { q: "How do I find the new value after a percentage increase?", a: "Multiply the original value by the percentage as a decimal, then add that to the original value. For example, a 25% increase on 120 is 120 + (120 × 0.25) = 150." },
    { q: "Can this calculator handle a percentage decrease?", a: "Yes. Enter a negative percentage in the Find New Value mode, or enter a new value smaller than the original in the Find % Change mode, and the calculator labels the result as a decrease." },
    { q: "Why can't the original value be zero?", a: "Percentage change is calculated by dividing by the original value. Dividing by zero is mathematically undefined, so the calculator shows an error if the original value is zero." },
    { q: "How do I calculate percentage growth, gain, or improvement?", a: "They all use the same formula as percentage increase: ((new value − original value) ÷ original value) × 100. Growth is the usual word for revenue, users, or populations, gain for investments, and improvement for scores or performance, but the number you get is identical." },
    { q: "How do I calculate a price increase percentage?", a: "Use the old price as the original value and the new price as the new value. For example, a pair of shoes going from $75.99 to $95.99 is ((95.99 − 75.99) ÷ 75.99) × 100 ≈ 26.3%." },
    { q: "What does \"increase 152 by 18\" mean?", a: "It depends on whether 18 is an amount or a percentage. Increasing 152 by 18 as an amount gives 170, which is an 11.8% increase. Increasing 152 by 18% gives 152 × 1.18 = 179.36. This calculator's Find New Value mode handles the percentage version." },
    { q: "What is a 100 percent increase?", a: "A 100% increase doubles the original value. For example, 50 increased by 100% becomes 100, and 2 increased by 100% becomes 4." },
    { q: "What is the difference between a percentage increase and percentage points?", a: "If a rate rises from 10% to 15%, that is a 5 percentage-point increase but a 50% increase relative to the original rate, because (15 − 10) ÷ 10 × 100 = 50. Percentage points measure the raw gap between two percentages; percentage increase measures the gap relative to where you started." },
  ],
  relatedToolsHeading: "Related Percentage Calculators",
  relatedTools: ["percentage-difference-calculator", "percentage-decrease-calculator", "decimal-to-fraction-calculator"],
};
