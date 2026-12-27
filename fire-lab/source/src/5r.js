/* =====================================================================
   FIREGROUND. Every firefighter is a person: name, position, air,
   stamina, health, mask and tool.
   ===================================================================== */
const NMS=['Alvarez','Boone','Carter','Dawson','Ellis','Foster','Garza','Hayes','Irwin','Jansen','Kowalski','Lopez','Mercer','Novak','Ortiz','Parker','Quinn','Reyes','Sawyer','Turner','Underwood','Vance','Walsh','Yates','Zimmer','Brandt','Coleman','Drake','Emery','Flynn'];let nmI=0;
const BOT=4500,LOWA=1500; // 45 minute bottle; the low air alarm is at one third
function mkMan(t,k,r,x,z){const role=(t.roles||[])[k]||(t.kd==='ems'?'Paramedic':'Firefighter');return{x,z,y:G0,yaw:3.14,ph:k*3,pose:'fs',nm:NMS[nmI++%NMS.length],role,air:BOT,st:1,hp:1,g:0,hd:0,tool:t.tools?.[k]||null,id:'m'+(++mkMan.n)}}mkMan.n=0;
const hotZone=m=>m.x>-9&&m.x<51&&m.z>-10&&m.z<41,smokey=()=>hrrS>.03||hot.length>0||hidF>.2||stat.some(s=>s.top>75||s.smk>.12);
const IDLH={ves:1,attack:1,search:1,vent:1,attic:1,glass:1,ovh:1,srch2:1,rit:1,car:1};
/* masking up, in order. Each firefighter does every step; the pair helps check each other */
const DON=[[1.5,'fv','Bottle on, all the way open'],[1.3,'fg','Checking the gauges match'],[2.1,'fm','Mask on, straps tight, checking the seal'],[1.3,'fh','Hood up, no skin showing'],[1.3,'fh','Helmet on, chin strap'],[1.2,'fm','Regulator in, on air']];
function gearUp(t,dt){const o=t.o,F=t.fm;if(t.kd==='ems')return false;if(t.men.every(m=>m.g===3)){t.fm=false;return false}if(!F){if(!o||!(IDLH[o.k]||t.men.some(inside)&&smokey()))return false;const L_=t.men[0];if(o.k!=='car'&&(!smokey()&&o.k!=='ovh'||!hotZone(L_)&&!inside(L_))||o.k==='car'&&Math.hypot(L_.x-o.v.x,L_.z-o.v.z)>34)return false}
  if(!t.don){t.don=true;t.path=null;say(`${t.n} is masking up at the building.`,'don'+t.id,6,1)}let busy=false;t.men.forEach((m,k)=>{if(m.g===3)return;busy=true;m.dn=(m.dn??-k*.45)+dt;let e=m.dn,s=0;while(s<DON.length&&e>=DON[s][0])e-=DON[s++][0];if(s>=DON.length){m.g=3;m.hd=1;m.nh=m.nt=false;m.dn=null;m.stp=null;return}
    m.nt=true;m.pose=DON[s][1];m.stp=DON[s][2];m.nh=s===2||s===3;m.g=s<2?0:s<3?(e>.7?1:0):s<5?2:2;if(s>=3)m.hd=1;m.mv=0});
  if(!busy||t.men.every(m=>m.g===3)){t.don=t.fm=false;for(const m of t.men)m.nt=m.nh=false;say(`${t.n} is on air. ${t.men.map(m=>m.nm).join(' and ')} going to work.`,'on'+t.id,6,2);bang(.18,2600);return false}return true}
