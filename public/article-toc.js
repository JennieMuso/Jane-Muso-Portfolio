function initArticleToc() {
  const links = [...document.querySelectorAll('.article-toc a[href^="#"]')];
  const entries = links.map((link) => ({ link, section: document.getElementById(decodeURIComponent(link.hash.slice(1))) }))
    .filter((entry) => entry.section);
  if (!entries.length) return;

  let scheduled = false;
  function updateActiveSection() {
    scheduled = false;
    const readingLine = Math.min(220, window.innerHeight * .35);
    let active = null;
    for (const entry of entries) {
      if (entry.section.getBoundingClientRect().top <= readingLine) active = entry;
    }
    for (const entry of entries) {
      if (entry === active) entry.link.setAttribute('aria-current', 'location');
      else entry.link.removeAttribute('aria-current');
    }
  }

  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateActiveSection);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate);
  scheduleUpdate();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initArticleToc, { once: true });
else initArticleToc();
