/* =====================================================================
   PICK A FLOOR. Point at a building with more than one floor and the
   floor under the pointer lights up. Click it, or use the floor buttons,
   and everything above it lifts off so you can see the rooms and the
   crews working in them. The fire floor and the ground floor are the live
   ones. The rest are furnished to match what the building is.
   ===================================================================== */
const FLVS=(()=>{if(!KF){const L=[{n:1,y:0,sim:1,t:8}];if(TWO)L.push({n:2,y:8.05,sim:2,t:16});else if(FIN)L.push({n:2,y:8.05,sim:2,at:1,t:14});return L}const L=[{n:1,y:KF.y0,sim:1}];if(KF.two){if(KF.fl.length)KF.fl.forEach((y,j)=>L.push({n:j+2,y:j===KF.k?KF.Y1:Math.max(KF.y0+7.6,y-2.5),sim:j===KF.k?2:0}));else L.push({n:2,y:KF.Y1,sim:2})}else if(UPF)L.push({n:2,y:Math.max(KF.y0+7,KF.top),sim:2,at:1});for(let i=0;i<L.length;i++)L[i].t=i+1<L.length?L[i+1].y:Math.max(L[i].y+8,Math.min(KF.top,L[i].y+16));return L})();
let flS=null,flD=true,flH=-1,flB_=null,flK='';
const flCur=()=>camM!=='lab'?-1:flS??Math.max(0,FLVS.findIndex(l=>l.sim===(UPF||!KF?cutLv:1)));
const flTop=()=>{const i=flCur();return i<0?1e3:FLVS[i].y+7.8};
function flGo(i){inClose();if(i<0){flS=null;CV.roof='on';CV.rt=0;setCam('out',true);cvBar();return flUI()}const l=FLVS[i],k=FLVS.findIndex(q=>q.sim===2);CV.roof='off';CV.rt=0;ZI.fm=true;ZI.a=false;if(l.sim){if(UPF||!KF&&(TWO||FIN))setFloor(l.sim,true);flS=null}else{if(TWO)setFloor(i<k?1:2,true);flS=i}flD=true;objDirty=true;setCam('lab',true);cvBar();flUI();
  const n=flMen(i);say(`${l.at?'Attic floor':'Floor '+l.n}${l.sim===2&&hrrS>.05&&!l.at?', the fire floor':l.n===1?', ground floor':''}. ${n?`${n} firefighter${n>1?'s':''} in here.`:'Nobody from your crews is on this floor.'}`,'',0,1)}
const flMen=i=>{const l=FLVS[i];return l.sim&&typeof teams!=='undefined'?allMen().filter(m=>inside(m)&&m.y<16&&(l.sim===2)===!!(m.lv||m.y>6.4)).length:0};
/* ---------- what is on the floors, and in the parts of the building the fire has not reached ---------- */
function flBuild(){flD=false;const i=flCur();if(!flB_)flB_=boxBuf(small_?90000:200000);const b=flB_;b.n=0;if(i<0||!KF)return upBox(b);const L=FLVS[i],sim=!!L.sim,
    STZ=!sim&&STQ?STS.map(s=>{const a=wun(s.x-2,0,STQ.z0+.5),c=wun(s.x+2,0,STQ.z1-.5);return[Math.min(a[0],c[0]),Math.max(a[0],c[0]),Math.min(a[2],c[2]),Math.max(a[2],c[2])]}):[];
  inFill(b,KF.K,KWP.X,L,i,FLVS.length,inKd(KF.look,i),KF.look,(OWA+3)*7919+L.n*104729,sim?[KWP.xl,KWP.xr,KWP.zr,KWP.zf]:null,STZ);upBox(b);b.wa=0;for(const c of b.cars){c[0]+=WO[0];c[2]+=WO[1]}}
