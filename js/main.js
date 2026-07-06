/* ============================================================
   MNTN – Landing Page  |  scale-to-fit, parallax, slider nav
   ============================================================ */

(function () {
  const DESIGN_WIDTH = 1920;

  const page = document.getElementById('page');
  const layerHg = document.getElementById('layerHg');
  const layerMg = document.getElementById('layerMg');
  const heroContent = document.querySelector('.hero-content');
  const sliderThumb = document.getElementById('sliderThumb');
  const sliderLinks = Array.from(document.querySelectorAll('.slider__nav a'));

  let scale = 1;

  /* ---- Scale the fixed 1920px canvas to any viewport width.
     CSS `zoom` re-renders text crisply at the effective size
     (unlike transform:scale, which blurs rasterized glyphs). ---- */
  function rescale() {
    scale = Math.min(1, window.innerWidth / DESIGN_WIDTH);
    page.style.zoom = scale;
    onScroll();
  }

  /* ---- Scroll effects: parallax + slider progress ---- */
  function onScroll() {
    const sy = window.scrollY / scale; // scroll in design-space pixels

    // Subtle hero parallax (transform only, layout untouched)
    if (sy < 1600) {
      layerHg.style.transform = 'translateY(' + sy * 0.28 + 'px)';
      layerMg.style.transform = 'translateY(' + sy * 0.14 + 'px)';
      heroContent.style.transform = 'translateY(' + sy * 0.35 + 'px)';
      heroContent.style.opacity = Math.max(0, 1 - sy / 700);
    }

    // Slider thumb + active link
    const anchors = [0, 1440, 2360, 3280]; // Start, 01, 02, 03 (design-space)
    let idx = 0;
    for (let i = anchors.length - 1; i >= 0; i--) {
      if (sy >= anchors[i] - 400) { idx = i; break; }
    }
    sliderLinks.forEach(function (a, i) {
      a.classList.toggle('is-active', i === idx);
    });
    sliderThumb.style.top = (idx * 60) + 'px';
  }

  /* ---- Smooth anchor scrolling (transform-aware) ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const hash = link.getAttribute('href');
      if (hash === '#') { e.preventDefault(); return; }
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 120 * scale;
      window.scrollTo({ top: hash === '#start' ? 0 : Math.max(0, top), behavior: 'smooth' });
    });
  });

  window.addEventListener('resize', rescale);
  window.addEventListener('scroll', onScroll, { passive: true });
  rescale();
})();
