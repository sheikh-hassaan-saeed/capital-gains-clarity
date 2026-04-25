import { notFound } from "next/navigation";
import { SAAS_BLOG_POSTS } from "@/lib/blogData";
import { constructMetadata } from "@/lib/seo";
import BlogPost from "@/views/BlogPost";

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPageProps) {
  const { slug } = await params;
  const saasPost = SAAS_BLOG_POSTS.find(p => p.slug === slug);
  
  if (!saasPost) return {};

  return constructMetadata({
    title: saasPost.title,
    description: saasPost.excerpt,
    path: `/tools/saas-calculator/blog/${slug}`,
  });
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const saasPost = SAAS_BLOG_POSTS.find(p => p.slug === slug);

  if (!saasPost) {
    notFound();
  }

  return (
    <div className="saas-blog-container">
      <BlogPost 
        post={saasPost} 
        backPath="/tools/saas-calculator/blog" 
        backLabel="Back to SaaS Guides" 
        category="SaaS Economics"
      />
    </div>
  );
}

export async function generateStaticParams() {
  return SAAS_BLOG_POSTS.map(p => ({ slug: p.slug }));
}
