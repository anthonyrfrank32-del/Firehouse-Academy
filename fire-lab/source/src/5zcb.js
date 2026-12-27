/* =====================================================================
   THE OTHER CALLS, PART 2: HOW THEY RUN. A call is a scene, the people in
   it, and a list of jobs. Each job says who can do it, what has to come
   first, where to stand and what it changes. You give the jobs out from
   the This call tab, or crews on automatic pick the next one that fits.
   ===================================================================== */
let SCN=null;const ICW=[];
const icE=(dx,dz)=>[SCN.x+dx,SCN.z+dz],icP=a=>a[Math.random()*a.length|0],icY=(x,z)=>Math.abs(z-ROAD.z)<ROAD.h?G0+.03:floorAt(x,z);
const icOb=(m,x,z,yaw=0,o={})=>{const q={m,x,z,y:icY(x,z),yaw,...o};SCN.ob.push(q);return q};
/* what they wear. Medical calls and every ambulance crew: station uniform, gloves and safety glasses, a road vest in the street.
   Crashes, trees and leaks: bunker gear and helmet with no air pack. Anything with smoke, gas or a chemical: all of it. */
const GLVB=hex('#2f7fd0'),icWear=r=>{if(!SCN)return'f';if(SCN.g==='med'||SCN.id==='lift'||isMd(r))return'u';return SCN.id==='mfire'&&(isEng(r)||r.k==='bru')||['gasl','co','manh','spill','auto','smel'].includes(SCN.id)?'f':'c'};
// nobody needs bunker gear to ride to a medical call or to move a rig
const icUni=r=>SCN&&(OW.ph==='ring'||OW.ph==='run')?icWear(r)==='u':OWN&&OW.ph!=='ring'&&OW.ph!=='run'&&OW.ph!=='done';
function icDress(t,r){const w=icWear(r);if(w==='f')return;const S_=['#e3b896','#8d5a3c','#c98f6a','#6b432c'];t.men.forEach((m,k)=>{if(w==='c')m.tr='trc';else Object.assign(m,{ue:1,du:1,tr:'dut',hh:'hD',nh:true,gv:t.kd==='cmd'?0:1,eg:1,vs:SCN.road?1:0,tool:null,sk:hex(S_[(t.no*3+k)%4])})})}
/* what each crew can do. The first name on a job is who it belongs to, the rest can cover */
const icCap=t=>t.kd==='ems'?['ems']:t.kd==='cmd'?['cmd']:['may','off','drv'].includes(t.kd)?[]:t.rig?.k==='res'?['res','any']:t.rig?.k==='lad'?['trk','any']:['eng','any'],icRk=(T,t)=>{const c=icCap(t);return T.who.findIndex(w=>c.includes(w))};
const icRigCap=k=>k==='res'?'res':k==='lad'?'trk':['med','me2'].includes(k)?'ems':k==='bc'?'cmd':isEng(RIGS[k])||k==='bru'?'eng':'';
const icD=id=>!!SCN?.T.find(T=>T.id===id)?.dn,icHot=()=>VH.some(v=>!v.in_&&v.lit&&!v.done);
const icAv=T=>!T.dn&&(!T.if||T.if())&&(!T.need||T.need.every(id=>{const q=SCN.T.find(T=>T.id===id);return!q||q.dn||q.if&&!q.if()}))&&!(T.dry&&icHot()),icOn=T=>T.by&&teams.includes(T.by)&&T.by.o?.T===T?T.by:null;
const icT=(id,n,who,P,o={})=>{const T={id,n,who,P:P||null,sec:5,ps:'fs',d:'',a0:null,...o};SCN.T.push(T);return T};
const IWHO={res:'Heavy Rescue 1',trk:'the ladder or the rescue',eng:'an engine crew',ems:'an ambulance crew',cmd:'command',any:'a crew'};
/* ---------- crews on their own ---------- */
function icSop(t){if(!SCN)return undefined;if(t.kd==='rit')return{k:'rsb'};if(t.kd==='hose'&&icHot())return undefined;if(t.kd==='drv')return{k:'pan',r:t.rig};
  if(t.kd==='ems'&&vics.some(q=>q.st==='out'&&!q.tow&&(!q.care||q.care===t)))return{k:'treat'};
  for(const T of SCN.T){if(!icAv(T)||icOn(T)||T.sk&&T.sk())continue;const r=icRk(T,t);if(r<0)continue;if(r>0&&SCN.t-(T.a0??SCN.t)<26&&(rigs.some(q=>q.st==='go'&&T.who.indexOf(icRigCap(q.k))>=0&&T.who.indexOf(icRigCap(q.k))<r)||teams.some(q=>q!==t&&!q.o&&q.auto&&icRk(T,q)>=0&&icRk(T,q)<r)))continue;T.by=t;return T.mk?T.mk():{k:'sc',T}}
  return t.kd==='cmd'?{k:'cmd'}:t.kd==='ems'?{k:'treat'}:null}
