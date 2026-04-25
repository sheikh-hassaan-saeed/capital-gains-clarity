import Disclaimer from "@/views/Disclaimer";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Financial Disclaimer - SaaS Unit Economics Tool | Utilitymania",
  description: "Important information regarding the financial projections and estimates provided by our SaaS tools.",
  path: "/tools/saas-calculator/disclaimer",
});

export default function Page() {
  return <Disclaimer />;
}
