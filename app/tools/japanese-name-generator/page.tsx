import { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import JapaneseNameGeneratorClient from "./JapaneseNameGeneratorClient";

export const metadata: Metadata = constructMetadata({
  title: "Japanese Name Generator: Meaning & Kanji",
  description: "Generate authentic Japanese names with Kanji meanings, romaji, and high-precision pronunciation guides. Perfect for writers, gamers, and parents.",
  path: "/tools/japanese-name-generator",
  icon: "/jp-favicon.png",
});

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-50 pb-20">
      {/* Premium Hero Section */}
      <section className="relative overflow-hidden bg-white py-20 md:py-32 text-center border-b border-slate-100">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#e11d48 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="container relative z-10 mx-auto px-4 max-w-4xl">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-rose-50 text-rose-600 text-[10px] md:text-xs uppercase tracking-[0.3em] font-black mb-8 border border-rose-100">
            名前ジェネレーター
          </div>
          <h1 className="text-4xl md:text-7xl font-black tracking-tight text-slate-900 mb-8 leading-[1.1]">
            Authentic Japanese <span className="text-rose-600">Name Generator</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            Discover meaningful Japanese names with accurate Kanji, Romaji, and pronunciation guides. Built for writers, parents, and creators.
          </p>
        </div>
      </section>

      <div className="mt-12 relative z-10">
        <JapaneseNameGeneratorClient />
      </div>
    </main>
  );
}