const dontIn=(m,dt)=>{};
/* air, heat, fatigue */
function manStep(t,m,dt){if(t.kd==='ems')return;const in_=inside(m)&&m.y<9,j=in_?cellAt(m.x,(m.low?1:4)+(m.lv?8:0),m.z):-1,Ta=j>=0?T[j]:20,wk=(m.mv>0?.55:0)+(t.flow?.35:0)+(m.pose==='fa'?.5:0)+(t.o?.q?.tow?.5:0)+(Ta>90?.2:0);
  if(m.g===3){m.air=Math.max(0,m.air-dt*(2.6+7.4*Math.min(1,wk))*(m.sp===2?1.35:m.sp===0?.85:1));if(m.air<LOWA&&!m.lowA){m.lowA=true;chirp();say(`${m.nm}, ${t.n}: low air alarm, ${Math.round(m.air/10)*10} psi.`,'',0,3)}}
  if(m.lowA&&m.air>LOWA)m.lowA=false;
  m.st=clamp(m.st+dt*(wk>.2?-.0034*(1+wk):.012),.05,1);
  if(j>=0){const d=Math.max(0,Ta-(m.g===3?170:75))/1500+(m.g<3||m.air<=0?Math.max(0,S[j]-.18)*.055:0);m.hp=clamp(m.hp-d*dt,0,1)}else m.hp=Math.min(1,m.hp+dt*.0015);
  // off air once they are clear of the building with nothing to do
  if(m.g===3&&!in_&&AUTO&&(!t.o||!IDLH[t.o.k])&&(m.z>43||!smokey())){if((m.ck=(m.ck||0)+dt)>3){m.g=0;m.ck=0}}else m.ck=0}
function chirp(){for(let k=0;k<3;k++)setTimeout(()=>bang(.22,3200),k*110)}
const RSPD=[.6,1,1.4],spdOf=m=>RSPD[m.sp??1]*(.62+.38*clamp(m.st*1.4,0,1))*(m.hp<.4?.6:1);
/* bottle change at the engine */
const botAt=t=>{const r=t.rig&&t.rig.st==='on'&&t.rig.k!=='med'?t.rig:rigs.find(q=>isEng(q)&&q.st==='on')||t.rig;return r?[r.x+2+t.no%3*2.6,r.z-6.6]:[14,60]};
function lowAir(t){if(t.kd==='ems'||t.o?.k==='air'||t.o?.k==='may'||!t.men.some(m=>m.g===3&&m.air<LOWA))return false;if(t.o?.q?.tow)return false;if(t.o?.k==='vent'&&t.o.s>=2&&t.o.s<7){t.o.s=t.o.s>3?6:7;t.o.w=0;return false}const pv=t.o;t.o={k:'air',pv};t.path=null;t.flow=null;say(`${t.n} is coming out for bottles.`,'',0,3);return true}
function airJob(t,dt){const o=t.o,[x,z]=botAt(t);if(!o.at){if(leadTo(t,x,z,2.2,dt)){if(t.men.every(m=>Math.hypot(m.x-x,m.z-z)<9))o.at=true}return}
  o.w=(o.w||0)+dt;t.men.forEach((m,k)=>{if(m.g)m.g=0;m.nt=true;m.pose=k&&o.w<5||!k&&o.w>=5?'fv':'fs'});if(o.w>9.5){for(const m of t.men){m.air=BOT;m.lowA=false;m.nt=false;m.dn=null}say(`${t.n} has full bottles, ready to go back.`,'',0,2);const pv=o.pv;t.o=pv&&(pv.k!=='attack'||smokey())?pv:null;t.path=null;t.t=0;if(t.o?.done&&!t.o.r)t.o.lim=0;crewUI()}}

