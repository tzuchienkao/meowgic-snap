/**
 * Registers the PWA service worker (public/sw.js) in production builds. In dev it would cache
 * Vite's files and get in the way of HMR, so it is skipped there.
 */
export default defineNuxtPlugin(() => {
  if (import.meta.dev || !('serviceWorker' in navigator)) return;

  navigator.serviceWorker.register('/sw.js').catch((err) => {
    console.error('Service worker registration failed:', err);
  });
});
