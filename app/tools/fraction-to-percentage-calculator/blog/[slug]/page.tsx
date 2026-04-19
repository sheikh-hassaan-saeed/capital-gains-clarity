import { notFound } from "next/navigation";
import { BLOG_CONTENT } from "@/lib/blog-content";
import { constructMetadata } from "@/lib/seo";
import ToolLayout from "@/components/ToolLayout";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface MathBlogPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: MathBlogPageProps) {
  const { slug } = await params;
  const post = BLOG_CONTENT[slug];
  
  if (!post) return {};

  return constructMetadata({
    title: post.title,
    description: `Learn more about ${post.title.toLowerCase()} in our comprehensive 2026 math guide.`,
    path: `/tools/fraction-to-percentage-calculator/blog/${slug}`,
  });
}

export default async function MathBlogPage({ params }: MathBlogPageProps) {
  const { slug } = await params;
  const post = BLOG_CONTENT[slug];

  if (!post) {
    notFound();
  }

  return (
    <article className="container mx-auto max-w-3xl px-4 py-16 text-left">
      <Link href="/tools/fraction-to-percentage-calculator/blog" className="inline-flex items-center text-sm font-medium text-[#6c63ff] hover:underline mb-8">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Blogs
      </Link>
      
      <header className="mb-12">
        <div className="text-xs font-bold uppercase tracking-widest text-[#6c63ff] mb-2">Math Mastery Series</div>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl text-[#1a1a2e]">
          {post.title}
        </h1>
      </header>
      
      <div className="prose prose-slate prose-lg max-w-none prose-headings:text-[#1a1a2e] prose-headings:font-bold prose-strong:text-[#1a1a2e] prose-p:text-slate-600">
        {post.content}
      </div>
      
      <div className="mt-16 p-8 rounded-2xl bg-slate-50 border border-slate-100 italic text-slate-600">
        Want to try it yourself? Use our <Link href="/tools/fraction-to-percentage-calculator" className="font-bold text-[#6c63ff] hover:underline">Fraction to Percentage Calculator</Link> for instant results.
      </div>
    </article>
  );
}

export async function generateStaticParams() {
  return Object.keys(BLOG_CONTENT).map((slug) => ({
    slug,
  }));
}