/* ---------- rigs: position, heading, driving, connections ---------- */
const wrapA=a=>{a%=6.28318;return a>Math.PI?a-6.28318:a<-Math.PI?a+6.28318:a},rp=(r,x,y,z)=>{const C=Math.cos(r.yaw),S=Math.sin(r.yaw);return[r.x+x*C+z*S,G0+y,r.z+z*C-x*S]},unitOf=k=>RIGS[k]?.n||k,isEng=r=>!!r.pcap&&r.k!=='ten'&&r.k!=='tn2';
const inRig=(r,x,z,m)=>{const dx=x-r.x,dz=z-r.z,C=Math.cos(r.yaw),S=Math.sin(r.yaw),f=dx*S+dz*C,s=dx*C-dz*S;return Math.abs(f)<r.L+m&&Math.abs(s)<4.3+m};
const rigNear=(r,q,x,z,yaw,m)=>{const S=Math.sin(yaw),C=Math.cos(yaw);for(let k=-1;k<=1;k+=.125)if(inRig(q,x+S*r.L*k,z+C*r.L*k,m))return true;for(const e of[-1,1])for(const h of[-1,1])if(inRig(r===q?q:{...r,x,z,yaw},q.x+Math.sin(q.yaw)*q.L*e+Math.cos(q.yaw)*4*h,q.z+Math.cos(q.yaw)*q.L*e-Math.sin(q.yaw)*4*h,m*.5))return true;return false};
function rigHit(r,x,z,yaw){for(const q of rigs)if(q!==r&&q.st!=='go'&&Math.hypot(q.x-x,q.z-z)<r.L+q.L+8&&rigNear(r,q,x,z,yaw,rigNear(r,q,r.x,r.z,r.yaw,1.4)?.3:1.4)&&!rigNear(r,q,r.x,r.z,r.yaw,.3))return q.n;const S=Math.sin(yaw),C=Math.cos(yaw);for(let k=-1;k<=1;k+=.25){const px=x+S*r.L*k,pz=z+C*r.L*k;if(px>-3&&px<45&&pz>-3&&pz<30)return'the house';if(DTq&&Math.hypot(px-DTq.x,pz-DTq.z)<9.5)return'the drop tank';for(const q of runs)if(q.home){const g=q.home,a=Math.min(g.zf,g.zf-g.s*g.d),e=Math.max(g.zf,g.zf-g.s*g.d);if(px>g.x-3&&px<g.x+g.w+3&&pz>a-3&&pz<e+3)return'a house'}}return null}
const linesOn=r=>WLq.some(l=>l.to===r||l.from===r)||teams.some(t=>t.line&&t.src===r);
function rigGo(r,x,z,o={}){if(r.st==='go')return false;if(linesOn(r)&&!o.force){say(`${r.n} has lines connected. Break the lines first.`,'',0,2);return false}if(r.k==='lad'){if(aer){say('Bed the aerial before you move Truck 1.','',0,2);return false}if(r.jk>0){r.jkW=0;say('Truck 1 is picking up the outriggers. Give the move again when they are up.','',0,3);return false}}
  // on the street: change lanes, run the lane, then pull over. Off the street: drive up, then turn in
  const dx=x-r.x,dz=z-r.z,l=Math.hypot(dx,dz),D=dx<0?-1:1,on=q=>ROAD.h&&Math.abs(q-ROAD.z)<ROAD.h+2,fwd=Math.sin(r.yaw)*D>.3;r.sw=0;r.blk=0;r.pump=false;
  if(on(r.z)&&Math.abs(dx)>(on(z)?4:20)){const rv=!fwd,cl=clamp(z,ROAD.z-ROAD.h+4.9,ROAD.z+ROAD.h-4.9),X=on(z)?x:x-D*r.L*1.15;r.way=[{ln:laneFor(r,X,D,on(z)?cl:clamp(r.z,ROAD.z-ROAD.h+4.9,ROAD.z+ROAD.h-4.9)),x:on(z)&&Math.abs(dx)>50?X-D*(r.L+16):X,D,rv}];if(on(z)&&Math.abs(dx)>50)r.way.push({ln:cl,x:X,D,rv});if(!on(z))r.way.push([x,z,rv?1:0])}
  else{const f=Math.sin(r.yaw)*dx+Math.cos(r.yaw)*dz;r.way=[[x,z,f<0&&(l<110||o.rev)?1:0]]}
  r.st='mv';r.done=o.done||null;crewUI();return true}
