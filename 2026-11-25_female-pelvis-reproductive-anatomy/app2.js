/* Lecture 2 interactive wiring */
(function(){
const {put,$,$$} = window.__app;
const info = (el,zh,en,txt)=>{ $(el).innerHTML = `<h3>${zh} <span class="en">${en||''}</span></h3><p>${txt}</p>`; };
const lbl = (x,y,zh,en,anchor='middle',color='#1f1b2d')=>`<g pointer-events="none"><text x="${x}" y="${y}" text-anchor="${anchor}" font-size="17" font-weight="800" fill="${color}">${zh}</text><text x="${x}" y="${y+17}" text-anchor="${anchor}" font-size="13" fill="#7d7891">${en}</text></g>`;

/* cover */
const c2 = put('cover2-art', uterusSVG());
if(c2) c2.querySelector('svg').style.filter='drop-shadow(0 0 40px rgba(255,160,200,.35))';

/* pre-test 2 */
put('pad2-base', `<svg viewBox="0 0 800 470"><path d="M70,20 C40,200 140,360 300,420 M730,20 C760,200 660,360 500,420" fill="none" stroke="#d8cfc0" stroke-width="6" stroke-linecap="round"/>
  <path d="M368,366 L432,366 L450,444 L350,444 Z" fill="#f6cfe0" stroke="#c2457a" stroke-width="3"/>
  <text x="470" y="450" font-size="18" font-weight="700" fill="#c2457a">陰道 Vagina</text>
  <text x="40" y="460" font-size="15" fill="#9a94ad">病人右側 R</text><text x="680" y="460" font-size="15" fill="#9a94ad">病人左側 L</text></svg>`);
put('pad2-ans', uterusSVG({extra:
  lbl(400,40,'子宮底','Fundus')+lbl(400,230,'子宮體','Corpus','middle','#fff')+lbl(520,330,'子宮頸','Cervix','start')+
  lbl(150,90,'輸卵管','Fallopian tube')+lbl(650,90,'輸卵管','Fallopian tube')+lbl(206,254,'卵巢','Ovary')+lbl(594,254,'卵巢','Ovary')+
  lbl(70,232,'繖部','Fimbriae')}));

/* glands */
const glandTxt = {
  bart:['巴氏腺（前庭大腺）','Bartholin gland','位於陰道口兩側後方（約 <b>4 點與 8 點鐘</b>），豌豆大小，平常摸不到。導管開口在處女膜與小陰唇之間，分泌黏液潤滑前庭。'],
  cyst:['巴氏腺囊腫／膿瘍','Bartholin duct cyst / abscess','導管<b>阻塞</b> → 黏液堆積成<b>囊腫</b>（常無症狀）；若<b>感染</b> → 迅速變大、紅腫劇痛的<b>膿瘍</b>。<br><span style="color:#b9863a">🏷️ ICD-10：N75.0 囊腫、N75.1 膿瘍</span>'],
  skene:['史氏腺（尿道旁腺）','Skene (paraurethral) glands','位於<b>尿道口兩側</b>，導管開口在尿道口旁。阻塞會形成<b>史氏腺囊腫</b>。<br><img src="img/f14-33_skene.png" style="height:200px;border-radius:12px;margin-top:8px" class="blur"><br><span class="cite">Berek &amp; Novak 15e, Fig. 14.33 Skene\'s gland cyst（臨床照片，點擊顯示）</span>']
};
function setGland(k){
  $$('[data-gl]').forEach(b=>b.classList.toggle('on',b.dataset.gl===k));
  const t=glandTxt[k]; info('#gland-info',t[0],t[1],t[2]);
  const img=$('#gland-info img.blur'); if(img) img.addEventListener('click',()=>img.classList.toggle('off'));
  const L=$('#bart-L'); L.style.transition='all .8s'; L.setAttribute('rx', k==='cyst'?44:16); L.setAttribute('ry', k==='cyst'?38:12);
  L.setAttribute('cx', k==='cyst'?226:236); L.setAttribute('fill', k==='cyst'?'#d0463a':'#e0603f');
  $('#skene').style.opacity = k==='skene'?1:.35; $('#bartholin').style.opacity = k==='skene'?.35:1;
}
if($('#gland-svg')){ setGland('bart'); $$('[data-gl]').forEach(b=>b.addEventListener('click',()=>setGland(b.dataset.gl))); }

/* uterine parts */
const partShapes = `
 <g id="parts" fill="#e0603f" fill-opacity="0" stroke="#e0603f" stroke-width="0" pointer-events="none">
  <path data-p="fundus" d="M312,118 Q400,70 488,118 L488,130 Q400,110 312,130 Z"/>
  <g data-p="cornu"><circle cx="320" cy="124" r="18"/><circle cx="480" cy="124" r="18"/></g>
  <path data-p="corpus" d="M312,130 Q400,110 488,130 Q522,170 486,228 Q460,262 434,272 L366,272 Q340,262 314,228 Q278,170 312,130 Z"/>
  <rect data-p="isthmus" x="364" y="270" width="72" height="16" rx="4"/>
  <path data-p="cervix" d="M366,286 L434,286 L430,372 Q400,386 370,372 Z"/>
  <g data-p="os"><circle cx="400" cy="262" r="9"/><circle cx="400" cy="374" r="9"/></g>
 </g>`;
const partInfo = {
  fundus:['子宮底','Fundus','兩側輸卵管開口連線<b>以上</b>的圓頂部分。懷孕時量「子宮底高度」評估胎兒成長。'],
  cornu:['子宮角','Cornu','子宮上外側、輸卵管進入子宮的漏斗狀區域。此處的子宮外孕（間質部）破裂時出血特別兇。'],
  corpus:['子宮體','Corpus / Body','子宮的主體，成人約為子宮頸的 2–3 倍大；內有三角形的子宮內膜腔。'],
  isthmus:['峽部（子宮下段）','Isthmus / Lower uterine segment','子宮體與子宮頸之間的狹窄過渡區。懷孕後期被拉長變薄成為「子宮下段」——剖腹產的常用切口位置。'],
  cervix:['子宮頸','Cervix','子宮下方的圓柱狀部分，部分突入陰道（外子宮頸），中間是長約 2–3 cm 的子宮頸管。'],
  os:['內口／外口','Internal os / External os','<b>內口</b>：子宮頸管通往子宮腔的開口；<b>外口</b>：子宮頸管開向陰道的開口。內膜採樣的細管要依序穿過這兩個門。']
};
const up = put('utparts-svg', uterusSVG({extra: partShapes}));
if(up){
  $$('[data-up]').forEach(b=>b.addEventListener('click',()=>{
    $$('[data-up]').forEach(x=>x.classList.toggle('on',x===b));
    $$('#parts [data-p]',up).forEach(p=>{const on=p.dataset.p===b.dataset.up; p.setAttribute('fill-opacity',on?.45:0); p.setAttribute('stroke-width',on?3:0);});
    const t=partInfo[b.dataset.up]; info('#utpart-info',t[0],t[1],t[2]);
  }));
}

/* myoma FIGO */
const fib = (n,cx,cy,r,grp,stalk='')=>`<g class="fib" data-g="${grp}">${stalk}<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f7f1e3" stroke="#8b6b3e" stroke-width="3"/><g stroke="#cdb98f" stroke-width="1.5" fill="none"><path d="M${cx-r*.6},${cy} q${r*.3},${-r*.5} ${r*.6},0 t${r*.6},0"/></g><text x="${cx}" y="${cy+6}" text-anchor="middle" font-size="16" font-weight="900" fill="#6b4e22">${n}</text></g>`;
const fibroids = fib(0,400,198,15,'sub','<line x1="400" y1="183" x2="412" y2="150" stroke="#8b6b3e" stroke-width="4"/>')+fib(1,426,214,17,'sub')+fib(2,442,168,17,'sub')
  +fib(3,456,196,13,'intra')+fib(4,322,182,13,'intra')+fib(5,488,214,20,'subs')+fib(6,304,236,20,'subs')
  +fib(7,540,70,24,'subs','<path d="M470,104 Q500,80 520,76" stroke="#8b6b3e" stroke-width="7" fill="none"/>')+fib(8,418,360,12,'other');
const my = put('myoma-svg', uterusSVG({extra:fibroids}));
const myInfo = {
  sub:['黏膜下肌瘤 FIGO 0–2','Submucosal · ICD-10 D25.0','凸入子宮腔、壓迫內膜（0＝帶蒂在腔內、1＝<50% 在肌層、2＝≥50% 在肌層）。<br>👉 <b>經血過多、貧血、不孕、流產</b>。<br>治療：常可經<b>子宮鏡</b>切除（不必開刀）。'],
  intra:['肌層內肌瘤 FIGO 3–4','Intramural · ICD-10 D25.1','完全長在肌層內（3＝貼著內膜、4＝完全在肌層）。<br>👉 子宮變大、經血增加、可能稍降低生育力。'],
  subs:['漿膜下肌瘤 FIGO 5–7','Subserosal · ICD-10 D25.2','往子宮外長（5＝≥50% 在肌層、6＝<50%、7＝帶蒂）。<br>👉 <b>壓迫症狀</b>：壓膀胱→頻尿、壓直腸→便秘；帶蒂者可能<b>扭轉</b>造成急性腹痛。對生育力影響小。'],
  other:['其他 FIGO 8','Other (e.g. cervical, parasitic)','例如長在<b>子宮頸</b>的肌瘤，可能影響手術方式或生產。']
};
if(my){
  $$('[data-my]').forEach(b=>b.addEventListener('click',()=>{
    $$('[data-my]').forEach(x=>x.classList.toggle('on',x===b));
    $$('.fib',my).forEach(f=>{f.style.transition='opacity .3s';f.style.opacity=f.dataset.g===b.dataset.my?1:.15;});
    const t=myInfo[b.dataset.my]; info('#myoma-info',t[0],t[1],t[2]);
  }));
}

/* tube segments */
const tb = put('tube-svg', uterusSVG({extra:`<path data-seg="interstitial" d="M318,124 L340,134" stroke="#c2457a" stroke-width="6" stroke-linecap="round"/>
  ${lbl(220,60,'壺腹部','Ampulla')}${lbl(300,80,'峽部','Isthmus')}${lbl(70,232,'繖部','Fimbria','middle')}${lbl(356,100,'間質部','Interstitial','start')}${lbl(206,256,'卵巢','Ovary')}`}));
const segInfo = {
  interstitial:['間質部','Interstitial (intramural)','最窄的一段，<b>埋在子宮壁內</b>，開口於子宮腔（tubal ostium）。'],
  isthmus:['峽部','Isthmus','靠近子宮、細而肌肉較厚的一段。'],
  ampulla:['壺腹部','Ampulla','管徑較粗、最長的一段。<b>受精通常發生在這裡</b>，也是<b>子宮外孕最常見</b>的位置。'],
  infund:['漏斗部・繖部','Infundibulum & Fimbriae','喇叭狀開口<b>直接開向腹腔</b>，邊緣有手指狀的繖毛負責「撿卵」。'],
  ovary:['卵巢','Ovary','約 ≤ 5×3×3 cm，外層皮質含各階段濾泡、內層髓質含血管。卵母細胞數量：胚胎 20 週約 600–700 萬 → 出生 100–200 萬 → 青春期約 30 萬 → 停經時幾乎耗盡（Berek Fig. 7.10）。']
};
if(tb){
  $$('#tube .btn[data-seg]').forEach(b=>b.addEventListener('click',()=>{
    $$('#tube .btn[data-seg]').forEach(x=>x.classList.toggle('on',x===b));
    const k=b.dataset.seg;
    $$('svg [data-seg]',tb).forEach(s=>{s.style.transition='opacity .3s, filter .3s'; s.style.opacity = s.dataset.seg===k?1:.2; s.style.filter = s.dataset.seg===k?'drop-shadow(0 0 6px #e0603f)':'';});
    $$('svg [data-k=ovary]',tb).forEach(o=>o.style.opacity = k==='ovary'?1:.3);
    if(k==='ovary') $$('svg [data-seg]',tb).forEach(s=>s.style.opacity=.2);
    const t=segInfo[k]; info('#tube-info',t[0],t[1],t[2]);
  }));
}

/* fertilization journey */
const jPath = 'M194,188 C170,178 142,182 128,178 C140,152 172,120 212,116 C252,114 290,114 316,122 L340,134 C362,150 384,170 398,186 C406,196 408,172 412,156';
const ect = [[212,116,'壺腹部 ~70%'],[290,115,'峽部'],[340,134,'間質部/角'],[206,202,'卵巢'],[400,366,'子宮頸'],[120,320,'腹腔']]
  .map(([x,y,t])=>`<g class="ectm" opacity="0"><circle cx="${x}" cy="${y}" r="12" fill="#d0463a" fill-opacity=".25" stroke="#d0463a" stroke-width="3"/><text x="${x}" y="${y-18}" text-anchor="middle" font-size="14" font-weight="800" fill="#d0463a">${t}</text></g>`).join('');
const jr = put('journey-svg', uterusSVG({extra:`<path id="jpath" d="${jPath}" fill="none" stroke="#6b2d5c" stroke-width="2.5" stroke-dasharray="5 6" opacity=".6"/>
  <g id="sperm" opacity="0">${[0,1,2,3].map(i=>`<g><path d="M0,0 q-6,-3 -12,0 t-12,0" stroke="#2f78c4" stroke-width="2" fill="none"/><ellipse rx="4" ry="3" fill="#2f78c4"/><animateMotion dur="2.4s" begin="${i*.5}s" repeatCount="indefinite" rotate="auto-reverse" keyPoints="0.75;0.3" keyTimes="0;1" calcMode="linear" path="${jPath}"/></g>`).join('')}</g>
  ${ect}<g id="cell"></g><circle id="follicle" cx="196" cy="188" r="10" fill="#fff6d8" stroke="#c99434" stroke-width="2"/>`}));
const stages = [
  [0,.12,'Day 0　排卵 Ovulation','成熟濾泡破裂，卵子（帶著周圍細胞）被釋出，由<b>繖部</b>撿進輸卵管。','oocyte'],
  [.12,.3,'Day 0–1　受精 Fertilization','精子從陰道 → 子宮頸 → 子宮腔 → 輸卵管，與卵子在<b>壺腹部</b>相遇。卵子排出後大約只能存活 12–24 小時。','zygote'],
  [.3,.55,'Day 1–3　卵裂 Cleavage','受精卵一邊分裂（2→4→8 細胞），一邊靠<b>纖毛擺動</b>與平滑肌蠕動往子宮移動。','cleave'],
  [.55,.75,'約 Day 4　桑椹胚 Morula','16–32 個細胞的實心球，通過<b>峽部、間質部</b>進入子宮腔。','morula'],
  [.75,.9,'Day 4–5　囊胚 Blastocyst','中間出現空腔，分成內細胞團（未來的胚胎）與滋養層（未來的胎盤）。','blast'],
  [.9,1.01,'Day 6–7　著床 Implantation','囊胚貼上並侵入<b>子宮內膜</b>，通常在子宮體後壁、靠近子宮底。','implant']
];
const cellIcon = k=>({
  oocyte:'<circle r="13" fill="#fff6d8" stroke="#c99434" stroke-width="3"/><circle r="6" fill="#f3d98a"/>',
  zygote:'<circle r="13" fill="#fff6d8" stroke="#6b2d5c" stroke-width="3"/><circle cx="-4" r="3.5" fill="#6b2d5c"/><circle cx="4" r="3.5" fill="#2f78c4"/>',
  cleave:'<circle r="13" fill="#fff6d8" stroke="#6b2d5c" stroke-width="2"/><circle cx="-5" cy="-4" r="5" fill="#f1c6d8"/><circle cx="5" cy="-4" r="5" fill="#f1c6d8"/><circle cx="-5" cy="5" r="5" fill="#f1c6d8"/><circle cx="5" cy="5" r="5" fill="#f1c6d8"/>',
  morula:'<circle r="13" fill="#fff6d8" stroke="#6b2d5c" stroke-width="2"/>'+[[-6,-6],[0,-7],[6,-6],[-7,0],[0,0],[7,0],[-6,6],[0,7],[6,6]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.6" fill="#e9a6c0"/>`).join(''),
  blast:'<circle r="15" fill="#fbe7ef" stroke="#6b2d5c" stroke-width="3"/><circle r="10" fill="#fff"/><circle cx="-5" cy="-6" r="6" fill="#c2457a"/>',
  implant:'<circle r="15" fill="#fbe7ef" stroke="#d0463a" stroke-width="3"/><circle cx="-5" cy="-6" r="6" fill="#c2457a"/><circle r="22" fill="none" stroke="#d0463a" stroke-width="2"><animate attributeName="r" values="15;26;15" dur="1.6s" repeatCount="indefinite"/></circle>'
}[k]);
let jT=0, jPlay=null;
function jApply(){
  if(!jr) return; const svg=jr.querySelector('svg'), p=svg.querySelector('#jpath'), L=p.getTotalLength();
  const pt=p.getPointAtLength(L*Math.min(jT,1)); const st=stages.find(s=>jT>=s[0]&&jT<s[1])||stages[5];
  svg.querySelector('#cell').innerHTML=`<g transform="translate(${pt.x},${pt.y})">${cellIcon(st[4])}</g>`;
  svg.querySelector('#sperm').setAttribute('opacity', jT>.08&&jT<.32?1:0);
  svg.querySelector('#follicle').setAttribute('opacity', jT<.05?1:.25);
  $('#journey-info').innerHTML=`<h3>${st[2]}</h3><p>${st[3]}</p>`;
  $('#journey-range').value=jT*1000;
}
if(jr){
  $('#journey-range').addEventListener('input',e=>{jT=e.target.value/1000; jApply();});
  $('#journey-play').addEventListener('click',()=>{ if(jPlay){cancelAnimationFrame(jPlay);jPlay=null;return;} if(jT>=1) jT=0; let last=performance.now();
    (function f(now){ jT=Math.min(1,jT+(now-last)/14000); last=now; jApply(); if(jT<1) jPlay=requestAnimationFrame(f); else jPlay=null; })(last); });
  $('#journey-ect').addEventListener('click',e=>{e.target.classList.toggle('on'); const on=e.target.classList.contains('on'); $$('.ectm',jr).forEach(m=>m.setAttribute('opacity',on?1:0));});
  jApply();
}

/* transformation zone across life */
const tzStages = [
  {name:'新生兒 Neonatal', cur:100, crop:'0% 0%', txt:'出生時受母體雌激素影響，柱狀上皮可延伸到外子宮頸。這時的交界就是<b>「原始」鱗狀柱狀交界</b>（original SCJ）。'},
  {name:'青春期 Adolescence', cur:72, crop:'100% 0%', txt:'青春期後，陰道變酸，外露的柱狀上皮開始被鱗狀上皮取代（<b>化生</b>）。懷孕或口服避孕藥時，柱狀上皮可能再度外翻（eversion）。'},
  {name:'生育期 Reproductive age', cur:44, crop:'0% 100%', txt:'化生持續進行，<b>轉化區＝原始 SCJ 與目前 SCJ 之間</b>的這圈範圍變寬。這圈就是 HPV 最喜歡攻擊、也是抹片必須刷到的地方。'},
  {name:'停經後 Postmenopausal', cur:0, crop:'100% 100%', txt:'雌激素下降，子宮頸萎縮，<b>SCJ 與轉化區縮進子宮頸管內</b>——從外面看不到。'}
];
function tzDraw(i){
  const s=tzStages[i], orig = i===3?0:118, cur=s.cur;
  $('#tz-svg').innerHTML = `
   <defs><pattern id="sq" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#f4c7cf"/><path d="M0,7 H14 M7,0 V14" stroke="#e9aab6" stroke-width="1"/></pattern>
   <pattern id="col" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#c8384f"/><circle cx="4" cy="4" r="2" fill="#a92a40"/></pattern></defs>
   <circle cx="210" cy="210" r="190" fill="url(#sq)" stroke="#c2457a" stroke-width="3"/>
   <circle cx="210" cy="210" r="${orig}" fill="#f8b88c" fill-opacity="${i===0?0:.75}" style="transition:r .8s"/>
   <circle cx="210" cy="210" r="${cur}" fill="url(#col)" style="transition:r .8s"/>
   ${orig?`<circle cx="210" cy="210" r="${orig}" fill="none" stroke="#1f1b2d" stroke-width="2.5" stroke-dasharray="8 6"/>`:''}
   ${cur?`<circle cx="210" cy="210" r="${cur}" fill="none" stroke="#fff" stroke-width="3"/>`:''}
   <ellipse cx="210" cy="210" rx="16" ry="10" fill="#3a1424"/>
   <g font-size="15" font-weight="800">
    ${orig?`<text x="210" y="${210-orig-8}" text-anchor="middle" fill="#1f1b2d">原始 SCJ</text>`:''}
    ${cur>20?`<text x="210" y="${210+cur-10}" text-anchor="middle" fill="#fff">目前 SCJ</text>`:''}
    ${i>0&&i<3?`<text x="${210+(orig+cur)/2}" y="214" text-anchor="middle" fill="#8a3a14">轉化區</text>`:''}
    ${i===3?`<text x="210" y="250" text-anchor="middle" fill="#6b2d5c">SCJ 與轉化區已縮入管內</text>`:''}
   </g>
   <g font-size="13" fill="#4a4560"><rect x="10" y="390" width="14" height="14" fill="url(#sq)"/><text x="30" y="402">鱗狀上皮</text>
   <rect x="110" y="390" width="14" height="14" fill="#c8384f"/><text x="130" y="402">柱狀上皮</text>
   <rect x="210" y="390" width="14" height="14" fill="#f8b88c"/><text x="230" y="402">轉化區（化生）</text></g>`;
  $('#tz-crop').style.backgroundPosition=s.crop;
  $('#tz-info').innerHTML=`<h3>${s.name}</h3><p>${s.txt}</p>`;
}
if($('#tz-svg')){ $('#tz-range').addEventListener('input',e=>tzDraw(+e.target.value)); tzDraw(2); }

/* conization / LEEP */
function coneDraw(mode){ window.__leepId=(window.__leepId||0)+1;
  const young = mode==='young';
  const cone = young ? 'M236,420 C262,446 290,456 320,458 C350,456 378,446 404,420 L320,330 Z' : 'M296,458 L320,170 L344,458 Z';
  const tz = young ? `<path d="M256,436 C280,450 298,455 312,456 M328,456 C342,455 360,450 384,436" stroke="#f39a5c" stroke-width="12" fill="none" stroke-linecap="round"/>`
                   : `<rect x="306" y="290" width="7" height="150" fill="#f39a5c"/><rect x="327" y="290" width="7" height="150" fill="#f39a5c"/>`;
  $('#cone-svg').innerHTML = `
   <path d="M200,20 L200,300 C200,400 250,450 312,456 L312,60 L328,60 L328,456 C390,450 440,400 440,300 L440,20 Z" fill="#f4c7cf" stroke="#c2457a" stroke-width="3"/>
   <path d="M200,300 C160,312 124,360 112,600 M440,300 C480,312 516,360 528,600" fill="none" stroke="#c2457a" stroke-width="5"/>
   <path d="M200,300 C200,400 250,450 312,456 M440,300 C440,400 390,450 328,456" stroke="#e9a6b8" stroke-width="6" fill="none"/>
   <path d="M312,60 L312,${young?446:456} M328,60 L328,${young?446:456}" stroke="#c8384f" stroke-width="6"/>
   ${tz}
   <g id="cone-g"><path d="${cone}" fill="#e0603f" fill-opacity=".2" stroke="#e0603f" stroke-width="4" stroke-dasharray="1000" stroke-dashoffset="1000"><animate attributeName="stroke-dashoffset" from="1000" to="0" dur="1.2s" fill="freeze"/></path></g>
   <g id="loop" opacity="0"></g>
   <g font-size="16" font-weight="800">
    <text x="320" y="44" text-anchor="middle" fill="#6b2d5c">↑ 子宮腔方向</text>
    <text x="340" y="80" fill="#6b2d5c">內口 Internal os</text>
    <text x="340" y="492" fill="#6b2d5c">外口 External os</text>
    <text x="60" y="292" fill="#c2457a">陰道穹窿 Fornix</text>
    <text x="${young?150:348}" y="${young?476:250}" fill="#b5531f">轉化區 TZ</text>
    <text x="302" y="160" text-anchor="end" fill="#a52f5f" font-size="14">子宮頸管（柱狀上皮）→</text>
    <text x="300" y="580" text-anchor="middle" fill="#7d7891">（陰道）</text>
   </g>`;
  info('#cone-info', young?'淺而寬的圓錐':'窄而深的圓錐', young?'Shallow, wide cone':'Narrow, deep cone',
    young ? '年輕女性的轉化區在<b>外子宮頸表面</b>→ 切除範圍要「寬」才能涵蓋整圈轉化區，但不需要太深，保留子宮頸長度。'
          : '停經後轉化區<b>縮進子宮頸管</b>→ 切除要「深」才能把管內的轉化區拿乾淨，寬度則可以較窄。');
}
function leep(){
  const svg=$('#cone-svg'); const young=$('[data-cone].on').dataset.cone==='young';
  const g=svg.querySelector('#loop'); const r = young?124:52, cx=320, cy=452, depth = young?122:282;
  g.setAttribute('opacity',1);
  g.innerHTML=`<path d="M${-r},0 Q0,${-depth*2} ${r},0" fill="none" stroke="#1f1b2d" stroke-width="4"/><line x1="0" y1="${-depth*0+30}" x2="0" y2="160" stroke="#555" stroke-width="8"/><circle r="5" cx="${-r}" fill="#ffcf3f"><animate attributeName="r" values="3;8;3" dur=".2s" repeatCount="indefinite"/></circle>`;
  let t0=performance.now(); const myId=window.__leepId;
  (function f(now){ if(myId!==window.__leepId) return; const k=Math.min(1,(now-t0)/2200);
    g.setAttribute('transform',`translate(${cx},${cy}) scale(${1-k*.02},1)`);
    const cg=svg.querySelector('#cone-g'); cg.setAttribute('transform',`translate(0,${k>.7?(k-.7)*500:0})`);
    if(k<1) requestAnimationFrame(f); else {g.setAttribute('opacity',0);} })(t0);
}
if($('#cone-svg')){
  coneDraw('young');
  $$('[data-cone]').forEach(b=>b.addEventListener('click',()=>{$$('[data-cone]').forEach(x=>x.classList.toggle('on',x===b)); coneDraw(b.dataset.cone);}));
  const cp=$('#cone-play'); if(cp) cp.addEventListener('click',leep);
}

/* endometrial sampling */
const pip = put('pipelle-svg', uterusSVG({extra:`
  <path id="pip-tube" d="M400,560 L400,374 L400,262 L400,150" stroke="#2c6aa0" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="410" stroke-dashoffset="410"/>
  <g id="pip-bits" opacity="0">${[0,1,2,3,4].map(i=>`<circle cx="400" r="3.5" fill="#a52f5f"><animate attributeName="cy" values="${160+i*10};360" dur="1.4s" begin="${i*.25}s" repeatCount="indefinite"/></circle>`).join('')}</g>
  <g id="pip-marks" font-size="15" font-weight="800" fill="#6b2d5c">
   <text x="440" y="380">外口 External os</text><text x="440" y="268">內口 Internal os</text><text x="440" y="166">子宮腔 Cavity</text>
  </g>`}));
const pipSteps = [
  [0,'① 準備','放入窺陰器、看到子宮頸並消毒；必要時用子宮頸鉗穩定子宮頸。'],
  [190,'② 通過外口','細管（直徑約 3 mm）對準<b>外口</b>放入。'],
  [300,'③ 通過子宮頸管與內口','沿著約 2–3 cm 的子宮頸管前進，穿過較緊的<b>內口</b>——這一步最容易痛。'],
  [400,'④ 進入子宮腔、抽吸','到達子宮底後，拉動內芯產生<b>負壓</b>，一邊旋轉、一邊前後移動，吸取內膜組織。'],
  [410,'⑤ 取出送病理','組織送病理檢查，評估是否有內膜增生或癌。']
];
let pipTimer=null;
function pipRun(){
  const tube=$('#pip-tube'), bits=$('#pip-bits'); clearTimeout(pipTimer); let i=0;
  (function step(){ const s=pipSteps[i]; tube.style.transition='stroke-dashoffset 1.2s ease'; tube.style.strokeDashoffset = 410 - s[0];
    bits.setAttribute('opacity', i===3?1:0); info('#pip-info',s[1],'',s[2]);
    i++; if(i<pipSteps.length) pipTimer=setTimeout(step,2600); })();
}
if(pip){ info('#pip-info','門診就能做的內膜切片','Office endometrial biopsy','按「播放步驟」看細管怎麼走。'); $('#pip-play').addEventListener('click',pipRun); $('#pipelle').addEventListener('enter',()=>setTimeout(pipRun,500)); }
})();
