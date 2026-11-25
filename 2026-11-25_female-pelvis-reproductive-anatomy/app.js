/* Slide-specific wiring (runs after deck.js) */
(function(){
const $ = (s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const put = (id,html)=>{const e=document.getElementById(id); if(e){e.innerHTML=html; const s=e.querySelector('svg'); if(s){s.style.width='100%';s.style.height='100%';}} return e;};

/* ---------- Lecture 1 ---------- */
const cov = put('cover1-art', sagittalSVG({labels:false, noDir:true}));
if(cov){cov.style.filter='drop-shadow(0 0 30px rgba(255,180,220,.25))';cov.querySelector('svg').style.opacity='.45';}

put('pad1-base', sagittalSVG({organs:false}));
put('pad1-ans', sagittalSVG({labels:true}));

/* directions */
const dirfig = $('#dirfig');
$$('.hotrow').forEach(r=>{
  const on=()=>{ $$('.dir',dirfig).forEach(d=>d.style.opacity = d.dataset.dir===r.dataset.dir?1:.15); $$('.hotrow').forEach(x=>x.style.background=''); r.style.background='#f6eef4';};
  r.style.cursor='pointer'; r.addEventListener('mouseenter',on); r.addEventListener('click',on);
});

/* planes */
const planeData = {
  sag:{img:'img/f5-14_sagittal.png', cite:"Berek &amp; Novak's Gynecology 15e, Fig. 5.14 (sagittal section).", txt:'<h3 class="t-mid">矢狀切面 <span class="en">Sagittal</span></h3><p>把身體分成<b>左、右</b>。通過正中線的叫<b>正中矢狀切面</b>。最適合看「前→中→後」三個房間的排列。</p>'},
  cor:{img:'img/f5-15_uterus_adnexa.png', cite:"Berek &amp; Novak's Gynecology 15e, Fig. 5.15 (uterus, tubes and ovaries).", txt:'<h3 class="t-ant">冠狀切面 <span class="en">Coronal / Frontal</span></h3><p>把身體分成<b>前、後</b>。像從正面看：子宮在中間、兩側伸出輸卵管與卵巢——左右對稱的構造最好用這一刀看。</p>'},
  tra:{img:'img/f5-24_spaces.png', cite:"Berek &amp; Novak's Gynecology 15e, Fig. 5.24 (transverse section).", txt:'<h3 class="t-post">橫切面 <span class="en">Transverse / Axial</span></h3><p>把身體分成<b>上、下</b>。CT、MRI 最常用的切法——像從腳往頭看一片一片的切片。</p>'}
};
$$('[data-plane]').forEach(b=>b.addEventListener('click',()=>{
  const p=b.dataset.plane, d=planeData[p];
  $$('[data-plane]').forEach(x=>x.classList.toggle('on',x===b));
  const rig=$('#rig'); rig.classList.add('focus'); $$('.plane',rig).forEach(x=>x.classList.toggle('sel',x.dataset.p===p));
  $('#plane-info').innerHTML=d.txt; $('#plane-fig').innerHTML=`<img src="${d.img}" style="max-height:100%">`; $('#plane-cite').innerHTML=d.cite;
}));

/* birth gates */
const gates = {
  inlet:{title:'① 骨盆入口 Pelvic inlet', txt:'由<b>薦骨岬</b>、<b>界線</b>與<b>恥骨聯合上緣</b>圍成。<br>橫徑最寬（約 13 cm）；前後徑看「產科結合徑」obstetric conjugate（通常 ≥ 10 cm）。胎頭多以<b>橫向</b>進入。',
    draw:()=>ell(195,165,'#c2457a')+dline(105,280,495,280,'橫徑 Transverse ≈ 13 cm')+dline(300,115,300,445,'產科結合徑 ≈ 10.5–12 cm',true)+lm(300,110,'薦骨岬 Promontory','top')+lm(300,450,'恥骨聯合 Symphysis','bot')},
  mid:{title:'② 中骨盆 Midpelvis（最窄）', txt:'在<b>坐骨棘</b>的高度。<b>坐骨棘間徑</b> interspinous diameter 約 10 cm，是產道<b>最窄</b>的地方。<br>產程中「胎頭位置 station 0」＝胎頭最低點到達坐骨棘高度。',
    draw:()=>ell(150,175,'#2f78c4')+dline(150,280,450,280,'坐骨棘間徑 ≈ 10 cm')+`<circle cx="150" cy="280" r="10" fill="#2f78c4"/><circle cx="450" cy="280" r="10" fill="#2f78c4"/>`+lm(150,250,'坐骨棘','left')+lm(450,250,'坐骨棘','right')},
  outlet:{title:'③ 骨盆出口 Pelvic outlet', txt:'由兩個三角形組成：前方是<b>恥骨弓</b>，後方是<b>尾骨尖</b>與<b>薦結節韌帶</b>。生產時尾骨可往後退，讓出空間。<br>兩側<b>坐骨粗隆</b>之間的距離（坐骨粗隆間徑）就是出口的橫徑。',
    draw:()=>`<path d="M300,450 L130,300 L300,120 L470,300 Z" fill="#f6ebdd" stroke="#9a5b22" stroke-width="4"/><line x1="130" y1="300" x2="470" y2="300" stroke="#9a5b22" stroke-width="2" stroke-dasharray="6 6"/>`+dline(130,300,470,300,'坐骨粗隆間徑 Intertuberous')+lm(300,115,'尾骨尖 Coccyx tip','top')+lm(300,455,'恥骨弓 Pubic arch','bot')+`<circle cx="130" cy="300" r="10" fill="#9a5b22"/><circle cx="470" cy="300" r="10" fill="#9a5b22"/>`}
};
function ell(rx,ry,c){return `<ellipse cx="300" cy="280" rx="${rx}" ry="${ry}" fill="${c}22" stroke="${c}" stroke-width="5"/>`;}
function dline(x1,y1,x2,y2,t,vert){return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1f1b2d" stroke-width="3" marker-start="url(#ar)" marker-end="url(#ar)"/>
  <text x="${vert?x1+12:(x1+x2)/2}" y="${vert?(y1+y2)/2-120:y1-12}" text-anchor="${vert?'start':'middle'}" font-size="20" font-weight="800" fill="#1f1b2d">${t}</text>`;}
function lm(x,y,t,pos){const dy=pos==='top'?-14:pos==='bot'?30:-12; const anc=pos==='left'?'start':pos==='right'?'end':'middle'; return `<text x="${x}" y="${y+dy}" text-anchor="${anc}" font-size="17" font-weight="700" fill="#4a4560">${t}</text>`;}
function drawGate(k){
  const g=gates[k];
  $('#gate-svg').innerHTML = `<defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#1f1b2d"/></marker>
   <radialGradient id="hd"><stop offset="0" stop-color="#ffe7d6"/><stop offset="1" stop-color="#f0b894"/></radialGradient></defs>
   ${g.draw()}
   <g class="fhead" style="animation:headIn 1.4s ease both"><circle cx="300" cy="280" r="142" fill="url(#hd)" fill-opacity=".55" stroke="#e0603f" stroke-width="3" stroke-dasharray="10 6"/>
   <text x="300" y="392" text-anchor="middle" font-size="20" font-weight="800" fill="#e0603f">俯屈胎頭 ≈ 9.5 cm</text></g>
   <text x="300" y="540" text-anchor="middle" font-size="16" fill="#7d7891">由上往下看（1 cm ≈ 30 px；示意比例）</text>`;
  $('#gate-info').innerHTML = `<h3>${g.title}</h3><p>${g.txt}</p>`;
}
const st=document.createElement('style'); st.textContent='@keyframes headIn{from{transform:translateY(-60px);opacity:0}to{transform:none;opacity:1}} .fhead{transform-origin:300px 280px}'; document.head.appendChild(st);
if($('#gate-svg')){ drawGate('inlet'); $$('[data-gate]').forEach(b=>b.addEventListener('click',()=>{$$('[data-gate]').forEach(x=>x.classList.toggle('on',x===b)); drawGate(b.dataset.gate);})); }

/* rooms */
const roomData = {
  a:{zh:'前房：膀胱・尿道', en:'Anterior compartment', txt:'<b>膀胱</b> Bladder 在恥骨聯合正後方。<br><b>尿道</b> Urethra 長約 3–4 cm，緊貼陰道前壁下行，開口在陰道口上方。', g:['g-blad']},
  m:{zh:'中房：子宮・陰道', en:'Middle compartment', txt:'<b>子宮</b> Uterus 通常前傾前屈，趴在膀胱上。<br><b>陰道</b> Vagina 從外陰往<b>後上方</b>斜向薦骨。<br><b>子宮頸</b>突入陰道頂端，周圍凹陷稱為<b>穹窿</b> fornix。<br><b>卵巢</b>在子宮兩側（本圖為示意）。', g:['g-uter','g-vag','g-ov']},
  p:{zh:'後房：直腸・肛門', en:'Posterior compartment', txt:'<b>直腸</b> Rectum 貼著薦骨的弧度下行，在骨盆底轉折成<b>肛管</b>，開口為肛門。', g:['g-rect']}
};
const organInfo = {
  bladder:roomData.a, vagina:{zh:'陰道 Vagina',en:'',txt:'纖維肌肉管道。後壁比前壁長約 3 cm（因為子宮頸附著點在後方較高）。黏膜為無腺體的複層鱗狀上皮，正常 pH 3.5–4.5（Berek 15e）。'},
  uterus:{zh:'子宮 Uterus',en:'',txt:'梨形的肌肉器官，分為子宮體與子宮頸。成年女性子宮體約為子宮頸的 2–3 倍大。前方是膀胱，後方是道格拉斯窩與直腸。'},
  rectum:roomData.p, floor:{zh:'骨盆底 Pelvic floor',en:'',txt:'提肛肌等肌肉構成的「地板」。尿道、陰道、直腸三個出口都穿過這裡（提肛肌裂孔）。'}
};
const rs = put('rooms-svg', sagittalSVG({labels:true}));
if(rs){
  const svg=rs.querySelector('svg');
  const setRoom=k=>{
    $$('[data-room]').forEach(b=>{ if(b.dataset.room!=='lbl') b.classList.toggle('on',b.dataset.room===k); });
    const all=['g-blad','g-uter','g-vag','g-ov','g-rect','g-floor'];
    all.forEach(id=>{const e=svg.querySelector('#'+id); if(e) e.style.opacity = (k==='all'||roomData[k].g.includes(id))?1:.15;});
    if(k!=='all'){const d=roomData[k]; $('#room-info').innerHTML=`<h3>${d.zh} <span class="en">${d.en}</span></h3><p>${d.txt}</p>`;}
    else $('#room-info').innerHTML='<p class="lead">前→中→後：<span class="t-ant">泌尿</span>、<span class="t-mid">生殖</span>、<span class="t-post">腸道</span>，三個出口都穿過骨盆底。</p>';
  };
  $$('[data-room]').forEach(b=>b.addEventListener('click',()=>{
    if(b.dataset.room==='lbl'){const l=svg.querySelector('#g-labels'); l.style.display=l.style.display==='none'?'':'none'; b.classList.toggle('on'); return;}
    setRoom(b.dataset.room);
  }));
  svg.addEventListener('click',e=>{const h=e.target.closest('[data-k]'); if(!h) return; const d=organInfo[h.dataset.k]; if(d) $('#room-info').innerHTML=`<h3>${d.zh} <span class="en">${d.en||''}</span></h3><p>${d.txt}</p>`;});
}

/* peritoneum */
const pe = put('perit-svg', sagittalSVG({labels:true, extra:`
  <g class="mk mk-vu"><circle class="ring" cx="266" cy="296" r="24"/></g><g class="mk mk-dg"><circle class="ring" cx="390" cy="368" r="26"/></g>
  <g id="fluid"><path d="M390,376 q-8,-14 0,-26 q8,12 0,26z" fill="#d0463a"><animateTransform attributeName="transform" type="translate" values="-30,-80;0,0;0,0" dur="2.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" dur="2.6s" repeatCount="indefinite"/></path>
  <ellipse cx="390" cy="368" rx="16" ry="7" fill="#d0463a" opacity=".55"><animate attributeName="rx" values="6;18;6" dur="2.6s" repeatCount="indefinite"/></ellipse></g>`}));
if(pe){ const p=pe.querySelector('#g-peri'); p.setAttribute('stroke-width','5'); p.style.strokeDasharray='10 8'; p.innerHTML='<animate attributeName="stroke-dashoffset" from="0" to="-180" dur="4s" repeatCount="indefinite"/>'; }

/* pelvic floor layers */
const layers = {
  1:{img:'img/f5-20_superficial.png', cite:"Berek &amp; Novak's Gynecology 15e, Fig. 5.20 Superficial perineal compartment.", txt:'<h3>第 1 層：淺層會陰肌 <span class="en">Superficial perineal muscles</span></h3><p>• <b>球海綿體肌</b> Bulbocavernosus：環繞陰道口<br>• <b>坐骨海綿體肌</b> Ischiocavernosus：覆蓋陰蒂腳<br>• <b>會陰淺橫肌</b> Superficial transverse perineal<br>三條肌肉在中央交會成<b>會陰體</b>。</p>'},
  2:{img:'img/f5-21_deep.png', cite:"Berek &amp; Novak's Gynecology 15e, Fig. 5.21 Deep perineal compartment.", txt:'<h3>第 2 層：泌尿生殖膈 <span class="en">Urogenital diaphragm / Perineal membrane</span></h3><p>一片三角形的「橫桿」連接兩側恥骨坐骨支，固定尿道與陰道下段。內含<b>尿道括約肌</b>群，與<b>尿失禁</b>有關。</p>'},
  3:{img:'img/f5-3ab_pelvic_diaphragm.png', cite:"Berek &amp; Novak's Gynecology 15e, Fig. 5.3 A–B The pelvic diaphragm.", txt:'<h3>第 3 層：骨盆膈 <span class="en">Pelvic diaphragm</span></h3><p><b>提肛肌</b> Levator ani（恥骨尾骨肌、恥骨直腸肌、髂骨尾骨肌）＋<b>尾骨肌</b> Coccygeus。像碗底一樣承托所有骨盆器官——<b>最重要的承重層</b>。</p>'}
};
function setLayer(k){
  const d=layers[k]; $$('[data-layer]').forEach(b=>b.classList.toggle('on',b.dataset.layer==k));
  const f=$('#layer-fig'); f.innerHTML=`<img src="${d.img}" style="max-height:100%;animation:fadeIn .5s">`; $('#layer-cite').innerHTML=d.cite; $('#layer-info').innerHTML=d.txt;
}
if($('#layer-fig')){ setLayer(1); $$('[data-layer]').forEach(b=>b.addEventListener('click',()=>setLayer(b.dataset.layer))); }

/* prolapse simulator */
const popTxt = {
  cysto:'<h3 class="t-ant">膀胱膨出 <span class="en">Cystocele · ICD-10 N81.1</span></h3><p>陰道<b>前壁</b>的支撐（Level II）變弱 → 膀胱往下、往後推擠陰道前壁。<br>症狀：下墜感、<b>頻尿、解不乾淨</b>、有時需推回才能解尿。</p>',
  uter:'<h3 class="t-mid">子宮脫垂 <span class="en">Uterine prolapse · ICD-10 N81.2–N81.4</span></h3><p><b>頂端</b>支撐（Level I：主韌帶–子宮薦骨韌帶）失效 → 子宮沿著陰道軸往下滑，嚴重時整個掉出陰道口（procidentia）。</p>',
  recto:'<h3 class="t-post">直腸膨出 <span class="en">Rectocele · ICD-10 N81.6</span></h3><p>直腸陰道隔與<b>會陰體</b>（Level II/III）受損 → 直腸往前鼓入陰道<b>後壁</b>。<br>症狀：<b>排便困難</b>、需用手指壓陰道後壁協助排便。</p>'
};
const pp = put('pop-svg', sagittalSVG({labels:false, extra:`<g id="bulge-a" opacity="0"><ellipse cx="236" cy="452" rx="22" ry="14" fill="#cfe2f6" stroke="#2f78c4" stroke-width="3"/></g>`}));
let popMode='cysto';
function popApply(){
  if(!pp) return; const svg=pp.querySelector('svg'); const t=$('#pop-range').value/100;
  const B=svg.querySelector('#g-blad'), U=svg.querySelector('#g-uter'), R=svg.querySelector('#g-rectocele'), A=svg.querySelector('#bulge-a');
  B.setAttribute('transform',''); U.setAttribute('transform',''); R.setAttribute('opacity',0); A.setAttribute('opacity',0);
  if(popMode==='cysto'){ B.setAttribute('transform',`translate(${30*t},${70*t})`); A.setAttribute('opacity',Math.max(0,t*1.4-.4)); A.setAttribute('transform',`translate(${-8*t},${10*t})`);}
  if(popMode==='uter'){ U.setAttribute('transform',`translate(${-104*t},${128*t}) rotate(${22*t} 346 336)`);}
  if(popMode==='recto'){ R.setAttribute('opacity',t); R.setAttribute('transform',`translate(${-26*t},${14*t}) scale(${.6+.6*t})`); R.style.transformOrigin='318px 410px'; R.style.transformBox='view-box';}
  $('#pop-info').innerHTML=popTxt[popMode];
}
if(pp){
  $('#pop-range').addEventListener('input',popApply);
  $$('[data-pop]').forEach(b=>b.addEventListener('click',()=>{popMode=b.dataset.pop; $$('[data-pop]').forEach(x=>x.classList.toggle('on',x===b)); $('#pop-range').value=0; popApply(); animateTo(85);}));
  popApply();
  $('#prolapse').addEventListener('enter',()=>{ $('#pop-range').value=0; popApply(); setTimeout(()=>animateTo(85),600);});
}
function animateTo(v){ const r=$('#pop-range'); const s=+r.value, t0=performance.now();
  (function f(now){const k=Math.min(1,(now-t0)/1800); r.value=s+(v-s)*(1-Math.pow(1-k,3)); popApply(); if(k<1) requestAnimationFrame(f);})(t0); }

/* ultrasound routes */
function fan(x,y,ang,spread,r,color){
  const a1=(ang-spread/2)*Math.PI/180, a2=(ang+spread/2)*Math.PI/180;
  const p1=[x+r*Math.cos(a1),y+r*Math.sin(a1)], p2=[x+r*Math.cos(a2),y+r*Math.sin(a2)];
  const arcs=[.25,.5,.75,1].map((k,i)=>{const q1=[x+r*k*Math.cos(a1),y+r*k*Math.sin(a1)],q2=[x+r*k*Math.cos(a2),y+r*k*Math.sin(a2)];
    return `<path d="M${q1} A${r*k},${r*k} 0 0 1 ${q2}" fill="none" stroke="${color}" stroke-width="3" opacity="0"><animate attributeName="opacity" values="0;.9;0" dur="1.6s" begin="${i*.4}s" repeatCount="indefinite"/></path>`;}).join('');
  const sweep=`<line x1="${x}" y1="${y}" x2="${x+r*Math.cos(a1)}" y2="${y+r*Math.sin(a1)}" stroke="${color}" stroke-width="3" opacity=".8"><animateTransform attributeName="transform" type="rotate" values="0 ${x} ${y};${spread} ${x} ${y};0 ${x} ${y}" dur="3s" repeatCount="indefinite"/></line>`;
  return `<path d="M${x},${y} L${p1} A${r},${r} 0 0 1 ${p2} Z" fill="${color}" fill-opacity=".16" stroke="${color}" stroke-width="2"/>${arcs}${sweep}`;
}
const usData = {
  tas:{c:'#2f78c4', bl:1.35, probe:`<rect x="62" y="196" width="54" height="34" rx="10" fill="#444" transform="rotate(15 89 213)"/><line x1="10" y1="160" x2="70" y2="200" stroke="#444" stroke-width="5"/>`, f:[118,222,18,62,330],
    txt:'<h3 class="t-ant">經腹部超音波 <span class="en">Transabdominal sonogram (TAS)</span></h3><p>探頭放在下腹部皮膚上。<br>✅ 需要<b>憋尿</b>：脹滿的膀胱是「聲窗」，把腸氣推開<br>✅ 視野大，適合大腫瘤、孕期、無性經驗者<br>⚠️ 解析度較低，肥胖或腸氣多時看不清楚</p>'},
  tvs:{c:'#c2457a', bl:.8, probe:`<path d="M224,512 L332,370" stroke="#444" stroke-width="18" stroke-linecap="round"/>`, f:[334,366,-112,95,220],
    txt:'<h3 class="t-mid">經陰道超音波 <span class="en">Transvaginal sonogram (TVS)</span></h3><p>探頭（套保護套）放入陰道，靠近子宮頸與<b>穹窿</b>。<br>✅ 距離近、可用高頻 → <b>解析度最好</b>：子宮內膜、卵巢、早期懷孕、子宮外孕<br>⚠️ 不適用於無性經驗者或無法接受者</p>'},
  trs:{c:'#9a5b22', bl:.8, probe:`<path d="M300,516 L312,468 L332,438 L386,392" stroke="#444" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`, f:[388,390,-140,95,220],
    txt:'<h3 class="t-post">經直腸超音波 <span class="en">Transrectal sonogram (TRS)</span></h3><p>探頭放入直腸，隔著直腸前壁看子宮與附屬器。<br>✅ 適合<b>無性經驗</b>、陰道狹窄、或經腹部看不清楚者<br>✅ 解析度接近經陰道<br>⚠️ 需事先說明與同意，部分病人較不舒服</p>'}
};
const usBox = put('us-svg', sagittalSVG({labels:false, extra:'<g id="us-layer"></g>'}));
function setUS(k){
  const d=usData[k], svg=usBox.querySelector('svg');
  $$('[data-us]').forEach(b=>b.classList.toggle('on',b.dataset.us===k));
  svg.querySelector('#g-blad').setAttribute('transform',`translate(${236*(1-d.bl)},${340*(1-d.bl)}) scale(${d.bl})`);
  svg.querySelector('#g-blad').style.transition='transform .6s';
  svg.querySelector('#us-layer').innerHTML = fan(...d.f,d.c) + d.probe;
  $('#us-info').innerHTML=d.txt;
}
if(usBox){ setUS('tas'); $$('[data-us]').forEach(b=>b.addEventListener('click',()=>setUS(b.dataset.us))); }

/* bony pelvis (anterior view, schematic) */
function pelvisSVG(){
  const col={ilium:'#d9b45a',ischium:'#a58bd6',pubis:'#e8a08c',sacrum:'#9fc46a',coccyx:'#6f9a45'};
  const half=`
    <path class="bone b-ilium" d="M288,92 C250,52 150,40 92,70 C60,88 52,140 70,180 C88,220 120,248 150,262 L196,268 C214,252 232,226 246,196 C258,170 272,130 288,92 Z" fill="${col.ilium}" stroke="#8a6d2c" stroke-width="2.5"/>
    <path class="bone b-ischium" d="M150,262 L196,268 L190,312 C178,318 172,332 172,346 C172,366 190,380 214,382 C232,384 248,378 258,368 C248,392 220,410 186,408 C150,404 126,380 120,350 C114,318 128,286 150,262 Z M190,284 L216,296 L192,306 Z" fill="${col.ischium}" stroke="#6b55a0" stroke-width="2.5"/>
    <path class="bone b-pubis" d="M196,268 C226,270 256,286 280,312 L288,322 L288,370 C276,374 266,372 258,368 C252,350 244,334 230,324 C218,316 204,312 190,312 Z" fill="${col.pubis}" stroke="#b0604c" stroke-width="2.5"/>
    <ellipse class="obt" cx="222" cy="346" rx="30" ry="25" fill="#dfe4ec" stroke="#9aa3b2" stroke-width="2"/>
    <circle cx="164" cy="288" r="24" fill="none" stroke="#7a5d24" stroke-width="3" opacity=".55"/>
    <path d="M268,238 L212,296" stroke="#b7b0a3" stroke-width="7" stroke-linecap="round" opacity=".9"/>
    <g class="mk mk-spine"><circle class="ring" cx="206" cy="296" r="18"/></g>
    <g class="mk mk-ssl"><ellipse class="ring" cx="240" cy="267" rx="44" ry="15" transform="rotate(-46 240 267)"/></g>
    <g class="mk mk-obt"><ellipse class="ring" cx="222" cy="346" rx="38" ry="32"/></g>`;
  const foram=[[276,132],[324,132],[279,166],[321,166],[283,198],[317,198],[289,226],[311,226]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="#6d8f45"/>`).join('');
  return `<svg viewBox="0 0 600 460" xmlns="http://www.w3.org/2000/svg" class="bones-root">
    <g>${half}</g><g transform="translate(600,0) scale(-1,1)">${half}</g>
    <path class="bone b-sacrum" d="M246,96 L354,96 C352,140 346,190 334,232 C322,262 278,262 266,232 C254,190 248,140 246,96 Z" fill="${col.sacrum}" stroke="#5f7f38" stroke-width="2.5"/>
    <g class="bone b-sacrum">${foram}</g>
    <path class="bone b-coccyx" d="M284,256 L316,256 L300,292 Z" fill="${col.coccyx}" stroke="#4d6d2d" stroke-width="2.5"/>
    <rect x="288" y="318" width="24" height="56" rx="8" fill="#8fb8d8" stroke="#4f7da3" stroke-width="2.5"/>
    <g class="mk mk-sym"><ellipse class="ring" cx="300" cy="346" rx="30" ry="44"/></g>
    <g font-size="15" font-weight="700" fill="#4a4560">
      <text x="300" y="80" text-anchor="middle">薦骨岬 Sacral promontory</text>
      <text x="300" y="440" text-anchor="middle">恥骨聯合 Pubic symphysis</text>
      <text x="40" y="60">髂骨嵴 Iliac crest</text>
    </g>
  </svg>`;
}
put('pelvis-wrap', pelvisSVG());

/* generic: buttons that mark structures on a figure (data-mk / data-bone) */
$$('[data-mk],[data-bone]').forEach(b=>b.addEventListener('click',()=>{
  const s=b.closest('.slide');
  $$('[data-mk],[data-bone]',s).forEach(x=>x.classList.toggle('on',x===b));
  if(b.dataset.img){ const im=$('.mk-img',s); if(im) im.src=b.dataset.img; }
  if(b.dataset.vb){ const ov=$('svg.mkov',s); if(ov) ov.setAttribute('viewBox',b.dataset.vb); }
  if(b.dataset.cite){ const c=$('.mk-cite',s); if(c) c.innerHTML=b.dataset.cite; }
  $$('.mk',s).forEach(m=>m.classList.toggle('on', !!b.dataset.mk && m.classList.contains(b.dataset.mk)));
  const root=$('.bones-root',s);
  if(root){ root.classList.toggle('bones-dim', !!b.dataset.bone); $$('.bone',root).forEach(x=>x.classList.toggle('sel', !!b.dataset.bone && x.classList.contains('b-'+b.dataset.bone))); }
  const info=$('.mk-info',s); if(info && b.dataset.info) info.innerHTML=b.dataset.info;
}));

/* hook for lecture 2 + 3D scenes */
window.__app = {put, $, $$, fan};
})();