// the near lane is full of parked rigs, so long runs use the far one
const laneFor=(r,X,D,z)=>{const lo=Math.min(r.x,X)-r.L,hi=Math.max(r.x,X)+r.L,b=rigs.filter(q=>q!==r&&q.st!=='go'&&q.x+q.L>lo&&q.x-q.L<hi&&Math.abs(q.z-ROAD.z)<ROAD.h+6),nr=ROAD.z-ROAD.h+4.9,fr=ROAD.z+ROAD.h*.42;if(!b.length)return Math.abs(X-r.x)>50?ROAD.z+(D<0?-1:1)*0+1:z;const n1=b.some(q=>Math.abs(q.z-nr)<9),n2=b.some(q=>Math.abs(q.z-fr)<8.6);return n1&&!n2?fr:n2&&!n1?nr:z>ROAD.z?fr:nr};
function rigMove(r,dt){const w=r.way;if(!w?.length){r.v=0;return true}const W=w[0],ln=W.ln!=null,rv=!!(ln?W.rv:W[2]),s=rv?-1:1,last=w.length===1;let l,e,rem;
  if(ln){l=(W.x-r.x)*W.D;const a=clamp((W.ln-r.z)/(r.sw?8:13),r.sw?-1:-.7,r.sw?1:.7),yw=Math.atan2(s*W.D*Math.cos(a),s*Math.sin(a));e=wrapA(yw-r.yaw);rem=last||w[1]&&(w[1].ln!=null?!!w[1].rv!==rv:!!w[1][2]!==rv)?l:l+30}else{const dx=W[0]-r.x,dz=W[1]-r.z;l=Math.hypot(dx,dz);e=wrapA(Math.atan2(dx*s,dz*s)-r.yaw);rem=last?l:l+20}
  if(ln?l<(last||rem===l?.7:.1):l<(last?1.4:8)||l<16&&Math.abs(e)>1.25){w.shift();if(!w.length||rem===l)r.v=0;return!w.length}
  const vT=Math.min(rv?13:r.sw?13:(ln&&l>40?46:18)*RSPD[r.sp??1],Math.sqrt(2*8*Math.max(0,rem-.6))+.8)*(1-.6*Math.min(1,Math.abs(e)*1.3));r.v+=clamp(vT-r.v,-20*dt,9*dt);const d=r.v*dt,mx=r.sw?1:.8,ny=r.yaw+d/(r.L*1.15)*Math.tan(clamp(e*2.2,-mx,mx)),nx=r.x+Math.sin(ny)*d*s,nz=r.z+Math.cos(ny)*d*s,h=r.job?null:rigHit(r,nx,nz,ny);
  if(h){r.v=0;const q=rigs.find(q=>q.n===h);
    // boxed in at the curb: back up as far as there is room, then swing out
    if(q&&ln&&(r.sw||0)<3){r.sw=(r.sw||0)+1;let bk=0;for(let k=1;k<=26;k++){const S=Math.sin(r.yaw)*s,C=Math.cos(r.yaw)*s;if(rigHit(r,r.x-S*k,r.z-C*k,r.yaw))break;bk=k}const far=Math.abs(q.z-ROAD.z)<4?null:q.z<ROAD.z?ROAD.z+ROAD.h*.42:ROAD.z-ROAD.h*.42;if(far!=null&&bk>1){r.way=[[r.x-Math.sin(r.yaw)*s*bk,r.z-Math.cos(r.yaw)*s*bk,rv?0:1],{ln:far,x:q.x+W.D*(q.L+r.L+6),D:W.D,rv},...w.map((v,i)=>i===0&&w.length>1&&v.ln!=null?{...v,ln:far}:v)].filter((v,i)=>i<2||v.ln==null||(v.x-(q.x+W.D*(q.L+r.L+6)))*W.D>2);return false}}
    if((r.blk+=dt)>.8){say(`${r.n} cannot get through. ${h[0].toUpperCase()+h.slice(1)} is in the way.`,'',0,2);r.way=null;return true}return false}r.blk=0;r.yaw=ny;r.x=nx;r.z=nz;return false}
