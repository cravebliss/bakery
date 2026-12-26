/* Chocolate Tower: a blocky 3D climbing game for Craveblisss. Needs three.js r128. */
"use strict";
window.ChocoTower=(()=>{
const T=THREE,STAGES=6,PER=10,R=9.5,STEP=.44,GRAV=30,JUMP=12.2,RUN=7.2,PR=.42,PH=2.3;
const THEME=[["Milk Chocolate",0x8a5033,0xc98a5c],["Strawberry Cream",0xff8fae,0xffd3df],["Caramel Crunch",0xd98f3d,0xffd58a],["Mint Truffle",0x5fbf9d,0xc9f2e0],["White Chocolate",0xf6e7cb,0xffffff],["Golden Sprinkle",0x5a2b18,0xffcf4d]];
const CSS=`#tower{position:absolute;inset:0;z-index:40;overflow:hidden;background:#ffd9e0;touch-action:none;font-weight:800;color:#5b2a14}#tower canvas{display:block;width:100%;height:100%}
#tower .top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top)) 10px 0;pointer-events:none}#tower .chip{background:rgba(255,250,240,.94);border-radius:99px;padding:8px 14px;font-size:15px;box-shadow:0 2px 6px rgba(80,30,10,.25);white-space:nowrap}#tower .top span:nth-child(2){flex:0 1 330px;margin:auto;text-align:center;overflow:hidden;text-overflow:ellipsis}
#tower button{pointer-events:auto;touch-action:none}#tower .exit{flex:none;white-space:nowrap;height:46px;min-width:46px;border-radius:15px;padding:0 14px;background:linear-gradient(#ffe4ea,#ffb3c5);box-shadow:0 3px 0 #c9637f;font-weight:800;font-size:16px}
#tower .bar{position:absolute;right:14px;top:calc(72px + env(safe-area-inset-top));width:12px;height:26%;border-radius:9px;background:rgba(255,255,255,.65);overflow:hidden}#tower .bar i{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(#ff7f9f,#7a4229);border-radius:9px}
#tower .stick{position:absolute;left:18px;bottom:calc(22px + env(safe-area-inset-bottom));width:148px;height:148px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.22) 52%,rgba(255,255,255,.5));border:4px solid rgba(255,255,255,.85);box-shadow:0 4px 12px rgba(80,30,10,.25);cursor:pointer;will-change:transform}#tower .stick i{position:absolute;left:50%;top:50%;width:68px;height:68px;margin:-34px;border-radius:50%;background:radial-gradient(circle at 35% 28%,#ffc2d0,#e0557a 70%);border:3px solid #fff;box-shadow:0 5px 10px rgba(80,30,10,.4);will-change:transform;transition:transform .16s cubic-bezier(.2,.9,.3,1.3);pointer-events:none}#tower .stick.go i{transition:none}#tower .stick b{display:none;position:absolute;left:0;right:0;top:9px;text-align:center;font-size:12px;color:#7a3048;pointer-events:none}
#tower .jump{position:absolute;right:16px;bottom:calc(30px + env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff9fb5,#d9486c);color:#fff;font-size:27px;line-height:1.1;font-weight:800;border:5px solid rgba(255,255,255,.9);box-shadow:0 6px 0 #a8304f}#tower .jump small{display:none;font-size:14px}#tower .jump.on{transform:translateY(4px) scale(.96);box-shadow:0 2px 0 #a8304f}
#tower.kb .stick b{display:block}#tower.kb .jump small{display:block}
@media (max-width:350px){#tower .stick{width:134px;height:134px;left:10px}#tower .jump{width:116px;height:116px;right:10px;font-size:24px}}
#tower .msg{position:absolute;left:50%;top:22%;transform:translateX(-50%);background:linear-gradient(#e56482,#c23f61);color:#fff;border-radius:18px;padding:9px 20px;font-size:18px;text-align:center;opacity:0;transition:opacity .25s;pointer-events:none;width:max-content;max-width:72%}#tower .msg.on{opacity:1}
#tower .end{position:absolute;inset:0;display:grid;place-items:center;background:rgba(60,28,14,.45);padding:16px}#tower .end>div{background:#fffaf2;border:5px solid #7a4229;border-radius:28px;padding:20px;text-align:center;max-width:380px;width:100%;box-shadow:0 0 0 4px #ffb8c8}#tower .end h1{font:700 30px Georgia,serif;color:#8a3a4e}#tower .end p{margin:8px 0;font-size:17px}#tower .end .btn{width:100%;margin-top:10px}`;
const rgb=c=>new T.Color(c).convertSRGBToLinear(); // true colours under sRGB output
/* many shapes -> one mesh with vertex colours, so a phone draws few objects */
function bake(parts){
  const P=[],N=[],C=[],col=new T.Color(),v=new T.Vector3(),nm=new T.Matrix3();
  for(const [g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0] of parts){
    const m=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)).setPosition(x,y,z),q=g.index?g.toNonIndexed():g,a=q.attributes;nm.getNormalMatrix(m);col.copy(rgb(c));
    for(let i=0;i<a.position.count;i++){v.fromBufferAttribute(a.position,i).applyMatrix4(m);P.push(v.x,v.y,v.z);v.fromBufferAttribute(a.normal,i).applyMatrix3(nm).normalize();N.push(v.x,v.y,v.z);C.push(col.r,col.g,col.b)}
    if(q!==g)q.dispose();g.dispose();
  }
  const b=new T.BufferGeometry();b.setAttribute("position",new T.Float32BufferAttribute(P,3));b.setAttribute("normal",new T.Float32BufferAttribute(N,3));b.setAttribute("color",new T.Float32BufferAttribute(C,3));return b;
}
const box=(x,y,z)=>new T.BoxGeometry(x,y,z),cyl=(a,b,h,s=20)=>new T.CylinderGeometry(a,b,h,s),ball=(r,s=10)=>new T.SphereGeometry(r,s,Math.max(6,s*.7|0));
const SPR=[0xff4f7b,0x3fb4e8,0xffd23f,0x58c878,0xa56be0];
const sprinkles=(n,r,y)=>[...Array(n).keys()].map(i=>{const a=i*2.4,d=r*Math.sqrt((i+.5)/n);return [box(.24,.07,.08),SPR[i%5],Math.cos(a)*d,y,Math.sin(a)*d,0,i*1.3,0]});
function shape(kind,th,w,d){ // top surface is y=0
  const [,a,b]=THEME[th];
  if(kind==="bar"){const p=[[box(w,.55,d),a,0,-.32,0]],nx=3,nz=2;for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)p.push([box(w/nx-.14,.1,d/nz-.14),b,(i-(nx-1)/2)*w/nx,-.05,(j-(nz-1)/2)*d/nz]);for(let i=0;i<4;i++)p.push([cyl(.14,.16,.35+i%3*.25,8),a,(i-1.5)*w/4,-.75,d/2-.15]);return p}
  if(kind==="cookie")return [[cyl(w/2,w/2-.12,.42,22),0xd99b57,0,-.21,0],...[...Array(9).keys()].map(i=>[ball(.19,8),0x4a2212,Math.cos(i*2.4)*w*.4*Math.sqrt((i+.5)/9),-.02,Math.sin(i*2.4)*w*.4*Math.sqrt((i+.5)/9)])];
  if(kind==="donut")return [[cyl(w/2,w/2-.1,.5,24),0xe2a458,0,-.36,0],[cyl(w/2-.12,w/2-.02,.2,24),b,0,-.1,0],[cyl(.38,.38,.03,14),0x8a5033,0,.005,0],...sprinkles(16,w*.42,.03)];
  if(kind==="wafer"){const p=[[box(w,.16,d),0xe9b872,0,-.08,0],[box(w-.1,.2,d-.1),b,0,-.25,0],[box(w,.16,d),0xd99f55,0,-.42,0]];for(let i=-1;i<2;i++)p.push([box(w,.04,.08),0xb97a35,0,.01,i*d/3],[box(.08,.04,d),0xb97a35,i*w/3,.01,0]);return p}
  if(kind==="mallow")return [[cyl(w/2,w/2,.9,22),0xffffff,0,-.45,0],[cyl(w/2+.02,w/2+.02,.22,22),0xffb9cc,0,-.45,0]];
  if(kind==="mac")return [[cyl(w/2-.1,w/2,.28,22),b,0,-.14,0],[cyl(w/2-.14,w/2-.14,.2,22),0xfff6e6,0,-.36,0],[cyl(w/2,w/2-.1,.28,22),a,0,-.58,0]];
  if(kind==="cane"){const p=[],n=8;for(let i=0;i<n;i++)p.push([box(w/n,.4,d),i%2?0xffffff:0xe8506f,(i-(n-1)/2)*w/n,-.2,0]);return p}
  /* checkpoint cake */ return [[cyl(w/2,w/2,.8,26),a,0,-.4,0],[cyl(w/2+.05,w/2+.05,.2,26),0xfff6e6,0,-.12,0],...[...Array(12).keys()].map(i=>[ball(.17,8),0xe3364f,Math.cos(i*.5236)*(w/2-.15),.06,Math.sin(i*.5236)*(w/2-.15)])];
}
let live=null;
function start(o){
  const old=document.getElementById("tower");if(old)old.remove();
  const el=document.createElement("div");el.id="tower";el.innerHTML=`<style>${CSS}</style><canvas aria-label="Chocolate Tower climbing game"></canvas><div class="top"><button class="exit">‹ Bakery</button><span class="chip" id="twS"></span><span class="chip" id="twC">🪙 0</span></div><div class="bar"><i></i></div><div class="stick" role="group" aria-label="Move"><b>W A S D</b><i></i></div><button class="jump">Jump<small>Space</small></button><div class="msg" role="status"></div>`;
  o.root.append(el);const $=q=>el.querySelector(q);
  let gl;try{gl=new T.WebGLRenderer({canvas:$("canvas"),antialias:devicePixelRatio<2,powerPreference:"high-performance"})}catch(e){el.remove();throw e}
  gl.setPixelRatio(Math.min(devicePixelRatio||1,1.6));gl.outputEncoding=T.sRGBEncoding;
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(58,1,.1,170);
  const sky=document.createElement("canvas");sky.width=4;sky.height=256;{const c=sky.getContext("2d"),g=c.createLinearGradient(0,0,0,256);g.addColorStop(0,"#9fd6f2");g.addColorStop(.55,"#ffd9e4");g.addColorStop(1,"#ffc59a");c.fillStyle=g;c.fillRect(0,0,4,256)}
  const skyT=new T.CanvasTexture(sky);skyT.encoding=T.sRGBEncoding;sc.background=skyT;sc.fog=new T.Fog(rgb(0xffd3dc),45,150);
  sc.add(new T.HemisphereLight(0xfff8f2,0xc99a88,.95));const sun=new T.DirectionalLight(0xfff1d6,.85);sun.position.set(20,40,12);sc.add(sun);
  const gloss=new T.MeshPhongMaterial({vertexColors:true,shininess:70,specular:0x4a3a34});
  const total=STAGES*PER,plats=[],coins=[],sweeps=[],bits=[];
  /* build the climb */
  let y=0;
  for(let i=0;i<=total;i++){
    const st=Math.min(STAGES-1,Math.floor((i-1)/PER)),n=(i-1)%PER,check=i%PER===0,ang=i*STEP,ry=-ang;
    let kind="bar",w=3.1,d=2.6,move=null,mr=0;
    if(check){kind="cake";w=i===total?6:4.2;d=w}
    else if(st===0)kind=n%3===2?"cookie":"bar";
    else if(st===1){kind=["donut","mac","bar"][n%3];w=kind==="bar"?2.8:2.9;if(n===4||n===7)move="side"}
    else if(st===2){kind=n%2?"wafer":"cookie";w=2.8;d=2.6}
    else if(st===3){kind=["mac","mallow","bar"][n%3];w=2.7;if(kind==="bar"&&n>2)move="side"}
    else if(st===4){kind=["wafer","donut","cane"][n%3];w=kind==="cane"?3.2:2.7;d=kind==="cane"?1.3:2.5}
    else {kind=["cane","mallow","wafer","mac"][n%4];w=kind==="cane"?3.2:2.6;d=kind==="cane"?1.2:2.5;if(kind==="mac")move="up"}
    const prev=plats[i-1];if(i)y+=prev.kind==="mallow"?2.1:check?.7:.75+Math.min(st,4)*.07;
    const round=["cookie","donut","mallow","mac","cake"].includes(kind);if(round)d=w;
    const mesh=new T.Mesh(bake(shape(kind,Math.max(0,st),w,d)),gloss),rad=R;mesh.position.set(Math.cos(ang)*rad,y,Math.sin(ang)*rad);mesh.rotation.y=ry+Math.PI/2;sc.add(mesh);
    const p={i,kind,w,d,round,move,ang,mesh,base:mesh.position.clone(),dx:0,dy:0,dz:0,sq:0,sv:0,t:0,gone:0,check,h:kind==="mallow"?.9:.6};plats.push(p);
    if(!check&&(i%2===1||st>3)){const c=new T.Mesh(coinGeo(),gold());c.position.copy(p.base);c.position.y+=1.35;c.userData.p=p;sc.add(c);coins.push(c)}
    if(check&&i){const f=new T.Group(),pole=new T.Mesh(cyl(.06,.06,2.4,8),new T.MeshPhongMaterial({color:0xffffff})),flag=new T.Mesh(box(1,.6,.06),new T.MeshPhongMaterial({color:rgb(0xb7a3a0)}));pole.position.y=1.2;flag.position.set(.55,2.05,0);f.add(pole,flag);f.position.copy(p.base);f.position.x+=Math.cos(ang)*(w/2-.5);f.position.z+=Math.sin(ang)*(w/2-.5);sc.add(f);p.flag=flag}
    if((st===4&&n===4)||(st===5&&(n===3||n===7))){const m=new T.Mesh(bake([[cyl(.09,.09,1.1,8),0xffffff,0,.55,0],[cyl(.12,.12,3.4,8),0xfff3df,0,.62,0,0,0,Math.PI/2],[ball(.42,12),0xff6f94,1.7,.62,0],[ball(.42,12),0x8fd0b5,-1.7,.62,0]]),gloss);m.position.copy(p.base);sc.add(m);sweeps.push({m,p,s:1.25+st*.1})}
  }
  function coinGeo(){return coinGeo.g||(coinGeo.g=(()=>{const g=cyl(.36,.36,.12,18);g.rotateX(Math.PI/2);return g})())}
  function gold(){return gold.m||(gold.m=new T.MeshPhongMaterial({color:rgb(0xffc21f),emissive:rgb(0x8a5200),shininess:110}))}
  const topY=y;
  /* the tower itself, the chocolate sea and floating sweets */
  {const p=[],hgt=topY+4,rings=14;for(let i=0;i<rings;i++){const th=THEME[Math.min(STAGES-1,Math.floor(i/rings*STAGES))],h=hgt/rings,yy=i*h+h/2-2;p.push([cyl(5,5.15,h-.25,30),th[1],0,yy,0],[cyl(5.35,5.35,.5,30),th[2],0,yy+h/2-.1,0]);for(let k=0;k<14;k++){const a=k*.4488+i,l=.6+(k*7+i*3)%5*.32;p.push([cyl(.26,.3,l,8),th[2],Math.cos(a)*5.17,yy+h/2-.3-l/2,Math.sin(a)*5.17],[ball(.31,8),th[2],Math.cos(a)*5.17,yy+h/2-.3-l,Math.sin(a)*5.17])}
      for(let k=0;k<5;k++){const a=k*1.2566+i*.7;p.push([box(1.1,1.3,.2),0xffe08a,Math.cos(a)*5.02,yy-.5,Math.sin(a)*5.02,0,-a+Math.PI/2,0])}}
    p.push([new T.ConeGeometry(4.4,4,30),0xff8fae,0,topY+3,0],[ball(1,16),0xe3364f,0,topY+5.4,0]);sc.add(new T.Mesh(bake(p),gloss))}
  const sea=new T.Mesh(new T.PlaneGeometry(260,260,26,26),new T.MeshPhongMaterial({color:rgb(0x6b351c),shininess:120,specular:0x8a5a3c}));sea.rotation.x=-Math.PI/2;sea.position.y=-5;sc.add(sea);
  const floats=[];for(let i=0;i<26;i++){const a=i*2.1,r=24+(i*13)%22,k=i%4,g=k===0?new T.TorusGeometry(1.9,.95,10,22):null,parts=k===0?[[g,0xe2a458],[new T.TorusGeometry(1.92,.88,10,22),[0xff8fae,0x6b3420,0xfff3dc][i%3],0,0,.22]]:k===1?[[cyl(1.7,1.2,1.8,14),0xfff0dc,0,-1,0],[ball(1.9,14),0xffa8bf,0,.4,0],[ball(1.3,12),0xffc4d3,0,1.6,0],[ball(.42,10),0xe3364f,0,2.9,0]]:[[ball(2.3,10),0xffffff],[ball(1.7,10),0xffffff,2.2,-.3,0],[ball(1.6,10),0xffffff,-2.2,-.4,.2]];
    const m=new T.Mesh(bake(parts),gloss);m.position.set(Math.cos(a)*r,(i/26)*(topY+12)-1,Math.sin(a)*r);m.rotation.set(0,a,k===0?.5:0);sc.add(m);floats.push(m)}
  /* blocky baker, wearing what you wear in the shop */
  const hero=new T.Group(),mat=c=>new T.MeshPhongMaterial({color:rgb(c),shininess:25}),part=(g,c,x,yy,z,to=hero)=>{const m=new T.Mesh(g,mat(c));m.position.set(x,yy,z);to.add(m);return m},limb=(x,yy,g,c,c2)=>{const q=new T.Group();q.position.set(x,yy,0);part(g(),c,0,-.36,0,q);if(c2){const e=part(box(.33,.26,.4),c2,0,-.7,.02,q)}hero.add(q);return q},L=o.look;
  part(box(.86,.8,.44),L.j,0,1.2,0);part(box(.7,.86,.08),L.a,0,1.1,.24);part(box(.9,.12,.5),L.gold?0xffd35c:L.b,0,.96,0);
  const lA=limb(-.6,1.55,()=>box(.3,.72,.36),L.j,o.skin),rA=limb(.6,1.55,()=>box(.3,.72,.36),L.j,o.skin),lL=limb(-.22,.8,()=>box(.37,.72,.4),L.l,L.b),rL=limb(.22,.8,()=>box(.37,.72,.4),L.l,L.b);
  if(L.cape){const c=part(box(.9,1.15,.06),L.cape,0,1.05,-.32);c.rotation.x=.12}
  {const fc=document.createElement("canvas");fc.width=fc.height=128;const c=fc.getContext("2d");c.fillStyle=o.skin;c.fillRect(0,0,128,128);c.fillStyle="#2b1610";for(const x of [40,88]){c.beginPath();c.ellipse(x,62,9,14,0,0,7);c.fill()}c.fillStyle="#fff";for(const x of [37,85]){c.beginPath();c.arc(x,56,4,0,7);c.fill()}c.strokeStyle="#7a2f2a";c.lineWidth=5;c.lineCap="round";c.beginPath();c.arc(64,78,15,.4,2.74);c.stroke();c.fillStyle="rgba(255,120,120,.45)";for(const x of [22,106]){c.beginPath();c.arc(x,82,9,0,7);c.fill()}
    const tx=new T.CanvasTexture(fc);tx.encoding=T.sRGBEncoding;const s=mat(o.skin),m=new T.Mesh(box(.72,.68,.66),[s,s,s,s,new T.MeshPhongMaterial({map:tx}),s]);m.position.y=1.96;hero.add(m)}
  part(box(.84,.26,.78),o.hair,0,2.32,-.02);part(box(.84,.72,.2),o.hair,0,2.02,-.36);if(o.girl){part(box(.7,.95,.18),o.hair,0,1.42,-.36);part(box(.14,.6,.4),o.hair,-.42,2,-.1);part(box(.14,.6,.4),o.hair,.42,2,-.1)}else for(const x of [-.26,0,.26])part(new T.ConeGeometry(.17,.34,4),o.hair,x,2.55,0);
  if(L.hat==="crown")part(cyl(.34,.28,.26,8),0xffd35c,0,2.55,0);else if(o.girl&&L.hat==="toque")part(cyl(.42,.32,.42,14),0xffffff,0,2.62,0);
  sc.add(hero);const blob=new T.Mesh(new T.CircleGeometry(.5,18),new T.MeshBasicMaterial({color:0x2b0f05,transparent:true,opacity:.28,depthWrite:false}));blob.rotation.x=-Math.PI/2;sc.add(blob);
  const crumb=box(.13,.13,.13);
  /* sounds: every sweet has its own soft crunch */
  const N=o.noise,V=o.tone,step={bar:()=>{N(1900,.05,.13,900);V(240,0,.06,.1,"triangle",150)},cookie:()=>{N(3200,.05,.16,1800);N(1400,.09,.1,700)},wafer:()=>{N(5200,.04,.14,3200);N(2600,.07,.12,1500)},donut:()=>V(300,0,.13,.14,"sine",170),mac:()=>{N(2500,.06,.1,1200);V(420,0,.08,.08,"sine",300)},mallow:()=>V(210,0,.28,.2,"sine",560),cane:()=>V(1180,0,.12,.07,"triangle",980),cake:()=>V(260,0,.12,.13,"sine",150)};
  const say=(t,s=1.8)=>{const m=$(".msg");m.textContent=t;m.classList.add("on");msgT=s};
  let msgT=0,run=true,over=false,earned=0,cp=Math.min(STAGES-1,o.checkpoint||0),vy=0,vx=0,vz=0,on=null,coy=0,buf=0,yaw=0,face=0,last=0,time=0,walk=0,chord=0,kx=0,kz=0,best=cp,deaths=0;
  const pos=new T.Vector3(),keys={},stick={id:null,x:0,y:0},look={id:null,x:0,m:0},held=new Set();
  const label=()=>{$("#twS").textContent=innerWidth<430?`Stage ${Math.min(STAGES,best+1)}/${STAGES}`:`Stage ${Math.min(STAGES,best+1)}/${STAGES} · ${THEME[Math.min(STAGES-1,best)][0]}`;$("#twC").textContent="🪙 "+earned};
  function spawn(){const p=plats[cp*PER];pos.copy(p.base);pos.y+=.4;vx=vy=vz=kx=kz=0;on=null;const a=p.ang+Math.PI/2;face=-a+Math.PI/2;yaw=0}
  function pay(n){earned+=n;o.onCoin(n);label()}
  function burst(p,c,n=7){for(let i=0;i<n;i++){const m=new T.Mesh(crumb,burst[c]||(burst[c]=new T.MeshBasicMaterial({color:rgb(c)})));m.position.copy(p);sc.add(m);bits.push({m,x:(Math.random()-.5)*4,y:2+Math.random()*3,z:(Math.random()-.5)*4,t:.6})}}
  function jump(){buf=.13}
  let lastP=0;
  function land(p,v){lastP=p.i;
    p.sv=-Math.min(4,1+Math.abs(v)*.22);step[p.kind]();if(v<-6)burst(pos,THEME[Math.max(0,Math.min(STAGES-1,Math.floor((p.i-1)/PER)))][2],5);try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}
    if(p.kind==="mallow"){vy=17;on=null;coy=0;return}
    if(p.kind==="wafer"&&!p.t)p.t=1.15;
    if(p.check&&p.i/PER>best){best=cp=p.i/PER;p.flag.material.color.copy(rgb(0xff4f7c));burst(pos,0xffcf4d,14);
      if(p.i===total){pay(150);o.onTop();finish()}else{o.onCheckpoint(cp);pay(20);say(`Checkpoint! +20 coins\n${THEME[best][0]}`);[523,659,784].forEach((f,i)=>V(f,i*.09,.4,.1))}label()}
  }
  function die(){deaths++;N(500,.5,.2,160);V(300,0,.35,.12,"sine",90);say(["Splat! Try again!","So close!","Mmm, sticky chocolate!"][deaths%3],1.2);for(const p of plats){p.t=0;p.gone=0;p.mesh.visible=true}spawn()}
  function finish(){over=true;[523,659,784,1046,1318].forEach((f,i)=>V(f,i*.11,.6,.11));setTimeout(()=>{if(!run)return;const d=document.createElement("div");d.className="end";d.innerHTML=`<div><h1>You did it!</h1><p>You climbed the whole Chocolate Tower!</p><p>🪙 ${earned} coins for your bakery</p><button class="btn ready" data-a="again">Climb again</button><button class="btn alt" data-a="exit">Back to bakery</button></div>`;el.append(d);d.onclick=e=>{const a=e.target.dataset.a;if(a==="exit")exit();else if(a==="again"){d.remove();over=false;cp=best=0;earned=0;for(const c of coins)c.visible=true;for(const p of plats)if(p.flag)p.flag.material.color.copy(rgb(0xb7a3a0));spawn();label()}}},900)}
  function sim(dt){
    time+=dt;
    for(const p of plats){
      const m=p.mesh.position,ox=m.x,oy=m.y,oz=m.z;
      if(p.move==="side"){const s=Math.sin(time*1.1+p.i)*1.1;m.x=p.base.x+Math.cos(p.ang)*s;m.z=p.base.z+Math.sin(p.ang)*s}else if(p.move==="up")m.y=p.base.y+Math.sin(time*1.2+p.i)*.5;
      p.dx=m.x-ox;p.dy=m.y-oy;p.dz=m.z-oz;
      p.sv+=(-p.sq*190-p.sv*13)*dt;p.sq+=p.sv*dt;p.mesh.scale.set(1-p.sq*.25,1+p.sq*.5,1-p.sq*.25);
      if(p.t>0){p.t-=dt;p.mesh.rotation.z=Math.sin(time*45)*.02;if(p.t<=0){p.t=0;p.gone=2.2;p.mesh.visible=false;p.mesh.rotation.z=0;if(on===p)on=null;burst(p.base,0xe9b872,10);N(3800,.14,.18,1500)}}
      else if(p.gone>0&&(p.gone-=dt)<=0){p.gone=0;p.mesh.visible=true}
    }
    if(on){pos.x+=on.dx;pos.y+=on.dy;pos.z+=on.dz}
    let ix=stick.x+(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),iy=stick.y+(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0);const il=Math.hypot(ix,iy);if(il>1){ix/=il;iy/=il}
    if(stick.id===null){const t=ix||iy?`translate(${(ix*REACH).toFixed(1)}px,${(-iy*REACH).toFixed(1)}px)`:"";if(t!==shown){shown=t;knob.style.transform=t}}
    if(held.size)buf=Math.max(buf,.1);
    const a=Math.atan2(pos.z,pos.x),dir=a+Math.PI/2+.2+yaw,fx=Math.cos(dir),fz=Math.sin(dir),wx=over?0:(fx*iy-fz*ix)*RUN,wz=over?0:(fz*iy+fx*ix)*RUN,k=Math.min(1,dt*(on?16:9));
    vx+=(wx-vx)*k;vz+=(wz-vz)*k;kx*=Math.exp(-dt*5);kz*=Math.exp(-dt*5);
    coy=on?.11:coy-dt;buf-=dt;if(buf>0&&coy>0&&!over){vy=JUMP;on=null;coy=0;buf=0;V(330,0,.13,.09,"sine",620)}
    vy-=GRAV*dt;const feet=pos.y;pos.x+=(vx+kx)*dt;pos.z+=(vz+kz)*dt;pos.y+=vy*dt;
    const was=on;on=null;
    for(const p of plats){if(p.gone)continue;const m=p.mesh.position;if(Math.abs(pos.y-m.y)>4)continue;
      const dx=pos.x-m.x,dz=pos.z-m.z,c=Math.cos(p.mesh.rotation.y),s=Math.sin(p.mesh.rotation.y),lx=dx*c-dz*s,lz=dx*s+dz*c,hx=p.w/2,hz=p.d/2,r=PR*.6,dist=Math.hypot(lx,lz);
      if(p.round?dist>hx+r:Math.abs(lx)>hx+r||Math.abs(lz)>hz+r)continue;
      if(vy<=0&&feet>=m.y-.42&&pos.y<=m.y+.02){const v=vy;pos.y=m.y;vy=0;on=p;if(was!==p)land(p,v);if(over)break}
      else if(pos.y<m.y-.3&&pos.y+PH>m.y-p.h){if(vy>0&&feet+PH<=m.y-p.h+.35){vy=0;pos.y=m.y-p.h-PH}else if(p.round){const q=(hx+r+.01)/(dist||1);pos.x=m.x+dx*q;pos.z=m.z+dz*q}
        else{const ex=hx+r-Math.abs(lx),ez=hz+r-Math.abs(lz);let nx=lx,nz=lz;if(ex<ez)nx+=Math.sign(lx)*ex;else nz+=Math.sign(lz)*ez;pos.x=m.x+nx*c+nz*s;pos.z=m.z-nx*s+nz*c}}
    }
    const rr=Math.hypot(pos.x,pos.z),col=5.4+PR;if(rr<col&&rr>.01){pos.x*=col/rr;pos.z*=col/rr}
    for(const w of sweeps){w.m.rotation.y=time*w.s;const dx=pos.x-w.m.position.x,dz=pos.z-w.m.position.z,h=pos.y-w.m.position.y;if(h<.85&&h>-1&&Math.hypot(dx,dz)<2.1){const aa=-time*w.s,ux=Math.cos(aa),uz=Math.sin(aa),off=Math.abs(-uz*dx+ux*dz);if(off<.4&&Math.abs(ux*dx+uz*dz)>.3){const g=Math.hypot(dx,dz)||1;kx=dx/g*8;kz=dz/g*8;vy=Math.max(vy,5);on=null;V(420,0,.2,.14,"square",180)}}}
    for(const c of coins)if(c.visible){const p=c.userData.p.mesh.position;c.position.set(p.x,p.y+1.35+Math.sin(time*3+p.x)*.1,p.z);c.rotation.y=time*3;if(Math.hypot(pos.x-c.position.x,pos.y+1.1-c.position.y,pos.z-c.position.z)<1.25){c.visible=false;pay(2);V(1320,0,.09,.09);V(1760,.07,.25,.09)}}
    if(pos.y<plats[cp*PER].base.y-9||pos.y<-4.6)die();
    const sp=Math.hypot(wx,wz);if(sp>.5){const t=Math.atan2(vx,vz);let df=(t-face+Math.PI)%(2*Math.PI);if(df<0)df+=2*Math.PI;face+=(df-Math.PI)*Math.min(1,dt*14)}
    if(on&&sp>1){const w0=Math.floor(walk/Math.PI);walk+=dt*sp*1.9;if(Math.floor(walk/Math.PI)!==w0)on.kind==="cookie"||on.kind==="wafer"?N(3300,.03,.06,2000):N(1500,.03,.05,800)}
    const sw=on?(sp>1?Math.sin(walk)*.85:Math.sin(time*2)*.05):.55;lL.rotation.x=sw;rL.rotation.x=-sw;lA.rotation.x=on?-sw:-2.6;rA.rotation.x=on?sw:-2.6;if(over){hero.rotation.y+=dt*4;lA.rotation.x=rA.rotation.x=-2.9}
    for(let i=bits.length;i--;){const b=bits[i];b.t-=dt;b.y-=14*dt;b.m.position.x+=b.x*dt;b.m.position.y+=b.y*dt;b.m.position.z+=b.z*dt;if(b.t<=0){sc.remove(b.m);bits.splice(i,1)}}
    // very soft music-box chords in the background
    if((chord-=dt)<=0){chord=3.2;const ch=[[262,330,392,494],[220,262,330,392],[175,220,262,330],[196,247,294,349]][Math.floor(time/3.2)%4];ch.forEach((f,i)=>V(f,i*.4,1.5,.028))}
    if(msgT>0&&(msgT-=dt)<=0)$(".msg").classList.remove("on");
  }
  const cp0=new T.Vector3(),look0=new T.Vector3();let first=true;
  function draw(dt){
    hero.position.copy(pos);if(!over)hero.rotation.y=face;
    const a=Math.atan2(pos.z,pos.x),dir=a+Math.PI/2+.2+yaw,tall=cam.aspect<1?1.22:1,cx=pos.x-Math.cos(dir)*7.6*tall+Math.cos(a)*1.6,cz=pos.z-Math.sin(dir)*7.6*tall+Math.sin(a)*1.6,cr=Math.hypot(cx,cz),f=cr<7.2?7.2/cr:1,q=first?1:Math.min(1,dt*6);
    cp0.set(cx*f,pos.y+4.7*tall,cz*f);cam.position.lerp(cp0,q);look0.lerp(cp0.set(pos.x+Math.cos(dir)*1.5,pos.y+1.5,pos.z+Math.sin(dir)*1.5),first?1:Math.min(1,dt*10));cam.lookAt(look0);first=false;
    let by=-99;for(const p of plats){const m=p.mesh.position;if(!p.gone&&m.y<=pos.y+.3&&m.y>by&&Math.hypot(pos.x-m.x,pos.z-m.z)<Math.max(p.w,p.d)/2)by=m.y}blob.visible=by>-50;blob.position.set(pos.x,by+.09,pos.z);
    const s=sea.geometry.attributes.position;if(pos.y<22){for(let i=0;i<s.count;i++)s.setZ(i,Math.sin(time*1.3+s.getX(i)*.3)*.35+Math.cos(time+s.getY(i)*.25)*.35);s.needsUpdate=true}
    for(let i=0;i<floats.length;i++){floats[i].rotation.y+=dt*.25;floats[i].position.y+=Math.sin(time+i)*.004}
    $(".bar i").style.height=Math.max(3,Math.min(100,pos.y/topY*100))+"%";gl.render(sc,cam);
  }
  function size(){const w=el.clientWidth,h=el.clientHeight;gl.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  function frame(ts){if(!run)return;requestAnimationFrame(frame);let dt=Math.min(.1,(ts-last)/1000||0);last=ts;if(document.hidden)return;const whole=dt;while(dt>1e-4){const d=Math.min(dt,1/60);sim(d);dt-=d}draw(whole)}
  /* controls */
  // Joystick: any push angle and strength works. Touch beside it and it jumps under the thumb.
  const st=$(".stick"),knob=$(".stick i"),REACH=48,DEAD=.1;let shown="",jx=0,jy=0;
  const setStick=e=>{let x=(e.clientX-jx)/REACH,y=(e.clientY-jy)/REACH;const l=Math.hypot(x,y),c=l>1?1/l:1;x*=c;y*=c;const m=Math.min(1,l),g=m<DEAD?0:Math.min(1,(m-DEAD)/(.8-DEAD))/m;stick.x=x*g;stick.y=-y*g;knob.style.transform=`translate(${(x*REACH).toFixed(1)}px,${(y*REACH).toFixed(1)}px)`};
  const grab=e=>{const r=st.getBoundingClientRect(),h=r.width/2;jx=r.left+h;jy=r.top+h;if(Math.hypot(e.clientX-jx,e.clientY-jy)>h){const t=el.getBoundingClientRect(),nx=Math.max(t.left+h+6,e.clientX),ny=Math.min(t.bottom-h-6,e.clientY);st.style.transform=`translate(${nx-jx}px,${ny-jy}px)`;jx=nx;jy=ny}st.classList.add("go");stick.id=e.pointerId;setStick(e)};
  const drop=()=>{stick.id=null;stick.x=stick.y=0;shown="";knob.style.transform="";st.style.transform="";st.classList.remove("go")};
  const press=(id,on)=>{if(on){if(!held.has(id))jump();held.add(id)}else held.delete(id);jb.classList.toggle("on",held.size>0)};
  el.addEventListener("pointerdown",e=>{if(e.target.closest("button,.end"))return;const r=el.getBoundingClientRect(),inStick=e.pointerType==="mouse"?!!e.target.closest(".stick"):e.clientX-r.left<r.width*.48&&e.clientY-r.top>r.height*.45;try{el.setPointerCapture(e.pointerId)}catch(x){}if(inStick){if(stick.id===null)grab(e)}else if(look.id===null){look.id=e.pointerId;look.x=e.clientX;look.m=0}});
  el.addEventListener("pointermove",e=>{if(e.pointerId===stick.id)setStick(e);else if(e.pointerId===look.id){look.m+=Math.abs(e.clientX-look.x);yaw+=(e.clientX-look.x)*.006;yaw=Math.max(-2.6,Math.min(2.6,yaw));look.x=e.clientX}});
  const up=e=>{if(e.pointerId===stick.id)drop();if(e.pointerId===look.id){look.id=null;if(e.type==="pointerup"&&e.pointerType==="mouse"&&look.m<6)jump()}};el.addEventListener("pointerup",up);el.addEventListener("pointercancel",up);
  const jb=$(".jump");jb.addEventListener("pointerdown",e=>{e.preventDefault();try{jb.setPointerCapture(e.pointerId)}catch(x){}press("p"+e.pointerId,1)});for(const n of ["pointerup","pointercancel","lostpointercapture"])jb.addEventListener(n,e=>press("p"+e.pointerId,0));el.addEventListener("contextmenu",e=>e.preventDefault());
  // Space, Enter or J jump; holding keeps jumping. Handled before any focused button can swallow the key.
  const code=e=>e.code||(e.key===" "?"Space":e.key),isJump=c=>c==="Space"||c==="Enter"||c==="NumpadEnter"||c==="KeyJ";
  const kd=e=>{const c=code(e);if(c==="Escape")return exit();if(over||e.ctrlKey||e.metaKey||e.altKey)return;if(isJump(c)||c.startsWith("Arrow"))e.preventDefault();el.classList.add("kb");if(isJump(c)){if(!e.repeat)press(c,1)}else keys[c]=1},ku=e=>{const c=code(e);if(isJump(c)){if(!over)e.preventDefault();press(c,0)}else keys[c]=0},blur=()=>{for(const k in keys)keys[k]=0;held.clear();jb.classList.remove("on");look.id=null;drop()};
  addEventListener("keydown",kd,true);addEventListener("keyup",ku,true);addEventListener("blur",blur);addEventListener("resize",size);
  function exit(){if(!run)return;run=false;api.open=false;removeEventListener("keydown",kd,true);removeEventListener("keyup",ku,true);removeEventListener("blur",blur);removeEventListener("resize",size);
    sc.traverse(m=>{if(m.geometry)m.geometry.dispose();for(const t of [].concat(m.material||[])){if(t.map)t.map.dispose();t.dispose()}});coinGeo.g=gold.m=null;skyT.dispose();gl.dispose();gl.forceContextLoss&&gl.forceContextLoss();el.remove();live=null;o.onExit()}
  $(".exit").onclick=exit;
  for(let i=1;i<=cp;i++)plats[i*PER].flag.material.color.copy(rgb(0xff4f7c));
  api.open=true;size();spawn();label();const pc=matchMedia("(hover:hover) and (pointer:fine)").matches;el.classList.toggle("kb",pc);el.tabIndex=-1;el.style.outline="none";el.focus({preventScroll:true});say(pc?"Arrow keys or WASD to move. Space or click to jump!":"Joystick to move, big button to jump!",pc?3.5:2.2);requestAnimationFrame(frame);
  live={get last(){return lastP},pos,plats,stick,jump,exit,get on(){return on},get best(){return best},get deaths(){return deaths},get over(){return over},get earned(){return earned},setYaw(v){yaw=v},total,warp(i){pos.copy(plats[i].base);pos.y+=.3;vx=vz=0;vy=0;on=null;cp=Math.floor(i/PER);best=Math.max(best,Math.ceil(i/PER)-1);cp=Math.min(cp,best)},gl};
}
const api={start,open:false,get live(){return live}};return api;
})();
