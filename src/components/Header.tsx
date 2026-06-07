"use client";

import { Cpu, Zap, BarChart3, TrendingDown, TrendingUp, ShieldCheck, Menu, ChevronDown } from 'lucide-react';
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

const AI_TOOLS = [
  { name: "AI Token Calculator", path: "/tools/ai-token-calculator", icon: Cpu },
  { name: "Context Window Estimator", path: "/tools/context-window-estimator", icon: Zap },
];

const SAAS_TOOLS = [
  { name: "SaaS Unit Economics", path: "/tools/saas-calculator", icon: BarChart3 },
  { name: "MRR & ARR Calculator", path: "/tools/mrr-arr-calculator", icon: TrendingUp },
  { name: "Burn Rate & Runway", path: "/tools/burn-rate-simulator", icon: TrendingDown },
  { name: "Review Intelligence Analyzer", path: "/tools/review-intelligence", icon: ShieldCheck },
];

const ALL_TOOLS = [...AI_TOOLS, ...SAAS_TOOLS];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isSaasDark = pathname?.includes("saas-calculator") &&
    !pathname?.includes("/about") && !pathname?.includes("/contact") &&
    !pathname?.includes("/privacy") && !pathname?.includes("/terms") && !pathname?.includes("/disclaimer");

  return (
    <header className={`border-b ${isSaasDark ? "border-slate-700 bg-slate-900" : "border-border bg-card"} sticky top-0 z-50`}>
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
          <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${isSaasDark ? "bg-emerald-500" : "bg-primary"}`}>
            <Cpu size={18} className="text-primary-foreground" />
          </div>
          <div>
            <div className={`text-base font-bold leading-tight ${isSaasDark ? "text-white" : "text-foreground"}`}>Utilitymania</div>
            <p className={`text-[11px] hidden sm:block ${isSaasDark ? "text-slate-400" : "text-muted-foreground"}`}>AI & SaaS Operations Hub</p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          <Link href="/" className={`px-3 py-2 rounded-md transition-colors ${pathname === "/" ? (isSaasDark ? "text-white" : "text-primary") : (isSaasDark ? "text-slate-300 hover:text-white" : "text-muted-foreground hover:text-foreground")}`}>
            Home
          </Link>

          <Link href="/blog" className={`px-3 py-2 rounded-md transition-colors ${pathname?.startsWith("/blog") ? (isSaasDark ? "text-white" : "text-primary") : (isSaasDark ? "text-slate-300 hover:text-white" : "text-muted-foreground hover:text-foreground")}`}>
            Guides
          </Link>

          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className={`gap-1 font-medium text-sm ${isSaasDark ? "text-slate-300 hover:text-white hover:bg-slate-800" : ""}`}>
                AI Tools <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60">
              {AI_TOOLS.map((tool) => (
                <DropdownMenuItem key={tool.path} asChild>
                  <Link href={tool.path} className="flex items-center gap-3 py-2 cursor-pointer font-medium">
                    <tool.icon size={15} className="text-indigo-500" />
                    {tool.name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className={`gap-1 font-medium text-sm ${isSaasDark ? "text-slate-300 hover:text-white hover:bg-slate-800" : ""}`}>
                SaaS Tools <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60">
              {SAAS_TOOLS.map((tool) => (
                <DropdownMenuItem key={tool.path} asChild>
                  <Link href={tool.path} className="flex items-center gap-3 py-2 cursor-pointer font-medium">
                    <tool.icon size={15} className="text-emerald-500" />
                    {tool.name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* Mobile nav */}
        <div className="flex md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={isSaasDark ? "text-white hover:bg-slate-800" : "text-foreground"}>
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px]">
              <nav className="flex flex-col gap-3 mt-8">
                <Link href="/" onClick={() => setOpen(false)} className="text-base font-semibold text-foreground mb-2">Home</Link>
                <Link href="/blog" onClick={() => setOpen(false)} className="text-base font-semibold text-foreground mb-2">Guides</Link>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">AI Tools</p>
                {AI_TOOLS.map((tool) => (
                  <Link key={tool.path} href={tool.path} onClick={() => setOpen(false)} className="flex items-center gap-3 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    <tool.icon size={15} className="text-indigo-500" />{tool.name}
                  </Link>
                ))}
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mt-3">SaaS Tools</p>
                {SAAS_TOOLS.map((tool) => (
                  <Link key={tool.path} href={tool.path} onClick={() => setOpen(false)} className="flex items-center gap-3 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    <tool.icon size={15} className="text-emerald-500" />{tool.name}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