/* ---------- doing a job ---------- */
const icHold=(m,o,d,low=0)=>{const a=feLoc(m,[o[0]-d[0]*1.15,o[1]-d[1]*1.15,o[2]-d[2]*1.15]),b=feLoc(m,[o[0]-d[0]*.5,o[1]-d[1]*.5+.32,o[2]-d[2]*.5]);return low?{h:[1.55,-.55],ln:.42,f:[[.32,-1.75,.55],[.24,.55,0]],w:[a,b],hd:.3,kp:[[0,-.6,1],[0,.3,1]]}:{h:[2.78,-.2],ln:.3,f:[[.26,-.85,.12],[.24,.55,0]],w:[a,b],hd:.2,kp:[[0,0,1],[0,.2,1]]}};
// hold a tool against a point: the working end is len in front of the grip
const icTool=(n,P_,len,low,sh=.02)=>(t,m)=>{const g=typeof P_==='function'?P_():P_,S=[m.x,m.y+(low?1.9:3.0),m.z],q=g.map((v,j)=>v-S[j]),l=Math.hypot(...q)||1,d=q.map(v=>v/l),o=g.map((v,j)=>v-d[j]*len+(j===1?Math.sin(simT*37)*sh:0));fePose(m,icHold(m,o,d,low),[{n,p:o,...feDir(d)}])};
const icCpr=(m,f)=>fePose(m,{h:[1.62,-.35],ln:.92,f:[[.34,-1.65,1.25],[.34,-1.6,1.25]],w:[[-.1,.92+f*.2,1.42],[.1,.92+f*.2,1.42]],hd:.35,kp:[[0,-1,.8],[0,-1,.8]],ep:[[-1,.2,0],[1,.2,0]]}),
 icSweep=n=>(t,m)=>{const s=Math.sin(simT*2.6)*.32;fePose(m,{h:[2.92,-.05],ln:.24,f:[[.24,-.6,.05],[.24,.5,0]],w:[[-.12+s*.5,3.05,1.25],[.28+s*.2,3.85,.95]],hd:.25},[{n,p:[m.x,m.y,m.z],yaw:m.yaw+s*.5,pit:0}])},
 icLook=(n,h=4.95)=>(t,m)=>fePose(m,{h:[3.02,0],ln:.02,f:[[.24,-.2,0],[.24,.3,0]],w:[[-.16,h,.62],[.16,h,.62]],hd:-.05,ep:[[-1,-.4,0],[1,-.4,0]]},[{n,p:feWld(m,[0,h,.72]),yaw:m.yaw,pit:0}]),
 icMeter=(t,m)=>{const k=m.tool&&MET[m.tool]?m.tool:'g4',s=Math.sin(simT*1.1)*.25;fePose(m,{h:[3.02,0],ln:.06,f:[[.24,-.15,0],[.24,.25,0]],w:[[-.05+s,3.35,1.35],[.5,2.7,.5]],hd:.22},[{n:k,p:feWld(m,[-.05+s,3.42,1.52]),yaw:m.yaw,pit:-.2}])},
 icReach=(t,m)=>{const s=Math.sin(simT*3)*.12;fePose(m,{h:[2.9,-.15],ln:.34,f:[[.24,-.4,.05],[.24,.4,0]],w:[[-.3,3.25+s,1.6],[.3,3.2-s,1.55]],hd:.2})};
const icMv=(m,x,z,yaw,dt,v=3.4)=>{const d=Math.hypot(x-m.x,z-m.z);if(d>.03){const e=Math.min(d,v*dt);m.x+=(x-m.x)/d*e;m.z+=(z-m.z)/d*e;if(d>.3){m.mv=.15;m.ph+=e*1.4}}m.y=yOn(m);m.yaw=turnTo(m.yaw,yaw,dt*7);return d};
const icRig=t=>t.rig?.st==='on'?t.rig:rigs.filter(q=>q.st==='on').sort((a,b)=>Math.hypot(a.x-t.men[0].x,a.z-t.men[0].z)-Math.hypot(b.x-t.men[0].x,b.z-t.men[0].z))[0];
// a trip to the compartment. true once they have it
function icFetch(t,o,it,dt,sec=1.5,msg){const m=t.men[0],r=icRig(t),G=it&&SCN?.stg;if(!r)return true;const[x,,z]=G?[G[0]+(o.fk??=rnd(2.4,-2.4)),0,G[1]+3.7]:rp(r,-6.3,0,-r.L*.32);o.fz=(o.fz||0)+(m.mv>0?0:dt);if(leadTo(t,x,z,1.8,dt)||Math.hypot(m.x-x,m.z-z)<3.4||o.fz>9){t.path=null;m.yaw=turnTo(m.yaw,G?Math.PI:r.yaw+Math.PI/2,dt*7);if(G)m.pose='fn';else fePose(m,feSeg([[0,STAND],[.6,{...STAND,ln:.32,h:[2.9,-.2],w:[[-.35,3.5,1.5],[.35,3.5,1.5]]}],[1.4,{...STAND,ln:.1,w:[[-.45,2.6,.8],[.35,2.7,.8]]}]],o.fw||0));if((o.fw=(o.fw||0)+dt)>(G?.8:sec)){o.fw=0;o.fz=0;if(it)m.tool=it;if(msg)say(msg,'',0,1);return true}}return false}
function scJob(t,dt){const o=t.o,T=o.T,m=t.men[0],n=t.men[1];if(!SCN||!SCN.T.includes(T)||T.dn&&!o.hd){finish(t);return}T.by=t;if(!T.dn&&!icAv(T)){finish(t);return}
  const k=dt*(t.rig?.k==='res'?1.25:1)*(n||T.solo?1:.78);
  // air, suits and tools before going to work
  if(T.msk&&!t.men.every(e=>e.g===3)){t.fm=true;return}
  if(T.suit&&!t.men.every(e=>e.hz)){if(!o.sa){if(!icFetch(t,o,null,dt,.8))return;o.sa=1;say(`${t.n} is suiting up. Level A, two people, checking every zipper and seal.`,'',0,4)}for(const e of t.men){e.pose=((o.sw||0)%3)<1.5?'fv':'fm'}if((o.sw=(o.sw||0)+dt)>9){for(const e of t.men){e.hz=1;e.g=3;e.nh=false;e.nt=false}bang(.2,500);say(`${t.n} is sealed up and on air.`,'',0,2)}return}
  if(T.hose&&!t.line){if(icFetch(t,o,null,dt,.7)){gear(t);if(!t.line){finish(t);T.a0=SCN.t}}return}
  if(T.tl&&!o.got){if(t.men.some(e=>e.tool===T.tl)||icFetch(t,o,T.tl,dt,1.4)){o.got=1;t.path=null}else return}
  const L_=typeof T.P==='function'?T.P(t):T.P;o.i??=0;o.w??=0;
  if(o.hd){const p=L_?.[L_.length-1];if(p)icMv(m,m.x,m.z,Math.atan2((p[2]??SCN.x)-m.x,(p[3]??SCN.z)-m.z),dt);icPose(t,m,T.hps||T.ps,1,o);if(n&&!n.busy&&T.ps2)n.pose=T.ps2;if(T.tk)T.tk(1,dt,t,m,o);if(T.off&&T.off())return finish(t);return}
  if(L_&&L_.length){const p=L_[o.i],far=Math.hypot(m.x-p[0],m.z-p[1]),fx=p[2]??SCN.x,fz=p[3]??SCN.z;
    if(!o.at){if(n&&n.busy&&!t.fe)n.busy=false;o.nw=(o.nw||0)+(m.mv>0?dt*.25:dt);const a=leadTo(t,p[0],p[1],1.4,dt,T.sp||1);if(a||far<2.2||o.nw>(far<7?6:22)){o.at=1;o.nw=0;t.path=null}else return}
    if(far<5)icMv(m,p[0],p[1],Math.atan2(fx-p[0],fz-p[1]),dt);else m.yaw=turnTo(m.yaw,Math.atan2(fx-m.x,fz-m.z),dt*7);
    if(n&&!t.line){n.busy=true;const a=Math.atan2(fx-p[0],fz-p[1]),q=T.p2?T.p2(o.i,p):[p[0]-Math.cos(a)*2.7-Math.sin(a)*(T.b2||.4),p[1]+Math.sin(a)*2.7-Math.cos(a)*(T.b2||.4)];if(q){icMv(n,q[0],q[1],Math.atan2(fx-q[0],fz-q[1]),dt,5);icPose(t,n,T.ps2||'fs',1,o)}}}
  if(!T.said&&T.go){T.said=1;say(`${t.n}: ${T.go}`,'',0,2)}
  icPose(t,m,T.ps,o.w/T.sec,o);const S=T.sec/(L_?.length||1);o.w+=k;if(T.tk)T.tk(Math.min(1,o.w/S),dt,t,m,o);
  if(o.w>=S){o.w=0;T.pt?.(o.i,t,m);if(L_&&o.i<L_.length-1){o.i++;o.at=0;t.path=null;return}
    T.dn=true;T.t1=SCN.t;const r=T.end?.(t,m);const s=typeof r==='string'?r:typeof T.d==='function'?T.d():T.d;if(s)say(`${t.n}: ${s}`,'',0,4);logC(`${t.n}: ${T.n.toLowerCase()}, done.`);
    if(T.hold){o.hd=1;return}for(const e of t.men)e.busy=false;finish(t);if(!t.auto&&t.kd!=='cmd')chirp?.();crewUI()}}
