/* =====================================================================
   DECK GUN. The master stream on top of every engine. Somebody climbs up
   behind it, swings it onto the spot you tapped and opens it. It runs off
   the tank until there is a supply, and 500 gpm empties a tank fast.
   ===================================================================== */
const DGV=[0,10.3,-1.0],DGT=[0,2,3,4],DGR=185,dgTip=r=>TOOLS.find(t=>t.id==='dg').tips[DGT[r.gt??0]],dgWho=r=>teams.find(t=>t.rig===r&&t.o?.k==='gun');
Object.assign(HOW,{dgun:'Tap what the deck gun should hit.',gun:'Runs the deck gun.'});CI.dgun=CI.jpipe;CI.dgf=CI.flow;CI.dgt=CI.mtip;CI.dgs=CI.bed;
{const o=TBN;o.g='Deck gun'}
const dgV=m=>m==='squad'?[0,12.4,-1.1]:DGV,dgAt=r=>rp(r,...dgV(r.m)),dgDir=r=>{const d=r.dg,y=r.yaw+(d?.y||0),p=d?.p??.2;return[Math.sin(y)*Math.cos(p),Math.sin(p),Math.cos(y)*Math.cos(p)]},dgMuz=r=>{const P_=dgAt(r),D=dgDir(r);return P_.map((k,j)=>k+D[j]*2.45+(j===1?.3:0))};
// put it on a spot. o.au: the crew decided on its own
function dgAim(r,p,o={}){if(r.st!=='on')return say(`${r.n} has to be parked on scene first.`,'',0,2);const P_=dgAt(r),l=Math.hypot(p[0]-P_[0],p[2]-P_[2]);if(l>DGR){if(!o.au)say(`That is ${Math.round(l)} feet out. The deck gun on ${r.n} reaches about ${DGR}. Move the engine closer.`,'',0,3);return false}
  const n=!r.dg;r.dg??={y:0,p:.2,acc:{e:0},t0:simT};Object.assign(r.dg,{g:[p[0],Math.max(G0+1.5,p[1]),p[2]],off:false,go:false,wn:0,nw:0,au:!!o.au,end:0,rf:p.rf?1:0});if(o.till)r.dg.till=simT+o.till;else r.dg.till=0;
  if(!o.au)say(p.rf?`${r.n} is putting the deck gun on the fire through the roof.`:n?`${r.n} is setting up the deck gun.`:`${r.n} is swinging the deck gun over.`,'',0,2);dgMan(r,o);crewUI();return true}
function dgMan(r,o={}){if(dgWho(r))return;const d=teams.find(t=>t.rig===r&&t.kd==='drv'),t=d&&d.o?.k!=='sup'?d:o.au?null:teams.find(t=>t.rig===r&&t.kd!=='drv'&&!t.line&&!t.o);if(t){give(t,{k:'gun',r});r.dg.q=0;return}if(!r.dg.q&&!o.au){r.dg.q=1;say(`${d?d.n:r.n} is on the supply line. The deck gun is next.`,'',0,2)}}
const dgStow=r=>{if(r.dg)Object.assign(r.dg,{end:1,off:true,fl:null})};
/* ---------- the one who climbs up ---------- */
function gunJob(t,dt){const o=t.o,r=o.r,m=t.men[0],d=r.dg;if(!r||r.st!=='on'||!d&&!o.s){m.top=null;finish(t);if(t.kd==='drv')t.auto=true;return}
  const A=rp(r,5.15,0,-2.7),B=rp(r,3.3,r.m==='squad'?10.65:9.15,-2.7);o.s??=0;
  if(o.s===0){if(d.end){r.dg=null;finish(t);if(t.kd==='drv')t.auto=true;return}if(!r.pump){const[x,,z]=rp(r,5.6,0,.5);if(leadTo(t,x,z,1.4,dt)||Math.hypot(m.x-x,m.z-z)<2.4){m.yaw=turnTo(m.yaw,r.yaw-Math.PI/2,dt*5);if((o.w=(o.w||0)+dt)>1.4){r.pump=true;o.w=0;say(`${r.n} pump is in gear.`,'',0,1);crewUI()}}return}
    if(leadTo(t,A[0],A[2],1.3,dt)||Math.hypot(m.x-A[0],m.z-A[2])<2.2){o.s=1;o.w=0;t.path=null}return}
  if(o.s===1){o.w+=dt/2.6;m.top=r;climb(m,[A[0],G0,A[2]],B,Math.min(1,o.w),o.w*26);m.yaw=turnTo(m.yaw,r.yaw-Math.PI/2,dt*7);if(o.w>=1){o.s=2;o.w=0}return}
  if(o.s===2){const y=r.yaw+(d?.y||0),P_=dgAt(r),c=rp(r,0,9.15,-3.1),x=lerp(c[0],P_[0]-Math.sin(y)*2.3,.55),z=lerp(c[2],P_[2]-Math.cos(y)*2.3,.55),e=Math.hypot(x-m.x,z-m.z),k=Math.min(e,3.4*dt);if(e>.02){m.x+=(x-m.x)/e*k;m.z+=(z-m.z)/e*k}m.y=B[1]+(r.hy||0);m.yaw=turnTo(m.yaw,y,dt*6);m.pose='fn';m.mv=e>.3?.15:0;o.up=e<1.2;if(!d||d.end&&Math.abs(d.y)<.05){o.s=3;o.w=0;o.up=false;o.p=[m.x,m.y,m.z]}return}
  o.w+=dt/2.8;const q=o.w<.3?vm(o.p,B,o.w/.3):null;if(q){m.x=q[0];m.y=q[1];m.z=q[2];m.pose='fs'}else{climb(m,B,[A[0],G0,A[2]],Math.min(1,(o.w-.3)/.7),o.w*26);m.yaw=turnTo(m.yaw,r.yaw-Math.PI/2,dt*7)}if(o.w>=1){m.top=null;r.dg=null;finish(t);if(t.kd==='drv')t.auto=true;crewUI()}}
