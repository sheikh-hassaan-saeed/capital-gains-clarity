"use client";

import { TOOLS, MATH_BLOG_POSTS, TAX_BLOG_POSTS, JAPANESE_BLOG_POSTS, AGE_BLOG_POSTS, CRCL_BLOG_POSTS, AMA_BLOG_POSTS } from '@/lib/config';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface FooterConfig {
  title: string;
  guides: string;
  posts: { title: string; slug: string; path: string }[];
  blogRoot: string;
  desc: string;
  disclaimer: string;
  brand: string;
  comingSoon?: { name: string; slug: string }[];
}

export default function Footer() {
  const pathname = usePathname();
  const isFractionContext = pathname?.includes("fraction-to-percentage-calculator");
  const isJapaneseContext = pathname?.includes("japanese-name-generator");
  const isAgeContext = pathname?.includes("chronological-age-calculator");
  const isCrClContext = pathname?.includes("crcl-calculator");
  const isAmaContext = pathname?.includes("ama-citation-generator");
  const isAmazonContext = pathname?.includes("amazon-review-checker");
  const isAiContext = pathname?.includes("ai-token-calculator");
  const isSaasPath = pathname?.includes("saas-calculator");
  const isLegalPath = pathname?.includes("/privacy-policy") || pathname?.includes("/terms-of-service") || pathname?.includes("/disclaimer") || pathname?.includes("/about") || pathname?.includes("/contact");
  const isSaasTheme = isSaasPath && !pathname?.includes("/blog") && !isLegalPath;

  const legalPath = (path: string) => {
    if (isFractionContext) return `/tools/fraction-to-percentage-calculator${path}`;
    if (isJapaneseContext) return `/tools/japanese-name-generator${path}`;
    if (isAgeContext) return `/tools/chronological-age-calculator${path}`;
    if (isCrClContext) return `/tools/crcl-calculator${path}`;
    if (isAmaContext) return `/tools/ama-citation-generator${path}`;
    if (isAmazonContext) return `/tools/amazon-review-checker${path}`;
    if (isAiContext) return `/tools/ai-token-calculator${path}`;
    if (isSaasPath) return `/tools/saas-calculator${path}`;
    return path;
  };

  const footerConfig = (): FooterConfig => {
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
    if (isCrClContext) {
      return {
        title: "Clinical Tools",
        guides: "Clinical Guides",
        posts: CRCL_BLOG_POSTS,
        blogRoot: "/tools/crcl-calculator/blog",
        desc: "Utilitymania provides high-precision clinical tools including the Cockcroft-Gault CrCl calculator, designed for medical professionals and clinical pharmacy.",
        disclaimer: "Medical calculators are for educational use. Calculations must be verified independently. Cockcroft-Gault is not suitable for rapidly changing renal function.",
        brand: "Utilitymania Clinical"
      };
    }
    if (isAmaContext) {
      return {
        title: "Research Tools",
        guides: "Citation Manual",
        posts: AMA_BLOG_POSTS,
        blogRoot: "/tools/ama-citation-generator/blog",
        desc: "Utilitymania provides streamlined research tools for students and professionals. Our AMA 11th edition citation generator is built for clinical accuracy and speed.",
        disclaimer: "Citation formatting is based on the AMA Manual of Style, 11th ed. Accuracy should be verified against official journal guidelines.",
        brand: "Utilitymania Research"
      };
    }
    if (isAmazonContext) {
      return {
        title: "Other Tools",
        guides: "Safety Guides",
        posts: [
          { title: "The Review Hijacking Trick", slug: "review-hijacking-explained", path: "/tools/amazon-review-checker/guides/review-hijacking-explained" },
          { title: "The Truth About Star Ratings", slug: "amazon-star-rating-wrong", path: "/tools/amazon-review-checker/guides/amazon-star-rating-wrong" },
          { title: "5 Signs a Product is a Scam", slug: "5-signs-product-is-scam", path: "/tools/amazon-review-checker/guides/5-signs-product-is-scam" },
          { title: "High Risk Amazon Categories", slug: "product-types-fake-reviews", path: "/tools/amazon-review-checker/guides/product-types-fake-reviews" }
        ],
        blogRoot: "/tools/amazon-review-checker/guides",
        desc: "Utilitymania provides independent security lab tools to help consumers identify fake reviews and incentivized feedback patterns on Amazon.",
        disclaimer: "Review analysis results are statistical estimates based on heuristic patterns. We are 100% independent and not affiliated with Amazon.com.",
        brand: "Utilitymania Security Lab"
      };
    }
    if (isAiContext) {
      return {
        title: "Other Tools",
        guides: "Pricing Guides",
        posts: [
          { title: "2026 API Pricing Guide", slug: "ai-api-pricing-2026", path: "/tools/ai-token-calculator/guides/ai-api-pricing-2026" },
          { title: "Context Windows: Claude vs GPT", slug: "ai-context-windows-limits", path: "/tools/ai-token-calculator/guides/ai-context-windows-limits" },
          { title: "Efficiency: Claude vs GPT", slug: "ai-model-token-efficiency", path: "/tools/ai-token-calculator/guides/ai-model-token-efficiency" },
          { title: "AI Token to Word Guide", slug: "how-to-convert-ai-tokens-to-word-counts", path: "/tools/ai-token-calculator/guides/how-to-convert-ai-tokens-to-word-counts" }
        ],
        blogRoot: "/tools/ai-token-calculator/guides",
        desc: "Utilitymania provides high-precision AI cost estimation tools to help developers and enterprises master their 2026 API budgets with confidence.",
        disclaimer: "Token estimates use standard 1.35x multipliers. Actual billing is determined by provider tokenizers and may vary based on system messages and multi-modal content.",
        brand: "Utilitymania AI Lab"
      };
    }
    if (isSaasPath) {
      return {
        title: "SaaS Tools",
        guides: "SaaS Insights",
        posts: [
          { title: "The LTV:CAC Master Guide", slug: "ltv-cac-master-guide-2026", path: "/tools/saas-calculator/blog/ltv-cac-master-guide-2026" },
          { title: "SaaS Churn Survival Manual", slug: "saas-churn-survival-manual-2026", path: "/tools/saas-calculator/blog/saas-churn-survival-manual-2026" },
          { title: "Why the LTV CAC Ratio is Your Most Important Metric", slug: "ltv-cac-master-guide-2026", path: "/tools/saas-calculator/blog/ltv-cac-master-guide-2026" }
        ],
        blogRoot: "/tools/saas-calculator/blog",
        desc: "Utilitymania provides precision financial tools for SaaS founders and VCs. Master your unit economics with our high-precision calculators.",
        disclaimer: "Financial projections are for simulation purposes only. Consult with a qualified financial advisor for Series A/B planning.",
        brand: "Utilitymania Finance"
      };
    }
    return {
      title: "Popular Tools",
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
    <footer className={`${isAgeContext ? "theme-age" : isJapaneseContext ? "theme-jp" : isFractionContext ? "theme-math" : isCrClContext ? "theme-clinical" : isAmaContext ? "theme-research" : isAmazonContext ? "theme-sky" : isAiContext ? "theme-indigo" : isSaasTheme ? "theme-saas" : ""} mt-auto border-t border-border bg-card pt-12 pb-6`}>
      <div className="mx-auto max-w-5xl px-4 flex flex-col items-center">
        
        {/* Only show Tax SEO Sections if on main site */}
        {!isFractionContext && !isJapaneseContext && !isAgeContext && !isCrClContext && !isAmaContext && !isAmazonContext && !isAiContext && !isSaasPath && (
          <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-8 text-left mb-10 pb-10 border-b border-border/50">
            <div className="space-y-3">
              <h3 className="font-medium text-foreground text-sm">US Capital Gains Tax Calculator</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Keep track of 2026 federal rates for accurate real estate and stock planning.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-medium text-foreground text-sm">Tax Calculator with Capital Gains</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Capital gains stack on top of your income. Use our factors to see the total impact.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-medium text-foreground text-sm">State Specifics</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                State rules vary from 0% in TX to unique brackets in MN and VA.
              </p>
            </div>
          </div>
        )}

        {/* Directory Section - Centered Flex Grouping */}
        <div className="w-full flex flex-col sm:flex-row justify-center gap-12 md:gap-24 text-left mb-16">
          <div className="space-y-5">
            <h3 className="font-medium text-foreground text-[13px] uppercase tracking-widest border-b border-primary/10 pb-2">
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
            <h3 className="font-medium text-foreground text-[13px] uppercase tracking-widest border-b border-primary/10 pb-2">
              {config.guides}
            </h3>
            <ul className="flex flex-col gap-2.5 text-xs text-muted-foreground">
              {config.posts.map((post) => (
                <li key={post.slug}>
                  <Link href={post.path} className="hover:text-primary transition-colors">{post.title}</Link>
                </li>
              ))}
              {config.comingSoon && config.comingSoon.map((tool) => (
                <li key={tool.slug} className="opacity-60 cursor-default">
                  {tool.name} <span className="text-[9px] font-medium uppercase ml-1 bg-primary/10 px-1 rounded">Soon</span>
                </li>
              ))}
              <li><Link href={config.blogRoot} className="hover:text-primary transition-colors font-medium text-primary">View All Posts</Link></li>
            </ul>
          </div>

          <div className="space-y-5">
            <h3 className="font-medium text-foreground text-[13px] uppercase tracking-widest border-b border-primary/10 pb-2">Legal & Contact</h3>
            <ul className="flex flex-col gap-2.5 text-xs text-muted-foreground">
              <li><Link href={legalPath("/privacy-policy")} className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href={legalPath("/terms-of-service")} className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li>
                {isCrClContext ? (
                  <Link href="/tools/crcl-calculator/medical-disclaimer" className="font-medium text-red-600/70 hover:text-red-700 transition-colors">Medical Disclaimer</Link>
                ) : (
                  <Link href={legalPath("/disclaimer")} className="hover:text-primary transition-colors">Disclaimer</Link>
                )}
              </li>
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
          <p className="pt-6 font-medium text-foreground border-t border-border/10">
            Copyright © 2026 {config.brand}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
