import TermsOfService from "@/views/TermsOfService";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Terms of Service - SaaS Unit Economics Tool | Utilitymania",
  description: "Review the usage terms and legal agreements for our professional SaaS financial calculators.",
  path: "/tools/saas-calculator/terms-of-service",
});

export default function Page() {
  return <TermsOfService />;
}
