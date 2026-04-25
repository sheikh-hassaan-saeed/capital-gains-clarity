import Link from "next/link";
import { JAPANESE_BLOG_POSTS } from "@/lib/config";
import { JAPANESE_BLOG_CONTENT } from "@/lib/japanese-blog-data";
import { ArrowRight, Book, Sparkles, MapPin, Swords } from "lucide-react";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Japanese Culture & Naming Hub",
  description: "Expert guides on Japanese naming conventions, history, and culture. Learn about Kanji, Samurai clans, and modern naming trends.",
  path: "/tools/japanese-name-generator/blog",
});

const blogIcons = {
  "girl-names-meanings": Sparkles,
  "samurai-clan-guide": Swords,
  "naming-conventions": Book,
  "anime-name-guide": MapPin,
};

export default function JapaneseBlogIndex() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-20 text-left">
      <header className="mb-20 text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-[#1a1a2e] mb-6">
          Japanese Name Generator: <span className="text-primary">Cultural Hub</span>
        </h1>
        <p className="text-xl text-slate-500 leading-relaxed mb-12">
          Explore the linguistics, history, and cultural nuances of Japanese identity through our researcher-curated guides. In 2026, authentic naming requires a deep understanding of Kanji and historical lineage.
        </p>

        <div className="grid md:grid-cols-3 gap-8 text-left max-w-4xl mx-auto mt-16 p-10 bg-slate-50 rounded-[3rem] border border-slate-100">
          <div className="space-y-3">
            <h3 className="font-bold text-[#1a1a2e] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" /> Linguistic Accuracy
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Our 2026 naming models prioritize historical Kanji readings and modern cultural resonance.
            </p>
          </div>
          <div className="space-y-3 border-l-2 border-white pl-8">
            <h3 className="font-bold text-[#1a1a2e] flex items-center gap-2">
              <Swords className="w-4 h-4 text-primary" /> Historical Context
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              From Samurai clans to modern pop-culture, we analyze the evolution of Japanese names over centuries.
            </p>
          </div>
          <div className="space-y-3 border-l-2 border-white pl-8">
            <h3 className="font-bold text-[#1a1a2e] flex items-center gap-2">
              <Book className="w-4 h-4 text-primary" /> Kanji Meanings
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Deep-dives into specific characters and why their meanings vary based on placement and pairing.
            </p>
          </div>
        </div>
      </header>

      <div className="grid gap-10 md:grid-cols-2">
        {JAPANESE_BLOG_POSTS.map((post) => {
          const content = JAPANESE_BLOG_CONTENT[post.slug];
          const Icon = blogIcons[post.slug as keyof typeof blogIcons] || Book;

          return (
            <Link
              key={post.slug}
              href={post.path}
              className="group relative flex flex-col p-8 md:p-12 rounded-[2.5rem] border border-slate-100 bg-white shadow-sm hover:shadow-soft hover:-translate-y-1 transition-all duration-300"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="p-4 rounded-2xl bg-secondary/30 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-300">2026 Guide</span>
              </div>

              <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4 group-hover:text-primary transition-colors leading-tight">
                {post.title}
              </h2>

              <p className="text-slate-500 leading-relaxed mb-8 flex-1">
                {content?.excerpt || "Deep dive into Japanese naming traditions and character meanings."}
              </p>

              <div className="pt-6 border-t border-slate-50 flex items-center text-primary font-bold text-sm tracking-wide">
                Read Full Guide
                <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-2 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>

      <footer className="mt-32 text-center p-12 rounded-[3rem] border border-primary/10 bg-gradient-sakura">
        <h3 className="text-2xl font-bold text-primary mb-4 italic">Looking for specific results?</h3>
        <p className="text-slate-600 mb-8 max-w-md mx-auto italic">Use our high-precision generator to find names with authentic Kanji instantly.</p>
        <Link
          href="/tools/japanese-name-generator"
          className="px-12 py-5 rounded-full bg-primary text-white font-bold text-lg hover:bg-primary/90 shadow-xl shadow-primary/20 inline-block active:scale-95 transition-all"
        >
          Launch Generator
        </Link>
      </footer>
    </div>
  );
}
