import ContactUs from "@/views/ContactUs";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Contact Fraction to Percentage Team | Utilitymania",
  description: "Get in touch for support or feedback regarding our math conversion tools.",
  path: "/tools/fraction-to-percentage-calculator/contact",
});

export default function Page() { return <ContactUs />; }
