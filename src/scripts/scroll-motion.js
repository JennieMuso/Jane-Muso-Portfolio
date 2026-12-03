import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

// Wheel smoothing is a desktop enhancement. Touch and reduced-motion users keep
// the browser's native scrolling, including its normal keyboard behavior.
const desktopMotion = window.matchMedia('(min-width: 801px) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
let lenis;
let ticker;

function updateScrollMotion() {
  const enabled = desktopMotion.matches && !navigator.connection?.saveData;
  if (!enabled) {
    if (ticker) window.gsap?.ticker.remove(ticker);
    ticker = undefined;
    lenis?.destroy();
    lenis = undefined;
    window.ScrollTrigger?.refresh();
    return;
  }
  if (lenis) return;

  const useGsapTicker = Boolean(window.gsap && window.ScrollTrigger);
  lenis = new Lenis({
    autoRaf: !useGsapTicker,
    anchors: true,
    smoothWheel: true,
    syncTouch: false,
    lerp: 0.12,
  });

  if (useGsapTicker) {
    lenis.on('scroll', window.ScrollTrigger.update);
    ticker = (time) => lenis?.raf(time * 1000);
    window.gsap.ticker.add(ticker);
    window.gsap.ticker.lagSmoothing(0);
    window.ScrollTrigger.refresh();
  }
}

window.addEventListener('load', updateScrollMotion, { once: true });
desktopMotion.addEventListener('change', updateScrollMotion);
