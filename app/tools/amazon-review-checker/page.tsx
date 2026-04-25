import { Metadata } from "next";
import CheckerClient from "./CheckerClient";

export const metadata: Metadata = {
  title: "Amazon Review Checker | Detect Fake Reviews & Sincerity Grade",
  description: "Free AI-powered amazon review analyzer. Detect fake reviews, check sincerity grades, and see adjusted ratings instantly. A faster Fakespot alternative.",
  keywords: "amazon review checker, fake review detector, amazon review analyzer, fakespot alternative, check amazon reviews, detect fake amazon reviews",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/amazon-review-checker",
  },
};

export default function Page() {
  return (
    <CheckerClient />
  );
}
