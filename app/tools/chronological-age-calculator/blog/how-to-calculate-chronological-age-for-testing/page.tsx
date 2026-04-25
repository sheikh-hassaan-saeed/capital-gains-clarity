import { constructMetadata } from "@/lib/seo";
import BlogPostClient from "./BlogPostClient";

export const metadata = constructMetadata({
  title: "How to Calculate Chronological Age for Testing (2026 Guide)",
  description: "Master the clinical borrowing method for age calculation. The professional guide for SLPs, OTs, and educational testing.",
  path: "/tools/chronological-age-calculator/blog/how-to-calculate-chronological-age-for-testing",
});

export default function Page() {
  return <BlogPostClient />;
}
