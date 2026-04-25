import { Metadata } from "next";
import TermsOfService from "@/views/TermsOfService";

import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Terms of Service: User Agreement & Usage License",
  description: "Our legal terms and conditions. Learn about permitted use, license grants, and service limitations at Utilitymania.",
  path: "/terms-of-service",
});

export default function Page() {
  return <TermsOfService />;
}

