import ViewClient from "./ViewClient";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "120+ Cool Anime Name Ideas: The Ultimate 2026 Database",
  description: "Discover cool anime names with meanings and Kanji. Perfect for OCs, writers, and fans looking for authentic Japanese name ideas.",
  path: "/tools/japanese-name-generator/blog/anime-name-guide",
});

export default function Page() {
  return <ViewClient />;
}