function rigStep(dt){for(const r of rigs.slice()){if(r.bk&&r.st!=='ret'){const c=teams.filter(t=>t.rig===r&&t.kd!=='drv');r.bt=(r.bt||0)+dt;if(!c.length||r.bt>(c.some(t=>t.kd==='ems'&&t.o?.k!=='mnt')?90:50)){for(const t of c)teams.splice(teams.indexOf(t),1);r.bk=false;r.bt=0;if(r.bm){const g=r.bm;r.bm=null;teams=teams.filter(t=>t.rig!==r);wMove(r,g[0],g[1],g[2])}else rigHome(r)}else for(const t of c)if(t.o?.k!=='mnt'&&r.bt>4&&!t.may)give(t,{k:'mnt',r},1)}if(r.st==='mv'&&!r.wp){if(rigMove(r,dt)){r.st='on';r.way=null;const f=r.done;r.done=null;if(f)f(r);crewUI()}}else if(r.st==='ret'){if(OWN){if(!r.wp){r.wp=wHome(r);r.ws=0;r.hold=0;r.lights=r.siren=false;if(!r.wp){rigs.splice(rigs.indexOf(r),1);crewUI()}}continue}r.v=Math.min(44,r.v+9*dt);const lz=ROAD.z+1.5,W=[r.x-30,lz],e=wrapA(Math.atan2(W[0]-r.x,W[1]-r.z)-r.yaw);r.yaw+=r.v*dt/(r.L*1.15)*Math.tan(clamp(e*1.6,-.7,.7));r.x+=Math.sin(r.yaw)*r.v*dt;r.z+=Math.cos(r.yaw)*r.v*dt;if(r.x<-330){rigs.splice(rigs.indexOf(r),1);say(`${r.n} is back in service, available.`,'',0,1);if(SEL.rig===r)SEL.rig=null;crewUI()}}}}
/* crews getting off and back on */
function mount(ts,r){for(const t of ts){give(t,{k:'mnt',r},1)}say(`${r.n} crew, back to the rig.`,'',0,1)}
function mountJob(t,dt){const r=t.o.r,[x,,z]=rp(r,-6.2,0,6);if(leadTo(t,x,z,2.6,dt)||Math.hypot(t.men[0].x-x,t.men[0].z-z)<4){if(!t.men.every(m=>Math.hypot(m.x-x,m.z-z)<10))return;(r.ab??=[]).push(t);teams.splice(teams.indexOf(t),1);for(const m of t.men)SEL.men.delete(m);t.o=null;t.trail=[];crewUI()}}
function dismount(r){if(!r.ab?.length)return;const[x,,z]=rp(r,-6.4,0,4);r.ab.forEach((t,i)=>{t.men.forEach((m,k)=>{m.x=x+i*2.4+k*1.7;m.z=z-(k&1)*1.1;m.y=G0;m.yaw=3.14;m.g=0});t.o=null;t.auto=AUTO||t.kd==='drv'||t.kd==='cmd';t.jb=null;t.srch=false;teams.push(t)});r.ab=[];say(`${r.n} crew is off the rig.`,'',0,1);crewUI()}
function rigHome(r){const c=teams.filter(t=>t.rig===r&&t.kd!=='drv');if(c.length){r.bk=true;mount(c,r);return}if(linesOn(r)){breakLines(r)}teams=teams.filter(t=>t.rig!==r);r.job=null;r.done=null;r.dmp=false;r.st='ret';r.v=0;r.pump=false;r.way=null;if(r.k==='lad'){aer=null;r.jk=0;r.jkW=null}say(`${r.n} is returning to the station.`,'',0,1);crewUI()}

/* =====================================================================
   WATER. Hydrants, tanks, pumps, supply lines, relay, drop tank.
   ===================================================================== */
