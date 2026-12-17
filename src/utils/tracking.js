// Safe Meta Pixel (fbq) event tracker for live campaign deployment.
// In demo mode (when Meta Pixel script is not injected), it safely no-ops.
export function trackMetaEvent(eventName, params = {}) {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', eventName, params);
  }
}
