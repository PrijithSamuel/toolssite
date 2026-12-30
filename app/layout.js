import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import BackToTop from "./components/BackToTop";
import CookieBanner from "./components/CookieBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.quiktoolkit.com"),
  alternates: {
    canonical: "./",
  },
  verification: {
    google: "JN0BZX3kmEEjMBhPNDdMjhDRGYsE_VZCxfnlepr3sRs",
  },
  title: {
    default: "QuikToolkit — Free Online Tools, No Signup Required",
    template: "%s | QuikToolkit",
  },
  description: "Free online tools — PDF converter, calculators, image tools, unit converter and more. No signup, no limits, works in your browser.",
  keywords: ["free online tools", "PDF converter", "image compressor", "unit converter", "calculator", "no signup"],
  authors: [{ name: "QuikToolkit" }],
  creator: "QuikToolkit",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.quiktoolkit.com",
    siteName: "QuikToolkit",
    title: "QuikToolkit — Free Online Tools, No Signup Required",
    description: "Free online tools — PDF converter, calculators, image tools and more. No signup, no limits.",
  },
  twitter: {
    card: "summary_large_image",
    title: "QuikToolkit — Free Online Tools",
    description: "Free online tools — PDF converter, calculators, image tools and more.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  manifest: "/manifest.webmanifest",
  themeColor: "#4F46E5",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="msvalidate.01" content="925D078522E61D890CDB98983366CC21" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Analytics />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1175862395898705"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        {children}
        <BackToTop />
        <CookieBanner />
      </body>
    </html>
  );
}
