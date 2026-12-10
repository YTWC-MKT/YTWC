// Pushes a named event onto the GTM dataLayer. GTM/GA4 pick these up as triggers,
// so contact-form submits, WhatsApp clicks and phone taps can be marked as GA4
// key events without touching site code again. Safe during prerender (no window).
export function track(event, params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