const icPose=(t,m,p,f,o)=>{if(m.hz){m.pose=p==='fn'||p==='low'?'fn':'fs';return}if(typeof p==='function')p(t,m,f,o);else m.pose=p};
/* giving a job out by hand */
function icGive(t,T){if(!T)return;const r=icRk(T,t);if(T.dn)return say('That is already done.','',0,1);if(r<0)return say(`That takes ${T.who.slice(0,2).map(w=>IWHO[w]).join(' or ')}.`,'',0,2);if(!icAv(T))return say(icWhy(T),'',0,2);const b=icOn(T);if(b&&b!==t){b.o=null;b.path=null}audio();if(T.mk){give(t,T.mk(),1);T.by=t;return say(`${t.n}: ${T.n.toLowerCase()}.`,'',0,1)}give(t,{k:'sc',T},1);T.by=t;say(`${t.n}: ${T.n.toLowerCase()}.`,'',0,1)}
const icWhy=T=>{if(T.dry&&icHot())return'Put the fire out first.';const q=(T.need||[]).map(id=>SCN.T.find(T=>T.id===id)).find(q=>q&&!q.dn&&(!q.if||q.if()));return q?`First: ${q.n.toLowerCase()}.`:'That does not fit right now.'};
function icTab(t){if(!SCN)return[];const L_=SCN.T.filter(T=>!T.if||T.if());{const r=T=>T.dn?3:!icAv(T)?2:icRk(T,t)<0?1:0;L_.sort((a,b)=>r(a)-r(b))}if(!L_.length)return[];return[['sc',L_.map(T=>{const b=icOn(T);return{id:'sc_'+T.id,T,n:T.n+(T.dn?'<br><small>Done</small>':b?`<br><small>${b===t?'Working on it':b.n}</small>`:''),ind:!!b&&!T.dn,dis:T.dn||!icAv(T)||icRk(T,t)<0,f:()=>icGive(t,T)}})]]}
/* ---------- people ---------- */
const SHRT=['#7a2f2a','#2f4c6b','#e6e4dc','#3c5a3e','#6b4a6e','#b98a2e','#2a2d31'],PNTS=['#23262b','#39424e','#5b4d3c','#2e3550'],SKNS=['#e3b896','#8d5a3c','#c98f6a','#6b432c'],icFolk=()=>[hex(icP(SHRT)),hex(icP(PNTS)),hex(icP(SKNS))];
// someone who needs an ambulance. c says what is wrong with them
const ICC={
 arr:{n:'not breathing, no pulse',f:q=>{q.rh='vf';q.av='U';q.oxy=.42;q.hr=0;q.down=20}},
 chest:{n:'awake, pale and sweaty, pain in the chest and left arm',f:q=>{q.oxy=.92;q.hr=118;q.rr=22}},
 sob:{n:'sitting forward, talking in short words',f:q=>{q.oxy=.74;q.rr=34;q.hr=124}},
 od:{n:'blue lips, pinpoint pupils, breathing about four times a minute',f:q=>{q.oxy=.44;q.rr=4;q.av='U';q.od=1}},
 out:{n:'unresponsive with a pulse',f:q=>{q.oxy=.7;q.rr=10;q.av='U'}},
 seiz:{n:'shaking all over',f:q=>{q.oxy=.7;q.rr=10;q.sz=22}},
 dia:{n:'confused and sweaty, blood sugar is low',f:q=>{q.oxy=.94;q.hr=110}},
 fall:{n:'awake, a lot of pain, leg is out of line',f:q=>{hurt(q,'fall')}},
 burn:{n:'burns on the arms and chest',f:q=>{q.burn=.28;q.oxy=.93}},
 trau:{n:'bleeding heavily from the arm',f:q=>{q.bleed=1;q.oxy=.93}},
 sick:{n:'weak and dizzy, throwing up',f:q=>{q.oxy=.95;q.hr=104}},
 co:{n:'headache, throwing up, confused',f:q=>{q.co=.24;q.oxy=.8}},
 hit:{n:'thrown to the road, leg and ribs hurt',f:q=>{hurt(q,'fall');q.oxy=.88}},
 mvc:{n:'awake, neck and chest pain',f:q=>{q.oxy=.93;q.hr=112}},
 pin:{n:'awake, both legs pinned under the dash',f:q=>{hurt(q,'fall');q.oxy=.86;q.hr=122}}};
