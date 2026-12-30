/* =====================================================================
   CUTTING TREES. One runs the chainsaw, the other watches the top. They
   look at which way it can go without landing on anything, cut a notch on
   that side, then cut from the back until it falls. What is on the ground
   stays there until somebody cuts it up and drags it out of the way.
   ===================================================================== */
const TCK={cut:'Tap a tree to cut it down.',rmt:'Tap a tree that is lying on the ground.'};Object.assign(HOW,TCK);
// the tree closest to a tap
function tcAt(o,d,down){let b=null,s=1;const L=down?TFL.filter(t=>t.st==='down'&&!t.gone):EV.filter(e=>wfTree(e)&&e.w&&e.L>-1);for(const q of L){const H=down?[0,.2,.4,.6,.8].map(f=>[q.x+Math.sin(q.a)*q.h*f,1.5,q.z+Math.cos(q.a)*q.h*f,5]):[1.5,5,9,13,18,23,28].filter(y=>y<q.h).map(y=>[q.x,G0+y,q.z,y<8?3.2:6]);for(const h of H){const r=[h[0]-o[0],h[1]-o[1],h[2]-o[2]],k=r[0]*d[0]+r[1]*d[1]+r[2]*d[2];if(k<1)continue;const l=Math.hypot(r[0]-d[0]*k,r[1]-d[1]*k,r[2]-d[2]*k)/(h[3]+k*.004);if(l<s){s=l;b=q}}}return b}
// which way it can fall: clear of buildings, rigs, people, wires and the road, away from the fire's edge if it can
function tcDir(e){const wv=[Math.sin(windDir),-Math.cos(windDir)],h=e.w.id[1]==='p'?34:29;let b=null,s=1e9;for(let k=0;k<24;k++){const a=k/24*6.2832,S=Math.sin(a),C=Math.cos(a);let c=(1-(S*wv[0]+C*wv[1]))*2;for(let f=4;f<h+3;f+=3)for(const g of[-5,0,5]){const x=e.X+S*f+C*g,z=e.Z+C*f-S*g,p=prP(x,z);if(p[0]>-3&&p[0]<45&&p[1]>-3&&p[1]<29)c+=400;for(const q of xRects())if(p[0]>q[0]-2&&p[0]<q[1]+2&&p[1]>q[2]-2&&p[1]<q[3]+2)c+=400;for(const r of rigs)if(['on','post','mv'].includes(r.st)&&Math.hypot(r.x-x,r.z-z)<r.L*.7+3)c+=300;if(Math.abs(z-ROAD.z)<ROAD.h+3)c+=26;if(f<h*.7&&!g){for(const o of EV)if(o!==e&&wfTree(o)&&Math.hypot(o.X-x,o.Z-z)<3.5)c+=14}}for(const l of LWX.wr||[]);if(c<s){s=c;b=a}}return s<300?b:null}
function tcPick(t,k,o,d){if(k==='cut'){const e=tcAt(o,d);if(!e)return say(TCK.cut);if(e.F>.25)return say(`${t.n}: too much fire in that tree to stand under it. Knock it down first.`,'',0,3);const a=tcDir(e);if(a==null)return say(`${t.n}: there is no safe way to drop that one. It would land on something.`,'',0,3);mark={p:[e.x,G0,e.z],t:1.6};give(t,{k:'cut',e,a},1);return say(`${t.n} is getting the chainsaw. That tree is coming down.`,'',0,2)}
  const T_=tcAt(o,d,1);if(!T_)return say(TFL.some(t=>t.st==='down'&&!t.gone)?TCK.rmt:'There are no trees on the ground here.','',0,2);tcRmv(t,T_)}
