import { Metadata } from 'next';
import ContactUs from "@/views/ContactUs";

import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Contact Utilitymania: Engineering & Support",
  description: "Get in touch with the Utilitymania engineering team for feedback, feature requests, or technical support across our tool suite.",
  path: "/contact",
});

export default function Page() {
  return <ContactUs />;
}
