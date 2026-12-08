const redirectHome = () => window.location.replace('/');

let redirectTimer = window.setTimeout(redirectHome, 120_000);

// A page restored from browser history starts its own two-minute visit.
window.addEventListener('pageshow', (event) => {
  if (!event.persisted) return;
  window.clearTimeout(redirectTimer);
  redirectTimer = window.setTimeout(redirectHome, 120_000);
});