function icVic(c,x,z,a,o={}){const id=vics.reduce((a,q)=>Math.max(a,q.id),0)+1,k=o.k??icP([0,1,2]),q=newVic(k,x,z,a??rnd(6.28),id);q.inj=null;hurtInit(q);Object.assign(q,{co:.01,soot:0,burn:0,bleed:0,oxy:.96,blood:1,y:0,st:'out',t0:simT,ic:c},o.set||{});ICC[c].f(q);if(c==='trau'&&q.wd&&!q.wd.length){q.inj=TYPES[1].inj;hurtInit(q,q.inj.t);q.bleed=1}vics.push(q);if(o.y)q.y=o.y;q.c=[icP(SHRT),icP(PNTS),icP(SKNS),icP(['#2a211b','#6b3f22','#17131a','#8d8a84'])];doll(q);note(q,`${q.n}, about ${q.kg} kg: ${ICC[c].n}.`);chip();return q}
/* ---------- the detectors. Four gases on every rig, more on the rescue ---------- */
const MET={g4:'4 gas detector',cgd:'Gas leak detector',lzr:'Laser thermometer',pid:'PID meter',rad:'Radiation meter',php:'pH paper'};Object.assign(TLN,MET);
const METR={eng:['g4','cgd'],en2:['g4','cgd'],en3:['g4','cgd'],lad:['g4','cgd','lzr'],res:['g4','cgd','pid','rad','php','lzr'],bc:['g4'],ten:['g4'],bru:['g4'],med:['g4'],me2:['g4']};
// what the air is like at one spot
function icAir(x,y,z){const a={o2:20.9,lel:0,co:0,h2s:0,voc:0,rad:.01},in_=x>0&&x<42&&z>0&&z<26;if(in_&&y<9){const r=HOUSE.rooms.findIndex(r=>!r.attic&&x>=r.x0&&x<r.x1&&z>=r.z0&&z<r.z1),s=stat[r];if(s){a.o2=20.9*clamp(s.o,.2,1);a.lel=Math.max(0,s.g||0)*200;a.co=Math.max(0,s.smk||0)*1900}}
  if(SCN)for(const r of SCN.rd){const k=r.k?r.k():1;if(k<=0)continue;let v;if(r.in){if(!in_)continue;v=k*(.62+.38*Math.exp(-Math.hypot(x-r.x,z-r.z)/9))}else{if(in_)continue;const cx=r.x+Math.sin(windDir)*wind*.35,cz=r.z-Math.cos(windDir)*wind*.35;v=k*Math.exp(-((Math.hypot(x-cx,z-cz)/r.r)**1.5))}for(const g in r.g)if(g==='o2')a.o2-=r.g.o2*v;else a[g]+=r.g[g]*v}a.o2=clamp(a.o2,4,20.9);return a}
const GAL={o2:v=>v<19.5||v>23.5?2:0,lel:v=>v>=20?2:v>=10?1:0,co:v=>v>=200?2:v>=35?1:0,h2s:v=>v>=15?2:v>=10?1:0,voc:v=>v>=50?1:0,rad:v=>v>=2?2:0},GNM={o2:['O₂','%'],lel:['LEL','%'],co:['CO','ppm'],h2s:['H₂S','ppm'],voc:['PID','ppm'],rad:['Rad','mR/h']},GMT=(g,v)=>g==='o2'?v.toFixed(1):g==='rad'?v.toFixed(2):g==='h2s'&&v<10?v.toFixed(1):String(Math.round(v));
let metOn=0,metT=0,metB=0;const metHas=t=>t&&t.kd!=='drv'&&(METR[t.rig?.k]||[]).length>0;
function metStep(dt){for(const t of teams){if(!metHas(t)||!t.men[0])continue;const m=t.men[0],a=icAir(m.x,m.y,m.z),q=t.air4??={o2:20.9,lel:0,co:0,h2s:0,voc:0,rad:.01};for(const g in a)q[g]+=(a[g]-q[g])*Math.min(1,dt/2.4);const w=['co','lel','h2s','o2'].reduce((b,g)=>GAL[g](q[g])>GAL[b](q[b])?g:b,'co'),l=GAL[w](q[w]);if(l>(t.gal||0)&&(SCN||l>1&&t.men.every(m=>m.g<3))){t.gal=l;say(`${t.n}: ${l>1?'high alarm':'low alarm'} on the 4 gas. ${w==='o2'?`Oxygen is ${GMT(w,q[w])}%`:w==='lel'?`${GMT(w,q[w])}% of the LEL`:`${GMT(w,q[w])} ppm ${w==='co'?'carbon monoxide':'hydrogen sulfide'}`}.`,'ga'+t.id+l,16,4)}else if(!l)t.gal=0}
  const y=$('gasm');if(!y)return;const t=crewOn?selTeams()[0]:null,on=!!t&&metHas(t)&&(metOn||SCN&&SCN.rd.length>0||t.men.some(m=>MET[m.tool]))&&t.air4;if(y.hidden===!!on)y.hidden=!on;if(!on)return;if((metB-=dt)<0){const l=Math.max(...['co','lel','h2s','o2'].map(g=>GAL[g](t.air4[g])));if(l){metB=l>1?.32:.9;metBeep(l)}else metB=.3}if((metT-=dt)>0)return;metT=.4;
  const res=t.rig?.k==='res',L_=['o2','lel','co','h2s',...(res?['voc','rad']:[])];y.innerHTML=`<b>${res?'Rescue detectors':'4 gas detector'}</b><div>${L_.map(g=>{const v=t.air4[g],l=GAL[g](v);return`<span class="${l>1?'hi':l?'lo':''}"><i>${GNM[g][0]}</i>${GMT(g,v)}<small>${GNM[g][1]}</small></span>`}).join('')}</div>`}
