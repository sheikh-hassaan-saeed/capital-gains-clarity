import { Metadata } from "next";
import Disclaimer from "@/views/Disclaimer";

import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Legal Disclaimer",
  description: "Read our comprehensive legal disclaimer regarding the informational and educational nature of our calculation tools.",
  path: "/disclaimer",
});

export default function Page() {
  return <Disclaimer />;
}
