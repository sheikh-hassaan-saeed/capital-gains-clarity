"use client";

import { Calculator, Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Button } from './ui/button';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <header className="border-b border-border bg-card sticky top-0 z-50">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5">
        <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-90">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Calculator size={18} className="text-primary-foreground" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground leading-tight">Capital Gains Tax Calculator</h1>
            <p className="text-xs text-muted-foreground hidden sm:block">2024–2026 US Federal & NJ State Estimates</p>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold">
          <Link href="/" className={isHome ? "text-primary" : "text-muted-foreground hover:text-foreground transition-colors"}>
            Calculator
          </Link>
          <Link href="/blog" className={pathname.startsWith('/blog') ? "text-primary" : "text-muted-foreground hover:text-foreground transition-colors"}>
            Blog
          </Link>
          {isHome && (
            <>
              <a href="#general" className="text-muted-foreground hover:text-foreground transition-colors">General</a>
              <a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors">FAQ</a>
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
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                <Link 
                  href="/" 
                  onClick={() => setOpen(false)}
                  className={`text-lg font-semibold ${isHome ? "text-primary" : "text-foreground"}`}
                >
                  Calculator
                </Link>
                <Link 
                  href="/blog" 
                  onClick={() => setOpen(false)}
                  className={`text-lg font-semibold ${pathname.startsWith('/blog') ? "text-primary" : "text-foreground"}`}
                >
                  Blog
                </Link>
                {isHome && (
                  <>
                    <a 
                      href="#general" 
                      onClick={() => setOpen(false)}
                      className="text-lg font-semibold text-foreground"
                    >
                      General
                    </a>
                    <a 
                      href="#faq" 
                      onClick={() => setOpen(false)}
                      className="text-lg font-semibold text-foreground"
                    >
                      FAQ
                    </a>
                  </>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
