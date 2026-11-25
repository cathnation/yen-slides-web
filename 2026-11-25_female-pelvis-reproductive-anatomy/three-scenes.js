/* three.js anatomical schematics (not to scale) — lazy-initialised when the slide is entered */
(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
if(!window.THREE){
  ['pel3d','floor3d','ut3d'].forEach(id=>{const e=document.getElementById(id); if(e) e.innerHTML='<div style="display:flex;height:100%;align-items:center;justify-content:center;color:#ccc;font-size:22px;text-align:center">3D 模型需要網路載入 three.js<br>（請連線後重新整理）</div>';});
  return;
}
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const COL={ant:0x3d8be0, mid:0xe0679a, post:0xb5773a, bone:0xeadcbc, floor:0xff8a5c, ovary:0xf2dcae, lig:0xc9a46a, memb:0xffcf66};

function mat(color,opts={}){ return new THREE.MeshPhysicalMaterial(Object.assign({color, roughness:.45, metalness:0, clearcoat:.5, clearcoatRoughness:.35},opts)); }
function tube(points,r,color,opts={}){ const c=new THREE.CatmullRomCurve3(points.map(p=>V(...p))); return new THREE.Mesh(new THREE.TubeGeometry(c,80,r,20,false), mat(color,opts)); }
function label(zh,en,color='#ffffff',scale=1){
  const cv=document.createElement('canvas'); cv.width=512; cv.height=150; const g=cv.getContext('2d');
  g.fillStyle='rgba(20,16,32,.72)'; const w=Math.max(g.measureText?220:220, 40);
  g.font='800 56px "Noto Sans TC","Microsoft JhengHei",sans-serif'; const tw=Math.max(g.measureText(zh).width, (g.font='500 34px sans-serif', g.measureText(en).width));
  g.beginPath(); const x0=256-tw/2-22; g.roundRect ? g.roundRect(x0,8,tw+44,134,26) : g.rect(x0,8,tw+44,134); g.fill();
  g.textAlign='center'; g.fillStyle=color; g.font='800 56px "Noto Sans TC","Microsoft JhengHei",sans-serif'; g.fillText(zh,256,70);
  g.fillStyle='#d8d0ea'; g.font='500 34px "Noto Sans TC",sans-serif'; g.fillText(en,256,120);
  const t=new THREE.CanvasTexture(cv); t.anisotropy=4;
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t, depthTest:false, transparent:true}));
  s.scale.set(5.6*scale,1.64*scale,1); s.renderOrder=10; return s;
}
function lathe(profile,color,opts){ return new THREE.Mesh(new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),64), mat(color,Object.assign({side:THREE.DoubleSide},opts))); }

