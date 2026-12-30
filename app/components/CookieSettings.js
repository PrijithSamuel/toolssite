"use client";
import { setConsent } from "../lib/consent";

// Clears the saved choice, which brings the cookie banner back
export default function CookieSettings({ style, className }) {
  return (
    <button type="button" onClick={() => setConsent(null)} className={className} style={{ background: "none", border: "none", padding: 0, cursor: "pointer", font: "inherit", ...style }}>
      Cookie settings
    </button>
  );
}
