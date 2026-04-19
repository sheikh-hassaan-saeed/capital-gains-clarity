"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Logic to detect if we are in the math tool context
  const isFractionContext = pathname?.includes("fraction-to-percentage-calculator") || 
                           pathname?.includes("fraction-math") || 
                           pathname?.includes("percentages-in-daily-life") || 
                           pathname?.includes("mixed-fractions") || 
                           pathname?.includes("conversion-cheat-sheet");

  return (
    <div className={`flex min-h-screen flex-col ${isFractionContext ? "theme-math" : ""}`}>
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
