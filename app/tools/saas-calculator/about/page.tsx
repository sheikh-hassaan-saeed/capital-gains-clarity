import About from "@/views/About";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "About Our SaaS Economics Dashboard | Utilitymania",
  description: "Learn about the methodology and mission behind our professional SaaS unit economics calculators.",
  path: "/tools/saas-calculator/about",
});

export default function Page() {
  return <About />;
}