const flRc=KF?inRc(KF.K,-KWP.X,26):null;
/* ---------- pointing at a floor ---------- */
// which floor of the building on this call is under the pointer, -1 if it is not on it
// the shape of it: its own blocks on the map, the plain plan in the Fire Lab
const FLB=KF?KF.K.b:[[0,42,0,26,-.7,TWO?19:12]],FLX=KF?KWP.X:0;
function flAt(o,d){let bt=1e9,by=0;flAt.t=1e9;for(const q of FLB){const mn=[FLX+q[0],q[4],26-q[3]],mx=[FLX+q[1],q[5]+(KF&&KF.rg>q[5]&&!FLAT?2:0),26-q[2]];let lo=0,hi=1e9;for(let j=0;j<3;j++){if(Math.abs(d[j])<1e-6){if(o[j]<mn[j]||o[j]>mx[j])hi=-1;continue}let a=(mn[j]-o[j])/d[j],c=(mx[j]-o[j])/d[j];if(a>c)[a,c]=[c,a];lo=Math.max(lo,a);hi=Math.min(hi,c)}if(lo<=hi&&lo<bt&&lo>0){bt=lo;by=o[1]+d[1]*lo}}if(bt>1e8)return-1;flAt.t=bt;let i=0;for(let k=0;k<FLVS.length;k++)if(by>=FLVS[k].y-.4)i=k;return i}
const flMany=()=>OWN?!!KF&&!OW.menu:!MN.on&&camM!=='in';
// doors and windows on the outside take the tap first on a place with one floor
const flDoor=()=>!flMany()||camM!=='out'||FLVS.length<2;
let flHB=null;
function flMarkDraw(){if(camM==='lab'||flH<0&&!flHB)return;const f=.13+.05*Math.sin(clockT*5);let l,Bk,M;if(flHB){const q=flHB.q,I=inOf(q),S=Math.sin(q.a),C=Math.cos(q.a),w2=KTY[I.look].w/2,ox=q.x-WO[0],oz=q.z-WO[1],oy=q.y||0;l=I.L[flHB.i];Bk=I.K.b;M=(x,y,z)=>{x-=w2;z-=26;return[ox+x*C+z*S,y+oy,oz+z*C-x*S]}}else{if(!flMany())return;l=FLVS[flH];Bk=FLB;M=(x,y,z)=>[x+FLX,y,z]}FWM=0;const t=l.t,q=(A,B,y0,y1,a)=>{const e=[M(A[0],y0,A[1]),M(B[0],y0,B[1]),M(B[0],y1,B[1]),M(A[0],y1,A[1])];for(const j of[0,1,2,0,2,3])fv(...e[j],1,.42,.22,a)};
  for(const b of Bk){if(b[4]>l.y+3||b[5]<l.y+5||(b[1]-b[0])*(b[3]-b[2])<150)continue;const x0=b[0]-.35,x1=b[1]+.35,z0=26-b[3]-.35,z1=26-b[2]+.35,C=[[x0,z1],[x1,z1],[x1,z0],[x0,z0]];for(let j=0;j<4;j++){const A=C[j],B=C[(j+1)&3];q(A,B,l.y,Math.min(t,b[5]),f);q(A,B,l.y,l.y+.3,.9);q(A,B,Math.min(t,b[5])-.3,Math.min(t,b[5]),.9)}}FWM=1}
// a plain click on the building, with nobody picked, opens that floor
function flTap(o,d){if(SEL.men.size||SEL.rig||SEL.av||arm||PLC)return false;const i=flMany()?flAt(o,d):-1,t=i<0?1e9:flAt.t,n=OWN&&!OW.menu&&camM!=='in'?inAt(o,d):null;if(n&&n.t<t){n.st?inStn(n.q):inGo(n.q,n.i);return true}
  if(camM==='lab')return false;if(i<0){if(PKB){inClose();return true}return false}flGo(i);return true}