const tcRmv=(t,T_)=>{mark={p:[T_.e.x,G0,T_.e.z],t:1.6};give(t,{k:'rmt',T:T_},1);say(`${t.n} is going to cut up the tree and drag it clear.`,'',0,2)};
// get a chainsaw from the rig. True when it is in hand
function tcSaw(t,dt){const o=t.o,m=t.men[0];if(t.line){putBack(t);Object.assign(t,{line:false,chg:0,chgOn:false,trail:[],src:null,le:null,flow:null})}if(t.pack)t.pack=null;if(m.tool==='chs')return true;const r=t.rig;if(r&&isFo(r)&&r.st==='on'){const p=rp(r,(o.sd??=((m.x-r.x)*Math.cos(r.yaw)-(m.z-r.z)*Math.sin(r.yaw)>0?1:-1))*5.6,0,-2),q=prP(p[0],p[2]);if(leadTo(t,q[0],q[1],2.2,dt)||Math.hypot(m.x-q[0],m.z-q[1])<3){m.yaw=turnTo(m.yaw,Math.atan2(r.x-m.x,r.z-m.z),dt*7);if((o.sg=(o.sg||0)+dt)>1.6){m.tool='chs';t.path=null}}return false}if(cptGet(t,o,['chs'],dt)){m.tool='chs';t.path=null}return false}
const tcEnd=t=>{for(const m of t.men){m.an=null;m.nt=false;m.busy=false}crewSaw=false;finish(t)};
// low on one knee side, bar flat across the butt. f sweeps the bar through the wood
const tcPose=(m,f,y,v)=>{const Y=y+v,a=lerp(.55,-.35,f);fePose(m,{h:[2.05,-.42],ln:.86,f:[[.3,-1.15,.35],[.24,.62,0]],w:[[-.34,Y+.10,.78],[.04,Y+.30,1.16]],hd:.42,ep:[[-1,-.4,-.4],[1,-.5,-.2]],kp:[[-.2,-.2,1],[.2,.3,1]]},[{n:'chs',p:feWld(m,[-.05,Y,1.2]),yaw:m.yaw+a,pit:0}])};
const tcDust=(x,y,z,yaw,n,dt)=>{for(let k=dt*n;k>0;k--)if(Math.random()<k)puff(0,x,y,z,-Math.sin(yaw)*rnd(5,2)+rnd(1.5,-1.5),rnd(2.4,.4),-Math.cos(yaw)*rnd(5,2)+rnd(1.5,-1.5),rnd(.3,.12),rnd(1,.5),rnd(.9,.4),.55,.06,0,0,.7)};
// the second one stands back and watches the top
function tcMate(t,x,z,fx,fz,dt){const B=t.men[1];if(!B)return;B.busy=true;const d=Math.hypot(x-B.x,z-B.z);if(d>.8){const s=Math.min(d,6*dt);B.x+=(x-B.x)/d*s;B.z+=(z-B.z)/d*s;B.mv=.15;B.ph+=dt*8;B.yaw=turnTo(B.yaw,Math.atan2(x-B.x,z-B.z),dt*8)}else B.yaw=turnTo(B.yaw,Math.atan2(fx-B.x,fz-B.z),dt*5)}
function cutJob(t,dt){const o=t.o,e=o.e,m=t.men[0];o.s??=0;if(o.s<4&&(e.fall&&!o.T||e.L<=-1)){say(`${t.n}: that one is already down.`,'',0,2);return tcEnd(t)}
  if(e.F>.45&&o.s<3){say(`${t.n}: the tree lit up. Backing off.`,'',0,4);return tcEnd(t)}
  if(o.s===0){if(tcSaw(t,dt)){o.s=1;o.w=0;t.path=null}return}
  const S=Math.sin(o.a),C=Math.cos(o.a),bk=2.75,sx=e.X-S*.7+C*bk,sz=e.Z-C*.7-S*bk,p=prP(sx,sz);
  if(o.s===1){if(leadTo(t,p[0],p[1],1.5,dt)||Math.hypot(m.x-p[0],m.z-p[1])<2){o.s=2;o.w=0;t.path=null;say(`${t.n}: laying it down to the ${sideNm(e.x+S*40,e.z+C*40)}. Nobody on that side.`,'',0,3)}else if((o.w+=dt)>45){say(`${t.n} cannot get to that tree.`,'',0,3);return tcEnd(t)}return}
  const far=prP(e.X-S*13+C*9,e.Z-C*13-S*9);
  if(o.s===2){// notch, then the back cut
    const l=Math.hypot(p[0]-m.x,p[1]-m.z);if(l>.1){const s=Math.min(l,3*dt);m.x+=(p[0]-m.x)/l*s;m.z+=(p[1]-m.z)/l*s}m.y=G0;const w=mReal(m);m.yaw=turnTo(m.yaw,Math.atan2(e.X-w[0],e.Z-w[2]),dt*7);tcMate(t,far[0],far[1],e.x,e.z,dt);o.w+=dt;crewSaw='chs';const f=o.w<.9?0:o.w<4.6?((o.w-.9)/3.7*2)%1:o.w<5.4?0:Math.min(1,(o.w-5.4)/4.6),y=o.w<2.7?1.5:o.w<4.6?1.85:1.95;tcPose(m,f,y,Math.sin(simT*64)*.012);if(o.w>.9&&(o.w<4.6||o.w>5.4))tcDust(e.X-S*.5,G0+y,e.Z-C*.5,Math.atan2(e.X-w[0],e.Z-w[2]),26,dt);
    if(o.w>8.2&&!o.y){o.y=1;say(`${t.n}: falling! Stay clear of the ${sideNm(e.x+S*40,e.z+C*40)}.`,'',0,6)}
    if(o.w>9.6){o.s=3;o.w=0;o.T=tfFall(e,o.a,{cut:1});if(!o.T)return tcEnd(t);o.T.sk=m}return}
  if(o.s===3){// walk away from the stump at an angle, watching it go
    crewSaw=false;m.an=null;m.nt=false;const q=prP(e.X-S*12+C*11,e.Z-C*12-S*11),l=Math.hypot(q[0]-m.x,q[1]-m.z);if(l>1){const s=Math.min(l,7*dt);m.x+=(q[0]-m.x)/l*s;m.z+=(q[1]-m.z)/l*s;m.ph+=dt*9;m.mv=.15}m.yaw=turnTo(m.yaw,Math.atan2(e.x-m.x,e.z-m.z),dt*5);tcMate(t,far[0],far[1],e.x,e.z,dt);if((o.w+=dt)>2.4&&o.T.st==='down'){say(`${t.n}: tree is down.`,'',0,3);logC?.(`${t.n} dropped a tree.`);tcEnd(t)}}}
