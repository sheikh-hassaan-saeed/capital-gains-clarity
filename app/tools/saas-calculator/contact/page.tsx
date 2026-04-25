import ContactUs from "@/views/ContactUs";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Contact Us - SaaS Unit Economics Tool | Utilitymania",
  description: "Get in touch for support, feedback, or custom financial tool development for your SaaS.",
  path: "/tools/saas-calculator/contact",
});

export default function Page() {
  return <ContactUs />;
}
