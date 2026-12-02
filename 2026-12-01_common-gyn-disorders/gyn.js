/* Common Gynecological Disorders — small helpers on top of deck.js
   - click a blurred clinical photo to show it
   - shrink the body text of any slide whose content would overflow (--fs)        */
(function () {
  document.querySelectorAll('.sens').forEach(el => el.addEventListener('click', e => { e.stopPropagation(); el.classList.toggle('off'); }));

  function fitSlide(s) {
    const body = s.querySelector('.body'); if (!body) return;
    const shown = s.classList.contains('active');
    if (!shown) { s.style.display = 'block'; s.style.visibility = 'hidden'; }
    let fs = 1.3; body.style.setProperty('--fs', fs);
    const over = () => [body, ...body.querySelectorAll('.col')].some(el => el.scrollHeight > el.clientHeight + 2);
    while (over() && fs > 0.7) { fs -= 0.04; body.style.setProperty('--fs', fs.toFixed(2)); }
    if (!shown) { s.style.display = ''; s.style.visibility = ''; }
  }
  function fitAll() { document.querySelectorAll('#stage .slide').forEach(fitSlide); }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(fitAll);
  window.addEventListener('load', fitAll);
  window.gynFit = fitAll;
})();

/* cartoon badge: click to enlarge / click again to close (does not change slide) */
document.addEventListener('click', e => {
  const t = e.target.closest('.toon'); if (!t) return;
  e.stopPropagation(); t.classList.toggle('big');
}, true);
