import { Metadata } from "next";
import Disclaimer from "@/views/Disclaimer";

export const metadata: Metadata = {
  title: "Legal Disclaimer | Utilitymania",
  description: "Read our legal disclaimer regarding the use of our calculators and tools.",
  alternates: {
    canonical: "https://www.utilitymania.com/disclaimer",
  },
};

export default function Page() {
  return <Disclaimer />;
}
