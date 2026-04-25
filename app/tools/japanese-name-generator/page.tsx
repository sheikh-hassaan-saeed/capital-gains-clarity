import { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import JapaneseNameGeneratorClient from "./JapaneseNameGeneratorClient";

export const metadata: Metadata = constructMetadata({
  title: "Authentic Japanese Name Generator 2026: Names with Meanings & Kanji",
  description: "Generate authentic Japanese names with Kanji meanings, romaji, and high-precision pronunciation guides. Perfect for writers, gamers, and parents.",
  path: "/tools/japanese-name-generator",
  icon: "/jp-favicon.png",
});

export default function Page() {
  return <JapaneseNameGeneratorClient />;
}