function metBeep(l){if(!sound||!ac||paused)return;try{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='square';o.frequency.value=l>1?3150:2600;g.gain.setValueAtTime(.018,t);g.gain.exponentialRampToValueAtTime(.0008,t+.13);o.connect(g).connect(au.m);o.start(t);o.stop(t+.14)}catch{}}
{const e=document.createElement('section');e.id='gasm';e.hidden=true;e.setAttribute('aria-label','Gas detector');document.body.append(e);const s=document.createElement('style');s.textContent=`#gasm{position:fixed;left:12px;top:104px;z-index:3;background:#1b1d1ff2;border:1px solid #45494b;border-left:4px solid #d9c81d;border-radius:3px;padding:5px 9px 6px;pointer-events:none}#gasm[hidden]{display:none!important}#gasm>b{display:block;font-size:13px;font-weight:600;color:#d9c81d;line-height:1.2}#gasm div{display:grid;grid-template-columns:repeat(2,64px);gap:3px 5px;margin-top:3px}#gasm span{font:600 18px/1.05 "Barlow Condensed",sans-serif;font-variant-numeric:tabular-nums;background:#0f1613;color:#bfe6c9;border-radius:2px;padding:2px 5px 3px;white-space:nowrap}#gasm i{display:block;font:500 11.500px/1.2 "Barlow Semi Condensed",sans-serif;color:#8ba595}#gasm small{font-size:11px;font-weight:500;color:#8ba595;margin-left:3px}#gasm .lo{background:#5b4710;color:#ffe08a}#gasm .hi{background:#8e1713;color:#fff}#gasm .hi i,#gasm .hi small{color:#ffc7c0}@media(max-width:1099px){#gasm{top:150px}body.bare #gasm{top:12px}}@media(min-width:1100px){#gasm{left:auto;right:14px;top:108px}#gasm div{grid-template-columns:repeat(4,66px)}}`;document.head.append(s)}
/* ---------- the power, gas or tow company ---------- */
function icUtil(k,sec){SCN.ut={k,t:sec,s:0,x:SCN.x-190,w:0,p:null};}
const UTN={power:['Power company',Hx('#e7e8e4')],gas:['Gas company',Hx('#e7e8e4')],tow:['Tow truck',Hx('#8a2a20')]};
function utStep(dt){const u=SCN.ut;if(!u)return;const X=SCN.x-(SCN.road?40:0)+(u.dx||0);if(u.s===0){if((u.t-=dt)<0){u.s=1;say(`${UTN[u.k][0]} is pulling up.`,'',0,2)}return}if(u.s===1){const d=X-u.x,v=Math.min(30,Math.sqrt(Math.max(0,16*d))+1);u.x+=v*dt;if(d<.5){u.s=2;u.w=0;u.p={x:u.x+4,z:ROAD.z-6.5,ph:0,mv:0}}return}
  const p=u.p,G=u.s===2?SCN.utP||icE(-14,-8):[u.x+4,ROAD.z-6.5],d=Math.hypot(G[0]-p.x,G[1]-p.z);if(u.s===2||u.s===4){if(d>.4){const e=Math.min(d,4.6*dt);p.x+=(G[0]-p.x)/d*e;p.z+=(G[1]-p.z)/d*e;p.yaw=Math.atan2(G[0]-p.x,G[1]-p.z);p.ph+=dt*8;p.mv=1}else{p.mv=0;if(u.s===2){u.s=3;u.w=0}else u.s=5}}else if(u.s===3&&(u.w+=dt)>8){u.s=4;SCN.ev[u.k]=1;SCN.onUt?.();}}
