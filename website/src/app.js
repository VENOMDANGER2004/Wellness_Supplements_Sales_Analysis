{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
if(reduce)document.documentElement.classList.add('rm');
const D=window.D,N=D.weekly.length;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const rng=s=>{let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const sgn=v=>v>0?'+':v<0?'-':'';
const S={leak:0,mode:0,modeV:0,hero:0,paused:reduce};
const lab=l=>l.replace(/\b0(\d)/g,'$1');

/* ---------- 2D builders ---------- */
$('#yb').innerHTML=D.yearly.map(y=>{const dn=y.rr!==null&&y.rr<0;const c=y.rr===null?'<span class="chip" style="opacity:0">0</span>':`<span class="chip${dn?' dn':''}">${sgn(y.rr)}${Math.abs(y.rr).toFixed(1)}%</span>`;return`<div class="yb${dn?' dn':''}">${c}<i style="--h:${(y.avg/90*118).toFixed(0)}px"></i><em>$${y.avg}K</em><b>${y.y===2025?'Q1 25':y.y}</b></div>`}).join('');

const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const radG={cx:220,cy:220,r0:114,k:10};
$('#rad').innerHTML=`<circle cx="220" cy="220" r="114" fill="none" stroke="rgba(255,255,255,.2)" stroke-dasharray="3 7"/>`+D.season.map((v,j)=>{const a=((j+.5)*30-90)*Math.PI/180;const lx=220+Math.cos(a)*192,ly=220+Math.sin(a)*192;const pk=Math.abs(v)>=4;return`<line class="spk" data-j="${j}" stroke="${v>0?'#f97316':'#5eead4'}" stroke-width="20" stroke-linecap="round"/><text x="${lx.toFixed(1)}" y="${(ly-2).toFixed(1)}" class="${pk?'pk':''}">${MON[j]}</text><text x="${lx.toFixed(1)}" y="${(ly+14).toFixed(1)}" class="${pk?'pk':''}">${sgn(v)}${Math.abs(v).toFixed(1)}</text>`}).join('')+`<text x="220" y="226" style="font:700 30px var(--d);fill:#e9fbf7">±4.8%</text><text x="220" y="248">vs average week</text>`;
const spk=$$('.spk');
function drawRad(p){spk.forEach(l=>{const j=+l.dataset.j,v=D.season[j],a=((j+.5)*30-90)*Math.PI/180,r1=radG.r0+v*radG.k*p;l.setAttribute('x1',(220+Math.cos(a)*radG.r0).toFixed(1));l.setAttribute('y1',(220+Math.sin(a)*radG.r0).toFixed(1));l.setAttribute('x2',(220+Math.cos(a)*r1).toFixed(1));l.setAttribute('y2',(220+Math.sin(a)*r1).toFixed(1))})}
drawRad(1);

const cmax=Math.max(...Object.values(D.dband).map(v=>v[1]));
$('#cb').innerHTML=Object.entries(D.dband).map(([k,v])=>`<div><span>${lab(k)}</span><u style="--w:${(v[1]/cmax*100).toFixed(1)}%"></u><em>$${v[1].toFixed(2)}M</em></div>`).join('');

function bars(kind,anim){const src=kind==='d'?Object.entries(D.dband).map(([k,v])=>[lab(k),v[0]]):Object.entries(D.pband);
 $('#ub').innerHTML=src.map(([k,v])=>`<div><i style="--h:${(v/200*220).toFixed(0)}px"><em style="display:block;padding-top:8px;text-align:center">${v.toFixed(1)}</em></i></div>`).join('');
 $('#ul').innerHTML=src.map(([k])=>`<span>${k}</span>`).join('');
 $('#stat1').textContent=kind==='d'?'p = 0.54':'No pattern from $10 to $60';
 $('#stat2').textContent=kind==='d'?'r = -0.01':'r = 0.01';
 if(anim&&!reduce)gsap.from('#ub i',{scaleY:0,duration:.8,stagger:.07,ease:'back.out(1.5)'})}
bars('d');
$$('#ubox .tab').forEach(t=>t.addEventListener('click',()=>{$$('#ubox .tab').forEach(x=>x.classList.toggle('tab-active',x===t));bars(t.dataset.k,true)}));

const cap=$('#cap');
function sim(){const c=+cap.value;$('#capv').textContent=c;const kept=D.caps[c];$('#kept').textContent=`+$${kept.toFixed(2)}M`;$('#keptp').textContent=`more net revenue (${sgn(kept)}${(kept/D.kpi.net*100).toFixed(1)}%)`;$('#meter').style.width=(kept/D.caps[0]*100).toFixed(1)+'%'}
cap.addEventListener('input',sim);sim();
$$('[data-c]').forEach(b=>b.addEventListener('click',()=>{cap.value=b.dataset.c;sim()}));

const prodMax=D.products[0][2];
$('#pl').innerHTML=D.products.map(p=>`<div class="pr" data-g="${p[3]}"><div class="n">${p[0]}<small>${p[1]}</small></div><div class="g">$${p[2].toFixed(2)}M <span class="chip${p[3]<0?' dn':''}">${sgn(p[3])}${Math.abs(p[3]).toFixed(1)}%</span></div><div class="bar"><i style="--w:${(p[2]/prodMax*100).toFixed(1)}%"></i></div></div>`).join('');
const mq=D.products.map(p=>`<span>${p[0]}<b>$${p[2].toFixed(2)}M</b></span>`).join('');
$('#mq1>div').innerHTML=mq+mq;$('#mq2>div').innerHTML=[...D.products].reverse().map(p=>`<span>${p[1]}<b>${p[0]}</b></span>`).join('')+[...D.products].reverse().map(p=>`<span>${p[1]}<b>${p[0]}</b></span>`).join('');
$$('.join .btn').forEach(b=>b.addEventListener('click',()=>{$$('.join .btn').forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.f;$$('.pr').forEach(r=>{const g=+r.dataset.g;r.classList.toggle('off',(f==='up'&&g<=0)||(f==='dn'&&g>=0))})}));

const MODES=[[['iHerb',D.plat.iHerb,'#22c55e'],['Amazon',D.plat.Amazon,'#f97316'],['Walmart',D.plat.Walmart,'#14b8a6']],[['Canada',D.ctry.Canada,'#ddd6fe'],['UK',D.ctry.UK,'#a78bfa'],['USA',D.ctry.USA,'#7c3aed']]];
const C0=2*Math.PI*70;let donP=1;
$('#don').innerHTML=[0,1,2].map(i=>`<circle cx="100" cy="100" r="70" stroke-linecap="butt"/>`).join('');
const arcs=$$('#don circle');
function drawDon(){const rows=MODES[S.mode];let cum=0;arcs.forEach((c,i)=>{const p=rows[i][1][0];c.setAttribute('stroke',rows[i][2]);c.setAttribute('stroke-dasharray',`${Math.max(0,p/100*C0*donP-2)} ${C0}`);c.setAttribute('stroke-dashoffset',-(cum/100*C0*donP));cum+=p})}
function legend(){$('#lg').innerHTML=MODES[S.mode].map(r=>`<div><i style="background:${r[2]}"></i><span>${r[0]}</span><em>$${r[1][1].toFixed(2)}M · ${r[1][0].toFixed(1)}%</em></div>`).join('')}
drawDon();legend();
const cols=['Amazon','Walmart','iHerb'],rowsC=['Canada','UK','USA'];
$('#mx').innerHTML='<div class="h"></div>'+cols.map(c=>`<div class="h">${c}</div>`).join('')+rowsC.map(r=>`<div class="h" style="text-align:left;padding-left:0">${r}</div>`+cols.map(c=>{const v=D.cp[r+'|'+c];return`<div class="c" style="--o:${(.12+.6*(v-2.2)/.55).toFixed(2)}">$${v.toFixed(2)}M</div>`}).join('')).join('');
if(innerWidth<700)$('#mxd').removeAttribute('open');
$$('#channels .tab').forEach(t=>t.addEventListener('click',()=>{$$('#channels .tab').forEach(x=>x.classList.toggle('tab-active',x===t));S.mode=+t.dataset.m;drawDon();legend()}));

/* ---------- 3D scene ---------- */
let GL=null;
function initGL(){
 const cv=$('#gl'),mobile=innerWidth<820||!fine;
 const R=new THREE.WebGLRenderer({canvas:cv,antialias:!mobile,alpha:true,powerPreference:'high-performance'});
 let dpr=Math.min(devicePixelRatio||1,mobile?1.5:2);R.setPixelRatio(dpr);
 R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.1;
 const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x04211f,.026);
 const cam=new THREE.PerspectiveCamera(45,1,.1,100);cam.position.set(0,0,14);
 scene.add(new THREE.HemisphereLight(0xbfffee,0x0a2a28,1.6));
 const key=new THREE.DirectionalLight(0xffffff,2.8);key.position.set(5,7,9);scene.add(key);
 const r1=new THREE.PointLight(0xf97316,300,44,2);r1.position.set(-9,-5,6);scene.add(r1);
 const r2=new THREE.PointLight(0x5eead4,240,44,2);r2.position.set(9,5,4);scene.add(r2);
 const root=new THREE.Group();scene.add(root);
 const geo=new THREE.CapsuleGeometry(.14,.5,4,12);
 const mat=new THREE.MeshStandardMaterial({roughness:.38,metalness:.08});
 const mesh=new THREE.InstancedMesh(geo,mat,N);mesh.frustumCulled=false;
 mesh.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(N*3),3);root.add(mesh);
 /* hero pill */
 const pillG=new THREE.Group(),pill=new THREE.Group();pillG.add(pill);scene.add(pillG);
 {const r=.9,h=1.5,mk=c=>new THREE.MeshPhysicalMaterial({color:c,roughness:.22,clearcoat:1,clearcoatRoughness:.12,metalness:.05});
  const mt=mk(0x14b8a6),mo=mk(0xf97316),cy=new THREE.CylinderGeometry(r,r,h,48),cp=new THREE.SphereGeometry(r,48,24,0,Math.PI*2,0,Math.PI/2);
  const a=new THREE.Mesh(cy,mt);a.position.y=h/2;const ca=new THREE.Mesh(cp,mt);ca.position.y=h;
  const b=new THREE.Mesh(cy,mo);b.position.y=-h/2;const cb=new THREE.Mesh(cp,mo);cb.position.y=-h;cb.rotation.x=Math.PI;
  const seam=new THREE.Mesh(new THREE.TorusGeometry(r+.004,.035,12,64),new THREE.MeshStandardMaterial({color:0x04211f,roughness:.5}));seam.rotation.x=Math.PI/2;
  pill.add(a,ca,b,cb,seam);pill.rotation.z=.5}
 /* palette */
 const K={teal:new THREE.Color(0x14b8a6),deep:new THREE.Color(0x0d9488),mint:new THREE.Color(0x5eead4),gr:new THREE.Color(0x22c55e),or:new THREE.Color(0xf97316),lav:new THREE.Color(0xc4b5fd)};
 const tc=new THREE.Color();
 const put=(arr,i,c)=>{arr[i*3]=c.r;arr[i*3+1]=c.g;arr[i*3+2]=c.b};
 const grad=(t)=>{t=clamp(t,0,1);return t<.5?tc.copy(K.deep).lerp(K.mint,t*2):tc.copy(K.mint).lerp(K.or,(t-.5)*2)};
 const SCN=[
  {k:'cloud',shell:1,seed:3,side:1,tilt:0,sy:.07,sz:0,tum:1,bob:1},
  {k:'ribbon',side:0,up:1.5,tilt:0,sy:0,sz:0,tum:.1,bob:.2},
  {k:'rings',side:-1,tilt:1.0,sy:0,sz:.07,tum:.06,bob:0},
  {k:'disc',side:1,tilt:.5,sy:0,sz:.08,tum:.14,bob:.2},
  {k:'cloud',seed:9,side:0,tilt:0,sy:.03,sz:0,tum:1,bob:1,dim:.42},
  {k:'clusters',side:-1,tilt:.15,sy:.1,sz:0,tum:.7,bob:.4},
  {k:'cloud',seed:21,side:0,tilt:0,sy:.03,sz:0,tum:1,bob:1,dim:.42}];
 let L=[],G={};
 function layout(s,si){
  const r=rng(100+si*13),{hw,hh,land,R:Rr}=G;
  const o={pos:new Float32Array(N*3),col:new Float32Array(N*3),rot:new Float32Array(N),scl:new Float32Array(N),ox:s.side*(land?Math.min(3.6,hw*.34):0),oy:(s.up||0)+(land?0:hh*.3),tilt:s.tilt,sy:s.sy,sz:s.sz,yw:s.sy?1:0,zw:s.sz?1:0,tum:s.tum,bob:s.bob};
  const P=(i,x,y,z)=>{o.pos[i*3]=x;o.pos[i*3+1]=y;o.pos[i*3+2]=z};
  if(s.k==='cloud')for(let i=0;i<N;i++){
   if(s.shell){const u=r()*2-1,th=r()*6.283,ph=Math.sqrt(1-u*u),rad=Rr*(.78+r()*.4);P(i,ph*Math.cos(th)*rad,u*rad*(land?1:1.5),ph*Math.sin(th)*rad*.8);o.scl[i]=.7+r()*.6}
   else{P(i,(r()*2-1)*hw*.95,(r()*2-1)*hh*.95,(r()*2-1)*5-1);o.scl[i]=.45+r()*.4}
   o.rot[i]=r()*6.28;const q=r();put(o.col,i,q<.5?K.teal:q<.72?K.mint:q<.87?K.gr:q<.97?K.or:K.lav)}
  else if(s.k==='ribbon')for(let i=0;i<N;i++){const v=(D.weekly[i]-83.6)/24;P(i,lerp(-hw*.9,hw*.9,i/(N-1)),v*(land?2.5:3.4)+(r()-.5)*.1,(r()-.5)*.9);o.rot[i]=1.5708;o.scl[i]=land?.8:.55;put(o.col,i,grad(.5+v*.5))}
  else if(s.k==='rings')for(let i=0;i<N;i++){const yi=D.wk.y[i],m=D.wk.m[i],ang=D.wk.w[i]/53*6.283-1.5708,base=Rr*(.3+.118*yi),rad=base+D.season[m]*Rr*.011;P(i,Math.cos(ang)*rad,Math.sin(ang)*rad,(r()-.5)*.3);o.rot[i]=ang;o.scl[i]=.85;put(o.col,i,grad((D.season[m]+4.8)/9.6))}
  else if(s.k==='disc'){const Rd=land?Rr*.92:Rr;o.pull=new Uint8Array(N);const ang=[];
   for(let i=0;i<N;i++){const a=i*2.39996323,rad=Rd*Math.sqrt((i+.5)/N);ang.push(Math.atan2(Math.sin(a),Math.cos(a)));P(i,Math.cos(a)*rad,Math.sin(a)*rad,(r()-.5)*.4);o.rot[i]=a;o.scl[i]=.85;tc.copy(K.teal).lerp(K.mint,r()*.6);put(o.col,i,tc)}
   const ord=[...Array(N).keys()].sort((p,q)=>ang[p]-ang[q]);let s0=ord.findIndex(i=>ang[i]>=.5);const sl=ord.slice(s0,s0+34);let mx=0,my=0;
   sl.forEach(i=>{o.pull[i]=1;mx+=Math.cos(ang[i]);my+=Math.sin(ang[i]);tc.copy(K.or).lerp(K.mint,r()*.12);put(o.col,i,tc)});const m=Math.hypot(mx,my);o.dir=[mx/m,my/m];o.leakD=Rd*.5}
  else if(s.k==='clusters'){o.col2=new Float32Array(N*3);const cr=Rr*.52,br=Rr*.42,CN=[94,92,88],PL=[K.gr,K.or,K.teal],CO=[new THREE.Color(0xddd6fe),new THREE.Color(0xa78bfa),new THREE.Color(0x7c3aed)];let i=0;
   CN.forEach((n,c)=>{const a=(90+c*120)*Math.PI/180,cx=Math.cos(a)*cr,cy=Math.sin(a)*cr*(land?1:1.1),rad=br*Math.cbrt(n/94);for(let j=0;j<n;j++,i++){const u=r()*2-1,th=r()*6.283,ph=Math.sqrt(1-u*u),q=Math.cbrt(r())*rad;P(i,cx+ph*Math.cos(th)*q,cy+u*q,ph*Math.sin(th)*q);o.rot[i]=r()*6.28;o.scl[i]=.9;tc.copy(PL[c]).lerp(K.mint,r()*.1);put(o.col,i,tc);tc.copy(CO[c]).lerp(K.mint,r()*.06);put(o.col2,i,tc)}})}
  if(s.dim)for(let j=0;j<o.col.length;j++)o.col[j]*=s.dim;
  return o}
 const rz=new Float32Array(N),rx=new Float32Array(N),ry=new Float32Array(N),vx=new Float32Array(N),vy=new Float32Array(N),vz=new Float32Array(N),ph=new Float32Array(N);
 {const r=rng(5);for(let i=0;i<N;i++){rx[i]=r()*6.28;ry[i]=r()*6.28;rz[i]=r()*6.28;vx[i]=(r()-.5)*.8;vy[i]=(r()-.5)*.8;vz[i]=(r()-.5)*.8;ph[i]=r()*6.28}}
 function size(){const w=cv.clientWidth||innerWidth,h=cv.clientHeight||innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 function build(){size();const a=cam.aspect,hh=Math.tan(22.5*Math.PI/180)*14,hw=hh*a,land=a>1.15;G={a,hh,hw,land,R:land?Math.min(4.8,hh*.8):Math.min(hw*.9,hh*.5),pillS:land?.85:.55};L=SCN.map(layout)}
 build();
 let lastW=innerWidth,lastH=innerHeight,tm;
 addEventListener('resize',()=>{clearTimeout(tm);tm=setTimeout(()=>{if(innerWidth!==lastW||Math.abs(innerHeight-lastH)>lastH*.25){lastW=innerWidth;lastH=innerHeight;build()}},150)});
 let SEC=[];
 const o={S,L:()=>L,setSections(s){SEC=s}};
 const dummy=new THREE.Object3D();let T=0,spinY=0,spinZ=0,camX=0,camY=0,mx=0,my=0,acc=0,fr=0;
 addEventListener('pointermove',e=>{if(!fine)return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
 function pair(){const y=scrollY,vh=innerHeight;let cur=SEC.length?SEC[0].sc:0;
  for(let i=0;i<SEC.length-1;i++){const A=SEC[i],B=SEC[i+1];if(A.sc===B.sc)continue;const b=B.top;let t;
   if(A.op){const end=b-vh*1.03,st=Math.min(Math.max(A.top,end-vh*.75),end-vh*.25);t=(y-st)/(end-st)}
   else t=(y+vh*.5-(b-vh*.45))/(vh*.9);
   if(t<=0)return{a:cur,b:B.sc,t:0};if(t>=1){cur=B.sc;continue}return{a:cur,b:B.sc,t}}
  return{a:cur,b:cur,t:0}}
 function covered(){const y=scrollY,vh=innerHeight;return SEC.some(s=>s.op&&s.top<=y+2&&s.bottom>=y+vh-2)}
 o.frame=(dt)=>{
  if(S.lb||covered())return;
  const {a,b,t}=pair(),e=ease(t),f=1-e,A=L[a],B=L[b];if(!A)return;
  if(!S.paused)T+=dt;
  const mixv=k=>A[k]*f+B[k]*e;
  spinY+=mixv('sy')*dt*(S.paused?0:1);spinZ+=mixv('sz')*dt*(S.paused?0:1);
  root.position.set(mixv('ox'),mixv('oy'),0);root.rotation.set(mixv('tilt'),spinY*mixv('yw'),spinZ*mixv('zw'));
  const tum=mixv('tum'),bob=mixv('bob');
  S.modeV+=(S.mode-S.modeV)*Math.min(1,dt*4);const m=S.modeV;
  const Ld=L[3],wd=(a===3?f:0)+(b===3?e:0),lk=S.leak*wd,ldist=lk*Ld.leakD,dx=Ld.dir[0]*ldist,dy=Ld.dir[1]*ldist,dz=lk*1.4;
  const ca=A.col2?A.col2:null,cb=B.col2?B.col2:null,col=mesh.instanceColor.array;
  for(let i=0;i<N;i++){const i3=i*3;
   let x=A.pos[i3]*f+B.pos[i3]*e,y=A.pos[i3+1]*f+B.pos[i3+1]*e,z=A.pos[i3+2]*f+B.pos[i3+2]*e;
   if(Ld.pull[i]&&lk>0){x+=dx;y+=dy;z+=dz}
   y+=Math.sin(T*.7+ph[i])*bob*.1;
   dummy.position.set(x,y,z);
   dummy.rotation.set((rx[i]+T*vx[i])*tum,(ry[i]+T*vy[i])*tum,(rz[i]+T*vz[i])*tum+(1-tum)*(A.rot[i]*f+B.rot[i]*e));
   dummy.scale.setScalar(A.scl[i]*f+B.scl[i]*e);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);
   for(let c=0;c<3;c++){const va=ca?A.col[i3+c]*(1-m)+ca[i3+c]*m:A.col[i3+c],vb=cb?B.col[i3+c]*(1-m)+cb[i3+c]*m:B.col[i3+c];col[i3+c]=va*f+vb*e}}
  mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true;
  const hs=(a===0?f:b===0?e:0)*S.hero;
  pillG.visible=hs>.01;if(pillG.visible){pillG.position.set(L[0].ox,L[0].oy,0);pillG.scale.setScalar(hs*G.pillS);pill.rotation.y=T*.5+scrollY*.0022;pill.rotation.x=.35+Math.sin(T*.5)*.1}
  camX+=(mx*.9-camX)*.05;camY+=(-my*.5-camY)*.05;cam.position.x=camX;cam.position.y=camY;cam.lookAt(0,0,0);
  R.render(scene,cam);
  acc+=dt;if(++fr===90){if(acc/90>.03&&dpr>1){dpr=Math.max(1,dpr-.25);R.setPixelRatio(dpr);size()}acc=0;fr=0}};
 return o}
try{GL=initGL()}catch(err){console.warn('WebGL unavailable',err);document.documentElement.classList.add('nogl')}

/* ---------- scroll, text, motion ---------- */
gsap.registerPlugin(ScrollTrigger,SplitText);
ScrollTrigger.config({ignoreMobileResize:true});
let lenis=null;
if(!reduce){lenis=new Lenis({duration:1.1,smoothWheel:true,syncTouch:false});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);lenis.stop()}
const go=sel=>{const el=$(sel);if(!el)return;lenis?lenis.scrollTo(el,{duration:1.7,easing:ease}):el.scrollIntoView()};
$$('[data-go]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();go(b.dataset.go)}));
$('#pause').checked=reduce;$('#pause').addEventListener('change',e=>{S.paused=e.target.checked});

let SEC=[];
function measure(){SEC=$$('[data-sc]').map(el=>{const t=el.parentNode.classList.contains('pin-spacer')?el.parentNode:el,r=t.getBoundingClientRect();return{top:r.top+scrollY,bottom:r.bottom+scrollY,sc:+el.dataset.sc,op:!!el.dataset.op}});if(GL)GL.setSections(SEC)}
ScrollTrigger.addEventListener('refresh',measure);
const dockIds=['hero','steady','seasons','leak','products','channels','moves'],dockB=$$('#dock button');
let dockTops=[];const dmeasure=()=>{dockTops=dockIds.map(id=>{const t=document.getElementById(id);const r=(t.parentNode.classList.contains('pin-spacer')?t.parentNode:t).getBoundingClientRect();return r.top+scrollY})};
ScrollTrigger.addEventListener('refresh',dmeasure);
let dockCur=-1;function dockUpdate(){const y=scrollY+innerHeight*.45;let c=0;dockTops.forEach((t,i)=>{if(t<=y)c=i});if(c!==dockCur){dockCur=c;dockB.forEach((b,i)=>b.classList.toggle('on',i===c))}}
addEventListener('scroll',dockUpdate,{passive:true});

const mqs=$$('.mq').map(el=>gsap.quickTo(el,'skewX',{duration:.5,ease:'power3'}));
gsap.ticker.add((time,dtms)=>{const dt=Math.min(.05,dtms/1000);if(lenis){const v=clamp(lenis.velocity*-.28,-7,7);mqs.forEach(q=>q(v))}if(GL)GL.frame(dt)});

function setup(){
 gsap.set('#h1',{visibility:'visible'});
 if(reduce){ $$('.cnt').forEach(()=>{}); ScrollTrigger.refresh(); return }
 gsap.to('#prog',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.2}});
 /* masked circle transition into the white band */
 gsap.fromTo('#scale',{clipPath:'circle(0% at 50% 0%)'},{clipPath:'circle(150% at 50% 0%)',ease:'none',scrollTrigger:{trigger:'#scale',start:'top 98%',end:'top 10%',scrub:true}});
 gsap.to('.row.a',{xPercent:-32,ease:'none',scrollTrigger:{trigger:'#scale',start:'top bottom',end:'bottom top',scrub:.6}});
 gsap.to('.row.b',{xPercent:26,ease:'none',scrollTrigger:{trigger:'#scale',start:'top bottom',end:'bottom top',scrub:.6}});
 SplitText.create('#gen',{type:'words',autoSplit:true,onSplit(s){return gsap.fromTo(s.words,{opacity:.14},{opacity:1,stagger:.12,ease:'none',scrollTrigger:{trigger:'#gen',start:'top 82%',end:'bottom 50%',scrub:true}})}});
 $$('[data-split]').forEach(h=>SplitText.create(h,{type:'lines',mask:'lines',autoSplit:true,onSplit(s){return gsap.from(s.lines,{yPercent:115,duration:1,ease:'power3.out',stagger:.12,scrollTrigger:{trigger:h,start:'top 90%',end:'top 55%',scrub:.5}})}}));
 $$('#scale .cnt').forEach(el=>{const to=+el.dataset.to,d=+el.dataset.d,pre=el.dataset.pre||'',suf=el.dataset.suf||'',o={v:0},set=v=>el.textContent=pre+v.toFixed(d)+suf;set(0);gsap.to(o,{v:to,ease:'none',onUpdate:()=>set(o.v),scrollTrigger:{trigger:el,start:'top 92%',end:'top 50%',scrub:.5}})});
 gsap.from('.tile',{y:60,opacity:0,stagger:.08,ease:'none',scrollTrigger:{trigger:'.tiles',start:'top 92%',end:'top 50%',scrub:.5}});
 /* scenes */
 $$('.scene').forEach(sc=>{const pa=$('.pa',sc),pb=$('.pb',sc);if(!pa||!pb)return;
  const tl=gsap.timeline({scrollTrigger:{trigger:sc,start:'top 75%',end:'bottom bottom',scrub:.6}});
  tl.fromTo(pa,{autoAlpha:0,y:50},{autoAlpha:1,y:0,duration:.14,ease:'power2.out'},0).to(pa,{autoAlpha:0,y:-50,duration:.1,ease:'power2.in'},.5).fromTo(pb,{autoAlpha:0,y:50},{autoAlpha:1,y:0,duration:.12,ease:'power2.out'},.58);
  if(sc.id==='steady')tl.fromTo('#yb i',{scaleY:0},{scaleY:1,stagger:.015,duration:.2,ease:'power3.out'},.6);
  if(sc.id==='seasons'){const st={p:0};drawRad(0);tl.fromTo('#rad',{'--a':'0deg'},{'--a':'362deg',duration:.3,ease:'none'},.6).to(st,{p:1,duration:.3,ease:'power2.out',onUpdate:()=>drawRad(st.p)},.6)}
  if(sc.id==='leak'){tl.fromTo('.gn i',{scaleX:0,transformOrigin:'100% 50%'},{scaleX:1,duration:.14},.04).fromTo('#cb u',{scaleX:0},{scaleX:1,stagger:.02,duration:.2,ease:'power3.out'},.62)}});
 gsap.to(S,{leak:1,ease:'none',scrollTrigger:{trigger:'#leak',start:'top 20%',end:'top -60%',scrub:.6}});
 gsap.to(S,{hero:1,duration:0}); 
 /* donut draw */
 const dp={p:0};donP=0;drawDon();gsap.to(dp,{p:1,ease:'none',onUpdate:()=>{donP=dp.p;drawDon()},scrollTrigger:{trigger:'#channels',start:'top 80%',end:'top 20%',scrub:.5}});
 gsap.from('.pr .bar i',{scaleX:0,stagger:.03,ease:'none',scrollTrigger:{trigger:'#pl',start:'top 92%',end:'top 40%',scrub:.5}});
 gsap.from('.fact',{y:50,opacity:0,stagger:.1,ease:'none',scrollTrigger:{trigger:'.facts',start:'top 95%',end:'top 60%',scrub:.5}});
 /* gallery */
 const mm=gsap.matchMedia();
 mm.add('(min-width:900px)',()=>{const gal=$('#gallery'),tr=$('#gt'),dist=()=>Math.max(0,tr.scrollWidth-innerWidth);
  const tw=gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:gal,pin:true,start:'top top',end:()=>'+='+dist(),scrub:.7,invalidateOnRefresh:true,anticipatePin:1}});
  $$('.fr',tr).forEach(fr=>{gsap.fromTo($('img',fr),{xPercent:-9,scale:1.22},{xPercent:9,scale:1.22,ease:'none',scrollTrigger:{trigger:fr,containerAnimation:tw,start:'left right',end:'right left',scrub:true}});
   gsap.fromTo($('.mockup-browser',fr),{clipPath:'inset(0 0 0 100% round 20px)'},{clipPath:'inset(0 0 0 0% round 20px)',ease:'none',scrollTrigger:{trigger:fr,containerAnimation:tw,start:'left 98%',end:'left 62%',scrub:true}})})});
 const gt=$('#gt'),step=()=>($('.fr',gt).offsetWidth+18);
 $('#gprev').addEventListener('click',()=>gt.scrollBy({left:-step(),behavior:'smooth'}));$('#gnext').addEventListener('click',()=>gt.scrollBy({left:step(),behavior:'smooth'}));
 /* stacking cards */
 const mv=$$('.mv');mv.forEach((c,i)=>{if(i===mv.length-1)return;gsap.to(c,{scale:.94,'--dim':.6,ease:'none',scrollTrigger:{trigger:mv[i+1],start:'top 85%',end:`top ${84+(i+1)*18}px`,scrub:true}})});
 /* footer type */
 SplitText.create('#xl span',{type:'chars',mask:'chars',autoSplit:true,onSplit(s){return gsap.from(s.chars,{yPercent:110,stagger:.03,ease:'none',scrollTrigger:{trigger:'#xl',start:'top 92%',end:'top 40%',scrub:.5}})}});
 /* tilt */
 if(fine)$$('.tile,.fact').forEach(el=>{gsap.set(el,{transformPerspective:800});const rx=gsap.quickTo(el,'rotationX',{duration:.4}),ry=gsap.quickTo(el,'rotationY',{duration:.4});el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();ry(((e.clientX-r.left)/r.width-.5)*10);rx(-((e.clientY-r.top)/r.height-.5)*10)});el.addEventListener('pointerleave',()=>{rx(0);ry(0)})});
 if(fine){const h=$('#hero');h.addEventListener('pointermove',e=>{const r=h.getBoundingClientRect();h.style.setProperty('--mx',(e.clientX-r.left)+'px');h.style.setProperty('--my',(e.clientY-r.top)+'px')})}
 ScrollTrigger.refresh()}