function makeScene(el, camPos){
  const w=el.clientWidth, h=el.clientHeight;
  const renderer=new THREE.WebGLRenderer({antialias:true, alpha:true}); renderer.setPixelRatio(Math.min(2,devicePixelRatio)); renderer.setSize(w,h);
  renderer.outputEncoding = THREE.sRGBEncoding;
  el.style.background='radial-gradient(circle at 50% 40%, #3b2d58 0%, #1a1529 70%)';
  el.appendChild(renderer.domElement);
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(36,w/h,.1,200); camera.position.copy(camPos);
  const controls=new THREE.OrbitControls(camera, renderer.domElement); controls.enableDamping=true; controls.dampingFactor=.08;
  scene.add(new THREE.HemisphereLight(0xfff4ff,0x2a2040,.75));
  const d=new THREE.DirectionalLight(0xffffff,.9); d.position.set(10,18,14); scene.add(d);
  const rim=new THREE.PointLight(0xff9ad0,.8,80); rim.position.set(-14,6,-12); scene.add(rim);
  const S={renderer,scene,camera,controls,tick:[],camTarget:null};
  S.goTo=(pos)=>{S.camTarget=pos.clone();};
  function loop(t){
    if(el.closest('.slide').classList.contains('active')){
      if(S.camTarget){ camera.position.lerp(S.camTarget,.08); if(camera.position.distanceTo(S.camTarget)<.05) S.camTarget=null; }
      S.tick.forEach(f=>f(t)); controls.update(); renderer.render(scene,camera);
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  (window.__scenes=window.__scenes||{})[el.id]=S;
  return S;
}
function lazy(slideId, fn){ const s=document.getElementById(slideId); if(!s) return; let done=false;
  const go=()=>{ if(done) return; done=true; setTimeout(fn,60); };
  s.addEventListener('enter',go); if(s.classList.contains('active')) go(); }
const tween=(obj,key,to,ms=700)=>{ const from=obj[key], t0=performance.now(); (function f(n){const k=Math.min(1,(n-t0)/ms), e=1-Math.pow(1-k,3); obj[key]=from+(to-from)*e; if(k<1) requestAnimationFrame(f);})(t0); };

/* ======================= 1. pelvis + three rooms ======================= */
lazy('pel3d-slide', ()=>{
  const el=$('#pel3d'); const S=makeScene(el, V(32,2,0)); const {scene}=S;
  const bones=new THREE.Group(), floor=new THREE.Group(), A=new THREE.Group(), M=new THREE.Group(), P=new THREE.Group();
  scene.add(floor,A,M,P);   // bony pelvis removed (v2)
  const boneM=mat(COL.bone,{roughness:.7,clearcoat:.1});
  // pelvic brim (inlet) tilted ~55°, anterior lower
  const brim=new THREE.Mesh(new THREE.TorusGeometry(5.4,.3,16,80),mat(COL.bone,{roughness:.7,transparent:true,opacity:.55})); brim.scale.set(1.05,1,.9); brim.rotation.x=Math.PI/2-0.95; brim.position.set(0,1.2,0.2); bones.add(brim);
  // iliac wings (partial shells)
  [-1,1].forEach(s=>{ const g=new THREE.SphereGeometry(6.5,32,16,0,Math.PI*.55,Math.PI*.18,Math.PI*.3); const m=new THREE.Mesh(g,mat(COL.bone,{roughness:.7,side:THREE.DoubleSide,transparent:true,opacity:.22,depthWrite:false}));
    m.rotation.y = s>0 ? -Math.PI*.28 : Math.PI*.72; m.position.set(0,1.5,-.6); bones.add(m); });
  // sacrum + coccyx (curved, concave anteriorly)
  bones.add(tube([[0,5.2,-5.2],[0,3,-6.1],[0,0,-6.0],[0,-2.6,-5.0]],1.25,COL.bone,{roughness:.7}));
  bones.add(tube([[0,-2.6,-5.0],[0,-3.8,-4.1],[0,-4.6,-3.0]],.45,COL.bone,{roughness:.7}));
  // pubic symphysis & rami, ischial tuberosities/spines
  const sym=new THREE.Mesh(THREE.CapsuleGeometry ? new THREE.CapsuleGeometry(.45,1.6,8,16):new THREE.CylinderGeometry(.45,.45,2.4,16),boneM); sym.position.set(0,-2.6,5.0); sym.rotation.x=.5; bones.add(sym);
  [-1,1].forEach(s=>{ bones.add(tube([[0,-2.9,5.0],[2.2*s,-4.0,3.6],[3.6*s,-5.2,1.2],[3.4*s,-4.6,-.4]],.42,COL.bone,{roughness:.7}));
    const sp=new THREE.Mesh(new THREE.ConeGeometry(.35,1.2,12),boneM); sp.position.set(3.6*s,-2.3,-2.2); sp.rotation.z=s*Math.PI/2; bones.add(sp); });
  // pelvic floor (levator bowl with hiatus)
  const lev=lathe([[1.5,-5.2],[2.6,-4.9],[4.0,-4.1],[5.2,-2.8],[5.6,-2.0]],COL.floor,{transparent:true,opacity:.42,roughness:.8});
  lev.scale.set(.9,1,1.15); lev.position.z=.2; floor.add(lev);
  // anterior: bladder + urethra
  const bl=new THREE.Mesh(new THREE.SphereGeometry(2.3,48,32),mat(COL.ant)); bl.scale.set(1.15,.85,1); bl.position.set(0,-1.8,3.1); A.add(bl);
  A.add(tube([[0,-3.6,3.0],[0,-5.0,3.3],[0,-6.4,3.6]],.32,COL.ant));
  // middle: uterus (pear), cervix, vagina, tubes, ovaries
  const ut=lathe([[0,-1.6],[.9,-1.6],[1.0,-0.6],[1.4,0.4],[2.0,1.8],[2.25,2.9],[1.9,3.6],[1.1,4.0],[0,4.1]],COL.mid);
  ut.scale.set(1,1,.62); const utG=new THREE.Group(); utG.add(ut); utG.position.set(0,-2.0,0.0); utG.rotation.x=0.75; utG.scale.setScalar(1.15); M.add(utG);
  [-1,1].forEach(s=>{ const tb=tube([[2.0*s,3.3,0],[3.6*s,3.5,-.4],[5.2*s,3.0,-1.4],[5.8*s,1.8,-2.2]],.28,COL.mid); utG.add(tb);
    const ov=new THREE.Mesh(new THREE.SphereGeometry(.9,24,16),mat(COL.ovary)); ov.scale.set(1.4,.8,.8); ov.position.set(4.6*s,1.6,-2.6); utG.add(ov); });
  M.add(tube([[0,-3.0,-.9],[0,-4.6,.2],[0,-6.4,1.6]],.85,COL.mid,{transparent:true,opacity:.9}));
  // posterior: rectum + anal canal
  P.add(tube([[0,5,-4.2],[0,2.5,-4.6],[0,-.5,-4.3],[0,-3.4,-3.0],[0,-4.8,-1.5],[0,-6.6,-.6]],1.0,COL.post));
  // labels
  const lab=[[label('膀胱','Bladder','#8fc0f0'),A,V(0,-0.2,5.6)],[label('子宮','Uterus','#f3a9c8'),M,V(0,3.2,1.8)],[label('直腸','Rectum','#e3b98a'),P,V(0,3.6,-6.6)],
             [label('陰道','Vagina','#f3a9c8',.8),M,V(0,-6.8,0.2)],[label('提肛肌','Levator ani','#ffb48f',.8),floor,V(5.2,-4.6,0)],[label('薦骨','Sacrum','#f1e4c4',.8),bones,V(0,1.5,-8.3)],[label('恥骨聯合','Pubic symphysis','#f1e4c4',.75),bones,V(0,-1.0,7.0)]];
  lab.forEach(([s,g,p])=>{s.position.copy(p); g.add(s);});
  S.controls.target.set(0,-0.5,0);
  const views={side:V(32,1,0), front:V(0,1,33), top:V(0,34,-.8)};
  $$('[data-p3v]').forEach(b=>b.addEventListener('click',()=>{ $$('[data-p3v]').forEach(x=>x.classList.toggle('on',x===b)); S.goTo(views[b.dataset.p3v]); }));
  let exploded=false;
  $$('[data-p3t]').forEach(b=>b.addEventListener('click',()=>{
    const k=b.dataset.p3t;
    if(k==='explode'){ exploded=!exploded; b.classList.toggle('on',exploded); tween(A.position,'z',exploded?5:0); tween(P.position,'z',exploded?-5:0); }
    if(k==='bone'){ bones.visible=!bones.visible; b.classList.toggle('on',bones.visible); }
    if(k==='floor'){ floor.visible=!floor.visible; b.classList.toggle('on',floor.visible); }
  }));
});

/* ======================= 2. pelvic floor exploded ======================= */
lazy('floor3d-slide', ()=>{
  const el=$('#floor3d'); const S=makeScene(el, V(12,-24,17)); const {scene}=S;
  const L1=new THREE.Group(), L2=new THREE.Group(), L3=new THREE.Group(), canals=new THREE.Group(), frame=new THREE.Group();
  scene.add(L1,L2,L3,canals,frame);
  const base={L1:0, L2:1.0, L3:2.2};
  // bony frame (diamond: pubis–ischial tuberosities–coccyx) for orientation
  const fm=mat(COL.bone,{roughness:.7});
  frame.add(tube([[0,-.6,5.4],[2.6,-.6,3.2],[4.6,-.6,0],[2.4,-.6,-3.6],[0,-.6,-5.2]],.28,COL.bone,{roughness:.7}));
  frame.add(tube([[0,-.6,5.4],[-2.6,-.6,3.2],[-4.6,-.6,0],[-2.4,-.6,-3.6],[0,-.6,-5.2]],.28,COL.bone,{roughness:.7}));
  [[0,-.6,5.4],[4.6,-.6,0],[-4.6,-.6,0],[0,-.6,-5.2]].forEach(p=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.55,16,12),fm); m.position.set(...p); frame.add(m);});
  // Layer 1: superficial perineal muscles
  const m1=0xe56b8f;
  [-1,1].forEach(s=>{ L1.add(tube([[4.3*s,0,.3],[2.8*s,0,2.6],[.9*s,0,4.6]],.36,m1)); // ischiocavernosus
    L1.add(tube([[.25*s,0,4.0],[1.35*s,0,2.8],[1.45*s,0,1.3],[1.0*s,0,.1],[.2*s,0,-.4]],.34,m1)); }); // bulbocavernosus
  L1.add(tube([[-4.3,0,-.2],[-2,0,-.35],[0,0,-.4],[2,0,-.35],[4.3,0,-.2]],.3,m1)); // superficial transverse perineal
  const pb=new THREE.Mesh(new THREE.SphereGeometry(.6,20,16),mat(0xb2456b)); pb.position.set(0,0,-.4); L1.add(pb);
  const eas=new THREE.Mesh(new THREE.TorusGeometry(.95,.3,14,40),mat(m1)); eas.rotation.x=Math.PI/2; eas.position.set(0,0,-2.4); L1.add(eas);
  // Layer 2: perineal membrane (triangle with openings)
  const sh=new THREE.Shape(); sh.moveTo(0,-5.0); sh.lineTo(4.4,.2); sh.lineTo(-4.4,.2); sh.lineTo(0,-5.0);
  const h1=new THREE.Path(); h1.absarc(0,-3.3,.42,0,Math.PI*2,false); sh.holes.push(h1);
  const h2=new THREE.Path(); h2.absellipse(0,-1.6,.85,1.0,0,Math.PI*2,false); sh.holes.push(h2);
  const memb=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.18,bevelEnabled:false}),mat(COL.memb,{transparent:true,opacity:.8,side:THREE.DoubleSide}));
  memb.rotation.x=-Math.PI/2; L2.add(memb);
  // Layer 3: levator ani bowl (hiatus elongated)
  const lev=lathe([[1.4,0],[2.4,.4],[3.8,1.3],[5.0,2.6],[5.6,3.6]],COL.floor,{transparent:true,opacity:.6,roughness:.75});
  lev.scale.set(.85,1,1.22); lev.position.z=.6; L3.add(lev);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.45,.12,10,60),mat(0xffb48f)); ring.rotation.x=Math.PI/2; ring.scale.set(.85,1.22,1); ring.position.set(0,0,.6); L3.add(ring);
  // canals through all layers
  const cyl=(r,c,z)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r*.8,r*.8,1,24,1,true),mat(c,{side:THREE.DoubleSide,transparent:true,opacity:.45,depthWrite:false})); m.position.z=z; canals.add(m); return m;};
  const cU=cyl(.3,COL.ant,3.3), cV=cyl(.75,COL.mid,1.6), cA=cyl(.6,COL.post,-2.4);
  const labs=[[label('① 淺層會陰肌','Superficial perineal','#f6a8c2',.85),L1,V(-6.6,0,1.5)],[label('② 會陰膜','Perineal membrane','#ffd27a',.85),L2,V(-6.6,0,-1.6)],[label('③ 提肛肌','Levator ani','#ff9f80',.85),L3,V(-7.2,3,-1)],
    [label('尿道','Urethra','#8fc0f0',.6),canals,V(.9,-1.6,4.6)],[label('陰道','Vagina','#f3a9c8',.6),canals,V(2.2,-1.6,1.9)],[label('肛門','Anus','#e3b98a',.6),canals,V(1.8,-1.6,-3.2)],
    [label('會陰體','Perineal body','#f6a8c2',.6),L1,V(0,-1.1,-.9)],[label('恥骨','Pubis','#f1e4c4',.6),frame,V(0,-1.4,6.6)],[label('尾骨','Coccyx','#f1e4c4',.6),frame,V(0,-1.4,-6.4)]];
  labs.forEach(([s,g,p])=>{s.position.copy(p); g.add(s);});
  S.controls.target.set(0,2.2,0);
  let k=.7; $("#floor3d-range").value=70;
  function layout(){ const sp=1+k*2.2; L1.position.y=base.L1*sp; L2.position.y=base.L2*sp; L3.position.y=base.L3*sp;
    const top=L3.position.y+3.6, bot=-1.2; [cU,cV,cA].forEach(c=>{c.scale.y=top-bot; c.position.y=(top+bot)/2;}); }
  layout();
  $('#floor3d-range').addEventListener('input',e=>{k=e.target.value/100; layout();});
  $('#floor3d-slide').addEventListener('enter',()=>{ const r=$('#floor3d-range'); let v=0; const t=setInterval(()=>{v+=2; r.value=v; k=v/100; layout(); if(v>=70) clearInterval(t);},20); });
  const all=[L1,L2,L3];
  const setOp=(g,o)=>g.traverse(m=>{ if(m.material && !(m instanceof THREE.Sprite)){ m.material.transparent=true; if(m.userData.o===undefined) m.userData.o=m.material.opacity; m.material.opacity = o<1? .08 : m.userData.o; } if(m instanceof THREE.Sprite) m.visible = o>=1; });
  $$('[data-f3]').forEach(b=>b.addEventListener('click',()=>{ $$('[data-f3]').forEach(x=>x.classList.toggle('on',x===b)); const n=+b.dataset.f3; all.forEach((g,i)=>setOp(g, n===0||n===i+1 ? 1 : 0)); }));
  S.tick.push(t=>{ L3.children[1].material.emissive=new THREE.Color(0x552211).multiplyScalar(.5+.5*Math.sin(t/500)); });
});

