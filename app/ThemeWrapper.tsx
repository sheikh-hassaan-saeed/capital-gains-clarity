"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect } from "react";

export default function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  const isFractionContext = pathname?.includes("fraction-to-percentage-calculator") || 
                           pathname?.includes("fraction-math") || 
                           pathname?.includes("percentages-in-daily-life") || 
                           pathname?.includes("mixed-fractions") || 
                           pathname?.includes("conversion-cheat-sheet");

  // Apply theme class to body to ensure Portals (Dropdowns, Sheets) inherit colors
  useEffect(() => {
    if (isFractionContext) {
      document.body.classList.add("theme-math");
    } else {
      document.body.classList.remove("theme-math");
    }
  }, [isFractionContext]);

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
