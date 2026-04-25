import { constructMetadata } from "@/lib/seo";
import BlogPostClient from "./BlogPostClient";

export const metadata = constructMetadata({
  title: "Corrected Age for Premature Babies: The 2026 Guide",
  description: "Learn how to calculate adjusted age for clinical milestones. The essential guide for parents of preemies and pediatric care.",
  path: "/tools/chronological-age-calculator/blog/corrected-age-for-premature-babies",
});

export default function Page() {
  return <BlogPostClient />;
}
