import Link from "next/link";
import { ArrowLeft, BookOpen, Clock, ArrowRight } from "lucide-react";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Age Calculation Insights & Clinical Guides",
  description: "Explore expert guides on manual age calculation and corrected age for premature babies.",
  path: "/tools/chronological-age-calculator/blog",
});

const BlogHub = () => {
  const toolBase = "/tools/chronological-age-calculator";

  const posts = [
    {
      title: "How to Calculate Chronological Age for Standardized Testing",
      excerpt: "In clinical and educational settings, precision isn't just a goal—it’s a requirement. Learn the manual borrowing method for accurate results.",
      date: "April 18, 2026",
      readTime: "6 min read",
      href: `${toolBase}/blog/how-to-calculate-chronological-age-for-testing`,
      category: "Clinical Assessment"
    },
    {
      title: "Understanding Corrected Age: The Ultimate Guide for Parents of Premature Babies",
      excerpt: "If your little one arrived earlier than expected, you have two different ages. Learn when and why doctors use the gestational age correction.",
      date: "April 18, 2026",
      readTime: "8 min read",
      href: `${toolBase}/blog/corrected-age-for-premature-babies`,
      category: "Parental Support"
    },
    {
      title: "Chronological vs. Biological Age: Why Your Birthday is Lying to You",
      excerpt: "Longevity science has hit a breakthrough. Discover why your cellular age matters more than your calendar age and how to de-age your DNA.",
      date: "April 18, 2026",
      readTime: "10 min read",
      href: `${toolBase}/blog/biological-vs-chronological-age`,
      category: "Longevity Science"
    },
    {
      title: "Beyond the Birthday: What Your Age in Days, Weeks, and Seconds Really Looks Like",
      excerpt: "Have you ever thought about the sheer scale of your life? Discover your life in heartbeats, breaths, and your first billion seconds.",
      date: "April 18, 2026",
      readTime: "7 min read",
      href: `${toolBase}/blog/age-in-days-weeks-seconds`,
      category: "Viral Metrics"
    }
  ];

  return (
    <main className="min-h-screen pb-20 pt-16 md:pt-24 text-left">
      <div className="container max-w-5xl">
        <div className="mb-16">
          <Link
            href={toolBase}
            className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all mb-8"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Tool
          </Link>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-semibold mb-6 text-foreground font-sans flex flex-col items-start gap-2">
            <span className="leading-tight">Age Insights</span>
            <span className="text-primary-glow leading-tight">Archive.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Expert guides, calculation methodology, and tool-related research for precision math and clinical assessments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <Link
              key={i}
              href={post.href}
              className="group glass rounded-[2.5rem] p-8 flex flex-col justify-between hover:border-primary/40 transition-all duration-500 shadow-sm"
            >
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest">
                    {post.category}
                  </span>
                </div>
                <h2 className="text-xl font-bold leading-tight mb-4 group-hover:text-primary transition-colors text-foreground">
                  {post.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-8">
                  {post.excerpt}
                </p>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-border/20 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
                <div className="flex items-center gap-2">
                  <Clock className="h-3 w-3" /> {post.readTime}
                </div>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}

          {/* Placeholder for future posts */}
          <div className="glass rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center opacity-50 border-dashed border-border/60">
            <BookOpen className="h-8 w-8 text-primary/40 mb-4" />
            <h3 className="font-bold text-muted-foreground">More articles coming soon</h3>
          </div>
        </div>
      </div>
    </main>
  );
};

export default BlogHub;
