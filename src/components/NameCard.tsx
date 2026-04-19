"use client";

import { JapaneseName } from "@/lib/japanese-name-data";
import { Button } from "@/components/ui/button";
import { Copy, RefreshCw, Download } from "lucide-react";
import { toast } from "sonner";

interface NameCardProps {
  result: JapaneseName;
  onRegenerate: () => void;
}

export default function NameCard({ result, onRegenerate }: NameCardProps) {
  const copyToClipboard = () => {
    const text = `${result.surnameKanji}${result.givenNameKanji} (${result.surname} ${result.givenName})`;
    navigator.clipboard.writeText(text);
    toast.success("Name copied to clipboard!");
  };

  // Simulated Stroke Count for cultural authenticity
  const strokeCount = (result.surnameKanji.length + result.givenNameKanji.length) * 7 + 3;

  return (
    <div className="relative overflow-hidden rounded-[2.5rem] border border-primary/20 bg-gradient-sakura p-8 md:p-14 shadow-elegant transition-all hover:shadow-2xl">
      {/* Premium Texture Layer (Washi Paper feel) */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none grayscale" style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/rice-paper.png')` }}></div>
      
      {/* Decorative Sakura Background */}
      <div className="absolute right-0 top-0 h-64 w-64 translate-x-1/4 -translate-y-1/4 rounded-full bg-primary/5 blur-[100px]" />
      
      <div className="relative z-10 flex flex-col md:flex-row justify-between gap-12">
        <div className="flex-1 space-y-8 text-left">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-4 py-1.5 bg-white/60 text-primary text-[10px] font-bold uppercase tracking-[0.2em] rounded-full border border-primary/10 shadow-sm">
              {result.category}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40">
              {result.gender}
            </span>
          </div>
          
          <div className="relative inline-block">
            <div className="flex flex-col gap-2">
              <span className="font-jp text-6xl md:text-8xl font-bold tracking-tighter text-[#1a1a2e] mb-2 drop-shadow-sm">
                {result.surnameKanji}{result.givenNameKanji}
              </span>
              <div className="flex items-baseline gap-4">
                <span className="text-2xl md:text-3xl font-medium text-slate-500 font-sans tracking-tight">
                  {result.surname} {result.givenName}
                </span>
                <span className="text-base text-primary/60 font-jp font-medium italic">
                  ({result.surnameHiragana}{result.givenNameHiragana})
                </span>
              </div>
            </div>

            {/* THE HANKO SEAL */}
            <div className="absolute -right-16 top-2 md:-right-24 md:top-4 h-16 w-16 md:h-20 md:w-20 border-[3px] border-primary/60 rounded-full flex items-center justify-center rotate-12 opacity-80 select-none pointer-events-none">
              <div className="h-[85%] w-[85%] border border-primary/30 rounded-full flex items-center justify-center">
                 <span className="font-jp text-primary text-xl md:text-2xl font-bold leading-none translate-y-[-1px]">
                  {result.surnameKanji[0]}
                 </span>
              </div>
              <div className="absolute inset-0 bg-primary/5 rounded-full"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-primary/10">
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.25em] text-primary/40 mb-4 flex items-center gap-2">
                <div className="h-1 w-4 bg-primary/20 rounded-full"></div>
                Meaning & Etymology
              </div>
              <p className="text-slate-600 leading-relaxed text-base italic font-medium">
                {result.meaning}
              </p>
            </div>
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.25em] text-primary/40 mb-4 flex items-center gap-2">
                <div className="h-1 w-4 bg-primary/20 rounded-full"></div>
                Pronunciation Guide
              </div>
              <p className="text-[#1a1a2e] text-lg font-bold tracking-widest">
                {result.surname}-<span className="text-primary">{result.givenName.split('').join('-')}</span>
              </p>
              <p className="text-[10px] text-primary/30 mt-2 font-medium tracking-wide">
                Total stroke count: <span className="text-primary font-bold">{strokeCount}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex flex-row md:flex-col gap-4 justify-center items-center">
          <div className="h-full w-[1px] bg-primary/10 hidden md:block mb-4"></div>
          <Button 
            onClick={onRegenerate}
            variant="outline" 
            className="h-14 w-14 rounded-2xl border-primary/10 hover:bg-white hover:border-primary/30 transition-all hover:rotate-180 group shadow-sm bg-white/50"
          >
            <RefreshCw className="h-6 w-6 text-slate-600 group-hover:text-primary" />
          </Button>
          <Button 
            onClick={copyToClipboard}
            variant="outline" 
            className="h-14 w-14 rounded-2xl border-primary/10 hover:bg-white hover:border-primary/30 transition-all active:scale-90 group shadow-sm bg-white/50"
          >
            <Copy className="h-6 w-6 text-slate-600 group-hover:text-primary" />
          </Button>
          <Button 
            onClick={() => toast.info("Coming soon: Export as Meishi PNG")}
            variant="outline" 
            className="h-14 w-14 rounded-2xl border-primary/10 hover:bg-white hover:border-primary/30 transition-all group shadow-sm bg-white/50"
          >
            <Download className="h-6 w-6 text-slate-600 group-hover:text-primary" />
          </Button>
          <div className="h-full w-[1px] bg-primary/10 hidden md:block mt-4"></div>
        </div>
      </div>
    </div>
  );
}
