import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "AI-Powered Amazon Review Checker: Free Fake Review Detector 2026",
  description: "Stop getting fooled by fake reviews. Use our advanced amazon review checker and fake review detector to find the sincerity of product feedback instantly.",
  path: "/tools/amazon-review-checker",
});

export default function AmazonReviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
    </>
  );
}
