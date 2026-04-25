import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "AI-Powered Amazon Review Checker: Free Fake Review Detector 2026",
  description: "Stop getting fooled by fake reviews. Use our advanced amazon review checker and fake review detector to find the sincerity of product feedback instantly.",
  path: "", // Removing the path will stop it from generating a canonical for children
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
