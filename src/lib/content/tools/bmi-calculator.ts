import { Tool } from "../types";

export const bmiCalculator: Tool = {
  type: "tool",
  slug: "bmi-calculator",
  path: "/tools/bmi-calculator",
  title: "BMI Calculator – Free Online Body Mass Index Tool",
  description: "Free BMI calculator for women and men with metric and imperial units. Get your BMI, category, and healthy weight range with a visual gauge.",
  category: "health",
  subcategory: "Health & Fitness",
  accentColor: "pink",
  hero: {
    badge: "Health & Fitness",
    titleMain: "BMI Calculator",
    titleHighlight: "for Women and Men",
    subtitle: "Calculate your body mass index, category, and healthy weight range with metric and imperial units.",
  },
  intro:
    "Body mass index is one of the most common screening numbers used by doctors, trainers, and insurers to get a quick sense of whether a person's weight falls in a typical range for their height. This BMI calculator for women and men takes your height and weight in either imperial or metric units and instantly returns your BMI, your category, and a visual gauge showing exactly where you land between underweight and obese. It is built for anyone checking their own numbers before a doctor's visit, fitness coaches working with new clients, and people simply curious about the metric behind the term. Beyond the single BMI number, the calculator works backward to show your healthy weight range, the span of weights that would put you in the normal BMI category at your current height. Switch between metric and imperial at any time, and every result updates instantly with no page reload.",
  howToUse: [
    { step: "1. Choose imperial or metric units", detail: "Imperial uses feet, inches, and pounds. Metric uses centimeters and kilograms." },
    { step: "2. Enter your height and weight", detail: "Fill in both fields to calculate your BMI." },
    { step: "3. Enter your age and sex (optional context)", detail: "These are recorded for reference but do not change the BMI formula." },
    { step: "4. Read your BMI, category, and healthy weight range", detail: "The gauge shows visually where your BMI falls." },
  ],
  formulas: [
    {
      label: "How It Works",
      title: "Imperial Formula",
      expression: "703 × lbs ÷ inches²",
      example: "A 5'7\" (67 in), 150 lb person: 703 × 150 ÷ 67² = 23.5, in the Normal category.",
    },
    {
      label: "How It Works",
      title: "Metric Formula",
      expression: "kg ÷ meters²",
      example: "A 170 cm (1.7 m), 68 kg person: 68 ÷ 1.7² = 23.5, also Normal.",
    },
  ],
  faqs: [
    { q: "How is BMI calculated?", a: "In imperial units, BMI equals 703 times weight in pounds, divided by height in inches squared. In metric units, BMI equals weight in kilograms divided by height in meters squared." },
    { q: "What are the BMI categories?", a: "A BMI below 18.5 is Underweight, 18.5 to 24.9 is Normal, 25 to 29.9 is Overweight, and 30 or above is Obese. The visual gauge on this page shows where your result falls." },
    { q: "Is BMI different for men and women?", a: "The BMI formula itself is the same for everyone. This calculator collects sex and age for context, but standard BMI categories do not adjust the calculation based on either." },
    { q: "How is the healthy weight range calculated?", a: "The calculator finds the weight that would produce a BMI of 18.5 at the low end and 24.9 at the high end, using your entered height, to show the full healthy weight range for your height." },
    { q: "Is BMI a perfect measure of health?", a: "No. BMI does not account for muscle mass, bone density, or body composition, so athletes and very muscular individuals may show a higher BMI without excess body fat. It is best used as a general screening tool, not a diagnosis." },
  ],
  relatedTools: ["temperature-converter", "age-calculator", "percentage-increase-calculator"],
};
