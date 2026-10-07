import { Tool } from "../types";

export const percentageDifferenceCalculator: Tool = {
  type: "tool",
  slug: "percentage-difference-calculator",
  path: "/tools/percentage-difference-calculator",
  title: "Percentage Difference Calculator – Formula & Steps",
  description:
    "Find the percentage difference between two numbers instantly. See the formula worked out step by step, plus how it compares to percentage change.",
  category: "math",
  subcategory: "Math & Percentages",
  accentColor: "fuchsia",
  keywords: ["percentage difference calculator", "percent difference calculator", "percentage difference formula", "difference percentage calculator", "how to calculate percentage difference"],
  aliases: ["percent difference calculator", "difference percentage calculator", "percentage difference between two numbers"],
  tags: ["math", "percentage", "percentage-difference"],
  concepts: ["percentage", "percentage-difference", "percentage-change", "average"],
  searchIntent: ["transactional"],
  difficulty: "beginner",
  hero: {
    badge: "Math & Percentages",
    titleMain: "Percentage Difference",
    titleHighlight: "Calculator",
    subtitle: "Compare two numbers when neither is the starting point. Get the percentage difference, the average it's measured against, and the formula with your values.",
  },
  intro:
    "Percentage difference measures how far apart two numbers are relative to their average. Use it when neither value is the \"original\" — comparing the price of the same item at two stores, two lab measurements, or the populations of two towns — instead of percentage change, which needs a starting point. This calculator takes any two non-negative numbers and returns the percentage difference, the absolute difference, and the average used as the reference, then shows how the result compares with percentage change in each direction. Because the formula divides by the average, swapping the two numbers always gives the same answer.",
  howToUseHeading: "How to Use the Percentage Difference Calculator",
  howToUse: [
    { step: "1. Enter the two numbers", detail: "Type the values you want to compare into the first and second boxes. The order doesn't matter." },
    { step: "2. Read the percentage difference", detail: "The result shows the percentage difference, the absolute difference between the numbers, and the average used as the reference." },
    { step: "3. Check the comparison panel", detail: "If you're not sure which measure fits, the comparison shows percentage change from A to B and from B to A, which treat one number as the starting point." },
    { step: "4. Copy the result", detail: "Use the copy button to grab the percentage for a report, spreadsheet, or assignment." },
  ],
  formulas: [
    {
      id: "percentage-difference",
      label: "Percentage Difference Formula",
      title: "Percentage difference",
      expression: "Percentage Difference = |A − B| ÷ ((A + B) ÷ 2) × 100",
      example: "Example: for 50 and 80, |50 − 80| = 30 and the average is 65, so 30 ÷ 65 × 100 = 46.15%.",
    },
    {
      label: "Percentage Difference Formula",
      title: "Percentage change (for comparison)",
      expression: "Percentage Change = (New − Original) ÷ Original × 100",
      example: "Going from 50 to 80 is +60%, and going from 80 to 50 is −37.5%. Percentage difference gives 46.15% in both directions.",
    },
    {
      label: "Percentage Difference Formula",
      title: "In Excel or Google Sheets",
      expression: "=ABS(A1-B1)/AVERAGE(A1,B1)",
      example: "Put your two numbers in A1 and B1, enter the formula in another cell, and format that cell as a percentage.",
    },
  ],
  commonMistakes: [
    { mistake: "Using percentage change when there is no original value", detail: "Percentage change treats one number as the starting point, so swapping the two gives a different answer. If you're comparing two things side by side, percentage difference is the fair measure." },
    { mistake: "Dividing by only one of the numbers", detail: "Dividing the gap by just A or just B gives a different result depending on which you pick. Percentage difference divides by the average of both so the answer is the same either way." },
    { mistake: "Confusing percentage difference with percentage points", detail: "The gap between 20% and 30% is 10 percentage points, but the percentage difference between 20 and 30 is 40%. Percentage points are a raw subtraction; percentage difference is relative to the average." },
    { mistake: "Expecting the result to stay under 100%", detail: "For non-negative numbers the percentage difference can reach 200%, which happens when one of the numbers is zero. A result above 100% is normal, not an error." },
  ],
  faqs: [
    { q: "What is percentage difference?", a: "Percentage difference is the gap between two numbers expressed as a percentage of their average. It's used when neither number is the original or reference value, so the comparison is symmetric." },
    { q: "How do you calculate the percentage difference between two numbers?", a: "Subtract the smaller from the larger to get the absolute difference, add the two numbers and divide by 2 to get their average, divide the difference by the average, then multiply by 100. For 50 and 80: 30 ÷ 65 × 100 = 46.15%." },
    { q: "What is the difference between percentage difference and percentage change?", a: "Percentage change measures how much a value moved from a starting point, so it depends on direction: 50 to 80 is +60%, but 80 to 50 is −37.5%. Percentage difference compares two values with no starting point and always gives the same answer, 46.15% in this case." },
    { q: "Does the order of the numbers matter?", a: "No. The formula uses the absolute difference and the average of both numbers, so swapping them never changes the result." },
    { q: "Can percentage difference be more than 100%?", a: "Yes. For non-negative numbers it reaches a maximum of 200%, which happens when one number is zero. For example, comparing 0 and 40 gives 40 ÷ 20 × 100 = 200%." },
    { q: "How do I calculate percentage difference in Excel or Google Sheets?", a: "With your numbers in A1 and B1, enter =ABS(A1-B1)/AVERAGE(A1,B1) in another cell and format it as a percentage. The ABS function removes the sign so the order of the numbers doesn't matter." },
    { q: "How do I find the difference between two percentages?", a: "There are two ways to read it. The raw gap, such as 20% to 30%, is 10 percentage points. The relative gap is the percentage difference between 20 and 30, which is 40%. Say which one you mean when reporting results." },
    { q: "Why divide by the average instead of one of the numbers?", a: "Using the average treats both numbers equally. If you divided by just one of them, the answer would change depending on which you picked, which defeats the purpose when there's no original value." },
    { q: "Why does the calculator reject negative numbers?", a: "Percentage difference is defined for non-negative quantities such as prices, measurements, and counts. With mixed signs the average can be close to zero, which would make the percentage meaningless or very misleading." },
  ],
  relatedToolsHeading: "Related Percentage Calculators",
  relatedTools: ["percentage-increase-calculator", "percentage-decrease-calculator", "decimal-to-fraction-calculator"],
};
