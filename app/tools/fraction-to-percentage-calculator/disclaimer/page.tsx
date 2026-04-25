import Disclaimer from "@/views/Disclaimer";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Math Accuracy Disclaimer - Fraction Calculator | Utilitymania",
  description: "Important information regarding the precision and intended use of our math conversion utilities.",
  path: "/tools/fraction-to-percentage-calculator/disclaimer",
});

export default function Page() { return <Disclaimer />; }
