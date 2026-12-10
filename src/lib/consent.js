// Minimal cookie-consent gate: Google Tag Manager (and anything it fires,
// e.g. Analytics) is only loaded after the visitor explicitly accepts —
// not just hidden behind a banner that loads trackers regardless.
export const CONSENT_KEY = "ytwc_cookie_consent"; // "accepted" | "rejected"
const GTM_ID = "GTM-KCKM2NT3";

export function getConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

export function setConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // ignore (private browsing / storage disabled)
  }
}

export function loadGTM() {
  if (window.__gtmLoaded) return;
  window.__gtmLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}
