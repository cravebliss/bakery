/* Craveblisss Dessert Mukbang Cafe: sound. Everything is made live in the browser, close to the ear, and never twice the same */
"use strict";
window.CafeSound=set=>{
let ac=null,mast,asmr,amb,mus,nat,carG,rainG,watG,noise,rev,next=0,beat=0,vt=0,ct=4,on=false,end=[],shut=false;const R=Math.random,api={};
const lv=Crave.lv,bus={};const vol=()=>{const e=lv("env");set.vol=1;set.asmr=lv("asmr");set.amb=e*.8;set.nat=e;set.mus=lv("music")*.89;if(!ac)return;const t=ac.currentTime,s=(g,v)=>g.gain.setTargetAtTime(v,t,.06);s(mast,1);s(A0,lv("asmr")*1.25);s(amb,e*.63);s(mus,lv("music")*.373);s(nat,e*.9);for(const k in bus)s(bus[k],lv(k)*1.25)};let A0;
api.vol=vol;
const drop=()=>{for(const f of end)try{f()}catch(e){}end=[]};api.wake=()=>{if(shut)return;try{const x=Crave.audio();if(x&&ac!==x){drop();ac=x;next=0;const c=ac.createDynamicsCompressor();end.push(()=>c.disconnect());c.threshold.value=-14;c.ratio.value=5;c.connect(ac.destination);mast=ac.createGain();mast.connect(c);[asmr,amb,mus,nat]=[0,0,0,0].map(()=>{const g=ac.createGain();g.gain.value=0;g.connect(mast);return g});mast.gain.value=0;A0=asmr;for(const k of["btn","sfx","char"]){const g=bus[k]=ac.createGain();g.gain.value=0;g.connect(mast)}
  noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;
  const ir=ac.createBuffer(2,ac.sampleRate*.9|0,ac.sampleRate);for(let k=0;k<2;k++){const q=ir.getChannelData(k);for(let i=0;i<q.length;i++)q[i]=(R()*2-1)*Math.pow(1-i/q.length,3.2)*.35}rev=ac.createConvolver();rev.buffer=ir;rev.connect(amb);
  const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();n.buffer=noise;n.loop=true;f.type="lowpass";f.frequency.value=380;g.gain.value=.05;n.connect(f).connect(g).connect(amb);n.start();end.push(()=>n.stop());const loop=(ty,hz,q)=>{const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();n.buffer=noise;n.loop=true;f.type=ty;f.frequency.value=hz;f.Q.value=q;g.gain.value=0;n.connect(f).connect(g).connect(nat);n.start(0,R());end.push(()=>n.stop());return g};carG=loop("lowpass",210,.8);rainG=loop("highpass",2600,.3);watG=loop("bandpass",1500,.5);vol();on=true}}catch(e){ac=null}};const offWake=Crave.onAudio(()=>api.wake());
api.sleep=()=>{};api.close=()=>{on=false;shut=true;offWake();drop();ac=null};
const N=(d,f,t,l,v,to=f,ty="sine",at=.005)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(to!==f)o.frequency.exponentialRampToValueAtTime(to,t+l);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+l);o.connect(g).connect(d);o.start(t);o.stop(t+l+.02)};
const H=(d,f,t,l,v,to=f,q=1,at=.18)=>{const n=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();n.buffer=noise;b.type="bandpass";b.Q.value=q;b.frequency.setValueAtTime(f,t);if(to!==f)b.frequency.exponentialRampToValueAtTime(to,t+l);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+l*at);g.gain.exponentialRampToValueAtTime(.0001,t+l);n.connect(b).connect(g).connect(d);n.start(t,R()*1.5,l+.03)};
/* a crunch is many tiny cracks */
const cracks=(d,t,n,a,b,span,v)=>{for(let i=0;i<n;i++){const f=a*Math.pow(b/a,R()),k=Math.pow(R(),1.4);H(d,f,t+k*span,.005+R()*.017,v*(.3+R())*(1-k*.5),f*.72,1.3+R()*2.8)}};
const wet=(d,t,v)=>{H(d,900+R()*500,t,.045+R()*.03,.34*v,430+R()*150,2.6);H(d,2300+R()*700,t+.02,.018,.12*v,1500,3)};
const creamy=(d,t,v)=>{H(d,520+R()*120,t,.17,.42*v,240,1.1,.4);N(d,240+R()*50,t+.02,.15,.1*v,150);H(d,1150,t+.1,.05,.16*v,1900,2.6)};
const pan=(x=0)=>{if(!ac.createStereoPanner)return asmr;const p=ac.createStereoPanner();p.pan.value=x;p.connect(asmr);setTimeout(()=>p.disconnect(),1800);return p};
let side=1;const near=()=>{side=-side;return pan(side*(.12+R()*.3))};
const S=f=>(...a)=>{if(ac&&ac.state==="running")try{f(ac.currentTime+.004,...a)}catch(e){}};
/* one voice for every kind of dessert */
const BITE={
  choc(d,t){H(d,2700,t,.013,1.5,1500,2.4,.05);H(d,900,t+.004,.03,.8,420,1.4);cracks(d,t+.01,11,1100,4600,.09,.95);N(d,210,t,.07,.18,110);creamy(d,t+.13,.8)},
  brownie(d,t){H(d,1900,t,.014,.8,1100,2);cracks(d,t+.01,7,700,2300,.09,.6);H(d,430,t+.02,.2,.95,190,.9,.3);N(d,150,t+.03,.14,.16,80);creamy(d,t+.12,.55)},
  cookie(d,t){H(d,2100,t,.014,1.4,1000,1.6);cracks(d,t,27,1200,6900,.24,1.15);H(d,620,t,.07,.5,280);N(d,135,t,.07,.14,70)},
  donut(d,t){H(d,330,t,.22,.95,170,.8,.4);N(d,170,t+.02,.17,.15,290);cracks(d,t,5,900,2200,.1,.35);wet(d,t+.18,1)},
  cake(d,t){H(d,520,t,.2,.72,230,.8,.35);cracks(d,t,8,500,1900,.15,.42);creamy(d,t+.12,.9)},
  crisp(d,t){H(d,3000,t,.012,1.2,1900,2);cracks(d,t,34,2000,8800,.3,1.05);H(d,820,t,.05,.45,420)},
  flaky(d,t){cracks(d,t,42,2700,9400,.38,.72);H(d,520,t+.05,.16,.4,250,.9)},
  puff(d,t){cracks(d,t,13,1500,5200,.12,.7);H(d,430,t+.04,.14,.6,220);creamy(d,t+.14,1.1)},
  shell(d,t){H(d,3300,t,.009,1.5,2300,3);cracks(d,t+.004,12,2200,6600,.1,.85);H(d,460,t+.06,.13,.55,240);wet(d,t+.18,.6)},
  ice(d,t){H(d,1600,t,.1,.5,750,1.3);cracks(d,t+.02,6,2600,6500,.1,.45);creamy(d,t+.08,.9)},
  jelly(d,t){N(d,220,t,.2,.3,115);N(d,150,t+.08,.22,.2,250);H(d,560,t,.12,.4,260);wet(d,t+.2,1.2)},
  cream(d,t){creamy(d,t,1.3);N(d,260,t+.05,.12,.12,170);wet(d,t+.17,.9)},
  drink(d,t){wet(d,t,1)}
};
const CHEW={choc:[7,900,3600,.6,1],brownie:[4,600,1900,.4,1],cookie:[17,1300,6000,.85,.45],donut:[2,500,1500,.25,1.1],cake:[3,500,1700,.3,1],crisp:[21,2000,7800,.8,.4],flaky:[19,2500,8200,.5,.55],puff:[6,1200,4200,.4,1],shell:[7,1700,5200,.5,.8],ice:[3,2200,5600,.35,.9],jelly:[0,1,1,0,1.4],cream:[1,600,1500,.2,1.2],drink:[0,1,1,0,1]};
api.bite=S((t,k)=>(BITE[k]||BITE.cake)(near(),t));
api.chew=S((t,k,i)=>{const c=CHEW[k]||CHEW.cake,d=near(),f=Math.pow(.72,i),j=.86+R()*.28;if(c[0])cracks(d,t,Math.ceil(c[0]*f*(.7+R()*.6)),c[1]*j,c[2]*j,.09+R()*.05,c[3]*(.55+.45*f));H(d,(360+R()*170)*j,t,.085+R()*.05,.5*(.6+.4*f),190,1,.35);N(d,128*j,t,.06,.1,78);wet(d,t+.07+R()*.04,c[4]*(.55+R()*.5))});
api.swallow=S(t=>{const d=pan();N(d,230,t,.11,.26,110);N(d,150,t+.1,.12,.2,300);H(d,480,t,.06,.22,240)});
api.sip=S((t,straw,l=1)=>{const d=pan(.05);if(straw){for(let i=0;i<13*l;i++){const a=t+i*.075+R()*.02;H(d,850+R()*600+i*22,a,.085,.26+R()*.16,1500+R()*500,2.2,.4)}for(let i=0;i<9*l;i++)N(d,330+R()*300,t+.1+R()*l*.85,.05,.09,620+R()*300)}else{H(d,620,t,l*.7,.42,1500,1.6,.6);for(let i=0;i<6;i++)H(d,1400+R()*900,t+.1+R()*.5,.03,.18,900,3)}N(d,210,t+l*.95,.12,.2,120)});
api.slurp=S(t=>{const d=pan();for(let i=0;i<16;i++)H(d,500+R()*1500,t+i*.045,.05,.35+R()*.3,300+R()*900,3)});
api.lick=S(t=>{const d=near();H(d,700,t,.24,.42,1700,1.6,.5);wet(d,t+.05,.9);wet(d,t+.21,1.1);H(d,2600,t+.22,.02,.24,1600,3)});
api.snap=S(t=>{const d=near();H(d,3100,t,.01,2,1700,2.6,.05);H(d,1300,t+.002,.028,1.2,560,1.5,.08);cracks(d,t+.006,13,1500,5600,.07,1.05);N(d,330,t,.05,.22,150)});
api.cut=S((t,k)=>{const d=near();H(d,900,t,.18,.36,360,1,.4);if(k==="crisp"||k==="flaky")cracks(d,t,16,2200,7800,.18,.6);else cracks(d,t,5,600,1700,.14,.3);N(d,3150+R()*300,t+.17,.09,.05);N(d,4870,t+.17,.06,.03);H(d,5200,t+.17,.008,.2,4000,3)});
api.clink=S((t,v=1)=>{const d=near(),f=2350+R()*500;N(d,f,t,.22,.08*v);N(d,f*1.63,t,.13,.05*v);N(d,f*2.41,t,.07,.03*v);H(d,5000,t,.007,.25*v,4200,3)});
api.crack=S(t=>{const d=near();H(d,4200,t,.008,1.6,2600,3,.05);cracks(d,t+.004,18,2400,8600,.14,.95);N(d,2700,t,.07,.06)});
api.plate=S(t=>{const d=pan();H(d,1300,t,.03,.5,700);N(d,1740,t,.17,.1);N(d,2660,t,.12,.06);N(d,190,t,.08,.2,110);H(d,2500,t+.05,.02,.18,1500)});
api.glass=S(t=>{const d=pan(.1);N(d,2960,t,.24,.07);N(d,4420,t,.15,.04);N(d,210,t,.07,.2,120);for(let i=0;i<3;i++)N(d,3300+R()*1500,t+.05+R()*.16,.06,.03)});
api.pack=S(t=>{const d=near();cracks(d,t,34,1800,7600,.5,.6);cracks(d,t+.3,18,2600,9000,.3,.45);H(d,3200,t+.1,.3,.12,5200,.8)});
api.crumbs=S(t=>{const d=near();for(let i=0;i<7;i++)H(d,2600+R()*3400,t+.16+R()*.3,.006,.16+R()*.16,2200,3)});
api.pull=S(t=>{const d=near();N(d,180,t,.4,.12,420);H(d,500,t,.4,.3,1100,2,.6)});
api.pour=S(t=>{const d=near();for(let i=0;i<14;i++)N(d,190+R()*130,t+i*.055,.09,.08,320+R()*120);H(d,420,t,.7,.3,620,1,.5)});
api.step=S((t,k,v=1)=>{side=-side;const d=pan(side*.2);if(k==="wood"){N(d,155+R()*30,t,.07,.2*v,72);H(d,850+R()*300,t,.028,.26*v,420);if(R()<.05)N(d,420,t+.03,.12,.03*v,560)}else if(k==="grass"){H(d,2600+R()*900,t,.09,.12*v,1500,.8,.3);cracks(d,t,5,1800,5200,.08,.12*v)}else{H(d,1500+R()*600,t,.035,.22*v,700);cracks(d,t,4,1500,4000,.05,.2*v)}});
api.chair=S(t=>{const d=pan();H(d,430,t,.3,.55,330,7,.3);H(d,980,t+.02,.26,.18,760,8,.4);N(d,120,t+.3,.08,.22,70)});
api.sofa=S(t=>{const d=pan();H(d,300,t,.32,.6,130,.8,.3);H(d,1800,t,.2,.09,900)});
api.bell=S(t=>{for(const[f,a]of[[1568,0],[2093,.12],[1568,.3]]){N(asmr,f,t+a,.7,.05);N(asmr,f*2.7,t+a,.25,.014)}});
api.ready=S(t=>[784,988,1175,1568].forEach((f,i)=>{N(asmr,f,t+i*.09,.5,.075);N(asmr,f*2,t+i*.09,.3,.02)}));
api.pop=S(t=>N(asmr,430,t,.1,.09,860));api.tap=S(t=>N(asmr,640,t,.06,.06,900));api.no=S(t=>N(asmr,220,t,.16,.1,150));api.coin=S(t=>{N(asmr,1319,t,.1,.06);N(asmr,1976,t+.07,.3,.06)});
api.win=S(t=>[523,659,784,1047,1319].forEach((f,i)=>{N(asmr,f,t+i*.1,.6,.08,f,"triangle");N(asmr,f*1.5,t+i*.1,.4,.03)}));
api.mmm=S((t,g)=>{const f=g?330:190;N(asmr,f,t,.5,.045,f*1.16,"triangle",.09);N(asmr,f*2,t,.45,.014,f*2.3,"sine",.1)});
api.hop=S(t=>N(asmr,300,t,.15,.08,620));
api.door=S((t,v=1)=>{H(nat,300,t,.5,.2*v,520,5,.4);H(nat,900,t,.45,.1*v,1500,.8,.5);[2093,2637,3136].forEach((f,i)=>{N(amb,f,t+.12+i*.1,.8,.09*v);N(amb,f*2.6,t+.12+i*.1,.3,.02*v)})});api.shut=S(t=>{N(nat,120,t,.12,.25,70);H(nat,600,t,.08,.25,300)});
api.machine=S((t,v)=>{H(amb,3800,t,1.5,.16*v,5200,.7,.2);H(amb,240,t+1.5,2.1,.3*v,300,3,.15);for(let i=0;i<9;i++)N(amb,320+R()*220,t+1.8+i*.2,.1,.03*v,480);H(amb,1500,t+3.6,.04,.3*v,800);N(amb,2500,t+4,.25,.05*v)});
api.horn=S((t,v)=>{for(const a of[0,.2]){N(nat,440,t+a,.14,.09*v,440,"triangle");N(nat,554,t+a,.14,.07*v,554,"triangle")}});api.climb=S(t=>{const d=near();H(d,700,t,.12,.3,420,1.2,.3);cracks(d,t,6,900,2600,.1,.3)});api.leaf=S(t=>{H(asmr,3200,t,.35,.18,1800,.7,.3)});
api.wrap=S(t=>{const d=near();for(let i=0;i<4;i++)cracks(d,t+i*.13,12,2200,8800,.1,.5);H(d,4200,t,.5,.1,6200,.8)});
let bt=1,mt=3;const chirp=(t,v)=>{const p=ac.createStereoPanner?ac.createStereoPanner():null,d=p||nat;if(p){p.pan.value=R()*1.8-.9;p.connect(nat)}const f=2500+R()*1700,n=2+R()*4|0,k=R()<.5?1.25:.8;for(let i=0;i<n;i++)N(d,f*(1+R()*.06),t+i*(.09+R()*.03),.07,.05*v,f*k)};
/* a soft room full of people, and a slow little waltz (own melody) */
const hz=m=>440*Math.pow(2,(m-69)/12),CH=[[48,64,67,71],[45,64,67,72],[50,65,69,72],[43,65,71,74],[52,67,71,74],[45,64,67,71],[50,65,69,76],[43,65,69,71]],ME=[[79,0,76],[72,74,76],[77,0,74],[71,0,74],[79,83,79],[76,0,72],[74,77,76],[74,71,67]];
api.tick=(inside,calm,o={})=>{if(!ac||ac.state!=="running")return;const t=ac.currentTime,dim=inside?.22:1;carG.gain.setTargetAtTime(Math.min(.85,(o.car||0))*dim,t,.18);rainG.gain.setTargetAtTime(o.rain?(inside?.05:.16):0,t,.8);watG.gain.setTargetAtTime((o.water||0)*.22*dim,t,.3);if(set.nat>0&&!o.rain&&(bt-=.12)<0){bt=.6+R()*2.6;chirp(t+.01,inside?.3:1)}if(inside&&(mt-=.12)<0){mt=14+R()*16;api.machine(o.bar||.3)}
  if(set.amb>0&&(vt-=.12)<0){vt=.05+R()*.22;const v=(inside?1:.16),n=1+(R()*2|0);for(let k=0;k<n;k++){const f=(R()<.5?118:205)*(.85+R()*.4),l=.07+R()*.14,o=ac.createOscillator(),b=ac.createBiquadFilter(),g=ac.createGain(),p=ac.createStereoPanner?ac.createStereoPanner():null;o.type="sawtooth";o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f*(.85+R()*.3),t+l);b.type="bandpass";b.frequency.setValueAtTime(380+R()*700,t);b.frequency.linearRampToValueAtTime(420+R()*900,t+l);b.Q.value=2.2;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.05*v,t+l*.3);g.gain.exponentialRampToValueAtTime(.0001,t+l);o.connect(b).connect(g);if(p){p.pan.value=R()*1.6-.8;g.connect(p).connect(rev)}else g.connect(rev);o.start(t);o.stop(t+l+.03)}}
  if((ct-=.12)<0){ct=1.4+R()*4;const f=2100+R()*1400;N(rev,f,t,.16,.05);N(rev,f*1.6,t,.1,.03)}
  if(set.mus<=0)return;if(next<t-.3)next=t+.08;const e=60/92;while(next<t+.25){const bar=Math.floor(beat/3)%8,i=beat%3,c=CH[bar],lp=Math.floor(beat/24)%3;if(i===0)N(mus,hz(c[0]),next,e*2.4,.24,hz(c[0]),"triangle",.02);else for(let k=1;k<4;k++)N(mus,hz(c[k]),next+k*.012,e*1.1,.055,hz(c[k]),"triangle",.015);const m=ME[bar][i];if(m&&lp<2&&!calm){N(mus,hz(m),next,e*1.7,.1,hz(m),"sine",.02);N(mus,hz(m)*2,next,e*.8,.018)}next+=e;beat++}};
const CAT={pop:"btn",tap:"btn",no:"btn",coin:"sfx",ready:"sfx",win:"sfx",bell:"sfx",step:"char",chair:"char",sofa:"char"},sT={};for(const k of Object.keys(api))if(!["vol","wake","sleep","close","tick"].includes(k)&&typeof api[k]==="function"){const f=api[k];api[k]=(...a)=>{const n=performance.now();if(n-(sT[k]||-99)<14)return;sT[k]=n;if(ac&&ac.state==="running")Crave.last=n;const p=asmr,b=bus[CAT[k]];if(b)asmr=b;try{return f(...a)}finally{asmr=p}}}
return api};
