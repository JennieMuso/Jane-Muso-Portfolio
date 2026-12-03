document.addEventListener('DOMContentLoaded', () => {
  const video = document.querySelector('[data-case-hero-video]');
  const toggle = document.querySelector('[data-video-toggle]');
  if (!video || !toggle) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const updateToggle = () => {
    toggle.textContent = video.paused ? 'Play video' : 'Pause video';
    toggle.setAttribute('aria-label', video.paused ? 'Play project video' : 'Pause project video');
  };
  toggle.hidden = false;
  video.addEventListener('play', updateToggle);
  video.addEventListener('pause', updateToggle);
  toggle.addEventListener('click', () => {
    if (video.paused) video.play().catch(updateToggle);
    else video.pause();
  });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) video.pause();
  });
  if (!reducedMotion.matches) video.play().catch(updateToggle);
  updateToggle();
});

window.addEventListener('load', () => {
  if (!window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const fullMotion = matchMedia('(min-width: 801px) and (pointer: fine)').matches && !navigator.connection?.saveData;
  gsap.registerPlugin(ScrollTrigger);
  gsap.utils.toArray('[data-reveal]').forEach((item) => {
    gsap.from(item, {
      y: fullMotion ? 55 : 12, opacity: 0, duration: fullMotion ? .9 : .45, ease: 'power3.out',
      scrollTrigger: { trigger: item, start: 'top 88%', once: true }
    });
  });
  if (fullMotion && document.querySelector('.case-jin-restaurant')) {
    gsap.utils.toArray('.floating-food').forEach((item, index) => {
      gsap.to(item, { y: index ? -36 : 38, rotation: index ? 28 : -30, ease: 'none', scrollTrigger: { trigger: '.case-device-scene', start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }
});
