import ViewClient from "./ViewClient";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "100+ Best Japanese Girl Names with Meanings & Kanji",
  description: "Explore a curated list of Japanese girl names with authentic Kanji and deep meanings. Categorized by modern trends, nature, and mysterious aesthetics.",
  path: "/tools/japanese-name-generator/blog/girl-names-meanings",
});

export default function Page() {
  return <ViewClient />;
}
