const redirectHome = () => window.location.replace('/');
const REDIRECT_DELAY_MS = 60_000;

let redirectTimer = window.setTimeout(redirectHome, REDIRECT_DELAY_MS);

// A page restored from browser history starts its own one-minute visit.
window.addEventListener('pageshow', (event) => {
  if (!event.persisted) return;
  window.clearTimeout(redirectTimer);
  redirectTimer = window.setTimeout(redirectHome, REDIRECT_DELAY_MS);
});
