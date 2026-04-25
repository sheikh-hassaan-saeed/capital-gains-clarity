import PrivacyPolicy from "@/views/PrivacyPolicy";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Privacy Policy - SaaS Unit Economics Tool | Utilitymania",
  description: "Read our commitment to protecting your SaaS financial data and personal information.",
  path: "/tools/saas-calculator/privacy-policy",
});

export default function Page() {
  return <PrivacyPolicy />;
}
