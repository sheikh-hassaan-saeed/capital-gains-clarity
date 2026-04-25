import TermsOfService from "@/views/TermsOfService";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Terms of Service - Fraction to Percentage Tool | Utilitymania",
  description: "Review the usage terms for our free math conversion utilities.",
  path: "/tools/fraction-to-percentage-calculator/terms-of-service",
});

export default function Page() { return <TermsOfService />; }
