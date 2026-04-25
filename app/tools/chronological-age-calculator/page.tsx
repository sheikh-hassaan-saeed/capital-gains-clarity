import { AgeCalculator } from "@/components/age-calculator/AgeCalculator";
import { AgeCalculatorSEO } from "@/components/age-calculator/AgeCalculatorSEO";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chronological Age Calculator – Exact Age in Years, Months, Days",
  description: "Free Zen-style chronological age calculator. Get your exact age in years, months, days, hours & seconds, plus next-birthday countdown.",
  keywords: "age calculator, chronological age, exact age, pediatric age calculator, SLP age calculator",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/chronological-age-calculator",
  },
};

export default function AgeCalculatorPage() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-10 md:py-16">
        <header className="text-center mb-10 md:mb-14 max-w-3xl mx-auto animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted/60 backdrop-blur-sm text-[10px] md:text-xs uppercase tracking-wider text-muted-foreground mb-5 border border-border/50 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Aura Edition · 2026
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-medium text-foreground font-sans flex flex-col items-center gap-1 md:gap-2">
            <span className="leading-tight">Chronological Age</span>
            <span className="text-primary-glow leading-tight">Calculator.</span>
          </h1>
          <p className="mt-5 text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
            A real-time, precision age calculator.
          </p>
        </header>

        <AgeCalculator />
        <AgeCalculatorSEO />
      </div>
    </main>
  );
}
