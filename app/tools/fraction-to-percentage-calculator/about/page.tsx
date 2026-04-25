import About from "@/views/About";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "About Our Fraction to Percentage Tool | Utilitymania",
  description: "Learn about the mission and accuracy standards of our high-precision math conversion utilities.",
  path: "/tools/fraction-to-percentage-calculator/about",
});

export default function Page() { return <About />; }
