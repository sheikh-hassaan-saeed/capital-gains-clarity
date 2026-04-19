import { constructMetadata } from "@/lib/seo";
import FractionToPercentTool from "@/components/tools/FractionToPercentTool";

export const metadata = constructMetadata({
  title: "Fraction to Percentage Calculator 2026",
  description: "Instantly convert any fraction to a percentage with our free 2026 tool. Includes step-by-step math, decimal equivalents, and a common conversion table for students and professionals.",
  path: "/tools/fraction-to-percentage-calculator",
  icon: "/fractions-favicon.png",
});

export default function Page() {
  return <FractionToPercentTool />;
}
