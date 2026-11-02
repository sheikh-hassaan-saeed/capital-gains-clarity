import { Metadata } from 'next';
import About from "@/views/About";

import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "About Utilitymania: Paycheck & Work-Time Calculators",
  description: "Utilitymania builds free US paycheck and work-time calculators on FLSA, IRS, and SSA rules. See where the numbers come from and who builds the site.",
  path: "/about",
});

export default function Page() {
  return <About />;
}
