import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chronological Age Calculator – UtilityMania",
  description: "Calculate your exact age down to the second. Includes pediatric gestational correction and next-birthday countdown.",
  icons: {
    icon: "/age-favicon.png",
  },
  openGraph: {
    title: "Chronological Age Calculator – UtilityMania",
    description: "Calculate your exact age down to the second. Includes pediatric gestational correction and next-birthday countdown.",
    type: "website",
    url: "https://www.utilitymania.com/tools/chronological-age-calculator/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chronological Age Calculator – Exact Age",
  },
};

export default function AgeCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="theme-age contents">
      {children}
    </div>
  );
}
