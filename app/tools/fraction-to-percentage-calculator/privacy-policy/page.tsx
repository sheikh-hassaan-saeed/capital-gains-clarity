import PrivacyPolicy from "@/views/PrivacyPolicy";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Privacy Policy - Fraction to Percentage Tool | Utilitymania",
  description: "Read our commitment to protecting your data while using our math conversion tools.",
  path: "/tools/fraction-to-percentage-calculator/privacy-policy",
});

export default function Page() { return <PrivacyPolicy />; }
