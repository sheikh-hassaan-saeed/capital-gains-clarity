import { Metadata } from "next";

import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Free AMA Citation Generator (11th Edition)",
  description: "Generate perfectly formatted AMA 11th edition citations for journals, websites, books, and AI. A high-performance tool for researchers and students.",
  path: "/tools/ama-citation-generator",
  icon: "/ama-citation-favicon.png",
});

export default function AMAGeneratorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="theme-research">
      {children}
    </div>
  );
}
