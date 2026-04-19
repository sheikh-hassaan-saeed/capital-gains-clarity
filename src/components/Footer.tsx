"use client";

import { TOOLS, MATH_BLOG_POSTS, TAX_BLOG_POSTS, JAPANESE_BLOG_POSTS, AGE_BLOG_POSTS } from '@/lib/config';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();
  const isFractionContext = pathname?.includes("fraction-to-percentage-calculator");
  const isJapaneseContext = pathname?.includes("japanese-name-generator");
  const isAgeContext = pathname?.includes("chronological-age-calculator");

  const legalPath = (path: string) => {
    if (isFractionContext) return `/tools/fraction-to-percentage-calculator${path}`;
    if (isJapaneseContext) return `/tools/japanese-name-generator${path}`;
    if (isAgeContext) return `/tools/chronological-age-calculator${path}`;
    return path;
  };

  const footerConfig = () => {
    if (isFractionContext) {
      return {
        title: "Math Tools",
        guides: "Math Guides",
        posts: MATH_BLOG_POSTS,
        blogRoot: "/tools/fraction-to-percentage-calculator/blog",
        desc: "Utilitymania builds fast and free online calculators for everyday math, finance, and conversions - designed to help students and professionals.",
        disclaimer: "Utilitymania calculators are provided for informational and educational purposes only. While we strive for precision, these tools do not constitute professional advice.",
        brand: "Utilitymania"
      };
    }
    if (isJapaneseContext) {
      return {
        title: "Culture Tools",
        guides: "Naming Guides",
        posts: JAPANESE_BLOG_POSTS,
        blogRoot: "/tools/japanese-name-generator/blog",
        desc: "Discover high-precision cultural resources. Our Japanese Name Generator uses authentic Kanji and research-driven naming patterns.",
        disclaimer: "Name meanings are based on common interpretations of Kanji and linguistic research. Context and historical periods may vary results.",
        brand: "Utilitymania"
      };
    }
    if (isAgeContext) {
      return {
        title: "Precision Tools",
        guides: "Age Insights",
        posts: AGE_BLOG_POSTS,
        blogRoot: "/tools/chronological-age-calculator/blog",
        desc: "Utilitymania provides high-precision clinical tools, including a world-class chronological age calculator with real-time ticking metrics.",
        disclaimer: "Age calculations follow high-precision Gregorian algorithms. Professional modes for SLP and Pediatrics should be verified against local guidelines.",
        brand: "Utilitymania"
      };
    }
    return {
      title: "Tax Tools",
      guides: "Tax Planning Guides",
      posts: TAX_BLOG_POSTS.slice(0, 6),
      blogRoot: "/blog",
      desc: "Capital Gains Clarity provides precision estimates for your 2026 tax season to help you plan your investments effectively.",
      disclaimer: "Tax estimations are based on current 2026 tax law projections. Always consult with a licensed CPA or tax professional.",
      brand: "Capital Gains Clarity"
    };
  };

  const config = footerConfig();

  return (
    <footer className={`${isAgeContext ? "theme-age" : isJapaneseContext ? "theme-jp" : isFractionContext ? "theme-math" : ""} mt-auto border-t border-border bg-card py-16`}>
      <div className="mx-auto max-w-5xl px-4 flex flex-col items-center">
        
        {/* Only show Tax SEO Sections if on main site */}
        {!isFractionContext && !isJapaneseContext && !isAgeContext && (
          <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-8 text-left mb-10 pb-10 border-b border-border/50">
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground text-sm">US Capital Gains Tax Calculator</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Keep track of 2026 federal rates for accurate real estate and stock planning.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground text-sm">Tax Calculator with Capital Gains</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Capital gains stack on top of your income. Use our factors to see the total impact.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground text-sm">State Specifics</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                State rules vary from 0% in TX to unique brackets in MN and VA.
              </p>
            </div>
          </div>
        )}

        {/* Directory Section - Centered Flex Grouping */}
        <div className="w-full flex flex-col sm:flex-row justify-center gap-12 md:gap-24 text-left mb-16">
          <div className="space-y-5">
            <h3 className="font-bold text-foreground text-[13px] uppercase tracking-widest border-b border-primary/10 pb-2">
              {config.title}
            </h3>
            <ul className="flex flex-col gap-2.5 text-xs text-muted-foreground">
              <li><Link href="/" className="hover:text-primary transition-colors">Capital Gains Tax 2026</Link></li>
              {TOOLS.map((tool) => (
                <li key={tool.slug}>
                  <Link href={tool.path} className="hover:text-primary transition-colors">{tool.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            <h3 className="font-bold text-foreground text-[13px] uppercase tracking-widest border-b border-primary/10 pb-2">
              {config.guides}
            </h3>
            <ul className="flex flex-col gap-2.5 text-xs text-muted-foreground">
              {config.posts.map((post) => (
                <li key={post.slug}>
                  <Link href={post.path} className="hover:text-primary transition-colors">{post.title}</Link>
                </li>
              ))}
              <li><Link href={config.blogRoot} className="hover:text-primary transition-colors font-bold text-primary">View All Posts</Link></li>
            </ul>
          </div>

          <div className="space-y-5">
            <h3 className="font-bold text-foreground text-[13px] uppercase tracking-widest border-b border-primary/10 pb-2">Legal & Contact</h3>
            <ul className="flex flex-col gap-2.5 text-xs text-muted-foreground">
              <li><Link href={legalPath("/privacy-policy")} className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href={legalPath("/terms-of-service")} className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href={legalPath("/disclaimer")} className="hover:text-primary transition-colors">Disclaimer</Link></li>
              <li><Link href={legalPath("/contact")} className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href={legalPath("/about")} className="hover:text-primary transition-colors">About Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 w-full pt-10 text-center mx-auto text-xs text-muted-foreground max-w-3xl space-y-4">
          <p className="leading-relaxed">
            {config.desc}
          </p>
          <p className="text-muted-foreground/50 italic leading-relaxed">
            {config.disclaimer}
          </p>
          <p className="pt-6 font-bold text-foreground border-t border-border/10">
            Copyright © 2026 {config.brand}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
