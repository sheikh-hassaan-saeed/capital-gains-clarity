import { Metadata } from "next";
import TermsOfService from "@/views/TermsOfService";

export const metadata: Metadata = {
  title: "Terms of Service | Utilitymania",
  description: "Read our terms of service and usage conditions.",
  alternates: {
    canonical: "https://www.utilitymania.com/terms-of-service",
  },
};

export default function Page() {
  return <TermsOfService />;
}

