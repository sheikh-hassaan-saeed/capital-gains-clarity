"use client";

import { Calculator, Menu, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { NICHE_TOOLS } from '@/lib/content/niche';

/**
 * Primary navigation is the paycheck & work-time niche only. The AI, SaaS and
 * general calculators are still live but are reachable from the /tools hub and
 * the footer, so the nav tells Google (and visitors) what the site is about.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isSaasDark = pathname?.includes("saas-calculator") &&
    !pathname?.includes("/about") && !pathname?.includes("/contact") &&
    !pathname?.includes("/privacy") && !pathname?.includes("/terms") && !pathname?.includes("/disclaimer");

  const navLink = (active: boolean) =>
    `px-3 py-2 rounded-md transition-colors ${active ? (isSaasDark ? "text-white" : "text-primary") : (isSaasDark ? "text-slate-300 hover:text-white" : "text-muted-foreground hover:text-foreground")}`;

  return (
    <header className={`border-b ${isSaasDark ? "border-slate-700 bg-slate-900" : "border-border bg-card"} sticky top-0 z-50`}>
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
          <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${isSaasDark ? "bg-emerald-500" : "bg-primary"}`}>
            <Calculator size={18} className="text-primary-foreground" />
          </div>
          <div>
            <div className={`text-base font-bold leading-tight ${isSaasDark ? "text-white" : "text-foreground"}`}>Utilitymania</div>
            <p className={`text-[11px] hidden sm:block ${isSaasDark ? "text-slate-400" : "text-muted-foreground"}`}>Paycheck &amp; work-time calculators for US workers</p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium" aria-label="Main">
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className={`gap-1 font-medium text-sm ${pathname?.startsWith("/tools") ? (isSaasDark ? "text-white" : "text-primary") : ""} ${isSaasDark ? "text-slate-300 hover:text-white hover:bg-slate-800" : ""}`}>
                Calculators <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-72 max-h-[75vh] overflow-y-auto">
              {NICHE_TOOLS.map((tool) => (
                <DropdownMenuItem key={tool.slug} asChild>
                  <Link href={`/tools/${tool.slug}`} className="cursor-pointer py-2 font-medium">
                    {tool.label}
                  </Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/tools" className="cursor-pointer py-2 font-semibold text-primary">All calculators</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/blog" className={navLink(!!pathname?.startsWith("/blog"))}>Guides</Link>
          <Link href="/about" className={navLink(pathname === "/about")}>About</Link>
        </nav>

        {/* Mobile nav */}
        <div className="flex md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu" className={isSaasDark ? "text-white hover:bg-slate-800" : "text-foreground"}>
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] overflow-y-auto">
              <nav className="flex flex-col gap-3 mt-8" aria-label="Mobile">
                <Link href="/" onClick={() => setOpen(false)} className="text-base font-semibold text-foreground mb-1">Home</Link>
                <Link href="/tools" onClick={() => setOpen(false)} className="text-base font-semibold text-foreground mb-1">All calculators</Link>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Calculators</p>
                {NICHE_TOOLS.map((tool) => (
                  <Link key={tool.slug} href={`/tools/${tool.slug}`} onClick={() => setOpen(false)} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    {tool.label}
                  </Link>
                ))}
                <Link href="/blog" onClick={() => setOpen(false)} className="text-base font-semibold text-foreground mt-3">Guides</Link>
                <Link href="/about" onClick={() => setOpen(false)} className="text-base font-semibold text-foreground">About</Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