/* ======================= 3. uterus + adnexa ======================= */
lazy('ut3d-slide', ()=>{
  const el=$('#ut3d'); const S=makeScene(el, V(0,1.5,30)); const {scene}=S;
  const root=new THREE.Group(); scene.add(root); root.rotation.x=.18;
  const ut=lathe([[0,-4.6],[1.1,-4.6],[1.25,-3.2],[1.35,-1.6],[1.9,-.6],[2.5,1.0],[2.65,2.4],[2.3,3.2],[1.3,3.7],[0,3.8]],COL.mid);
  ut.scale.set(1,1,.6); root.add(ut);
  root.add(tube([[0,-4.4,0],[0,-6.5,.4],[0,-8.4,1.2]],1.05,0xd76b98,{transparent:true,opacity:.85}));
  const ligs=new THREE.Group(), broad=new THREE.Group(); root.add(ligs,broad);
  const egg=new THREE.Mesh(new THREE.SphereGeometry(.28,20,16),new THREE.MeshStandardMaterial({color:0xfff3b0,emissive:0xffcc55,emissiveIntensity:.9})); egg.visible=false; root.add(egg);
  let eggPath;
  [-1,1].forEach(s=>{
    root.add(tube([[2.1*s,2.9,0],[3.4*s,3.1,-.1],[4.6*s,3.0,-.5]],.28,COL.mid));            // isthmus
    root.add(tube([[4.6*s,3.0,-.5],[6.0*s,2.7,-1.1],[7.0*s,1.9,-1.8],[7.2*s,.9,-2.4]],.5,COL.mid)); // ampulla
    const fun=new THREE.Mesh(new THREE.ConeGeometry(1.0,1.3,24,1,true),mat(COL.mid,{side:THREE.DoubleSide})); fun.position.set(7.1*s,.2,-2.6); fun.rotation.z=Math.PI; fun.rotation.x=.4; root.add(fun);
    for(let i=0;i<9;i++){ const a=i/9*Math.PI*2; const f=tube([[7.1*s+Math.cos(a)*.9,-.35,-2.6+Math.sin(a)*.9],[7.1*s+Math.cos(a)*1.25,-.85,-2.6+Math.sin(a)*1.25]],.11,COL.mid); root.add(f); }
    const ov=new THREE.Mesh(new THREE.SphereGeometry(1,32,24),mat(COL.ovary,{roughness:.6})); ov.scale.set(1.5,.95,.95); ov.position.set(5.2*s,-.9,-3.0); root.add(ov);
    ligs.add(tube([[2.2*s,1.6,-.9],[3.4*s,.0,-2.2],[4.0*s,-.7,-2.8]],.17,COL.lig));                 // utero-ovarian
    ligs.add(tube([[6.4*s,-.6,-3.3],[8.2*s,1.2,-4.0],[10.2*s,3.0,-4.6]],.22,0xd0463a));             // infundibulopelvic
    ligs.add(tube([[2.4*s,2.0,.9],[4.6*s,.4,2.6],[7.8*s,-1.6,4.4],[9.6*s,-2.2,5.0]],.19,0x8cc66b));    // round
    // broad ligament: drape from tube to floor
    const g=new THREE.PlaneGeometry(1,1,24,12), pos=g.attributes.position;
    for(let i=0;i<pos.count;i++){ const u=pos.getX(i)+.5, v=pos.getY(i)+.5; const x=(2.3+u*6.5)*s, ytop=3.0-u*1.4, y=-4.6+(ytop+4.6)*v; const z=-.4-u*1.4+Math.sin(v*Math.PI)*.3; pos.setXYZ(i,x,y,z); }
    g.computeVertexNormals();
    broad.add(new THREE.Mesh(g,mat(0xc9b6ff,{transparent:true,opacity:.28,side:THREE.DoubleSide,depthWrite:false})));
    if(s<0) eggPath=new THREE.CatmullRomCurve3([V(5.2*s,-.5,-2.3),V(7.1*s,-.6,-2.6),V(7.2*s,.9,-2.4),V(7.0*s,1.9,-1.8),V(6.0*s,2.7,-1.1),V(4.6*s,3.0,-.5),V(3.4*s,3.1,-.1),V(2.1*s,2.9,0),V(.6*s,2.2,.05)]);
  });
  broad.visible=false;
  const labs=[[label('子宮','Uterus','#f3a9c8'),root,V(0,5.1,0)],[label('卵巢','Ovary','#f2dcae',.8),root,V(5.4,-2.6,-3)],[label('卵巢','Ovary','#f2dcae',.8),root,V(-5.4,-2.6,-3)],
    [label('輸卵管壺腹','Ampulla','#f3a9c8',.75),root,V(6.4,4.0,-1)],[label('繖部','Fimbriae','#f3a9c8',.7),root,V(-8.9,-.9,-2.6)],[label('子宮頸・陰道','Cervix · Vagina','#f3a9c8',.75),root,V(2.8,-7.2,1)],
    [label('骨盆漏斗韌帶','Infundibulopelvic lig.','#ff8f80',.7),ligs,V(10.6,4.1,-4.6)],[label('圓韌帶','Round lig.','#a8e08a',.7),ligs,V(9.6,-3.3,5.2)],[label('卵巢固有韌帶','Utero-ovarian lig.','#e6c28a',.7),ligs,V(-3.4,-1.6,-1)]];
  labs.forEach(([s,g,p])=>{s.position.copy(p); g.add(s);});
  const bl=label('闊韌帶','Broad ligament','#d9ccff',.8); bl.position.set(-6,-3,0); broad.add(bl);
  S.controls.target.set(0,0,0);
  const views={front:V(0,1.5,30), top:V(0,31,1.2), side:V(30,1.5,0)};
  $$('[data-u3]').forEach(b=>b.addEventListener('click',()=>{$$('[data-u3]').forEach(x=>x.classList.toggle('on',x===b)); S.goTo(views[b.dataset.u3]);}));
  let eggT=-1;
  $$('[data-u3t]').forEach(b=>b.addEventListener('click',()=>{
    const k=b.dataset.u3t;
    if(k==='lig'){ ligs.visible=!ligs.visible; b.classList.toggle('on',ligs.visible); }
    if(k==='broad'){ broad.visible=!broad.visible; b.classList.toggle('on',broad.visible); }
    if(k==='ovul'){ eggT=0; egg.visible=true; }
  }));
  S.tick.push(()=>{ if(eggT<0) return; eggT+=.0035; if(eggT>=1){eggT=-1; egg.visible=false; return;} egg.position.copy(eggPath.getPointAt(eggT)); egg.scale.setScalar(1+.25*Math.sin(eggT*60)); });
});
})();
