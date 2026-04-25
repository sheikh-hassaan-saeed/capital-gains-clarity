import SaaSCalculatorView from "@/views/SaaSCalculatorView";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "SaaS Unit Economics Dashboard: LTV, CAC & Churn Calculator",
  description: "Master your SaaS growth with 2026's most accurate financial utilities. Calculate LTV:CAC ratio, churn impact, and valuation in seconds.",
  path: "/tools/saas-calculator",
});

export default function SaaSCalculatorPage() {
  return <SaaSCalculatorView />;
}
