import { notFound } from "next/navigation";
import { blogPosts as taxPosts } from "@/lib/blogData";
import { constructMetadata } from "@/lib/seo";
import BlogPost from "@/views/BlogPost";

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPageProps) {
  const { slug } = await params;
  const taxPost = taxPosts.find(p => p.slug === slug);
  
  if (!taxPost) return {};

  return constructMetadata({
    title: taxPost.title,
    description: taxPost.excerpt,
    path: `/blog/${slug}`,
  });
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const taxPost = taxPosts.find(p => p.slug === slug);

  if (!taxPost) {
    notFound();
  }

  return <BlogPost post={taxPost} />;
}

export async function generateStaticParams() {
  return taxPosts.map(p => ({ slug: p.slug }));
}