let WLq=[],DTq=null,supSz='5',atkSz='1.75',shutq={on:false,n:0};
const CF={'5':.08,'2.5':2},SZN={'5':'5 inch','2.5':'2½ inch'},LNN={'1.75':'1¾ inch','2.5':'2½ inch','for':'1 inch forestry','hp':'standpipe pack'},LLEN={'1.75':200,'2.5':250,'for':400,'hp':150},LFL={'1.75':15.5,'2.5':2,'for':150,'hp':2},LGPM={'1.75':150,'2.5':265,'for':40,'hp':250};
const hydCap=h=>Math.round(({city:1500,suburb:1100}[SITE.area]||1000)*(h===46?1:h<0?.62:.85)),hydSt=()=>hydOut?[]:HYDS().map(h=>({x:h[0],z:h[2],cap:hydCap(h[0])}));
const len2=P=>{let l=0;for(let k=1;k<P.length;k++)l+=Math.hypot(P[k][0]-P[k-1][0],P[k][2]-P[k-1][2]);return l};
// what the hose will carry: source pressure less friction, leaving 20 psi at the intake
function hoseQ(src,C,len){let a=0,b=3000;for(let k=0;k<22;k++){const q=(a+b)/2,p=src(q)-C*(q/100)**2*len/100-20;p>0?a=q:b=q}return a}
const srcP=l=>l.hyd?q=>70-50*(q/l.cap)**1.85:l.dt?q=>q<1250?24+C0(l,q):0:()=>185,C0=(l,q)=>CF[l.sz]*(q/100)**2*l.len/100;
function waterNet(dt){const E=rigs.filter(r=>r.cap);for(const r of E){r.dem=r.use||0;r.use=0;r.in=r.out=0;r.seen=0}for(const l of WLq)l.q=0;
  const want=(r,d)=>{if(d>5)return 0;let q=r.dem;for(const l of WLq)if(l.from===r&&l.ch>=1)q+=Math.min(l.max,want(l.to,d+1));return q+(r.tank<r.cap-5&&r.k!=='ten'&&r.k!=='tn2'||r.fill?Math.min(400,(r.cap-r.tank)*3):0)};
  const feed=(r,d)=>{if(d>5)return 0;let need=want(r,d),got=0;for(const l of WLq)if(l.to===r&&l.ch>=1){let q=Math.min(need-got,l.max);if(l.hyd){const k=l.hyd,u=WLq.filter(e=>e.hyd===k).reduce((a,e)=>a+e.q,0);q=Math.min(q,Math.max(0,l.cap*1.25-u))}else if(l.dt)q=r.pump&&DTq&&DTq.gal>40?Math.min(q,1200,DTq.gal*8):0;else{const f=l.from;if(!f.pump||f.st!=='on')q=0;else{const s=feed(f,d+1);q=Math.min(q,Math.max(0,f.pcap-f.dem),f.tank>8?1e4:Math.max(0,s-f.dem))}}l.q=Math.max(0,q);got+=l.q}return got};
  for(const r of E)if(!WLq.some(l=>l.from===r&&l.ch>=1))r.in=feed(r,0);for(const r of E){r.in=WLq.filter(l=>l.to===r).reduce((a,l)=>a+l.q,0);r.out=r.dem+WLq.filter(l=>l.from===r).reduce((a,l)=>a+l.q,0)}
  for(const r of E){r.tank=clamp(r.tank+(r.in-r.out)/60*dt,0,r.cap);r.wet=r.pump&&(r.tank>4||r.in>=r.out*.96&&r.in>5);r.k_=r.wet?1:r.pump&&r.out>1?clamp(r.in/r.out,0,1):0;r.sup=WLq.some(l=>l.to===r&&l.ch>=1&&!(l.dt&&!(DTq?.gal>40)));
    if(r.dem>5&&r.tank<r.cap*.25&&!r.w25&&r.in<r.out){r.w25=true;chirp();say(`${r.n} is down to a quarter tank.`,'',0,3)}if(r.tank>r.cap*.5)r.w25=false;if(r.dem>5&&r.tank<2&&r.in<r.out*.9&&!r.w0){r.w0=true;say(`${r.n} is out of water. Lines are losing pressure.`,'',0,5)}if(r.tank>r.cap*.1)r.w0=false}
  if(DTq)for(const l of WLq)if(l.dt)DTq.gal=Math.max(0,DTq.gal-l.q/60*dt);
  for(const l of WLq){if(l.st==='on'&&l.ch<1){l.ch=Math.min(1,l.ch+dt/3);if(l.ch>=1){l.max=hoseQ(srcP(l),CF[l.sz],Math.max(20,l.len));say(l.dt?`${l.to.n} has a draft from the drop tank.`:`Water in the ${SZN[l.sz]} supply line. ${l.to.n} can get up to ${Math.round(Math.min(l.max,l.hyd?l.cap:1e4,l.from?.pcap||1e4)/10)*10} gpm.`,'',0,3)}}}}