/* ---------- every frame ---------- */
// people on foot and on bikes stop at the edge of a road scene instead of walking through it
function icKeep(){if(!SCN.road)return;for(const q of PPL.slice()){const p=wF(q.x,q.z),x=p[0]-WO[0],z=p[1]-WO[1];if(Math.abs(x-SCN.x)<37&&Math.abs(z-ROAD.z)<ROAD.h+.6){if(q.kx!=null&&q.kn===SCN){q.x=q.kx;q.z=q.kz;q.ph=q.kp}else pEnd(q)}else{q.kx=q.x;q.kz=q.z;q.kp=q.ph;q.kn=SCN}}}
function icStep(dt){metStep(dt);trStep(dt);if(!SCN)return;SCN.t+=dt;icKeep();for(const f of SCN.fx)f(dt);utStep(dt);for(const T of SCN.T)if(T.a0==null&&icAv(T))T.a0=SCN.t;
  for(const q of vics){if(q.sz>0&&q.st==='out'){q.sz-=dt;if(q.J&&!q.cot)for(const j of q.J){j[0]+=rnd(.05,-.05);j[2]+=rnd(.05,-.05)}if(q.sz<=0){note(q,'The seizure stopped. Sleepy and confused.');q.av='V'}}}
  for(const p of SCN.pp){if(!p.to)continue;const g=p.to[0];if(!g){p.to=null;p.mv=0;if(p.dn)p.dn();continue}const d=Math.hypot(g[0]-p.x,g[1]-p.z);if(d<.3){p.to.shift();continue}const e=Math.min(d,(p.v||4.2)*dt);p.x+=(g[0]-p.x)/d*e;p.z+=(g[1]-p.z)/d*e;p.y=icY(p.x,p.z);p.yaw=turnTo(p.yaw||0,Math.atan2(g[0]-p.x,g[1]-p.z),dt*7);p.ph=(p.ph||0)+dt*7;p.mv=1}
  // a crew that is only standing by gets up when there is work nobody else can take
  if((SCN.hk=(SCN.hk||0)-dt)<0){SCN.hk=2.5;for(const t of teams)if(t.auto&&t.o?.k==='sc'&&t.o.hd&&t.o.T.id!=='cpr'&&!(t.o.T.hose&&SCN.pt.some(p=>p.trap&&p.st==='car')&&teams.some(q=>q.kd==='truck'))){const T=SCN.T.find(T=>icAv(T)&&!icOn(T)&&!(T.sk&&T.sk())&&!T.hold&&icRk(T,t)>=0&&SCN.t-(T.a0??SCN.t)>5&&!teams.some(q=>q!==t&&q.auto&&!q.o&&icRk(T,q)>=0));if(T){if(t.line){putBack(t);t.line=false;t.chg=0;t.chgOn=false;t.trail=[];t.flow=null}t.o.T.dn=true;finish(t);break}}}
  // say so when nobody here can do what comes next
  if(rigs.some(r=>r.st==='on')&&(SCN.ng=(SCN.ng||0)+dt)>18){SCN.ng=0;const T=SCN.T.find(T=>icAv(T)&&!T.opt&&!icOn(T)&&!teams.some(t=>icRk(T,t)>=0)&&!rigs.some(r=>r.st==='go'&&T.who.includes(icRigCap(r.k))));if(T)say(`Command, we need ${IWHO[T.who[0]]} to ${T.n[0].toLowerCase()+T.n.slice(1)}.`,'icn'+T.id,45,4);else if((vics.some(q=>q.st==='out')||SCN.pt.some(p=>p.st==='car'&&!p.minor))&&!rigs.some(r=>['med','me2'].includes(r.k)&&['on','go'].includes(r.st)))say('Command, we have a patient and no ambulance. Send a medic unit.','icm',45,4)}
  if(!SCN.dn&&rigs.some(r=>r.st==='on'||r.tp)&&SCN.T.every(T=>T.dn||T.if&&!T.if()||T.opt)&&!vics.some(q=>q.st!=='gone')&&!SCN.pt.some(p=>p.st==='car')&&!icHot()&&!teams.some(t=>t.o?.k==='sc'&&!t.o.hd)){SCN.dn=1;SCN.dw=0;for(const t of teams)if(t.o?.k==='sc')finish(t);BM.uc??=simT;say(SCN.end||'Command: this scene is wrapped up.','',0,5);logC('Scene is wrapped up.')}
  if(SCN.dn&&OWN&&OW.ph==='run'&&!OW.sh&&(SCN.dw+=dt)>8&&$('owD').hidden){OW.sh=1;wEnd()}}
