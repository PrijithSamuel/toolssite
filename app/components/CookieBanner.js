"use client";
import { setConsent, useConsent } from "../lib/consent";

const buttonStyle = {
  background: "#4F46E5", border: "none",
  color: "white", borderRadius: "8px",
  padding: "8px 18px", fontSize: "13px", cursor: "pointer", fontWeight: "500"
};

// Google ad cookies stored under this site's own domain
const AD_COOKIES = ["__gads", "__gpi", "__eoi", "__gpi_optout"];

function clearAdCookies() {
  const domain = location.hostname.replace(/^www\./, "");
  for (const name of AD_COOKIES) {
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
  }
}

function decline() {
  setConsent("declined");
  clearAdCookies();
  // Scripts already running after an earlier Accept only stop on a reload
  if (document.querySelector('script[src*="adsbygoogle"]')) location.reload();
}

export default function CookieBanner() {
  if (useConsent() !== null) return null;

  return (
    <div role="dialog" aria-label="Cookie consent" style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 9999,
      background: "#1E1B4B", padding: "16px 24px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      gap: "16px", flexWrap: "wrap",
      boxShadow: "0 -2px 12px rgba(0,0,0,0.15)"
    }}>
      <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.85)", margin: 0, maxWidth: "680px", lineHeight: "1.6" }}>
        We would like to use cookies for advertising (Google AdSense) and to load anonymous analytics (Vercel Analytics). Neither loads unless you click Accept, and every tool works either way.{" "}
        <a href="/privacy-policy" style={{ color: "#A5B4FC", textDecoration: "underline" }}>Privacy Policy</a>
      </p>
      <div style={{ display: "flex", gap: "10px", flexShrink: 0 }}>
        <button onClick={decline} style={buttonStyle}>
          Decline
        </button>
        <button onClick={() => setConsent("accepted")} style={buttonStyle}>
          Accept
        </button>
      </div>
    </div>
  );
}