const intakeP=(r,l)=>l?.dt?rp(r,-3.0,3.6,18):r.k==='ten'||r.k==='tn2'?rp(r,4.6,2.6,4.6):rp(r,-3.9,4.3,-.4+(l?.pt||0)*.9),disP=r=>r.k==='ten'||r.k==='tn2'?rp(r,4.5,2.8,3):rp(r,-3.9,4.5,1.2);
function addLink(o){const l={sz:supSz,ch:0,q:0,max:0,st:'dry',pt:WLq.filter(e=>e.to===o.to).length,...o};WLq.push(l);return l}
function dropLink(l){WLq.splice(WLq.indexOf(l),1)}
function breakLines(r){let n=0;for(const l of WLq.slice())if(l.to===r||l.from===r){dropLink(l);n++}for(const t of teams)if(t.line&&t.src===r){t.line=false;t.chg=0;t.chgOn=false;t.flow=null;t.trail=[];n++;if(t.o?.hose)finish(t)}if(n)say(`${r.n}: lines are shut down and broken.`,'',0,2);return n}
// route for a supply line laid by hand: whatever path the firefighter walked
function supJob(t,dt){const o=t.o,m=t.men[0],to=o.to,fr=o.from;o.s??=0;const S_=o.dt?[DTq.x+7.5,DTq.z]:fr?(p=>[p[0],p[2]])(rp(fr,-6.4,0,1.2)):[o.hyd.x-1,o.hyd.z-2.4],E_=(p=>[p[0],p[2]])(rp(to,-6.4,0,o.dt?16:-.4));
  if(o.dt){if(o.s===0){if(leadTo(t,...(p=>[p[0],p[2]])(rp(to,-4.6,0,18.5)),2.6,dt)){o.w=(o.w||0)+dt;m.pose='fn';if(o.w>5){const l=addLink({dt:1,to,sz:'5',len:20,pts:null,st:'on'});l.max=1200;to.pump=true;finish(t)}}}return}
  if(o.s===0){if(leadTo(t,...E_,2.4,dt)){o.w=(o.w||0)+dt;m.pose='fs';if(o.w>1.6){o.s=1;o.w=0;o.pts=[intakeP(to),[E_[0],G0+.15,E_[1]]];t.path=null;say(`${t.n} has the ${SZN[o.sz]} supply line, going to ${fr?fr.n:'the hydrant'}.`,'',0,1)}}}
  else if(o.s===1){const d=leadTo(t,...S_,2.4,dt),q=o.pts[o.pts.length-1];if(Math.hypot(q[0]-m.x,q[2]-m.z)>1.6)o.pts.push([m.x,m.y+.15,m.z]);if(len2(o.pts)>(o.sz==='5'?1000:800)){say(`${t.n}: that is farther than the hose we carry.`,'',0,3);return finish(t)}if(d){o.s=2;o.w=0}}
  else{o.w+=dt;m.pose='fn';if(!fr)m.yaw=turnTo(m.yaw,Math.atan2(o.hyd.x-m.x,o.hyd.z-m.z),dt*6);if(o.w>(fr?2:3.6)){o.pts.push(fr?disP(fr):[o.hyd.x,G0+1.5,o.hyd.z+.5]);const l=addLink({hyd:fr?null:o.hyd.x,cap:o.hyd?.cap,from:fr||null,to,sz:o.sz,pts:o.pts,len:len2(o.pts),st:'on'});if(fr){fr.pump=true;say(`${fr.n} is relay pumping to ${to.n}, ${Math.round(l.len/10)*10} feet of ${SZN[o.sz]}.`,'',0,3)}else say(`Hydrant is open. Water is on the way to ${to.n}.`,'',0,2);finish(t)}}}
const freeHyd=r=>{const h=hydSt().filter(h=>WLq.filter(l=>l.hyd===h.x).length<2);return h.sort((a,b)=>Math.abs(a.x-r.x)-Math.abs(b.x-r.x))[0]};
function supplyFrom(t,to,src){if(!to)return say('Send an engine first.');if(src?.hyd||src===undefined){const h=src?.hyd||freeHyd(to);if(!h)return say(hydOut?'Hydrants are out of service. Use Tanker 3 or a relay.':'No hydrant here. Use Tanker 3 and the drop tank, or a relay.','',0,3);return give(t,{k:'sup',to,hyd:h,sz:supSz})}give(t,{k:'sup',to,from:src,sz:supSz})}
/* attack line water: friction and flow follow the hose size */
const lnLen=t=>t.trail.length?len2(t.trail)+Math.hypot(t.men[0].x-t.trail[t.trail.length-1][0],t.men[0].z-t.trail[t.trail.length-1][2]):0,lnMax=t=>(LLEN[t.ls||'1.75'])+(t.xtra||0);
const pdp=t=>{const s=t.ls||'1.75',g=LGPM[s];return Math.min(250,Math.round((100+LFL[s]*(g/100)**2*Math.max(100,lnLen(t))/100)/5)*5)};
function lineStep(t,dt){if(!t.line)return;const r=t.src;if(!r||r.st!=='on'){t.chg=0;return}if((t.auto||t.jb)&&!t.chgOn&&(t.men[0].dn!=null||t.men[0].g===3||t.o?.k==='protect')&&r.pump){t.chgOn=true;say(`${r.n} is charging the ${LNN[t.ls||'1.75']} line. ${pdp(t)} psi.`,'ch'+t.id,9,1)}t.chg=clamp((t.chg||0)+(t.chgOn&&r.wet?dt/2.2:-dt/3),0,1)}
function gear(t,sz){if(t.line||t.pack)return;if(useSP(t)&&!sz){t.pack=true;return}const r=t.rig&&isEng(t.rig)&&t.rig.st==='on'?t.rig:rigs.filter(q=>isEng(q)&&q.st==='on').sort((a,b)=>Math.abs(a.x-t.men[0].x)-Math.abs(b.x-t.men[0].x))[0];if(!r){say('No engine on scene to pull a line from.','',0,2);return}t.line=true;t.src=r;t.ls=sz||t.ls||atkSz;t.chg=0;t.chgOn=false;const k=teams.filter(q=>q.line&&q.src===r).length-1,a=rp(r,-3.2,7.8,.48+k%3*.83),b=rp(r,-4.6,2.4,.48+k%3*.83),c=rp(r,-6.2,.1,.6+k);t.trail=[a,b,c];if(!r.pump&&(t.auto||t.jb)){r.pump=true;say(`${r.n} pump is in gear.`,'',0,1)}}

