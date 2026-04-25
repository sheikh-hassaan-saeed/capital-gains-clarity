import { Metadata } from 'next';
import Blog from "@/views/Blog";

import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "The Insight Lab: Engineering & Finance Blog",
  description: "Expert guides and analysis on capital gains taxes, clinical mathematics, and SaaS unit economics from the Utilitymania team.",
  path: "/blog",
});

export default function Page() {
  return <Blog />;
}
