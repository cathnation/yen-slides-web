/* ==========================================================
   Deck engine + interactive anatomy components
   Keys: → / Space next · ← back · O overview · N notes · T timer
         F fullscreen · B blackout · Home / End · 1 / 2 jump to lecture
   ========================================================== */
(function(){
const stage = document.getElementById('stage');
const slides = [...document.querySelectorAll('.slide')];
const progress = document.getElementById('progress');
const notesEl = document.getElementById('notes');
let cur = 0;

/* ---- scale stage to window ---- */
function fit(){
  if(document.body.classList.contains('overview')) return;
  const s = Math.min(innerWidth/1600, innerHeight/900);
  stage.style.transform = `scale(${s})`;
}
addEventListener('resize', fit); fit();

/* ---- footer + numbering ---- */
slides.forEach((s,i)=>{
  if(s.classList.contains('cover')) return;
  const lec = s.dataset.lecture === '2' ? '第二堂 · 女性生殖系統解剖學' : '第一堂 · 女性骨盆腔解剖學';
  const f = document.createElement('div'); f.className='footer';
  f.innerHTML = `<span class="lec">${lec}</span><span>${i+1} / ${slides.length}</span>`;
  s.appendChild(f);
});

function frags(s){ return [...s.querySelectorAll('.frag')]; }
/* load images on demand: current slide + the next two (keeps remote/tunnel loading fast) */
function loadImgs(k){ const sl = slides[k]; if(!sl) return;
  sl.querySelectorAll('img[data-src]').forEach(im=>{ im.src = im.dataset.src; im.removeAttribute('data-src'); }); }
function show(i, fromBack){
  i = Math.max(0, Math.min(slides.length-1, i));
  slides[cur].classList.remove('active');
  cur = i; const s = slides[cur];
  loadImgs(cur); loadImgs(cur+1); loadImgs(cur+2);
  s.classList.add('active');
  frags(s).forEach(f=>f.classList.toggle('on', !!fromBack));
  progress.style.width = ((cur+1)/slides.length*100)+'%';
  history.replaceState(null,'','#'+(cur+1));
  const n = s.querySelector('aside.notes');
  notesEl.innerHTML = `<h4>講者備註 · ${cur+1}</h4>` + (n ? n.innerHTML : '<p>（無）</p>');
  s.dispatchEvent(new CustomEvent('enter'));
}
function next(){
  const hidden = frags(slides[cur]).filter(f=>!f.classList.contains('on'));
  if(hidden.length){ hidden[0].classList.add('on'); return; }
  show(cur+1);
}
function prev(){
  const on = frags(slides[cur]).filter(f=>f.classList.contains('on'));
  if(on.length){ on[on.length-1].classList.remove('on'); return; }
  show(cur-1, true);
}
window.deck = {show, next, prev};

/* ---- timer ---- */
const timer = document.getElementById('timer'); let t0=null, tint=null;
function toggleTimer(){
  if(tint){clearInterval(tint);tint=null;timer.classList.remove('on');return;}
  t0 = Date.now(); timer.classList.add('on');
  tint = setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000);timer.textContent=`⏱ ${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')} / 50:00`;},500);
}

addEventListener('keydown', e=>{
  if(e.target.matches('input,textarea')) return;
  const k = e.key;
  if(document.body.classList.contains('overview')){
    if(k==='o'||k==='O'||k==='Escape'){document.body.classList.remove('overview');fit();slides[cur].scrollIntoView();}
    return;
  }
  if(['ArrowRight','PageDown',' ','Enter'].includes(k)){e.preventDefault();next();}
  else if(['ArrowLeft','PageUp','Backspace'].includes(k)){e.preventDefault();prev();}
  else if(k==='Home') show(0);
  else if(k==='End') show(slides.length-1);
  else if(k==='o'||k==='O'){slides.forEach((_,j)=>loadImgs(j)); document.body.classList.add('overview');stage.style.transform='';slides[cur].scrollIntoView({block:'center'});}
  else if(k==='n'||k==='N') notesEl.classList.toggle('on');
  else if(k==='t'||k==='T') toggleTimer();
  else if(k==='b'||k==='B'||k==='.'){const b=document.getElementById('blackout');b.style.display=b.style.display==='block'?'none':'block';}
  else if(k==='f'||k==='F'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();}
  else if(k==='1') show(slides.findIndex(s=>s.id==='L1'));
  else if(k==='2') show(slides.findIndex(s=>s.id==='L2'));
});
stage.addEventListener('click', e=>{
  if(document.body.classList.contains('overview')){
    const s=e.target.closest('.slide'); if(s){document.body.classList.remove('overview');fit();show(slides.indexOf(s));}
  }
});

