import { Metadata } from 'next';
import ContactUs from "@/views/ContactUs";

export const metadata: Metadata = {
  title: "Contact Us | Capital Gains Clarity",
  description: "Get in touch with us for feedback, questions, or business inquiries.",
  alternates: {
    canonical: "https://www.utilitymania.com/contact",
  },
};

export default function Page() {
  return <ContactUs />;
}
