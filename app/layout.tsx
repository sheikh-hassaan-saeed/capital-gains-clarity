import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import ThemeWrapper from "./ThemeWrapper";

const poppins = Poppins({ 
  subsets: ["latin"], 
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins" 
});

import JsonLd, { constructOrganizationSchema, constructPersonSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "NJ Capital Gains Tax Calculator 2026 | Utilitymania.",
  description: "Accurately calculate your New Jersey capital gains tax for 2026. A free professional tool by Utilitymania for real estate and asset planning.",
  authors: [{ name: "Sheikh Hassaan", url: "https://www.sheikhhassaan.com" }],
  metadataBase: new URL("https://www.utilitymania.com"),
  openGraph: {
    title: "Capital Gains Tax Calculator 2026 | Federal & NJ",
    description: "Estimate your capital gains tax for 2024-2026 with federal and NJ state calculations.",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body 
        className={`${poppins.variable} bg-background text-foreground font-sans antialiased`}
        suppressHydrationWarning
      >
        <JsonLd data={constructOrganizationSchema()} />
        <JsonLd data={constructPersonSchema()} />
        <Providers>
          <ThemeWrapper>
            {children}
          </ThemeWrapper>
        </Providers>
      </body>
    </html>
  );
}