/* ---------- preloader (real asset progress) ---------- */
const imgs=$$('#gt img'),jobs=[document.fonts.ready,...imgs.map(im=>im.decode?im.decode().catch(()=>{}):Promise.resolve())];
let done=0,shown=0,fired=false;
const fill=$('#pre-fill'),num=$('#pre-n');
jobs.forEach(p=>Promise.resolve(p).then(()=>{done++}));
const t0=performance.now();
function pl(){const target=done/jobs.length;shown+=(target-shown)*.14+.002;if(shown>.995&&target===1||performance.now()-t0>7000){shown=1}
 fill.style.width=(shown*100)+'%';num.textContent=Math.round(shown*100);
 if(shown>=1&&!fired){fired=true;boot()}else if(!fired)requestAnimationFrame(pl)}
requestAnimationFrame(pl);
function boot(){
 setup();measure();dmeasure();dockUpdate();
 const pre=$('#pre');
 if(reduce){pre.remove();S.hero=1;return}
 const sp=SplitText.create('#h1',{type:'lines',mask:'lines'});
 const tl=gsap.timeline({onComplete(){pre.remove();sp.revert();if(lenis)lenis.start();ScrollTrigger.refresh()}});
 tl.to(pre,{clipPath:'inset(0 0 100% 0)',duration:.95,ease:'power4.inOut'},.15)
   .from(sp.lines,{yPercent:115,duration:1.1,stagger:.12,ease:'power4.out'},.7)
   .from('[data-hero]',{y:28,opacity:0,duration:.9,stagger:.1,ease:'power3.out'},.95)
   .to(S,{hero:1,duration:1.6,ease:'back.out(1.3)'},.6);
 gsap.set(pre,{clipPath:'inset(0 0 0% 0)'})}

