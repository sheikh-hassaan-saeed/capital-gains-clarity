"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect } from "react";

export default function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  const isFractionContext = pathname?.includes("fraction-to-percentage-calculator");
  const isJapaneseContext = pathname?.includes("japanese-name-generator");
  const isCrClContext = pathname?.includes("crcl-calculator");
  const isAmaContext = pathname?.includes("ama-citation-generator");

  // Apply theme class to body to ensure Portals (Dropdowns, Sheets) inherit colors
  useEffect(() => {
    // Reset all context classes first
    document.body.classList.remove("theme-math", "theme-jp", "theme-clinical", "theme-research");

    if (isFractionContext) {
      document.body.classList.add("theme-math");
    } else if (isJapaneseContext) {
      document.body.classList.add("theme-jp");
    } else if (isCrClContext) {
      document.body.classList.add("theme-clinical");
    } else if (isAmaContext) {
      document.body.classList.add("theme-research");
    }
  }, [isFractionContext, isJapaneseContext, isCrClContext, isAmaContext]);

  return (
    <div className={`flex min-h-screen flex-col ${isFractionContext ? "theme-math" : isJapaneseContext ? "theme-jp" : isCrClContext ? "theme-clinical" : isAmaContext ? "theme-research" : ""}`}>
      <Header />
      <main className="flex-1 text-left">
        {children}
      </main>
      <Footer />
    </div>
  );
}
