"use client";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { useConsent } from "../lib/consent";

// Ads and analytics load only after the visitor clicks Accept
export default function ConsentScripts() {
  if (useConsent() !== "accepted") return null;

  return (
    <>
      <Analytics />
      <Script
        id="adsense"
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1175862395898705"
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
    </>
  );
}