/* ---------- the gun itself ---------- */
function dgStep(dt){for(const t of teams){const m=t.men[0];if(m?.top&&t.o?.k!=='gun'){const p=rp(m.top,5.4,0,-2.7);m.x=p[0];m.y=G0;m.z=p[2];m.top=null;t.path=null}}
  for(const r of rigs){const d=r.dg;if(!d){continue}if(r.st!=='on'||r.way){r.dg=null;continue}
    const T_=dgAt(r);if(!d.end)rfKeep(d,T_,dt);const sw=d.rf?.4:1,g=d.end?null:d.g,dx=g?g[0]-T_[0]:0,dz=g?g[2]-T_[2]:0,tt=g?Math.hypot(dx,g[1]-T_[1],dz)/96:0,wy=g?wrapA(Math.atan2(dx,dz)-r.yaw):0,wp=g?clamp(Math.atan2(g[1]-T_[1]+16*tt*tt,Math.hypot(dx,dz)),-.12,1.2):.2,w=dgWho(r),up=w?.o.s===2&&w.o.up;
    if(!w){if(d.end){r.dg=null;continue}if((d.mt=(d.mt||0)-dt)<0){d.mt=1;dgMan(r,{au:d.au})}}
    if(up){d.y+=clamp(wy-d.y,-.75*dt,.75*dt);d.p+=clamp(wp-d.p,-.45*dt,.45*dt)}
    if(d.till&&simT>d.till&&!d.end){dgStow(r);continue}
    if(!up||d.off||!g||Math.abs(wy-d.y)>.05||Math.abs(wp-d.p)>.06){d.fl=null;continue}
    const in_=g[0]>-2&&g[0]<44&&g[2]>-2&&g[2]<28?allMen().filter(inside).length:0;if(in_&&!d.go){d.fl=null;if(d.au){dgStow(r);continue}if(!d.wn){d.wn=1;say(`The deck gun is holding. ${in_} ${in_===1?'firefighter is':'firefighters are'} still inside. Get them out, or press Flow water.`,'',0,4)}continue}
    const tip=dgTip(r),gp=tip[2],tp=DGT[r.gt??0];if(!r.wet&&!(r.k_>.3)){d.fl=null;r.use=(r.use||0)+gp;if((d.nw+=dt)>3&&!d.w0){d.w0=1;say(`${r.n} is out of water for the deck gun. ${hydSt().length?'Get a supply line in.':'Get water from Tanker 4 or another truck.'}`,'',0,5)}continue}d.w0=0;d.nw=0;
    const n=dgMuz(r),q=[g[0]+Math.sin(clockT*1.1)*3*sw,g[1]+Math.sin(clockT*1.7)*1.1*sw,g[2]+Math.cos(clockT*.9)*2.6*sw],k=r.wet?1:r.k_;if(!d.fl){say(r.sup?`${r.n} deck gun is flowing ${gp} gpm.`:`${r.n} deck gun is flowing ${gp} gpm off the tank. That is about ${Math.max(5,Math.round(r.tank/gp*12)*5)} seconds of water.`,'dg'+r.k,8,4);if(!d.n1){d.n1=1;bang(.3,320)}}
    d.fl=q;BM.wf??=simT;r.use=(r.use||0)+gp*k;crewG+=gp*k;curFoam=foamUse(r,gp*k,dt);line_('dg',tp,n,q,dt*k,d.acc);curFoam=null}
  if(AUTO)dgAuto(dt)}
