"use client";

import { Calculator, ChevronDown, Menu, Percent, BookOpen } from 'lucide-react';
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
import { TOOLS, MATH_BLOG_POSTS, TAX_BLOG_POSTS } from '@/lib/config';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  
  // Detect tool context
  const isFractionContext = pathname?.includes("fraction-to-percentage-calculator") || 
                           pathname?.includes("fraction-math") || 
                           pathname?.includes("percentages-in-daily-life") || 
                           pathname?.includes("mixed-fractions") || 
                           pathname?.includes("conversion-cheat-sheet");

  return (
    <header className="border-b border-border bg-card sticky top-0 z-50">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        {/* Dynamic Logo Section */}
        <Link 
          href={isFractionContext ? "/tools/fraction-to-percentage-calculator" : "/"} 
          className="flex items-center gap-3 transition-opacity hover:opacity-90"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            {isFractionContext ? (
              <Percent size={18} className="text-primary-foreground" aria-hidden="true" />
            ) : (
              <Calculator size={18} className="text-primary-foreground" aria-hidden="true" />
            )}
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground leading-tight">
              {isFractionContext ? "Fraction to Percentage Calculator" : "Capital Gains Tax Calculator"}
            </h1>
            <p className="text-xs text-muted-foreground hidden sm:block">
              {isFractionContext ? "Convert Any Fraction to a Percentage Instantly" : "2024–2026 US Federal & NJ State Estimates"}
            </p>
          </div>
        </Link>
        
        <nav className="hidden md:flex items-center gap-2 text-sm font-semibold">
          <Link href={isFractionContext ? "/tools/fraction-to-percentage-calculator" : "/"} className={pathname === '/' || pathname === '/tools/fraction-to-percentage-calculator' ? "text-primary px-3 py-2" : "text-muted-foreground hover:text-foreground transition-colors px-3 py-2"}>
            {isFractionContext ? "Calculator" : "Home"}
          </Link>

          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-1 font-semibold text-sm">
                More Tools <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              <DropdownMenuItem asChild>
                <Link href="/" className="flex items-center gap-3 py-2 cursor-pointer transition-colors font-medium">
                  Capital Gains Tax 2026
                </Link>
              </DropdownMenuItem>
              {TOOLS.map((tool) => (
                <DropdownMenuItem key={tool.slug} asChild>
                  <Link href={tool.path} className="flex items-center gap-3 py-2 cursor-pointer transition-colors font-medium">
                    {tool.name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-1 font-semibold text-sm">
                {isFractionContext ? "Math Guides" : "Tax Planning Guides"} <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 overflow-y-auto max-h-[70vh]">
              {(isFractionContext ? MATH_BLOG_POSTS : TAX_BLOG_POSTS).map((post) => (
                <DropdownMenuItem key={post.slug} asChild>
                  <Link href={post.path} className="flex items-center gap-3 py-2 cursor-pointer transition-colors font-medium whitespace-normal text-left">
                    {post.title}
                  </Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuItem asChild>
                <Link 
                  href={isFractionContext ? "/tools/fraction-to-percentage-calculator/blog" : "/blog"} 
                  className="flex items-center gap-3 py-2 cursor-pointer transition-colors font-bold border-t mt-1"
                >
                  View All {isFractionContext ? "Guides" : "Tax Posts"}
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {isFractionContext && (
            <>
              <a href="#faqs" className="text-muted-foreground hover:text-foreground transition-colors px-3 py-2">
                FAQs
              </a>
            </>
          )}
          {!isFractionContext && pathname === '/' && (
            <>
              <a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors px-3 py-2">
                FAQ
              </a>
            </>
          )}
        </nav>

        <div className="flex md:hidden items-center">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-foreground">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] overflow-y-auto">
              <nav className="flex flex-col gap-6 mt-8 text-left">
                <Link 
                  href={isFractionContext ? "/tools/fraction-to-percentage-calculator" : "/"} 
                  onClick={() => setOpen(false)}
                  className={`text-lg font-bold ${pathname === '/' || pathname === '/tools/fraction-to-percentage-calculator' ? "text-primary" : "text-foreground"}`}
                >
                  {isFractionContext ? "Calculator" : "Home"}
                </Link>

                <div className="space-y-4 text-left">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Tools Directory</p>
                  <div className="flex flex-col gap-2">
                    <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3 text-sm font-medium p-2 rounded-md hover:bg-slate-100">
                      <Calculator size={16} className="text-primary" /> Capital Gains Tax
                    </Link>
                    {TOOLS.map((tool) => (
                      <Link key={tool.slug} href={tool.path} onClick={() => setOpen(false)} className="flex items-center gap-3 text-sm font-medium p-2 rounded-md hover:bg-slate-100">
                        <Percent size={16} className="text-primary" /> {tool.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 text-left">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">
                    {isFractionContext ? "Math Guides" : "Tax Planning Guides"}
                  </p>
                  <div className="flex flex-col gap-2">
                    {(isFractionContext ? MATH_BLOG_POSTS : TAX_BLOG_POSTS).map((post) => (
                      <Link key={post.slug} href={post.path} onClick={() => setOpen(false)} className="flex items-center gap-3 text-sm font-medium p-2 rounded-md hover:bg-slate-100 text-left">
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
