import { Tool } from "../types";

export const percentageDecreaseCalculator: Tool = {
  type: "tool",
  slug: "percentage-decrease-calculator",
  path: "/tools/percentage-decrease-calculator",
  title: "Percentage Decrease Calculator – Formula & Examples",
  description:
    "Calculate percentage decrease between two values, find the price after a percent off, or work back to the original price. Free, with the formula shown.",
  category: "math",
  subcategory: "Math & Percentages",
  accentColor: "fuchsia",
  keywords: ["percentage decrease calculator", "percent decrease calculator", "calculate percentage decrease", "percentage decrease formula", "percent off calculator"],
  aliases: ["percent decrease calculator", "decrease percentage calculator", "percentage drop calculator"],
  tags: ["math", "percentage", "percentage-decrease", "discount"],
  concepts: ["percentage", "percentage-decrease", "percentage-change", "discount"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "Math & Percentages",
    titleMain: "Percentage Decrease",
    titleHighlight: "Calculator",
    subtitle: "Find how much a value dropped as a percentage, work out the price after a percent off, or reverse a discount to find the original price.",
  },
  intro:
    "Percentage decrease shows how much a value fell compared with where it started: a price drop, a smaller population, a lower score, or weight lost. This calculator has three modes. Find % Decrease compares an original value with a new, lower value. Price After Decrease starts from an original value and a percentage off, and returns the new value and the amount saved. Original Before Decrease works backwards from a final price and the percentage taken off. If your new value is higher than the original, the calculator says so and points you to the percentage increase calculator instead of showing a confusing negative number.",
  howToUseHeading: "How to Use the Percentage Decrease Calculator",
  howToUse: [
    { step: "1. Pick a mode", detail: "Use Find % Decrease to compare two values, Price After Decrease to apply a percent off, or Original Before Decrease to reverse a discount." },
    { step: "2. Enter your numbers", detail: "Type the original and new values, or the value and the percentage, depending on the mode." },
    { step: "3. Read the result", detail: "The answer appears with the amount of the change and the formula using your numbers." },
    { step: "4. Copy it", detail: "Use the copy button to take the result into a spreadsheet, report, or assignment." },
  ],
  formulas: [
    {
      id: "percentage-decrease",
      label: "Percentage Decrease Formulas",
      title: "Percentage decrease",
      expression: "Percentage Decrease = (Original − New) ÷ Original × 100",
      example: "Example: a jacket falling from $80 to $60 is (80 − 60) ÷ 80 × 100 = 25%.",
    },
    {
      label: "Percentage Decrease Formulas",
      title: "Value after a percentage decrease",
      expression: "New Value = Original × (1 − Percentage ÷ 100)",
      example: "Example: 25% off $80 is 80 × 0.75 = $60, which saves $20.",
    },
    {
      label: "Percentage Decrease Formulas",
      title: "Original before a percentage decrease",
      expression: "Original = New ÷ (1 − Percentage ÷ 100)",
      example: "Example: a price of $60 after 25% off means the original was 60 ÷ 0.75 = $80.",
    },
  ],
  commonMistakes: [
    { mistake: "Dividing by the new value instead of the original", detail: "The decrease is always measured against where you started. Going from 80 to 60 is a 25% decrease because 20 ÷ 80 = 0.25, not 20 ÷ 60." },
    { mistake: "Expecting a decrease and an increase of the same percentage to cancel out", detail: "Drop 100 by 50% and you have 50. Increase 50 by 50% and you have 75, not 100. The increase is applied to a smaller number, so it adds back less than the decrease took away." },
    { mistake: "Adding discounts together instead of stacking them", detail: "20% off followed by another 10% off is not 30% off. 100 becomes 80, then 72, so the total decrease is 28%." },
    { mistake: "Confusing percentage points with percent", detail: "A rate falling from 8% to 6% is a 2 percentage-point drop, but a 25% decrease relative to the original rate, since 2 ÷ 8 = 0.25." },
  ],
  faqs: [
    { q: "How do you calculate percentage decrease?", a: "Subtract the new value from the original, divide by the original value, then multiply by 100. For example, a drop from 250 to 200 is (250 − 200) ÷ 250 × 100 = 20%." },
    { q: "How do I calculate a decrease in percentage on a calculator?", a: "Put the subtraction in brackets so it happens first, then divide by the original and multiply by 100. For a drop from 250 to 200, key in (250 − 200) ÷ 250 × 100 and you get 20. Without the brackets, most calculators would divide before subtracting and give the wrong answer." },
    { q: "What is the difference between percentage decrease and percentage change?", a: "Percentage change is the general term for movement in either direction. A negative percentage change is a decrease, and a positive one is an increase. This calculator reports a decrease; if your value went up, it tells you and links to the increase calculator." },
    { q: "Can a percentage decrease be more than 100%?", a: "Not for non-negative values. A 100% decrease takes a value to zero, and going beyond that would mean a negative value. If a quantity can go negative, such as a bank balance, percentage decrease stops being meaningful." },
    { q: "How do I calculate the price after a percentage discount?", a: "Multiply the original price by (1 − discount ÷ 100). A 25% discount on $80 is 80 × 0.75 = $60. Use the Price After Decrease mode to do it instantly." },
    { q: "How do I find the original price before a discount?", a: "Divide the final price by (1 − discount ÷ 100). If a coat costs $60 after 25% off, the original price was 60 ÷ 0.75 = $80. The Original Before Decrease mode does this for you." },
    { q: "Why doesn't a 50% decrease followed by a 50% increase return to the start?", a: "Because the increase is calculated on the smaller value. Starting at 100, a 50% decrease gives 50, and a 50% increase on 50 gives 75. To get back to 100 you would need a 100% increase." },
    { q: "How do I calculate percentage increase or decrease in one step?", a: "Use (New − Original) ÷ Original × 100. A positive result is an increase and a negative result is a decrease. For example, 80 to 60 gives −25%, a 25% decrease." },
    { q: "What does a negative percentage decrease mean?", a: "It means the value actually went up. A \"−20% decrease\" is a 20% increase. This calculator labels it as an increase rather than showing a negative decrease." },
  ],
  relatedToolsHeading: "Related Percentage Calculators",
  relatedTools: ["percentage-increase-calculator", "percentage-difference-calculator", "decimal-to-fraction-calculator"],
};
