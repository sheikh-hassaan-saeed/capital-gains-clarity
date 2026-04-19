import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free AMA Citation Generator (11th Edition) | Utilitymania",
  description: "Generate perfectly formatted AMA 11th edition citations for journals, websites, books, and AI. A high-performance tool for researchers and students.",
  icons: {
    icon: "/ama-citation-favicon.png",
  },
};

export default function AMAGeneratorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="theme-research">
      {children}
    </div>
  );
}
