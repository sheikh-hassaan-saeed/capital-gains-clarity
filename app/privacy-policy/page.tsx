import { Metadata } from "next";
import PrivacyPolicy from "@/views/PrivacyPolicy";

import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Privacy Policy: Data Safety & Security Standards",
  description: "Our commitment to user privacy. Learn how Utilitymania handles data, cookie policies, and your rights in 2026.",
  path: "/privacy-policy",
});

export default function Page() {
  return <PrivacyPolicy />;
}