/* ---------- the drop tank and the shuttle ---------- */
function dropTank(r,man){if(!r||r.st!=='on')return say('Tanker 3 is not on scene.');if(DTq)return say('The drop tank is already set up.');const e=rigs.filter(q=>isEng(q)&&q.st==='on').sort((a,b)=>a.x-b.x)[0];const x=e?e.x-e.L-10:r.x-r.L-26,z=e?e.z:r.z;shutq.on=true;shutq.eng=e;r.tk=false;say(`Tanker 3 is setting up the 3,000 gallon drop tank${e?' in front of '+e.n:''}.`,'',0,3);r.dtp=[x,z];r.job='go';rigGo(r,x-6.4-r.L-1.4,z,{force:1,done:q=>{q.job='set';q.jt=0}})||(r.job=null)}
function shuttle(dt){if(DTq&&DTq.up<1){DTq.up=Math.min(1,DTq.up+dt/6)}for(const r of rigs){if(r.k!=='ten'&&r.k!=='tn2')continue;if(!r.job)continue;r.jt=(r.jt||0)+dt;
  if(r.job==='set'){if(!DTq&&r.jt>1.5){const[x,z]=r.dtp;DTq={x,z,gal:0,cap:3000,up:0};r.tk=true}if(DTq&&DTq.up>=1&&r.jt>8.5){r.job='dump';r.jt=0;say('Drop tank is up. Tanker 3 is dumping.','',0,2);const e=shutq.eng;if(e&&!WLq.some(l=>l.dt)){const l=addLink({dt:1,to:e,sz:'5',len:20,pts:null,st:'on'});l.max=1200;e.pump=true}}}
  else if(r.job==='dump'){const q=Math.min(r.tank,1100/60*dt*6,DTq.cap-DTq.gal);r.tank-=q;DTq.gal+=q;r.dmp=q>0;if(r.tank<30){r.dmp=false;r.job='out';r.jt=0;shutq.n++;if(shutq.on){say(`${r.n} is empty. Going to the fill site.`,'',0,2);r.st='mv';r.v=0;r.rev=false;r.way=[[r.x-40,ROAD.z+2],[-330,ROAD.z+2]];r.done=q=>{q.job='fill';q.jt=0;q.st='away'}}else r.job=null}}
  else if(r.job==='fill'){if(r.jt>26){r.tank=r.cap;r.job='back';r.x=330;r.z=ROAD.z+2;r.yaw=-Math.PI/2;r.v=40;r.st='mv';r.rev=false;say(`${r.n} is full and heading back.`,'',0,1);const[x,z]=[DTq.x-6.4-r.L-1.4,DTq.z];r.way=[[r.x-60,ROAD.z+2],[DTq.x+30,ROAD.z+3],[DTq.x-10,ROAD.z+1],[x,z]];r.done=q=>{q.job='wait';q.jt=0}}}
  else if(r.job==='wait'){if(DTq.gal<DTq.cap-600){r.job='dump';r.jt=0;say(`${r.n} is dumping. ${Math.round(DTq.gal/100)*100} gallons were left in the tank.`,'',0,1)}}}}
const shutG=()=>{const n=rigs.filter(r=>r.k==='ten'||r.k==='tn2').length;return n?Math.round(3000/(16.4/6+26+34)*60/10)*10*n:0};