/* ======================================================
   SVG: sagittal female pelvis (schematic; anterior = left)
   ====================================================== */
const C = {ant:'#2f78c4', antF:'#cfe2f6', mid:'#c2457a', midF:'#f6cfe0', post:'#9a5b22', postF:'#ecd3b8',
           bone:'#efe3c8', boneL:'#b9a57a', peri:'#6b2d5c', floor:'#d98d6a'};

function L(x,y,zh,en,lx,ly,anchor='start'){ // label with leader
  return `<g class="lbl"><line x1="${x}" y1="${y}" x2="${lx}" y2="${ly}" stroke="#6d6880" stroke-width="1.3"/>
  <circle cx="${x}" cy="${y}" r="3" fill="#6d6880"/>
  <text x="${lx+(anchor==='start'?6:-6)}" y="${ly-2}" text-anchor="${anchor}" class="anat-label">${zh}</text>
  <text x="${lx+(anchor==='start'?6:-6)}" y="${ly+16}" text-anchor="${anchor}" class="anat-label"><tspan class="en">${en}</tspan></text></g>`;
}

window.sagittalSVG = function(o={}){
  const organs = o.organs!==false, labels = !!o.labels;
  const bones = `
   <g id="g-bone">
    <path d="M118,20 C98,140 100,250 126,318 C150,375 190,430 236,460 C262,474 300,480 336,472" fill="none" stroke="#cdbfb0" stroke-width="3" stroke-dasharray="2 0"/>
    <path d="M572,20 C590,160 588,300 556,400 C540,440 520,470 500,500" fill="none" stroke="#cdbfb0" stroke-width="3"/>
    <path d="M336,472 C380,468 420,470 470,500" fill="none" stroke="#cdbfb0" stroke-width="3"/>
    <path d="M478,40 C514,140 510,262 466,346 C448,380 430,402 408,424" fill="none" stroke="${C.boneL}" stroke-width="44" stroke-linecap="round"/>
    <path d="M478,40 C514,140 510,262 466,346 C448,380 430,402 408,424" fill="none" stroke="${C.bone}" stroke-width="38" stroke-linecap="round"/>
    <g stroke="${C.boneL}" stroke-width="2">
      <line x1="478" y1="92" x2="514" y2="86"/><line x1="486" y1="140" x2="522" y2="140"/><line x1="486" y1="190" x2="522" y2="196"/>
      <line x1="478" y1="240" x2="512" y2="252"/><line x1="462" y1="290" x2="494" y2="306"/><line x1="440" y1="336" x2="466" y2="356"/>
      <line x1="420" y1="372" x2="444" y2="392"/></g>
    <ellipse cx="160" cy="338" rx="17" ry="44" transform="rotate(-26 160 338)" fill="${C.bone}" stroke="${C.boneL}" stroke-width="3"/>
   </g>`;
  const org = !organs ? '' : `
   <g id="g-organs" class="answer-layer">
    <g id="g-floor" class="hot" data-k="floor"><path d="M196,404 C240,436 296,452 352,444 C384,436 404,424 420,410" fill="none" stroke="${C.floor}" stroke-width="16" stroke-linecap="round" opacity=".55"/></g>
    <g id="g-rect" class="hot comp-p" data-k="rectum">
      <path d="M440,150 C458,230 452,300 424,346 C404,380 364,406 326,430 L312,468" fill="none" stroke="${C.post}" stroke-width="34" stroke-linecap="round"/>
      <path d="M440,150 C458,230 452,300 424,346 C404,380 364,406 326,430 L312,468" fill="none" stroke="${C.postF}" stroke-width="26" stroke-linecap="round"/>
      <path d="M440,150 C458,230 452,300 424,346 C404,380 364,406 326,430 L312,468" fill="none" stroke="${C.post}" stroke-width="2" stroke-dasharray="6 6"/>
    </g>
    <g id="g-blad" class="hot comp-a" data-k="bladder">
      <path id="bladder-path" d="M190,342 C188,308 214,296 244,298 C276,300 288,322 284,346 C280,370 258,384 236,384 C210,384 192,366 190,342 Z" fill="${C.antF}" stroke="${C.ant}" stroke-width="4"/>
      <path d="M238,384 C240,410 243,432 246,452" fill="none" stroke="${C.ant}" stroke-width="9" stroke-linecap="round"/>
      <path d="M238,384 C240,410 243,432 246,452" fill="none" stroke="${C.antF}" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g id="g-vag" class="hot comp-m" data-k="vagina">
      <path d="M260,456 C280,420 306,392 338,366" fill="none" stroke="${C.mid}" stroke-width="28" stroke-linecap="round"/>
      <path d="M260,456 C280,420 306,392 338,366" fill="none" stroke="${C.midF}" stroke-width="20" stroke-linecap="round"/>
      <path d="M264,450 C282,418 306,394 334,372" fill="none" stroke="${C.mid}" stroke-width="2"/>
    </g>
    <g id="g-uter" class="hot comp-m" data-k="uterus">
      <path d="M320,366 C312,334 294,316 274,296 C248,272 238,234 262,216 C288,196 328,218 348,250 C366,280 368,318 360,362 C350,374 330,376 320,366 Z" fill="${C.midF}" stroke="${C.mid}" stroke-width="4"/>
      <path d="M340,364 C336,324 314,276 280,234" fill="none" stroke="${C.mid}" stroke-width="3"/>
    </g>
    <path id="g-peri" d="M124,268 C170,272 196,290 214,298 C234,292 252,292 266,300 C262,276 254,240 266,220 C292,198 330,216 350,248 C366,276 370,318 378,358 C384,376 398,378 406,360 C422,322 432,250 430,150" fill="none" stroke="${C.peri}" stroke-width="2.5" stroke-dasharray="7 6"/>
    <g id="g-ov"><ellipse cx="374" cy="226" rx="20" ry="13" fill="#f3e1c0" stroke="#b58a3c" stroke-width="2.5"/></g>
   </g>`;
  const lab = !labels ? '' : `
   <g id="g-labels">
    ${L(236,340,'膀胱','Bladder',40,170)}
    ${L(242,430,'尿道','Urethra',40,470)}
    ${L(160,338,'恥骨聯合','Pubic symphysis',30,390)}
    ${L(300,262,'子宮','Uterus',190,110)}
    ${L(292,410,'陰道','Vagina',150,520)}
    ${L(374,226,'卵巢','Ovary',350,80)}
    ${L(446,240,'直腸','Rectum',600,250)}
    ${L(498,160,'薦骨','Sacrum',600,120)}
    ${L(410,422,'尾骨','Coccyx',600,430)}
    ${L(390,370,'直腸子宮陷凹','Pouch of Douglas',600,350)}
    ${L(266,298,'膀胱子宮陷凹','Vesicouterine pouch',100,40)}
    ${L(312,468,'肛門','Anus',470,520)}
   </g>`;
  const extra = o.extra || '';
  return `<svg viewBox="0 0 760 540" xmlns="http://www.w3.org/2000/svg" class="sag">${bones}${org}${extra}${lab}
    ${o.noDir ? '' : '<g font-size="15" fill="#9a94ad" font-weight="700"><text x="10" y="530">◀ 前 Anterior</text><text x="640" y="530">後 Posterior ▶</text></g>'}</svg>`;
};

