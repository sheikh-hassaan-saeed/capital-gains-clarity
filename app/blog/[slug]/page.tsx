import { Metadata } from 'next';
import BlogPost from "@/views/BlogPost";
import { blogPosts } from "@/lib/blogData";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  
  if (!post) return { title: 'Post Not Found' };

  return {
    title: `${post.title} | NJ Capital Gains Clarity Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
    },
  };
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function Page({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  
  if (!post) {
    notFound();
  }

  return <BlogPost post={post} />;
}
