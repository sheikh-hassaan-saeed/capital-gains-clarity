import CheckerClient from "./CheckerClient";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Amazon Review Checker | Detect Fake Reviews & Sincerity Grade",
  description: "Free AI-powered amazon review analyzer. Detect fake reviews, check sincerity grades, and see adjusted ratings instantly. A faster Fakespot alternative.",
  path: "/tools/amazon-review-checker",
});

export default function Page() {
  return (
    <CheckerClient />
  );
}