/* ======================================================
   SVG: coronal uterus + adnexa (schematic, front view)
   wider & flatter body; flower-like fimbriae
   ====================================================== */
window.uterusSVG = function(o={}){
  const petals = [-80,-52,-24,4,32,60].map(a=>`<ellipse cx="124" cy="196" rx="7.5" ry="16" transform="rotate(${a} 126 178)" fill="${C.midF}" stroke="${C.mid}" stroke-width="2.5"/>`).join('');
  const half = (side)=>`
   <g ${side==='R'?'transform="translate(800,0) scale(-1,1)"':''}>
    <path class="hot" data-k="ovlig" d="M318,168 C292,180 266,194 236,198" stroke="#c9a46a" stroke-width="6" fill="none"/>
    <ellipse class="hot" data-k="ovary" cx="206" cy="202" rx="40" ry="24" fill="#f3e1c0" stroke="#b58a3c" stroke-width="3"/>
    <g class="hot" data-k="tube">
     <path data-seg="isthmus" d="M316,122 C296,116 276,114 256,116" stroke="${C.mid}" stroke-width="9" fill="none" stroke-linecap="round"/>
     <path data-seg="ampulla" d="M256,116 C216,116 178,120 150,140" stroke="${C.mid}" stroke-width="18" fill="none" stroke-linecap="round"/>
     <path data-seg="infund" d="M150,140 C138,152 130,162 127,172" stroke="${C.mid}" stroke-width="24" fill="none" stroke-linecap="round"/>
     <g data-seg="fimbria">${petals}</g>
    </g>
   </g>`;
  return `<svg viewBox="0 0 800 470" xmlns="http://www.w3.org/2000/svg" class="ut">
   ${half('L')}${half('R')}
   <path class="hot" data-k="vagina" d="M368,366 L432,366 L450,444 L350,444 Z" fill="${C.midF}" stroke="${C.mid}" stroke-width="3"/>
   <g class="hot" data-k="wall">
    <path id="ut-outer" d="M312,118 Q400,70 488,118 Q522,170 486,228 Q460,262 434,282 L430,372 Q400,386 370,372 L366,282 Q340,262 314,228 Q278,170 312,118 Z" fill="#f1b6cd" stroke="${C.mid}" stroke-width="5"/>
   </g>
   <path class="hot" data-k="endo" d="M330,136 Q400,118 470,136 L414,262 L386,262 Z" fill="#e2789e" stroke="#a52f5f" stroke-width="2"/>
   <path class="hot" data-k="cavity" d="M346,144 Q400,132 454,144 L408,254 L392,254 Z" fill="#fbe7ef"/>
   <path class="hot" data-k="canal" d="M392,262 Q384,318 396,372 L404,372 Q416,318 408,262 Z" fill="#fbe7ef" stroke="#a52f5f" stroke-width="1.5"/>
   ${o.extra||''}
  </svg>`;
};