/* ---------- the patient goes to the hospital ---------- */
// a spot beside a patient: along from the chest toward the feet, and out to one side. Medics take one side and the head, firefighters the other
const ptSide=(q,al,sd)=>{const J=q.J,c=J?[(J[1][0]+J[2][0])/2,(J[1][2]+J[2][2])/2]:[q.x,q.z];let d=J?[J[2][0]-J[1][0],J[2][2]-J[1][2]]:[Math.cos(q.a||0),Math.sin(q.a||0)];const l=Math.hypot(...d);d=l>.3?d.map(v=>v/l):[Math.cos(q.a||0),Math.sin(q.a||0)];return[c[0]+d[0]*al-d[1]*sd,c[1]+d[1]*al+d[0]*sd]};
// sitting up in the stair chair, joint by joint
const SEAT=[[0,4.3,-.42],[0,3.55,-.5],[0,1.95,-.3],[.6,3.4,-.45],[-.6,3.4,-.45],[.74,2.5,-.2],[-.74,2.5,-.2],[.3,2.2,.42],[-.3,2.2,.42],[.31,1.95,-.25],[-.31,1.95,-.25],[.35,2.0,1.1],[-.35,2.0,1.1],[.35,.62,1.32],[-.35,.62,1.32]];
const isMd=r=>r&&['med','me2'].includes(r.k),cotAt=(q,c,f)=>{const S=Math.sin(c.yaw),C=Math.cos(c.yaw);if(!q.J)doll(q);JL.forEach(([l,d,h],i)=>{const g=c.m==='stch'?SEAT[i]:null,lz=g?-g[2]:-(l+.1)*1,lx=g?g[0]:d*.72,y=c.y+(g?g[1]:c.h+h*.8+(l<-.5?(-l-.5)*.34:0)),p=[c.x+lx*C-lz*S,y,c.z-lx*S-lz*C],J=q.J[i];for(let j=0;j<3;j++){J[j]+=(p[j]-J[j])*f;J[j+3]=J[j]}});for(const f of q.fx||[])if(f.M){const[A,B]=sgl(q,f.p);for(let j=0;j<3;j++){f.M[j]=(A[j]+B[j])/2-(j===1?.03:0);if(f.M.length>3)f.M[j+3]=f.M[j]}}q.still=99;q.x=q.J[2][0];q.z=q.J[2][2];q.y=q.J[2][1]};
function ptMove(t,dt){const o=t.o,q=o.q,v=o.mv,m=t.men[0],n=t.men[1],r=isMd(t.rig)&&t.rig.st==='on'?t.rig:rigs.find(r=>isMd(r)&&r.st==='on'&&!r.tp);v.w+=dt;if(!q||q.st!=='out'){o.mv=null;return}
  if(!r){m.pose='fn';if(v.w>10){v.w=0;say(`${t.n}: patient ${q.id} is ready to go. We need an ambulance up here.`,'na'+q.id,40,3)}return}
  const rear=rp(r,0,0,-(r.L+4.6)),ry=r.yaw,stay=()=>{if(n){n.busy=true;const[x,z]=ptSide(q,-3.0,.1);icMv(n,x,z,Math.atan2(q.x-n.x,q.z-n.z),dt,4);n.pose='fn'}},dev=v.d??=inside(q)&&(q.y>5||TWO||FIN)?'stch':q.kg>=110?'mega':'strc',c=v.c;
  const push=solo=>{const S=Math.sin(m.yaw),C=Math.cos(m.yaw);const ch=c.m==='stch',D=ch?2.7:4.4;c.x=m.x+S*D;c.z=m.z+C*D;c.yaw=m.yaw+(ch?0:Math.PI);c.y=icY(c.x,c.z);fePose(m,{h:[2.95,-.05],ln:.16,f:[[.24,-.35*Math.sin(m.ph*1.2)*(m.mv>0?1:0)-.1,0],[.24,.35*Math.sin(m.ph*1.2)*(m.mv>0?1:0)+.1,0]],w:ch?[[-.78,4.0,1.45],[.78,4.0,1.45]]:[[-.7,2.75,1.35],[.7,2.75,1.35]],hd:.1});if(n&&!solo){n.busy=true;const nx=c.x+C*2.0-S*.4,nz=c.z-S*2.0-C*.4;icMv(n,nx,nz,m.yaw,dt,7);if(!(m.mv>0))n.pose='fs'}};
  if(v.s===0){stay();if(leadTo(t,rear[0],rear[2],2,dt)||Math.hypot(m.x-rear[0],m.z-rear[2])<3.2||v.w>30){v.s=1;v.w=0;t.path=null;say(`${t.n} is getting the ${{stch:'stair chair',mega:'stretcher and the lift sheet',strc:'stretcher'}[dev]}.`,'',0,1)}return}
  if(v.s===1){stay();m.yaw=turnTo(m.yaw,ry,dt*7);fePose(m,{...STAND,ln:.25,h:[2.92,-.15],w:[[-.5,3.0,1.5],[.5,3.0,1.5]]});if(v.w>1.6){v.c={x:rear[0],z:rear[2],y:G0,yaw:ry,h:2.72,m:dev==='stch'?'stch':'strc'};v.s=2;v.w=0}return}
  if(v.s===2){stay();const a=Math.hypot(m.x-q.x,m.z-q.z);push(1);if(leadTo(t,q.x+1.2,q.z+2.4,3.6,dt,.85)||a<6.4||v.w>40){v.s=3;v.w=0;t.path=null;const d=[q.J[2][0]-q.J[1][0],q.J[2][2]-q.J[1][2]];v.f=[c.x,c.z,c.yaw];v.g=[q.x+(m.x>q.x?2:-2),q.z+.6,Math.atan2(d[0],d[1])+Math.PI];v.p0=[q.x,q.z]}return}
  // everybody down on a knee, then up on the count
  if(v.s===3){const f=ease(v.w/1.4),u=ease((v.w-2.2)/1.4);c.x=lerp(v.f[0],v.g[0],f);c.z=lerp(v.f[1],v.g[1],f);c.yaw=v.f[2]+wrapA(v.g[2]-v.f[2])*f;c.y=icY(c.x,c.z);const P1=[v.p0[0]-(v.g[0]>v.p0[0]?2.1:-2.1),v.p0[1]-1.5],P2=[v.p0[0]-(v.g[0]>v.p0[0]?2.1:-2.1),v.p0[1]+1.8];icMv(m,...P1,Math.atan2(v.p0[0]-m.x,.01),dt,5);if(n){n.busy=true;icMv(n,...P2,Math.atan2(v.p0[0]-n.x,.01),dt,5)}for(const e of[m,n])if(e){if(v.w<2.2)e.pose='fn';else fePose(e,feMix({h:[1.9,-.6],ln:.75,f:[[.3,-.6,.3],[.24,.5,0]],w:[[-.6,.9,1.2],[.6,.9,1.2]],hd:.2},{h:[2.9,-.2],ln:.3,f:[[.3,-.5,.1],[.24,.5,0]],w:[[-.6,2.6,1.35],[.6,2.6,1.35]],hd:.1},u))}
    if(v.w>2.2){if(!v.up){v.up=1;q.bkb=0;say(`${t.n}: on three. One, two, three.`,'',0,1)}cotAt(q,c,Math.min(1,dt*2.2+u*.3))}if(v.w>4){v.s=4;v.w=0;for(let i=bags.length-1;i>=0;i--)if(Math.hypot(bags[i].x-v.p0[0],bags[i].z-v.p0[1])<9)bags.splice(i,1);q.cot=c;c.st=1;t.path=null;say(`${t.n}: patient ${q.id} is strapped in. ${dev==='stch'?'Coming down with the stair chair.':'Moving to '+r.n+'.'}`,'',0,2)}return}
  if(v.s===4){push();cotAt(q,c,1);const g=rp(r,0,0,-(r.L+9));if(leadTo(t,g[0],g[2],2,dt,.7)||Math.hypot(m.x-g[0],m.z-g[2])<2.6||v.w>60){v.s=5;v.w=0;t.path=null;v.f=[c.x,c.z,c.yaw]}return}
  if(v.s===5){const f=ease(v.w/1.3),u=ease((v.w-1.5)/1.8),A=rp(r,0,0,-(r.L+4.2)),B_=rp(r,0,0,-(r.L-3.6));c.x=lerp(lerp(v.f[0],A[0],f),B_[0],u);c.z=lerp(lerp(v.f[1],A[2],f),B_[2],u);c.y=G0+u*.9;c.yaw=v.f[2]+wrapA(ry+(c.m==='stch'?0:Math.PI)-v.f[2])*f;cotAt(q,c,1);const S=Math.sin(ry),C=Math.cos(ry);icMv(m,c.x-S*4.2,c.z-C*4.2,ry,dt,5);fePose(m,{h:[2.85,-.1],ln:.3,f:[[.24,-.6,.1],[.24,.4,0]],w:[[-.6,2.8,1.4],[.6,2.8,1.4]],hd:.05});if(n){n.busy=true;icMv(n,A[0]+C*3.0,A[2]-S*3.0,ry-1.2,dt,5);n.pose='fs'}
    if(v.w>3.6){q.st='gone';q.care=null;q.cot=null;o.q=null;o.mv=null;o.ok=o.ld=o.load=0;if(n)n.busy=false;bang(.4,260);r.pts=(r.pts||0)+1;chip();const p=SCN?.pt.find(p=>p.q===q);if(p)p.st='gone';const more=(vics.some(e=>e.st==='out'&&!e.care)||SCN?.pt.some(p=>p.st==='car'&&!p.minor))&&!rigs.some(e=>e!==r&&isMd(e)&&['on','go'].includes(e.st))&&r.pts<2;say(`Patient ${q.id} is loaded in ${r.n}.${more?' Going back for the next one.':''}`,'',0,3);if(!more&&t.rig===r)trGo(r)}}}
