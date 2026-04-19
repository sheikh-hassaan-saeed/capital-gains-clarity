import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "NJ Capital Gains Tax Calculator 2026 | Utilitymania.",
  description: "Accurately calculate your New Jersey capital gains tax for 2026. A free professional tool by Utilitymania for real estate and asset planning.",
  authors: [{ name: "Sheikh Hassaan" }],
  alternates: {
    canonical: "https://www.utilitymania.com/",
  },
  openGraph: {
    title: "Capital Gains Tax Calculator 2026 | Federal & NJ",
    description: "Estimate your capital gains tax for 2024-2026 with federal and NJ state calculations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <body 
        className={`${inter.variable} bg-background text-foreground font-sans antialiased`}
        suppressHydrationWarning
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