/* ---- generic hotspot/info binding ---- */
window.bindInfo = function(root, data, panel){
  root.addEventListener('click', e=>{
    const h = e.target.closest('[data-k]'); if(!h || !data[h.dataset.k]) return;
    root.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));
    root.querySelectorAll(`[data-k="${h.dataset.k}"]`).forEach(x=>x.classList.add('sel'));
    root.classList.add('dimmed');
    const d = data[h.dataset.k];
    panel.innerHTML = `<h3>${d.zh} <span class="en">${d.en}</span></h3><p>${d.txt}</p>`;
  });
};

/* ---- quizzes ---- */
document.querySelectorAll('.quiz').forEach(q=>{
  const fb = q.querySelector('.fb');
  q.querySelectorAll('.opt').forEach(b=>b.addEventListener('click',()=>{
    q.querySelectorAll('.opt').forEach(x=>x.classList.remove('right','wrong'));
    const ok = b.hasAttribute('data-ok');
    b.classList.add(ok?'right':'wrong');
    if(ok) fb.innerHTML = '✅ ' + (q.dataset.why||'答對了！');
    else fb.innerHTML = '🤔 ' + (b.dataset.hint || '再想想看——提示：回到「三個房間」的概念。');
  }));
});

/* ---- label masks (click to reveal) ---- */
document.querySelectorAll('.mask').forEach(m=>{
  m.dataset.n = m.textContent;
  m.addEventListener('click',()=>{m.classList.toggle('open'); m.innerHTML = m.classList.contains('open') ? m.dataset.ans : m.dataset.n;});
});
document.querySelectorAll('[data-reveal-all]').forEach(b=>b.addEventListener('click',()=>{
  const root=document.getElementById(b.dataset.revealAll); const open=!b.classList.contains('on');
  b.classList.toggle('on',open);
  root.querySelectorAll('.mask').forEach(m=>{m.classList.toggle('open',open); m.innerHTML = open?m.dataset.ans:m.dataset.n;});
}));

