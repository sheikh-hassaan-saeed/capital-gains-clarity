"use client";

import { Calculator, ChevronDown, Menu, Percent, BookOpen, Languages, Clock, Activity, CheckCircle2, ShieldCheck, Cpu, Target } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { TOOLS, MATH_BLOG_POSTS, TAX_BLOG_POSTS, JAPANESE_BLOG_POSTS, AGE_BLOG_POSTS, CRCL_BLOG_POSTS, AMA_BLOG_POSTS, SAAS_BLOG_POSTS } from '@/lib/config';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  
  // Detect tool context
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

  const getHeaderInfo = () => {
    if (isFractionContext) {
      return {
        title: "Fraction to Percentage",
        tagline: "Convert Any Fraction to a Percentage",
        icon: <Percent size={18} className="text-primary-foreground" aria-hidden="true" />,
        homePath: "/tools/fraction-to-percentage-calculator",
        blogTitle: "Math Guides",
        blogs: MATH_BLOG_POSTS,
        blogRoot: "/tools/fraction-to-percentage-calculator/blog"
      };
    }
    if (isJapaneseContext) {
      return {
        title: "Japanese Name Generator",
        tagline: "Authentic Names with Meanings & Kanji",
        icon: <Languages size={18} className="text-primary-foreground" aria-hidden="true" />,
        homePath: "/tools/japanese-name-generator",
        blogTitle: "Culture Hub",
        blogs: JAPANESE_BLOG_POSTS,
        blogRoot: "/tools/japanese-name-generator/blog"
      };
    }
    if (isAgeContext) {
      return {
        title: "Age Calculator",
        tagline: "Clinical Precision & Real-time Ticking",
        icon: <Calculator size={18} className="text-primary-foreground" aria-hidden="true" />,
        homePath: "/tools/chronological-age-calculator",
        blogTitle: "Age Insights",
        blogs: AGE_BLOG_POSTS,
        blogRoot: "/tools/chronological-age-calculator/blog"
      };
    }
    if (isCrClContext) {
      return {
        title: "CrCl Calculator",
        tagline: "Clinical Precision Cockcroft-Gault Engine",
        icon: <Activity size={18} className="text-primary-foreground" aria-hidden="true" />,
        homePath: "/tools/crcl-calculator",
        blogTitle: "Clinical Guides",
        blogs: CRCL_BLOG_POSTS,
        blogRoot: "/tools/crcl-calculator/blog"
      };
    }
    if (isAmaContext) {
      return {
        title: "AMA Citation Generator",
        tagline: "Professional AMA 11th Style Formatting",
        icon: <CheckCircle2 size={18} className="text-primary-foreground" aria-hidden="true" />,
        homePath: "/tools/ama-citation-generator",
        blogTitle: "Citation Manual",
        blogs: AMA_BLOG_POSTS,
        blogRoot: "/tools/ama-citation-generator/blog"
      };
    }
    if (isAmazonContext) {
      return {
        title: "Amazon Review Checker",
        tagline: "AI-Powered Fake Review Detection",
        icon: <ShieldCheck size={18} className="text-primary-foreground" aria-hidden="true" />,
        homePath: "/tools/amazon-review-checker",
        blogTitle: "Safety Guides",
        blogs: [
          { title: "The Review Hijacking Trick", slug: "review-hijacking-explained", path: "/tools/amazon-review-checker/guides/review-hijacking-explained" },
          { title: "The Truth About Star Ratings", slug: "amazon-star-rating-wrong", path: "/tools/amazon-review-checker/guides/amazon-star-rating-wrong" },
          { title: "5 Signs a Product is a Scam", slug: "5-signs-product-is-scam", path: "/tools/amazon-review-checker/guides/5-signs-product-is-scam" },
          { title: "High Risk Amazon Categories", slug: "product-types-fake-reviews", path: "/tools/amazon-review-checker/guides/product-types-fake-reviews" }
        ],
        blogRoot: "/tools/amazon-review-checker/guides"
      };
    }
    if (isAiContext) {
      return {
        title: "AI Token Calculator",
        tagline: "High-Precision 2026 API Cost Estimator",
        icon: <Cpu size={18} className="text-primary-foreground" aria-hidden="true" />,
        homePath: "/tools/ai-token-calculator",
        blogTitle: "Pricing Guides",
        blogs: [
          { title: "2026 API Pricing Guide", slug: "ai-api-pricing-2026", path: "/tools/ai-token-calculator/guides/ai-api-pricing-2026" },
          { title: "Context Windows: Claude vs GPT", slug: "ai-context-windows-limits", path: "/tools/ai-token-calculator/guides/ai-context-windows-limits" },
          { title: "Efficiency: Claude vs GPT", slug: "ai-model-token-efficiency", path: "/tools/ai-token-calculator/guides/ai-model-token-efficiency" },
          { title: "AI Token to Word Guide", slug: "how-to-convert-ai-tokens-to-word-counts", path: "/tools/ai-token-calculator/guides/how-to-convert-ai-tokens-to-word-counts" }
        ],
        blogRoot: "/tools/ai-token-calculator/guides"
      };
    }
    if (isSaasPath) {
      return {
        title: "SaaS Calculator",
        tagline: "Unit Economics & VC Mode Simulation",
        icon: <Target size={18} className="text-primary-foreground" aria-hidden="true" />,
        homePath: "/tools/saas-calculator",
        blogTitle: "SaaS Guides",
        blogs: SAAS_BLOG_POSTS,
        blogRoot: "/tools/saas-calculator/blog"
      };
    }
    return {
      title: "Capital Gains Clarity",
      tagline: "2024–2026 US Federal & NJ State Estimates",
      icon: <Calculator size={18} className="text-primary-foreground" aria-hidden="true" />,
      homePath: "/",
      blogTitle: "Tax Guides",
      blogs: TAX_BLOG_POSTS,
      blogRoot: "/blog"
    };
  };

  const headerInfo = getHeaderInfo();

  return (
    <header className={`${isAgeContext ? "theme-age" : isJapaneseContext ? "theme-jp" : isFractionContext ? "theme-math" : isCrClContext ? "theme-clinical" : isAmaContext ? "theme-research" : isAmazonContext ? "theme-sky" : isAiContext ? "theme-indigo" : isSaasTheme ? "theme-saas" : ""} border-b border-border bg-card sticky top-0 z-50`}>
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        {/* Dynamic Logo Section */}
        <Link 
          href={headerInfo.homePath} 
          className="flex items-center gap-3 transition-opacity hover:opacity-90"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            {headerInfo.icon}
          </div>
          <div className="text-left">
            <div className="text-lg font-medium text-foreground leading-tight">
              {headerInfo.title}
            </div>
            <p className="text-xs text-muted-foreground hidden sm:block">
              {headerInfo.tagline}
            </p>
          </div>
        </Link>
        
        <nav className="hidden md:flex items-center gap-2 text-sm font-medium">
          <Link href={headerInfo.homePath} className={pathname === headerInfo.homePath ? "text-primary px-3 py-2" : "text-muted-foreground hover:text-primary transition-colors px-3 py-2"}>
            {isFractionContext || isJapaneseContext || isAgeContext ? "Tool" : "Home"}
          </Link>

          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-1 font-medium text-sm">
                Popular Tools <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className={`${isAgeContext ? "theme-age" : isJapaneseContext ? "theme-jp" : isFractionContext ? "theme-math" : isCrClContext ? "theme-clinical" : isAmazonContext ? "theme-sky" : isAiContext ? "theme-indigo" : ""} w-64`}>
              <DropdownMenuItem asChild>
                <Link href="/" className="flex items-center gap-3 py-2 cursor-pointer transition-colors font-medium">
                  <Calculator size={16} className="text-primary" /> Capital Gains Tax 2026
                </Link>
              </DropdownMenuItem>
              {TOOLS.map((tool) => (
                <DropdownMenuItem key={tool.slug} asChild>
                  <Link href={tool.path} className="flex items-center gap-3 py-2 cursor-pointer transition-colors font-medium">
                    {tool.slug.includes('japanese') ? <Languages size={16} className="text-primary" /> : 
                     tool.slug.includes('chronological-age') ? <Clock size={16} className="text-primary" /> :
                     <Percent size={16} className="text-primary" />}
                    {tool.name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-1 font-medium text-sm">
                {headerInfo.blogTitle} <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className={`${isAgeContext ? "theme-age" : isJapaneseContext ? "theme-jp" : isFractionContext ? "theme-math" : isCrClContext ? "theme-clinical" : isAmazonContext ? "theme-sky" : isAiContext ? "theme-indigo" : ""} w-80 overflow-y-auto max-h-[70vh]`}>
              {headerInfo.blogs.map((post) => (
                <DropdownMenuItem key={post.slug} asChild>
                  <Link href={post.path} className="flex items-center gap-3 py-2 cursor-pointer transition-colors font-medium whitespace-normal text-left">
                    {post.title}
                  </Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuItem asChild>
                <Link 
                  href={headerInfo.blogRoot} 
                  className="flex items-center gap-3 py-2 cursor-pointer transition-colors font-medium border-t mt-1"
                >
                  View All {headerInfo.blogTitle}
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        <div className="flex md:hidden items-center">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-foreground">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className={`${isAgeContext ? "theme-age" : isJapaneseContext ? "theme-jp" : isFractionContext ? "theme-math" : isCrClContext ? "theme-clinical" : isAmazonContext ? "theme-sky" : isAiContext ? "theme-indigo" : ""} w-[300px] overflow-y-auto`}>
              <nav className="flex flex-col gap-6 mt-8 text-left">
                <Link 
                  href={headerInfo.homePath} 
                  onClick={() => setOpen(false)}
                  className={`text-lg font-medium ${pathname === headerInfo.homePath ? "text-primary" : "text-foreground"}`}
                >
                  {isJapaneseContext || isFractionContext || isAgeContext ? "Tool Home" : "Home"}
                </Link>

                <div className="space-y-4 text-left">
                  <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground ml-1">Tools Directory</p>
                  <div className="flex flex-col gap-2">
                    <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3 text-sm font-medium p-2 rounded-md hover:bg-secondary transition-colors">
                      <Calculator size={16} className="text-primary" /> Capital Gains Tax
                    </Link>
                    {TOOLS.map((tool) => (
                      <Link key={tool.slug} href={tool.path} onClick={() => setOpen(false)} className="flex items-center gap-3 text-sm font-medium p-2 rounded-md hover:bg-secondary transition-colors">
                        {tool.slug.includes('japanese') ? <Languages size={16} className="text-primary" /> : 
                         tool.slug.includes('chronological-age') ? <Clock size={16} className="text-primary" /> :
                         <Percent size={16} className="text-primary" />}
                        {tool.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 text-left">
                  <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground ml-1">
                    {headerInfo.blogTitle}
                  </p>
                  <div className="flex flex-col gap-2">
                    {headerInfo.blogs.map((post) => (
                      <Link key={post.slug} href={post.path} onClick={() => setOpen(false)} className="flex items-center gap-3 text-sm font-medium p-2 rounded-md hover:bg-secondary transition-colors text-left">
                        <BookOpen size={16} className="text-primary" /> {post.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
