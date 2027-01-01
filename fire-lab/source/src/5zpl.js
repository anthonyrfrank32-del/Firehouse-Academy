/* =====================================================================
   WHERE EVERY TRUCK GOES AT A BUILDING. The first engine pulls just past
   the building and leaves the front open. The ladder takes the front. The
   next engine stops behind the ladder, or noses in ahead of the first one
   when it comes from the other end. The rescue is a little way down the
   street, the medic sits where it can drive straight out, the chief stays
   back where the whole front can be seen. Everybody keeps off the hydrants.
   It is worked out again when a truck turns onto the street, because the
   order they were sent in is not always the order they get there.
   ===================================================================== */
// the front of the building, left and right corner
const plW=()=>{if(KF){const a=20-KF.W/2;return[a+KF.x0,a+KF.x1]}const w=HOUSE.wing||{};return[-(w.l||0),42+(w.r||0)]};
const plKey=()=>OWA+'|'+OW.n+'|'+OW.call,plS=()=>OW.pl?.c===plKey()?OW.pl.s:-1;
const plHyd=(x,L)=>hydSt().find(h=>Math.abs(h.x-x)<L+11);
/* the plan. s: which way the first truck was heading, -1 is toward the left */
function plPlan(){const s=plS(),K=plKey()+s+(oos.lad?1:0);if(plPlan.k===K&&plPlan.v)return plPlan.v;const[b0,b1]=plW(),LE=17.8,LL=RIGS.lad.L,k=-s,hy=ROAD.k&&hydSt().length>0;let lx=b1-b0<70?clamp(20,b0+8,b1-8):clamp(20,b0+22,b1-22);
  // the front door side of a hydrant is no place for the ladder either
  {const h=plHyd(lx,LL);if(h){const a=h.x+LL+12,b=h.x-LL-12,t=Math.abs(a-lx)<Math.abs(b-lx)?a:b;if(Math.abs(t-lx)<30)lx=t}}
  const e1=s<0?Math.max(Math.min(lx-LL-6-LE,b0+7-LE),lx-96):Math.min(Math.max(lx+LL+6+LE,b1-7+LE),lx+96),e2=lx+k*(LL+15+LE),e3=e1+s*(2*LE+9),rs=e2+k*(2*LE+11),bc=rs+k*(LE+8+9),e4=bc+k*(9+10+LE),e5=e4+k*(2*LE+10),m1=hy?e3+s*(LE+10+13.5):bc+k*(9+9+13.5),m2=m1+(hy?s:k)*36;
  return plPlan.k=K,plPlan.v={s,lx,e1,e2,e3,e4:hy?e4:m2+k*(13.5+10+LE),e5:hy?e5:m2+k*(13.5+20+3*LE),rs,bc,m1,m2,hy}}