/* ---- blur toggles for clinical photos ---- */
document.querySelectorAll('.blur').forEach(b=>b.addEventListener('click',()=>b.classList.toggle('off')));

/* ---- drawing pads ---- */
document.querySelectorAll('.drawwrap').forEach(w=>{
  const cv = w.querySelector('canvas'); const ctx = cv.getContext('2d');
  cv.width = parseInt(w.style.width)*2; cv.height = parseInt(w.style.height)*2;
  let color = '#2f78c4', drawing=false, last=null;
  const pos = e=>{const r=cv.getBoundingClientRect(); return [(e.clientX-r.left)/r.width*cv.width,(e.clientY-r.top)/r.height*cv.height];};
  cv.addEventListener('pointerdown',e=>{drawing=true;last=pos(e);cv.setPointerCapture(e.pointerId);});
  cv.addEventListener('pointermove',e=>{ if(!drawing) return; const p=pos(e);
    ctx.strokeStyle=color; ctx.lineWidth=color==='erase'?40:9; ctx.lineCap='round';
    ctx.globalCompositeOperation = color==='erase'?'destination-out':'source-over';
    ctx.beginPath(); ctx.moveTo(...last); ctx.lineTo(...p); ctx.stroke(); last=p;});
  addEventListener('pointerup',()=>drawing=false);
  const tools = document.querySelector(`[data-pad="${w.id}"]`);
  if(tools){
    tools.querySelectorAll('.swatch').forEach(s=>s.addEventListener('click',()=>{tools.querySelectorAll('.swatch').forEach(x=>x.classList.remove('on'));s.classList.add('on');color=s.dataset.c;}));
    tools.querySelector('[data-act=clear]').addEventListener('click',()=>ctx.clearRect(0,0,cv.width,cv.height));
    const rv = tools.querySelector('[data-act=reveal]');
    rv.addEventListener('click',()=>{w.classList.toggle('reveal'); rv.classList.toggle('on');});
  }
});

/* ---- drag-rotate 3D rig ---- */
document.querySelectorAll('.scene').forEach(sc=>{
  const rig = sc.querySelector('.rig'); let rx=-12, ry=-35, drag=null, auto=true;
  const apply=()=>rig.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`;
  sc.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY,rx,ry];auto=false;});
  addEventListener('pointermove',e=>{if(!drag) return; ry=drag[3]+(e.clientX-drag[0])*.4; rx=Math.max(-70,Math.min(70,drag[2]-(e.clientY-drag[1])*.4)); apply();});
  addEventListener('pointerup',()=>drag=null);
  (function spin(){ if(auto){ry+=.15;apply();} requestAnimationFrame(spin);})();
  sc.addEventListener('dblclick',()=>auto=!auto);
});

/* start */
const h = parseInt(location.hash.slice(1));
show(isNaN(h)?0:h-1);
})();
