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
  const isAmazonContext = pathname?.includes("amazon-review-checker");
  const isAiContext = pathname?.includes("ai-token-calculator");
  const isLegalPath = pathname?.includes("/privacy-policy") || pathname?.includes("/terms-of-service") || pathname?.includes("/disclaimer") || pathname?.includes("/about") || pathname?.includes("/contact");
  const isSaasTheme = pathname?.includes("saas-calculator") && !pathname?.includes("/blog") && !isLegalPath;

  // Apply theme class to body to ensure Portals (Dropdowns, Sheets) inherit colors
  useEffect(() => {
    // Reset all context classes first
    document.body.classList.remove("theme-math", "theme-jp", "theme-clinical", "theme-research", "theme-sky", "theme-indigo", "theme-saas");

    if (isFractionContext) {
      document.body.classList.add("theme-math");
    } else if (isJapaneseContext) {
      document.body.classList.add("theme-jp");
    } else if (isCrClContext) {
      document.body.classList.add("theme-clinical");
    } else if (isAmaContext) {
      document.body.classList.add("theme-research");
    } else if (isAmazonContext) {
      document.body.classList.add("theme-sky");
    } else if (isAiContext) {
      document.body.classList.add("theme-indigo");
    } else if (isSaasTheme) {
      document.body.classList.add("theme-saas");
    }
  }, [isFractionContext, isJapaneseContext, isCrClContext, isAmaContext, isAmazonContext, isSaasTheme]);

  return (
    <div className={`flex min-h-screen flex-col ${isFractionContext ? "theme-math" : isJapaneseContext ? "theme-jp" : isCrClContext ? "theme-clinical" : isAmaContext ? "theme-research" : isAmazonContext ? "theme-sky" : isAiContext ? "theme-indigo" : isSaasTheme ? "theme-saas" : ""}`}>
      <Header />
      <main className="flex-1 text-left">
        {children}
      </main>
      <Footer />
    </div>
  );
}