/* ---------- cutting it up ---------- */
function rmtJob(t,dt){const o=t.o,T_=o.T,m=t.men[0];o.s??=0;if(T_.gone){return tcEnd(t)}if(T_.e.F>.3){if(!o.hs){o.hs=1;say(`${t.n}: that tree is still burning. It needs water first.`,'',0,3)}return tcEnd(t)}
  if(o.s===0){if(tcSaw(t,dt)){o.s=1;o.n=0;o.w=0;t.path=null}return}
  const S=Math.sin(T_.a),C=Math.cos(T_.a),F=[.18,.42,.66,.86],f=F[o.n]??.86,g=2.7,p=prP(T_.x+S*T_.h*f+C*g,T_.z+C*T_.h*f-S*g),c=prP(T_.x+S*T_.h*f,T_.z+C*T_.h*f);
  if(o.s===1){if(leadTo(t,p[0],p[1],1.6,dt)||Math.hypot(m.x-p[0],m.z-p[1])<2.2){o.s=2;o.w=0;t.path=null}else if((o.wt=(o.wt||0)+dt)>50){say(`${t.n} cannot get to that tree.`,'',0,3);return tcEnd(t)}return}
  if(o.s===2){m.yaw=turnTo(m.yaw,Math.atan2(c[0]-m.x,c[1]-m.z),dt*7);const q=prP(T_.x+S*T_.h*f-C*9,T_.z+C*T_.h*f+S*9);tcMate(t,q[0],q[1],c[0],c[1],dt);o.w+=dt;crewSaw='chs';const k=clamp((o.w-.4)/2.6,0,1);tcPose(m,.5,lerp(1.75,.95,k),Math.sin(simT*64)*.012);if(k>0)tcDust(T_.x+S*T_.h*f,G0+1,T_.z+C*T_.h*f,m.yaw,24,dt);if(o.w>3.2){o.n++;o.w=0;m.an=null;m.nt=false;crewSaw=false;bang(.25,240);if(o.n>=F.length){o.s=3;say(`${t.n} is dragging the pieces out of the way.`,'',0,2)}else o.s=1}return}
  // both of them carry the pieces off to the side
  crewSaw=false;o.w+=dt;const sd=Math.abs(T_.z+C*T_.h*.5+S*-14-ROAD.z)>Math.abs(T_.z+C*T_.h*.5+S*14-ROAD.z)?1:-1,u=(o.w%3)/3,a=u<.5?u*2:2-u*2;t.men.forEach((q,i)=>{const e=T_.h*(.3+.35*i),h=prP(T_.x+S*e+C*sd*(2+12*a),T_.z+C*e-S*sd*(2+12*a)),l=Math.hypot(h[0]-q.x,h[1]-q.z);if(l>.3){const s=Math.min(l,9*dt);q.x+=(h[0]-q.x)/l*s;q.z+=(h[1]-q.z)/l*s;q.ph+=dt*8;q.mv=.15;q.yaw=turnTo(q.yaw,Math.atan2(h[0]-q.x,h[1]-q.z),dt*8)}});
  if(o.w>9){T_.gone=1;T_.pc=[.3,.62].map((e,i)=>[T_.x+S*T_.h*e+C*sd*13,T_.z+C*T_.h*e-S*sd*13,T_.a+Math.PI/2+i*.2]);T_.e.L=-1;T_.e.F=0;T_.e.T=20;PRGD=null;say(`${t.n}: the tree is cut up and out of the way.`,'',0,3);tcEnd(t)}}
/* ---------- the wildland buttons, on a truck and on a crew ---------- */
const wdOn=r=>OWN&&!SCN&&(isBr(r||{})||OW.outs>0||WAD[OWA]?.[3]>=20||WFQ.on||TFL.length>0);
const wdTab=(B,no,to,t)=>[B('cut','Cut down a tree',{dis:no,arm:arm==='cut',ind:t?.o?.k==='cut',f:to('cut')}),B('rmt','Clear a fallen tree',{dis:no||!TFL.some(q=>q.st==='down'&&!q.gone),arm:arm==='rmt',ind:t?.o?.k==='rmt',f:to('rmt')})];
