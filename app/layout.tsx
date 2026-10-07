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

export const metadata: Metadata = {
  metadataBase: new URL("https://www.utilitymania.com"),
  title: {
    default: "Utilitymania — AI & SaaS Operations Hub",
    template: "%s | Utilitymania",
  },
  description: "Precision calculators for AI builders and SaaS operators. Estimate token costs, model context usage, burn rate, runway, and unit economics.",
  authors: [{ name: "Sheikh Hassaan", url: "https://www.sheikhhassaan.com" }],
  openGraph: {
    title: "Utilitymania — AI & SaaS Operations Hub",
    description: "Precision calculators for AI builders and SaaS operators.",
    type: "website",
    siteName: "Utilitymania",
    url: "https://www.utilitymania.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Utilitymania — AI & SaaS Operations Hub",
    description: "Precision calculators for AI builders and SaaS operators.",
  },
  // Google requests /favicon.ico by default, so ship a real one alongside the
  // PNG. Sizes are multiples of 48px, which Google's favicon guidelines require.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
  },
  other: {
    monetag: "db4e8b2e7671286e53359a4ea66fa293",
    "google-adsense-account": "ca-pub-2722346158425205",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        className={`${poppins.variable} bg-background text-foreground font-sans antialiased`}
        suppressHydrationWarning
      >
        <Providers>
          <ThemeWrapper>
            {children}
          </ThemeWrapper>
        </Providers>
      </body>
    </html>
  );
}
