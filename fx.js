/* Interactive layer v2: scroll reveals + a trailing cursor ring.
   Everything degrades quietly — if this file fails, the site works as before. */
(function () {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Rise-in on scroll */
  const targets = document.querySelectorAll('.section, .tile, .models');
  if (!reduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    targets.forEach(t => { t.classList.add('fx-reveal'); io.observe(t); });
  }

  /* Cursor ring: trails the pointer with a little lag, grows over
     links, buttons, tiles and the LiDAR canvas. */
  if (!reduced && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    ring.setAttribute('aria-hidden', 'true');
    document.body.appendChild(ring);
    let mx = -100, my = -100, x = -100, y = -100, shown = false;
    addEventListener('pointermove', e => {
      mx = e.clientX; my = e.clientY;
      if (!shown) { x = mx; y = my; shown = true; ring.classList.add('on'); }
      const hot = e.target.closest('a, button, .tile, canvas, input, [role="button"]');
      ring.classList.toggle('big', !!hot);
    }, { passive: true });
    document.addEventListener('mouseleave', () => { ring.classList.remove('on'); shown = false; });
    (function loop() {
      x += (mx - x) * 0.16; y += (my - y) * 0.16;
      ring.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      requestAnimationFrame(loop);
    })();
  }
})();