/* ---------- the buttons ---------- */
{const e=document.createElement('nav');e.id='flP';e.hidden=true;e.setAttribute('aria-label','Floors');document.body.append(e);const s=document.createElement('style');s.textContent=`#flP{position:fixed;right:12px;top:50%;transform:translateY(-50%);z-index:3;display:flex;flex-direction:column;gap:3px;max-height:56vh;overflow:auto;scrollbar-width:none}#flP[hidden]{display:none}#flP::-webkit-scrollbar{display:none}#flP button{min-width:44px;min-height:38px;padding:0 9px;background:#1b1d1fe0;color:#f2f2f0;border:1px solid #ffffff1f;border-radius:7px;font:600 15px/1 inherit;font-family:inherit;display:flex;align-items:center;justify-content:center;gap:6px}#flP button[aria-pressed=true]{background:#d3352a;border-color:#d3352a}#flP i{width:7px;height:7px;border-radius:50%;background:#ff8a2b}#flP span{max-width:78px;padding:4px 5px 5px;background:#1b1d1fe0;border-radius:7px;font:600 11px/1.2 inherit;font-family:inherit;color:#d8d6d0;text-align:center}#flP small{font-size:11px;opacity:.8;font-weight:600}body.menu #flP,body.bare #flP,body.intro #flP,body.nobar #flP{display:none}@media(max-width:1099px){#flP{right:8px;top:44%;max-height:44vh}}`;document.head.append(s)}
// the building the buttons are for: the one that is open, or the one the view is resting on
function flWho(){if(teach.on||intro.on||camM==='in'||!flMany())return null;if(PKB)return PKB.q;const lab=camM==='lab',B=FLB.reduce((a,b)=>[Math.min(a[0],b[0]),Math.max(a[1],b[1]),Math.max(a[2],b[3])],[1e9,-1e9,0]),on=orb.tx>FLX+B[0]-8&&orb.tx<FLX+B[1]+8&&orb.tz>18-B[2]&&orb.tz<34;if(lab||on)return'call';if(orb.z>3.6)return null;if(OWN&&!stPk){const q=inNear();if(q)return q}return Math.abs(orb.tx-21)<90&&Math.abs(orb.tz-13)<90?'call':null}
function flUI(){const e=$('flP'),W=flWho(),on=!!W;if(e.hidden===on)e.hidden=!on;if(!on){flK='';return}const cl=W==='call',L=cl?FLVS:inOf(W).L,nm=cl?KF?KTY[KF.look].n:'':inOf(W).nm,c=cl?flCur():PKB?PKB.i:-1,fr=cl?hrrS>.05:!!inFire(W),men=i=>cl?flMen(i):0,k=[cl?1:W.id+W.x,c,fr,L.map((l,i)=>men(i)).join()].join('|');if(k===flK)return;flK=k;e.textContent='';const B=(h,p,t,f)=>{const b=document.createElement('button');b.innerHTML=h;b.title=t;b.setAttribute('aria-label',t);b.setAttribute('aria-pressed',p);b.onclick=f;e.append(b)};
  if(nm){const s=document.createElement('span');s.textContent=nm;e.append(s)}
  for(let i=L.length-1;i>=0;i--){const l=L[i],n=men(i),hot=fr&&(cl?l.sim===2||L.length<2&&l.sim:i===0);B(`${hot?'<i></i>':''}${l.at?'Attic':L.length<2?'Inside':l.n}${n?`<small>${n} in</small>`:''}`,c===i,`${l.at?'Attic':'Floor '+l.n}${n?`, ${n} firefighters inside`:''}`,()=>cl?flGo(i):inGo(W,i))}B(c<0?'Roof on':'Close',c<0,'Put the roof back on',()=>cl?flGo(-1):inClose())}
let flT=0;function flTick(dt){pkCam(dt);if((flT-=dt)<0){flT=.3;if(OWN)inTick();flUI();const l=camM==='lab'?flCur():-1;if(l!==flTick.l){flTick.l=l;flD=true}}
  // the view rises to the floor you are looking at
  if(!KF){flH=-1;flHB=null;return}const w=PKB?PKB.y+2:camM==='lab'?Math.max(3,(FLVS[Math.max(0,flCur())]?.y||0)+2):pkH+(KF.top>40?Math.min(20,KF.top*.25):5);if(camM!=='in'&&OWN&&Math.abs(orb.ty-w)>.05)orb.ty+=(w-orb.ty)*Math.min(1,dt*5);
  const hv=(crewOn||tool==='look')&&camM==='out'&&flMany()&&ptr.seen&&CV.mx!=null&&!orbD&&!SEL.men.size&&!SEL.rig&&!arm&&!PLC&&!HPK&&matchMedia('(pointer:fine)').matches&&orb.z<9;if(!hv){flH=-1;flHB=null}else if(frameN%3===0){const r=ray(),n=inAt(...r);flH=flAt(...r);if(n&&n.t<flAt.t){flH=-1;flHB=n.st||n.q===PKB?.q?null:n}else flHB=null}}
