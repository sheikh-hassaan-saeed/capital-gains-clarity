import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Authentic Japanese Name Generator 2026: Names with Meanings & Kanji",
  description: "Generate authentic Japanese names with Kanji meanings, romaji, and high-precision pronunciation guides. Perfect for writers, gamers, and parents.",
  path: "/tools/japanese-name-generator",
  // No unsupported properties here to fix the TS error
});

export default function JapaneseGeneratorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <link rel="icon" href="/jp-favicon.png" type="image/png" />
      <link rel="apple-touch-icon" href="/jp-favicon.png" />
      {children}
    </>
  );
}
