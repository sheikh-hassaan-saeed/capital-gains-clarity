import { Metadata } from 'next';
import About from "@/views/About";

import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "About Us",
  description: "Learn more about Utilitymania's mission to provide transparent, high-precision digital tools for finance, medicine, and math.",
  path: "/about",
});

export default function Page() {
  return <About />;
}
