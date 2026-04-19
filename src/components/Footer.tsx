"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { TOOLS, MATH_BLOG_POSTS, TAX_BLOG_POSTS } from '@/lib/config';

export default function Footer() {
  const pathname = usePathname();
  const isFractionContext = pathname?.includes("fraction-to-percentage-calculator") || 
                           pathname?.includes("fraction-math") || 
                           pathname?.includes("percentages-in-daily-life") || 
                           pathname?.includes("mixed-fractions") || 
                           pathname?.includes("conversion-cheat-sheet");

  const legalPath = (path: string) => isFractionContext ? `/tools/fraction-to-percentage-calculator${path}` : path;

  return (
    <footer className="mt-auto border-t border-border bg-card py-16">
      <div className="mx-auto max-w-5xl px-4 flex flex-col items-center text-left">
        
        {/* Only show Tax SEO Sections if NOT on the Fraction tool */}
        {!isFractionContext && (
          <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-6 text-left mb-10 pb-10 border-b border-border/50">
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground text-sm">US Capital Gains Tax Calculator</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Understand how federal rates impact your net profit in 2026. Whether you're dealing with short-term flips or long-term investments, keeping track of federal rates is crucial for accurate planning.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground text-sm">Tax Calculator with Capital Gains</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Capital gains directly stack on top of your standard income. Use our complete tax calculator with capital gains factors to see precisely how it fits into your total taxable income.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground text-sm">State Specifics</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                State rules vary drastically. While states like TX have a 0% capital gains tax, others like VA and MN have distinct brackets. Always select your specific state for targeted real estate or stock planning.
              </p>
            </div>
          </div>
        )}

        {/* Scalable Directory Section */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-8 text-left mb-12">
          <div className="space-y-4">
            <h3 className="font-bold text-foreground text-sm uppercase tracking-widest text-left">
              {isFractionContext ? "Math Tools" : "Tax Tools"}
            </h3>
            <ul className="flex flex-col gap-2 text-xs text-muted-foreground text-left">
              {TOOLS.map((tool) => (
                <li key={tool.slug}>
                  <Link href={tool.path} className="hover:text-primary transition-colors">{tool.name}</Link>
                </li>
              ))}
              <li><Link href="/" className="hover:text-primary transition-colors">Capital Gains Tax 2026</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-foreground text-sm uppercase tracking-widest text-left">
              {isFractionContext ? "Math Guides" : "Tax Planning Guides"}
            </h3>
            <ul className="flex flex-col gap-2 text-xs text-muted-foreground text-left">
              {(isFractionContext ? MATH_BLOG_POSTS : TAX_BLOG_POSTS.slice(0, 6)).map((post) => (
                <li key={post.slug}>
                  <Link href={post.path} className="hover:text-primary transition-colors">{post.title}</Link>
                </li>
              ))}
              <li><Link href={isFractionContext ? "/tools/fraction-to-percentage-calculator/blog" : "/blog"} className="hover:text-primary transition-colors font-bold">View All Posts</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-foreground text-sm uppercase tracking-widest text-left">Legal & Contact</h3>
            <ul className="flex flex-col gap-2 text-xs text-muted-foreground text-left">
              <li><Link href={legalPath("/privacy-policy")} className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href={legalPath("/terms-of-service")} className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href={legalPath("/disclaimer")} className="hover:text-primary transition-colors">Disclaimer</Link></li>
              <li><Link href={legalPath("/contact")} className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href={legalPath("/about")} className="hover:text-primary transition-colors">About Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 w-full pt-8 text-left text-xs text-muted-foreground">
          <p className="mb-4">
            {isFractionContext 
              ? "Utilitymania builds fast and free online calculators for everyday math, finance, and conversions - designed to help students, professionals, and curious minds get answers in seconds." 
              : "Capital Gains Clarity provides precision estimates for your 2026 tax season."}
          </p>
          <p className="mb-4 text-muted-foreground/60 italic leading-relaxed">
            {isFractionContext 
              ? "Utilitymania calculators are provided for informational and educational purposes only. While we strive for precision, these tools do not constitute professional mathematical or academic advice and should not be used as the sole basis for critical calculations."
              : "Tax estimations are based on current 2026 tax law projections. Always consult with a licensed CPA."}
          </p>
          <p className="border-t border-border/20 pt-4 text-center">
            Copyright © 2026 {isFractionContext ? "Utilitymania" : "Capital Gains Clarity"}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
