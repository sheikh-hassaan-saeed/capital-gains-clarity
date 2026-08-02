import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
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
  icons: {
    icon: "/favicon.png",
  },
  other: {
    monetag: "db4e8b2e7671286e53359a4ea66fa293",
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
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2722346158425205"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <Providers>
          <ThemeWrapper>
            {children}
          </ThemeWrapper>
        </Providers>
        <Script id="monetag-al5sm" strategy="afterInteractive">
          {`(function(s){s.dataset.zone='11484405',s.src='https://al5sm.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}
        </Script>
        <Script
          src="https://5gvci.com/act/files/tag.min.js?z=11484411"
          data-cfasync="false"
          strategy="afterInteractive"
        />
        <Script id="monetag-n6wxm" strategy="afterInteractive">
          {`(function(s){s.dataset.zone='11484415',s.src='https://n6wxm.com/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}
        </Script>
        <Script id="monetag-nap5k" strategy="afterInteractive">
          {`(function(s){s.dataset.zone='11484423',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}
        </Script>
      </body>
    </html>
  );
}