/* ---------- crews on their own: big fire on arrival, and defensive work ---------- */
let dgT=0;
function dgSpot(r){let b=null,s=0;const T_=dgAt(r);if(RFB.h>4&&!(aer?.pipe?.rf&&aer.fl)&&!rigs.some(q=>q!==r&&q.dg?.rf&&q.dg.fl)){const R=rfSpot(T_);if(R)return R}for(const q of wins){if(!(q.open||q.cv!=='board'))continue;const a=P[q.p],c=pt(a,(q.u0+q.u1)/2,q.v1-.7);if((T_[0]-c[0])*a.N[0]+(T_[2]-c[2])*a.N[2]<8)continue;const i=q.r>=0?stat[q.r]:null,h=(i?i.top:0)*(q.open?1.4:1)+(q.v0>8?200:0)*(TWO&&hrrS>3?1:0);if(h>s){s=h;b=[c[0]-a.N[0]*1.5,c[1],c[2]-a.N[2]*1.5]}}const o=P.roofF?.open;if(o){let n=0;for(const k of o)n+=k;if(n>40&&!off_)b=[21,roofY(13)-1,13]}return s>160||b&&!off_?b:null}
function dgAuto(dt){if((dgT-=dt)>0)return;dgT=2.5;if(evac&&simT-evac<14||allMen().some(inside))return;for(const r of rigs){if(!isEng(r)||r.st!=='on'||r.way||r.dg&&!r.dg.au)continue;const def=!off_&&hrrS>1.2&&(r.sup||r.tank>300&&!freeHyd(r));
    if(r.dg?.au&&!r.dg.end&&!r.sup&&r.tank<260){dgStow(r);say(`${r.n} is shutting the deck gun down to save water for the lines.`,'',0,3)}
    if(def&&(r.sup||r.tank>700)){const p=dgSpot(r);if(p&&(!r.dg||simT-(r.dg.at||0)>9)){if(!r.dg)say(`Command to ${r.n}: put the deck gun to work.`,'',0,3);if(dgAim(r,p,{au:1}))r.dg.at=simT}}
    else if(off_&&hrrS>7&&BM.wf==null&&!r.dg&&!r.bz&&r.tank>600){const p=dgSpot(r);r.bz=1;if(p&&dgAim(r,p,{au:1,till:42})){say(`${r.n}: heavy fire. Hitting it with the deck gun while the line gets stretched.`,'',0,5);return}}
    else if(r.dg&&off_===false&&hrrS<.5&&!r.dg.end)dgStow(r)}}
/* ---------- drawing and buttons ---------- */
const DGE=/^(eng\d|squad$)/;
function dgDraw(dr,U,m,x,y,z,yaw,d){if(!DGE.test(m)||pzF>5)return;const S=Math.sin(yaw),C=Math.cos(yaw);gl.uniform1f(U.uPch,d?d.p:.2);const V=dgV(m);dr('dgn',x+V[2]*S,y+V[1]+V[2]*Math.sin(DPT),z+V[2]*C,yaw+(d?d.y:0));gl.uniform1f(U.uPch,0)}
function dgLive(b,now){for(const r of rigs)if(r.dg?.fl)nozModel(b,dgMuz(r),r.dg.fl,true,dgTip(r),true,true,now,.42)}
const dgTab=(r,ro,on)=>['g',[ro('dgun',r.dg&&!r.dg.end?'Aim deck gun':'Deck gun',{dis:!on,ind:!!r.dg&&!r.dg.end}),ro('dgf',r.dg?.fl?'Stop water':'Flow water',{dis:!on||!r.dg||!!r.dg.end,ind:!!r.dg?.fl}),ro('dgt',`Tip: ${dgTip(r)[2]} gpm${(r.gt??0)===3?' fog':''}`),ro('dgs','Stow deck gun',{dis:!r.dg||!!r.dg.end})]];
function dgOrder(r,k){if(k==='dgun'){arm=arm===k?null:k;if(arm)say(HOW.dgun)}else if(k==='dgf'){const d=r.dg;if(!d){arm='dgun';say(HOW.dgun)}else if(d.fl&&!d.off){d.off=true;d.go=false;d.fl=null;say(`${r.n} deck gun is shut down.`,'',0,2)}else{d.off=false;d.go=true;d.nw=0;d.till=0;d.au=false;say(`${r.n}: opening the deck gun.`,'',0,2)}}else if(k==='dgt'){r.gt=((r.gt??0)+1)%4;say(`Deck gun: ${dgTip(r)[1]}, ${dgTip(r)[2]} gpm.`,'',0,2)}else if(k==='dgs'){dgStow(r);say(`${r.n} is stowing the deck gun.`,'',0,2)}crewUI()}
