import { useSyncExternalStore } from "react";

// The visitor's cookie choice: "accepted", "declined" or null (not chosen yet)
const KEY = "cookie_consent";
const listeners = new Set();
let memory = null; // used when the browser blocks localStorage

function read() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return memory;
  }
}

export function setConsent(value) {
  memory = value;
  try {
    if (value) localStorage.setItem(KEY, value);
    else localStorage.removeItem(KEY);
  } catch {}
  listeners.forEach((notify) => notify());
}

function subscribe(notify) {
  listeners.add(notify);
  window.addEventListener("storage", notify); // a choice made in another tab
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

// "unknown" while the page is still server-rendered, so nothing shows or loads too early
export function useConsent() {
  return useSyncExternalStore(subscribe, read, () => "unknown");
}