/* ---------- dashboard viewer: maximize, zoom, swipe ---------- */
(()=>{const lb=$('#lb'),frs=$$('#gt .fr');if(!lb||!frs.length)return;
 const pages=frs.map((fr,i)=>({t:$('.mockup-browser-toolbar .input',fr).textContent,q:$('p',fr).textContent,alt:$('.im img',fr).alt,sm:$('.im img',fr).getAttribute('src'),full:'img/full/d'+(i+1)+'.webp'}));
 const st=$('#lbS'),fig=$('#lbF'),img=$('#lbI'),th=$('#lbTh'),fs=$('#lbFs'),rb=$('#lbR'),root=document.documentElement;
 let cur=0,s=1,tx=0,ty=0,rot=0,W=0,H=0,opener=null,wentFs=false,shut=null;
 const touch=matchMedia('(pointer:coarse)').matches;
 $('#lbH').textContent=touch?'Pinch or double-tap to zoom. Swipe for the next page, or down to close.':'Scroll or double-click to zoom, drag to move. Arrow keys change page, Esc closes.';
 th.innerHTML=pages.map((p,i)=>'<button type="button" aria-label="Show '+p.t+'"><img src="'+p.sm+'" alt="" width="96" height="54"></button>').join('');
 const tb=$$('button',th);
 const apply=anim=>{const o={x:tx,y:ty,scale:s,rotation:rot};if(anim&&!reduce)gsap.to(img,{...o,duration:.35,ease:'power3.out',overwrite:true});else gsap.set(img,o);st.classList.toggle('z',s>1.01)};
 const lim=()=>{const bw=(rot?H:W)*s,bh=(rot?W:H)*s,mx=Math.max(0,(bw-st.clientWidth)/2),my=Math.max(0,(bh-st.clientHeight)/2);tx=clamp(tx,-mx,mx);ty=clamp(ty,-my,my)};
 const ctr=()=>{const r=st.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
 const zoomAt=(ns,px,py,anim)=>{ns=clamp(ns,1,4);const [cx,cy]=ctr(),dx=px-cx,dy=py-cy;tx=dx-(ns/s)*(dx-tx);ty=dy-(ns/s)*(dy-ty);s=ns;if(s<1.01){s=1;tx=0;ty=0}lim();apply(anim)};
 const zc=f=>{const [cx,cy]=ctr();zoomAt(s*f,cx,cy,true)};
 const reset=anim=>{s=1;tx=0;ty=0;apply(anim)};
 const fit=()=>{const cs=getComputedStyle(st),pw=st.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),ph=st.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
  const port=pw<ph*.9;rb.hidden=!port;if(!port)rot=0;rb.setAttribute('aria-pressed',rot?'true':'false');
  W=Math.max(10,rot?Math.min(ph,pw*16/9):Math.min(pw,ph*16/9));H=W*9/16;
  Object.assign(fig.style,{width:W+'px',height:H+'px',marginLeft:-W/2+'px',marginTop:-H/2+'px'});lim();apply(false)};
 const show=(i,dir)=>{const n=pages.length,k=(i%n+n)%n,p=pages[k];cur=k;reset(false);gsap.set(fig,{x:0,y:0,opacity:1});
  img.src=p.sm;img.alt=p.alt;$('#lbT').textContent=p.t;$('#lbN').textContent=(k+1)+' / '+n;$('#lbQ').textContent=p.q;
  tb.forEach((b,j)=>{b.classList.toggle('on',j===k);if(j===k)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
  const b=tb[k];th.scrollTo({left:b.offsetLeft-(th.clientWidth-b.offsetWidth)/2,behavior:reduce?'auto':'smooth'});
  const hi=new Image();hi.onload=()=>{if(cur===k)img.src=p.full};hi.src=p.full;
  new Image().src=pages[(k+1)%n].full;
  if(dir&&!reduce)gsap.fromTo(fig,{xPercent:dir*10,opacity:0},{xPercent:0,opacity:1,duration:.45,ease:'power3.out',overwrite:true})};
 const others=()=>[...document.body.children].filter(e=>e!==lb&&e.tagName!=='SCRIPT');
 const open=(i,src)=>{if(!lb.hidden)return;if(shut){shut.kill();shut=null}rot=0;opener=document.activeElement;S.lb=1;if(lenis)lenis.stop();root.classList.add('lb-on');
  others().forEach(e=>e.inert=true);lb.hidden=false;fit();show(i);$('#lbX').focus({preventScroll:true});
  if(!reduce){gsap.fromTo(lb,{opacity:0},{opacity:1,duration:.3,ease:'power2.out'});
   if(src){const a=src.getBoundingClientRect(),b=fig.getBoundingClientRect();if(a.width&&b.width)gsap.fromTo(fig,{x:a.left+a.width/2-(b.left+b.width/2),y:a.top+a.height/2-(b.top+b.height/2),scale:a.width/b.width},{x:0,y:0,scale:1,duration:.65,ease:'expo.out',overwrite:true})}}};
 const done=()=>{shut=null;lb.hidden=true;gsap.set([lb,fig],{clearProps:'opacity,transform'});others().forEach(e=>e.inert=false);root.classList.remove('lb-on');S.lb=0;
  if(lenis)lenis.start();if(wentFs&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});wentFs=false;
  if(opener&&opener.focus)opener.focus({preventScroll:true});opener=null};
 const close=()=>{if(lb.hidden||shut)return;if(reduce){done();return}shut=gsap.to(lb,{opacity:0,duration:.22,ease:'power1.in',onComplete:done})};
 frs.forEach((fr,i)=>{const im=$('.im',fr);im.addEventListener('click',()=>open(i,im))});
 $('#lbX').addEventListener('click',close);$('#lbP').addEventListener('click',()=>show(cur-1,-1));$('#lbNx').addEventListener('click',()=>show(cur+1,1));
 rb.addEventListener('click',()=>{rot=rot?0:90;s=1;tx=0;ty=0;fit();if(!reduce)gsap.fromTo(fig,{opacity:0},{opacity:1,duration:.35,ease:'power2.out'})});
 $('#lbIn').addEventListener('click',()=>zc(1.5));$('#lbOut').addEventListener('click',()=>zc(1/1.5));
 tb.forEach((b,i)=>b.addEventListener('click',()=>{if(i!==cur)show(i,i>cur?1:-1)}));
 if(document.fullscreenEnabled&&root.requestFullscreen){fs.hidden=false;fs.addEventListener('click',()=>{
  if(document.fullscreenElement){document.exitFullscreen().catch(()=>{});wentFs=false}else root.requestFullscreen().then(()=>{wentFs=true}).catch(()=>{})})}
 document.addEventListener('fullscreenchange',()=>{fs.setAttribute('aria-label',document.fullscreenElement?'Exit full screen':'Full screen');if(!lb.hidden)requestAnimationFrame(()=>{reset(false);fit()})});
 addEventListener('resize',()=>{if(!lb.hidden){reset(false);fit()}});
 document.addEventListener('keydown',e=>{if(lb.hidden)return;const k=e.key;
  if(k==='Escape'){e.preventDefault();close()}else if(k==='ArrowRight'){e.preventDefault();show(cur+1,1)}else if(k==='ArrowLeft'){e.preventDefault();show(cur-1,-1)}
  else if(k==='+'||k==='='){e.preventDefault();zc(1.5)}else if(k==='-'||k==='_'){e.preventDefault();zc(1/1.5)}else if(k==='0'){e.preventDefault();reset(true)}});
 st.addEventListener('wheel',e=>{e.preventDefault();zoomAt(s*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0018)),e.clientX,e.clientY,false)},{passive:false});
 const pts=new Map();let g=null,lastTap=0,lastX=0,lastY=0;
 st.addEventListener('pointerdown',e=>{if(e.button>0)return;try{st.setPointerCapture(e.pointerId)}catch(_){}pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pts.size===1)g={sx:e.clientX,sy:e.clientY,tx,ty,moved:0,swipe:s<=1.01};
  else if(pts.size===2){const [a,b]=[...pts.values()];gsap.set(fig,{x:0,y:0,opacity:1});g={pinch:1,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),s,tx,ty,cx:(a.x+b.x)/2,cy:(a.y+b.y)/2}}});
 st.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(!g)return;
  if(g.pinch){if(pts.size<2)return;const [a,b]=[...pts.values()],[cx,cy]=ctr(),ns=clamp(g.s*Math.hypot(a.x-b.x,a.y-b.y)/g.d,1,4),d0x=g.cx-cx,d0y=g.cy-cy,d1x=(a.x+b.x)/2-cx,d1y=(a.y+b.y)/2-cy;
   tx=d1x-(ns/g.s)*(d0x-g.tx);ty=d1y-(ns/g.s)*(d0y-g.ty);s=ns;lim();apply(false);return}
  const dx=e.clientX-g.sx,dy=e.clientY-g.sy;g.moved=Math.max(g.moved,Math.hypot(dx,dy));if(g.moved<6)return;st.classList.add('drag');
  if(g.swipe){const h=Math.abs(dx)>=Math.abs(dy);gsap.set(fig,{x:h?dx:0,y:!h&&dy>0?dy:0,opacity:!h&&dy>0?Math.max(.35,1-dy/500):1});return}
  tx=g.tx+dx;ty=g.ty+dy;lim();apply(false)});
 const up=e=>{if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);if(!g){if(!pts.size)st.classList.remove('drag');return}
  if(g.pinch){if(pts.size===1){const [a]=[...pts.values()];g={sx:a.x,sy:a.y,tx,ty,moved:99,swipe:false}}else{g=null;st.classList.remove('drag')}if(s<1.02)reset(true);return}
  if(pts.size)return;st.classList.remove('drag');const w=g;g=null;const dx=e.clientX-w.sx,dy=e.clientY-w.sy;
  if(w.swipe&&w.moved>=6){if(Math.abs(dx)>70&&Math.abs(dx)>=Math.abs(dy))show(cur+(dx<0?1:-1),dx<0?1:-1);
   else if(dy>110&&Math.abs(dy)>Math.abs(dx))close();else gsap.to(fig,{x:0,y:0,opacity:1,duration:.3,ease:'power3.out'});return}
  if(w.moved<6&&e.type==='pointerup'){const now=performance.now();
   if(now-lastTap<320&&Math.hypot(e.clientX-lastX,e.clientY-lastY)<30){lastTap=0;zoomAt(s>1.01?1:2.5,e.clientX,e.clientY,true);return}
   lastTap=now;lastX=e.clientX;lastY=e.clientY;
   if(e.target===st&&s<=1.01)setTimeout(()=>{if(lastTap===now)close()},330)}};
 st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
})();
}
