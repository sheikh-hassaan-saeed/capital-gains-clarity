import PostClient from "./PostClient";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Chronological vs. Biological Age: The Birthday Truth | Utilitymania",
  description: "Understand the difference between the age on your driver's license and the age of your cells. Learn why your birthday might be lying to you.",
  path: "/tools/chronological-age-calculator/blog/biological-vs-chronological-age",
});

export default function Page() {
  return <PostClient />;
}