// taken by somebody who is there, or who is closer to getting there
const plFree=(r,x,L,g=5)=>!rigs.some(o=>{if(o===r||o.k===r?.k)return false;const on=o.st==='on'&&Math.abs(o.z-parkZ())<9,go=o.st==='go'&&(o.mnv||!o.wp);if(!on&&!go)return false;const X=on?o.x:o.fin?.x??o.px;return Math.abs(X-x)<L+o.L+g})&&!(DTq&&Math.abs(DTq.x-x)<L+6.8+5);
function plSpot(k,r,w){const P=plPlan(),L=RIGS[k].L,sm=w==null||(w?1:-1)===P.s,lad=RIGS.lad.L,cur=q=>rigs.some(o=>o!==r&&isEng(o)&&(o.st==='on'||o.st==='go'&&(!o.wp||o.mnv))&&Math.abs((o.st==='on'?o.x:o.fin?.x??o.px)-q)<18);
  let A;if(k==='lad')A=[P.lx];else if(isEng(RIGS[k])){const f=!rigs.some(o=>o!==r&&isEng(o)&&(r?o.st==='on'||o.st==='go'&&(!o.wp||o.mnv):['on','go'].includes(o.st)));A=f||!cur(P.e1)&&!rigs.some(o=>o!==r&&isEng(o)&&o.st==='on')?[P.e1,P.e2,P.e3]:sm?[P.e2,P.e3,P.e4,P.e5]:[P.e3,P.e2,P.e4,P.e5]}
  else if(k==='res')A=[P.rs,P.e4,P.bc];else if(k==='bc')A=[P.bc,P.m1];else if(MDKS.includes(k))A=[P.m1,P.m2,P.m2+Math.sign(P.m2-P.m1)*36,P.e4];else if(BRK.includes(k))A=[P.e4,P.e5,P.m2];else A=[P.e4,P.e5];
  const lh=k!=='lad'&&!oos.lad&&!rigs.some(q=>q.k==='lad'&&q.st==='on'),eng=isEng(RIGS[k])||k==='ten'||k==='tn2',ok=x=>spOK(x,L)&&Math.abs(x-20)<290&&(eng||!plHyd(x,L))&&!(lh&&Math.abs(x-P.lx)<lad+L+2)&&plFree(r,x,L);
  if(!r){// not on the street yet: only a promise, so the others still coming do not want the same place
    const T=rigs.filter(o=>o.k!==k&&['on','go'].includes(o.st)).map(o=>[o.st==='on'?o.x:o.px,o.L]);const ok0=ok,o2=x=>ok0(x)&&!T.some(([a,b])=>Math.abs(a-x)<b+L+3);for(const x of A)if(o2(x))return x}
  // the exact spot first, then a few feet either way, then the next one along
  for(const x of A)for(const d of k==='lad'?[0,4,-4,8,-8,13,-13,20,-20]:[0,5,-5,10,-10,16,-16,24])if(ok(x+d))return x+d;
  const u=-P.s;for(let n=0;n<16;n++)for(const x of[P.rs+u*n*16,P.e1+P.s*n*16])if(ok(x))return x;return A[0]}
/* turning onto the street. true when it has its own way in; false lets it glide to the curb the plain way */
function plIn(r){const w=Math.sin(r.yaw)>.3;if(OW.pl?.c!==plKey()&&(isEng(r)||r.k==='lad')){OW.pl={c:plKey(),s:w?1:-1};plPlan.k=null}
  cmStage(r,w);r.px=r.hpx!=null&&spOK(r.hpx,r.L)&&plFree(r,r.hpx,r.L)?r.hpx:plSpot(r.k,r,w);r.hpx=null;r.p0=null;r.dbl=false;if(w){r.li=0;r.lsx=null}if(r.li)return false;
  const pz=parkZ();
  const yaw=w?Math.PI/2:-Math.PI/2;for(let n=0;n<5;n++){const F={x:r.px,z:pz,yaw};const M=bkPlan(r,r,F);if(M){M.B=F;r.fin=F;r.mnv=M;r.wp=null;return true}const q=plSpot(r.k,{...r,k:r.k+'_'},w),x=r.px+(w?-1:1)*(18+n*8);r.px=n<1&&Math.abs(q-r.px)>6?q:x}
  r.px=plSpot(r.k,r,w);return false}
/* ---------- the way there ---------- */
// how fast a street can be driven: a wide one is quicker than a side street, and gravel is slower
const wVk=k=>[56,56,64,72][k]||60;
const wDrS=new Set();for(const[k,a,b,c]of WDT)for(let i=b;i<=c;i++)wDrS.add(k==='e'?'e'+a+'_'+i:'v'+i+'_'+a);const wDrtE=(r,c)=>wDrS.has('e'+r+'_'+c),wDrtV=(r,c)=>wDrS.has('v'+r+'_'+c);
const wVp=(x,z)=>{const r=Math.round((z-124)/WCD);if(Math.abs(z-wrz(r))<30){const c=clamp(Math.floor(x/WCW),0,WNC-1);return wDrtE(r,c)?46:wVk(WEK[r]?.[c])}const c=Math.round(x/WCW),q=clamp(Math.floor((z-124)/WCD),0,WNR-1);return wDrtV(q,c)?46:wVk(WVK[q]?.[c])};
// cars already on a block slow a truck down
function wJam(){const t=simT|0;if(wJam.t===t)return wJam.m;const m=new Map();for(const o of OW.cars)if(o.A&&o.B&&(o.v||0)<14){const q=Math.min(o.A[0],o.B[0])+'_'+Math.min(o.A[1],o.B[1])+(o.A[1]===o.B[1]?'e':'v');m.set(q,(m.get(q)||0)+1)}wJam.t=t;return wJam.m=m}
