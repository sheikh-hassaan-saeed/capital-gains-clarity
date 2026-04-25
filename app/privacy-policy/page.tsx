import { Metadata } from "next";
import PrivacyPolicy from "@/views/PrivacyPolicy";

export const metadata: Metadata = {
  title: "Privacy Policy | Utilitymania",
  description: "Learn how we protect your data and privacy.",
  alternates: {
    canonical: "https://www.utilitymania.com/privacy-policy",
  },
};

export default function Page() {
  return <PrivacyPolicy />;
}