// off to the hospital, lights on, then back in service
const HOSP=()=>[5*WCW+330,wrz(5)];
function trGo(r){r.tp={s:'m',w:0};mount(teams.filter(t=>t.rig===r),r)}
function trStep(dt){for(const r of rigs.slice()){const p=r.tp;if(!p)continue;p.w+=dt;if(p.s==='m'){if(teams.some(t=>t.rig===r)&&p.w<40)continue;teams=teams.filter(t=>t.rig!==r);say(`${r.n} is transporting ${r.pts>1?'two patients':'one patient'} to the hospital.`,'',0,3);logC(`${r.n} is transporting.`);r.pts=0;r.lights=r.siren=true;const l=OWN&&wTrip(r,wSnap(...HOSP()),1.1,{any:1});if(!l){rigs.splice(rigs.indexOf(r),1);crewUI();continue}Object.assign(r,{wp:l,ws:0,v:0,hold:.6,aft:null,st:'mv',way:null});p.s='go';if(SEL.rig===r)SEL.rig=null;crewUI()}
    else if(p.s==='er'&&p.w>25){r.tp=null;const nd=AUTO&&SCN&&!SCN.dn&&OW.ph==='run'&&(vics.some(q=>q.st==='out')||SCN.pt.some(p=>p.st==='car'&&!p.minor))&&!rigs.some(q=>q!==r&&isMd(q)&&['on','go'].includes(q.st));say(`${r.n} is clear of the hospital${nd?', going back for the next patient':' and back in service'}.`,'',0,2);nd?wRespond(r):rigHome(r)}}}
function trIn(r){r.st='post';r.v=0;r.lights=r.siren=false;r.tp.s='er';r.tp.w=0;say(`${r.n} is at the hospital, handing off the patient.`,'',0,2);crewUI()}
/* ---------- drawing ---------- */
function incDraw(U,dr){for(const t of teams)if(t.o?.mv?.c){const c=t.o.mv.c;dr(c.m,c.x,c.y+(c.m==='stch'?0:0),c.z,c.yaw)}for(const q of vics)if(q.bkb&&q.st==='out'&&q.J&&!q.cot){const J=q.J,dx=J[2][0]-J[1][0],dz=J[2][2]-J[1][2];dr('bkb',(J[1][0]+J[2][0])/2+dx*.3,Math.min(J[1][1],J[2][1])-.42,(J[1][2]+J[2][2])/2+dz*.3,Math.atan2(dx,dz))}
  if(!SCN)return;const pr=(p)=>{const c=p.c;dr(p.m||(p.mv?'hw'+((p.ph||0)&7):'hs'),p.x,p.y??icY(p.x,p.z),p.z,p.yaw||0,c[0],c[1],c[2])};for(const q of SCN.ob){if(q.hid)continue;if(q.pit)gl.uniform1f(U.uPch,q.pit);dr(q.m,q.x,q.y,q.z,q.yaw,q.c,q.c2,q.c3);if(q.pit)gl.uniform1f(U.uPch,0)}for(const p of SCN.pp)if(!p.hid)pr(p);
  for(const p of SCN.pt)if(p.st==='car'&&p.v&&!p.v.rl){const s=vW(p.v,[p.seat[0],0,p.seat[1]]);dr('hi',s[0],G0-1.2-(p.v.off?.roof?0:(p.v.cr?.p||0)*1.1)-p.v.drop*.5,s[2],p.v.yaw,p.c[0],p.c[1],p.c[2])}
  const u=SCN.ut;if(u&&u.s>0){dr(u.k==='power'?'truck':'van',u.x,G0,ROAD.z+(SCN.road?-1:1)*0+(u.dz||0),Math.PI/2,UTN[u.k][1],Hx('#2f5f96'));if(u.p&&u.s<5){const c=[Hx('#d6e01c'),Hx('#2e3550'),Hx('#c98f6a')];pr({...u.p,c});dr('hvst',u.p.x,G0,u.p.z,u.p.yaw||0);dr('hhel',u.p.x,G0,u.p.z,u.p.yaw||0,Hx('#f1f1ec'))}}}
function incLive(b,now){if(!SCN||pzF>4.5)return;for(const p of SCN.pud){if(p.r<.05)continue;MT=MATS.glass;cyl(b,[p.x,icY(p.x,p.z)+.015,p.z],[p.x,icY(p.x,p.z)+.03,p.z],p.r,p.r*.96,p.c,0,0,p.in||0,14);for(const[a,k]of[[.7,.55],[2.9,.62],[4.6,.5]])cyl(b,[p.x+Math.cos(a)*p.r*.85,icY(p.x,p.z)+.012,p.z+Math.sin(a)*p.r*.85],[p.x+Math.cos(a)*p.r*.85,icY(p.x,p.z)+.028,p.z+Math.sin(a)*p.r*.85],p.r*k,p.r*k*.95,p.c,0,0,p.in||0,9)}MT=0;
  for(const q of SCN.bits){const C=Math.cos(q.yaw),S=Math.sin(q.yaw);MT=MATS[q.m||'metal'];if(q.k==='log'){cyl(b,[q.x-q.X*C,G0+q.y,q.z+q.X*S],[q.x+q.X*C,G0+q.y,q.z-q.X*S],.5,.46,q.c,0,0,0,9);continue}RR=q.k?.05:0;obb(b,[q.x,G0+q.y,q.z],[q.X*C,0,-q.X*S],[0,q.Y,0],[q.Z*S,0,q.Z*C],q.c);RR=0;if(q.k==='door'){MT=MATS.glass;obb(b,[q.x+S*.0,G0+q.y+.1,q.z],[q.X*.4*C,0,-q.X*.4*S],[0,.06,0],[q.Z*.7*S,0,q.Z*.7*C],hex('#1c262b'))}}MT=0;for(const f of SCN.dl)f(b,now)}
function incReset(){SCN=null;metOn=0}
