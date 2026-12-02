/* ==========================================================
   Touch navigation for phones / tablets (load after deck.js)
   · Tap right ⅔ of the screen → next, left ⅓ → previous
   · Swipe left / right → next / previous
   · Floating ‹ › buttons + page counter on touch screens
   Taps on interactive things (buttons, quiz options, photos to
   reveal, 3D models, drawing canvas…) are left alone.
   ========================================================== */
(function(){
  if(!window.deck) return;
  const slides = [...document.querySelectorAll('#stage .slide')];
  const inOverview = () => document.body.classList.contains('overview');
  const curIndex = () => Math.max(0, slides.findIndex(s => s.classList.contains('active')));

  const INTERACTIVE = 'a,button,input,select,textarea,label,summary,iframe,canvas,video,audio,[role=button],[onclick],[contenteditable],.opt,.sens,.mask,.blur,.hot,.swatch,.scene,.drawwrap,.btn,#tnav,#notes';
  const NO_SWIPE = 'canvas,.scene,.drawwrap,input[type=range],iframe';
  const POINTERY = /^(pointer|grab|grabbing|crosshair|move|text|col-resize|row-resize|ew-resize|ns-resize)$/;
  function isInteractive(el){
    if(!(el instanceof Element)) return false;
    if(el.closest(INTERACTIVE)) return true;
    for(let n = el; n && n !== document.body; n = n.parentElement){
      if(n.classList && n.classList.contains('slide')) break;
      if(POINTERY.test(getComputedStyle(n).cursor)) return true;
    }
    return false;
  }

  /* while pinch-zoomed, let the browser pan; otherwise we own horizontal gestures */
  const vp = document.getElementById('viewport');
  if(window.visualViewport) visualViewport.addEventListener('resize', () => vp && vp.classList.toggle('zoomed', visualViewport.scale > 1.05));

  /* ---- tap & swipe ---- */
  let st = null;
  addEventListener('pointerdown', e => {
    if(e.pointerType === 'mouse' || !e.isPrimary || inOverview()) { st = null; return; }
    st = { x: e.clientX, y: e.clientY, t: Date.now(), el: e.target };
  }, { passive: true });
  addEventListener('pointercancel', () => { st = null; });
  addEventListener('pointerup', e => {
    if(!st || e.pointerType === 'mouse' || !e.isPrimary) return;
    const s = st; st = null;
    if(inOverview() || (window.visualViewport && visualViewport.scale > 1.05)) return; // pinch-zoomed in: let the user pan
    const dx = e.clientX - s.x, dy = e.clientY - s.y, dt = Date.now() - s.t;
    if(Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4 && dt < 900 && !(s.el instanceof Element && s.el.closest(NO_SWIPE))){
      dx < 0 ? deck.next() : deck.prev(); flash(); return;
    }
    if(Math.abs(dx) < 12 && Math.abs(dy) < 12 && dt < 500 && !isInteractive(s.el)){
      e.clientX < innerWidth / 3 ? deck.prev() : deck.next(); flash();
    }
  });

  /* ---- floating controls (touch screens only) ---- */
  const css = document.createElement('style');
  css.textContent = `
html,body{overscroll-behavior:none}
#viewport{touch-action:pinch-zoom}
#viewport.zoomed{touch-action:auto}
#tnav{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:40;display:none;align-items:center;gap:6px;
  background:rgba(20,16,32,.62);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.14);
  border-radius:999px;padding:4px;color:#eee;font:600 13px/1 "Noto Sans TC",system-ui,sans-serif;opacity:.55;transition:opacity .3s}
#tnav.lit{opacity:1}
#tnav button{all:unset;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font-size:22px;color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent}
#tnav button:active{background:rgba(255,255,255,.16)}
#tnav .pg{min-width:54px;text-align:center;font-variant-numeric:tabular-nums;color:#ddd}
#tnav .home{font-size:16px}
#rotate-hint{position:fixed;left:50%;bottom:calc(76px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:41;background:rgba(20,16,32,.85);
  color:#fff;font:500 14px/1.4 "Noto Sans TC",system-ui,sans-serif;padding:10px 16px;border-radius:12px;white-space:nowrap;transition:opacity .5s;pointer-events:none}
@media (pointer:coarse){#tnav{display:flex}#help{display:none!important}}
body.overview #tnav{display:none}`;
  document.head.appendChild(css);

  const nav = document.createElement('div'); nav.id = 'tnav';
  nav.innerHTML = `<button class="home" aria-label="回投影片列表" title="回投影片列表">⌂</button><button aria-label="上一頁">‹</button><span class="pg"></span><button aria-label="下一頁">›</button>`;
  document.body.appendChild(nav);
  const [bHome, bPrev, pg, bNext] = nav.children;
  bPrev.addEventListener('click', e => { e.stopPropagation(); deck.prev(); flash(); });
  bNext.addEventListener('click', e => { e.stopPropagation(); deck.next(); flash(); });
  bHome.addEventListener('click', e => { e.stopPropagation(); location.href = '../'; });

  let ft = null;
  function flash(){ update(); nav.classList.add('lit'); clearTimeout(ft); ft = setTimeout(() => nav.classList.remove('lit'), 1500); }
  function update(){ pg.textContent = `${curIndex() + 1} / ${slides.length}`; }
  new MutationObserver(update).observe(document.getElementById('stage'), { subtree: true, attributes: true, attributeFilter: ['class'] });
  update();

  /* ---- one-time hint: rotate the phone ---- */
  if(matchMedia('(pointer:coarse)').matches && innerHeight > innerWidth){
    const h = document.createElement('div'); h.id = 'rotate-hint';
    h.textContent = '📱 手機橫放看得更清楚 · 點右側下一頁、左側上一頁';
    document.body.appendChild(h);
    setTimeout(() => { h.style.opacity = '0'; setTimeout(() => h.remove(), 600); }, 4000);
  }
})();
