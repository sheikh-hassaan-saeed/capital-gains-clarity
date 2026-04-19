import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Authentic Japanese Name Generator 2026: Names with Meanings & Kanji",
  description: "Generate authentic Japanese names with Kanji meanings, romaji, and high-precision pronunciation guides. Perfect for writers, gamers, and parents.",
  path: "/tools/japanese-name-generator",
  icon: "/jp-favicon.png",
});

export default function JapaneseGeneratorLayout({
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
