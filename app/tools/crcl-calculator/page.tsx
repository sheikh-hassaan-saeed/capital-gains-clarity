import { Metadata } from "next";
import { CrClCalculator } from "@/components/crcl-calculator/CrClCalculator";
import { CrClSEOContent } from "@/components/crcl-calculator/CrClSEOContent";

export const metadata: Metadata = {
  title: "Professional CrCl Calculator – Cockcroft-Gault Equation & Clinical Guides",
  description: "Professional creatinine clearance calculator using the Cockcroft-Gault equation. Supports 24-hour urine context and pediatric reference for clinical accuracy.",
  keywords: "CrCl calculator, creatinine clearance, cockcroft gault equation, renal function, kidney function calculator, 24 hour urine creatinine clearance calculator",
  alternates: {
    canonical: "https://www.utilitymania.com/tools/crcl-calculator",
  },
  icons: {
    icon: "/crcl-favicon.png",
  },
};

export default function CrClCalculatorPage() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] py-12 px-4 md:py-20">
      <div className="container mx-auto max-w-4xl">
        <header className="text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-1000">
          <h1 
            className="text-4xl md:text-5xl font-medium text-[#1a1a1a] tracking-tight mb-4"
            style={{ lineHeight: '1.5' }}
          >
            Creatinine Clearance <span className="text-[#0056b3]">Calculator</span>
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium" style={{ lineHeight: '1.6' }}>
            Professional estimation of renal function for clinical drug dosing and assessment.
          </p>
        </header>

        <CrClCalculator />
        <CrClSEOContent />
      </div>
    </main>
  );
}
