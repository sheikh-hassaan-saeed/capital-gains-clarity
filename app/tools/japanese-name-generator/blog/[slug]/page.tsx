import { notFound } from "next/navigation";
import { JAPANESE_BLOG_CONTENT } from "@/lib/japanese-blog-data";
import { constructMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowLeft, Clock, History } from "lucide-react";

interface JapaneseBlogPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: JapaneseBlogPageProps) {
  const { slug } = await params;
  const post = JAPANESE_BLOG_CONTENT[slug];
  
  if (!post) return {};

  return constructMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/tools/japanese-name-generator/blog/${slug}`,
  });
}

export default async function JapaneseBlogPage({ params }: JapaneseBlogPageProps) {
  const { slug } = await params;
  const post = JAPANESE_BLOG_CONTENT[slug];

  if (!post) {
    notFound();
  }

  return (
    <article className="container mx-auto max-w-4xl px-4 py-16 text-left">
      <Link href="/tools/japanese-name-generator/blog" className="inline-flex items-center text-sm font-bold text-primary hover:underline mb-8">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Japanese Guides
      </Link>
      
      <header className="mb-12">
        <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
          <span className="flex items-center gap-1.5 text-primary">
            <History size={14} />
            Authentic Culture Hub
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} />
            7 Min Read
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-[#1a1a2e] leading-[1.1] mb-8">
          {post.title}
        </h1>
        <div className="h-1.5 w-24 bg-primary rounded-full" />
      </header>
      
      <div className="prose prose-slate prose-lg max-w-none 
        prose-headings:text-[#1a1a2e] prose-headings:font-bold 
        prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:pb-2 prose-h2:border-b
        prose-strong:text-[#1a1a2e] 
        prose-p:text-slate-600 prose-p:leading-relaxed prose-p:text-lg
        prose-li:text-slate-600 prose-li:text-lg
        prose-table:border prose-table:rounded-xl prose-table:overflow-hidden
        prose-th:bg-slate-50 prose-th:p-4 prose-th:text-primary prose-th:font-bold
        prose-td:p-4 prose-td:border-t"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
      
      <div className="mt-20 p-8 md:p-12 rounded-[2.5rem] bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
        <div className="relative z-10 text-center md:text-left">
          <h2 className="text-3xl font-bold mb-3 italic">Discover your identity</h2>
          <p className="text-slate-400 max-w-md">Our high-precision generator uses authentic Kanji and traditional naming methods.</p>
        </div>
        <Link 
          href="/tools/japanese-name-generator" 
          className="relative z-10 px-10 py-5 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-xl shadow-primary/20 transition-all active:scale-95 whitespace-nowrap"
        >
          Open Generator →
        </Link>
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2" />
      </div>
    </article>
  );
}

export async function generateStaticParams() {
  return Object.keys(JAPANESE_BLOG_CONTENT).map((slug) => ({
    slug,
  }));
}
