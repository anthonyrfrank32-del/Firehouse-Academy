/* =====================================================================
   THE PARK, PART 2: WHO IS IN IT. Hikers on the trails, families at the
   visitor center, people on the overlooks, the docks, the beach and the
   lake, a ranger, and the wild animals: black bear, elk, deer, turkey,
   fox, hawks and eagles. All of it hooks into the living world.
   ===================================================================== */
const TRG=[];
// one trail as the game draws it: where each step is, how high, and whether it is on a road
function trG(j){if(TRG[j])return TRG[j];const T=trPts()[j];return TRG[j]=T.map(([x,z])=>{const p=wF(x,z),h=hillY(x,z);return{x:p[0],z:p[1],y:h>.2?h+(h>60?1.7:.55):.05,r:wRd(x,z,0)<3||Math.abs(z-WRZ)<12?1:0,gx:x,gz:z}})}
const summer_=()=>MNS.sea==='warm'&&!cold_();
/* how likely, by the hour, the day and the weather */
const PKW={
 hike:(t,w,W,C)=>.62*bell(t,7.5,19.8,1)*W*(w?.6:1)*(C?.45:1),look:(t,w,W,C)=>.6*bell(t,8,20.5,1)*W*(w?.55:1)*(C?.4:1),rgr:(t,w,W)=>.85*bell(t,7.8,18,.4)*Math.max(.3,W),
 wade:(t,w,W)=>summer_()?.55*bell(t,11,19,1)*(W>.9?1:0)*(w?.6:1):0,cano:(t,w,W,C)=>C?0:.6*bell(t,8,19.5,1)*(W>.9?1:0)*(w?.6:1),beach:(t,w,W)=>summer_()?.6*bell(t,10.5,19.5,1)*(W>.9?1:0)*(w?.6:1):0,
 bear:(t,w,W,C)=>MNS.sea==='winter'?0:.42*(bell(t,5.5,10,.8)+bell(t,16.5,21.5,.8)+.25),elk:t=>.6*(bell(t,5,9.5,.8)+bell(t,17,22,.8)+.35),turk:(t,w,W,C)=>.55*bell(t,6.3,19,.6)*(C?.7:1),fox:t=>.4*(bell(t,5,9,.6)+bell(t,18,22.5,.6)+.15),
 soar:(t,w,W,C)=>.8*bell(t,8.5,18.5,.8)*(WX[wx].bolt||WX[wx].rain?0:1)*(C?.5:1)};
const RGC=()=>[Hx('#b7a679'),Hx('#46553c'),lpU(SKN)];
/* who shows up */
const PKF={
 hike(s,P){const n=s.u<.34?1:s.u<.74?2:s.u<.9?3:4,bk=lpHash(s.i,5)<.13,run=!bk&&lpHash(s.i,6)<.12,R=!bk&&!run&&lpHash(s.i,7)<.06,g=s.gp={i:s.ti,d:lpHash(s.i,8)<.5?1:-1,w:0,nx:rnd(70,20),v:bk?rnd(14,10):run?rnd(9.6,8):rnd(4.4,3.3)};
  for(let k=0;k<(bk||run?Math.min(2,n):R?1:n);k++){const kid=k>=2,q=P(0,0,0,{p:'hike',nu:1,h:kid?'k':'h',k,g,la:(k%2?1:-1)*rnd(1.15,.5)*(n>1?1:.4)});q.bk=bk;q.jg=run;if(R){q.c=RGC();q.a=[['hhat']]}else if(!bk&&!kid){if(!run&&q.u<.78&&!cold_())q.a=[['hbpk',lpU(CLO),lpU(CLO)],...(q.u<.3?[['hhat']]:q.u<.5?[['hcap',lpU(CLO)]]:[])];if(k===0&&s.u>.55&&s.u<.68)q.dog=lpU(DGC)}pkHike(q,0,1)}},
 look(s,P){const n=s.u<.5?1:2;for(let k=0;k<n;k++)P(k*2.6,k*.3,0,{p:'look',y:s.y||0,nu:1})},
 rgr(s,P){const q=P(0,0,0,{p:'look',c:RGC(),nu:1,rg:1});q.a=[['hhat']];if(s.u<.7){const o=P(.4,3,Math.PI,{p:'talk'});if(s.u<.4)P(-1.6,3.2,2.8,{h:'k',p:'kst'})}},
 wade(s,P){for(let k=0;k<1+(s.u*3|0);k++)P(k*4-3,k%2*3,s.u*6+k*2,{p:'wade',nu:1,y:k%3===2?-2.2:-3.55,h:k%3===2?'k':'h',a:[]})},
 cano(s,P){const c=lpU([Hx('#b3402f'),Hx('#2f6a4a'),Hx('#d8a62c'),Hx('#2f5a8a')]),q=P(0,0,0,{p:'cano',nu:1,st:'hi',y:-1.15,a:[]});q.a=[['gcan',c]];q.cx=s.cx;q.cz=s.cz;q.rx=s.rx;q.rz=s.rz;q.an_=s.u*6.28},
 beach(s,P){const c=lpU(CLO);P(0,0,0,{p:'lie',nu:1,a:[['gtwl',c]]});if(s.u<.6)P(3.4,.3,.1,{p:s.u<.3?'lie':'hi',y:s.u<.3?0:-1.75,nu:1,a:s.u<.3?[['gtwl',lpU(CLO)]]:[]});if(s.u>.45)P(-5,3,2,{h:'k',p:'play'})},
 bear(s,P,an){P(0,0,0,an('aU',{p:'bear'}));if(s.u>.66)for(let k=0;k<(s.u>.88?2:1);k++)P(4+k*2,-3-k*2,.4,an('aV',{p:'bear',cub:1}))},
 elk(s,P,an){const n=2+(s.u*4|0);for(let k=0;k<n;k++)P(k*13-16+4*Math.sin(k*5),(k%3)*11,s.u*6+k,an('aE',{p:'deer',bk:k===0}))},
 turk(s,P,an){const n=3+(s.u*5|0);for(let k=0;k<n;k++)P(Math.cos(k*2.4)*(3+k*1.6),Math.sin(k*2.4)*(3+k*1.6),k*1.7,an('aT',{p:'turk',tm:k===0&&MNS.sea!=='winter'}))},
 fox(s,P,an){P(0,0,0,an('aX',{p:'dart',sp:24,fr:70,rg:34}))},
 soar(s,P,an){for(let k=0;k<(s.u<.6?1:2);k++)P(0,0,0,an(s.eg?'aHe':'aH',{p:'soar',fly:1,R_:rnd(120,60)+k*30,H_:(s.h||0)+rnd(74,46)+k*12,o_:Math.random()*6.28,d_:s.u<.5?1:-1}))}};
/* moving along a trail: the first one leads, the rest stay close behind */
function pkHike(q,dt,first){const g=q.g,T=trG(q.s.j),n=T.length,cl=Math.hypot(T[0].x-T[n-1].x,T[0].z-T[n-1].z)<2;
  if(q.k===0&&!first){const s_=nearScare(q,120);if(s_&&g.w<=0&&!(g.sk>0)){g.w=4;g.sk=25}g.sk=(g.sk||0)-dt;
   if(g.w>0){g.w-=dt;if(g.w<=0)g.rest=0}else{g.nx-=dt;if(g.nx<0){g.nx=rnd(80,28);g.w=rnd(11,4);g.rest=1}
    const i=clamp(g.i|0,0,n-2),nxt=T[clamp(i+(g.d>0?1:0)+g.d,0,n-1)],l=Math.hypot(T[i+1].x-T[i].x,T[i+1].z-T[i].z)||1;
    // wait at the edge of a road for a gap
    if(nxt.r&&!T[clamp(Math.round(g.i),0,n-1)].r&&(OW.cars.some(o=>o.v>4&&Math.hypot(o.x-nxt.gx,o.z-nxt.gz)<30+o.v*1.6)||rigs.some(r=>r.v>4&&Math.hypot(r.x+WO[0]-nxt.x,r.z+WO[1]-nxt.z)<190))){g.w=.6;g.rest=0}
    else{g.i+=g.d*g.v*dt/l;if(cl){if(g.i>=n-1)g.i-=n-1;if(g.i<0)g.i+=n-1}else if(g.i>n-1.1||g.i<.1){g.d*=-1;g.i=clamp(g.i,.12,n-1.12);g.w=rnd(9,3);g.rest=1}}}}
  let t=g.i-g.d*(q.k>>1)*(q.bk?.75:.42);if(cl)t=((t%(n-1))+n-1)%(n-1);t=clamp(t,0,n-1.001);const i=t|0,f=t-i,A=T[i],B=T[i+1],dx=(B.x-A.x)*g.d,dz=(B.z-A.z)*g.d,l=Math.hypot(dx,dz)||1,x=lerp(A.x,B.x,f)+dz/l*q.la,z=lerp(A.z,B.z,f)-dx/l*q.la;
  const mv=!(g.w>0);if(first){q.x=x;q.z=z;q.yaw=Math.atan2(dx,dz)}else{const k=Math.min(1,dt*5);q.x+=(x-q.x)*k;q.z+=(z-q.z)*k}q.hy=lerp(A.y,B.y,f);q.gz=A.gz;
  if(mv){pTurn(q,Math.atan2(dx,dz),dt*5);q.ph+=g.v*dt*1.6;q.mv=g.v;q.st=q.bk?'hb'+((clockT*g.v*.32+q.u*4|0)&3):q.jg?'hr'+(q.ph&7):null}
  else{const lk=g.rest;if(q.w3==null||(q.w3-=dt)<0){q.w3=rnd(5,2);q.la2=rnd(2.6,-2.6)}pTurn(q,Math.atan2(dx,dz)+(lk?1.4*q.la2/2.6+(q.k%2?.5:-.5):0),dt*3);q.st=q.bk?'hb0':q.h==='k'?'ks':lk?q.u<.3?'hp':q.u<.42?'he':'hs':'hs'}}
/* what each of them does from moment to moment */
const PKS={
 hike:(q,dt)=>pkHike(q,dt),
 look(q,dt){if((q.w=(q.w??rnd(5,1))-dt)<0){q.w=rnd(8,3);q.yaw=q.ha+rnd(.55,-.55);const u=Math.random();q.st=q.rg?u<.5?'ht1':u<.7?'he':'hs':u<.34?'hp':u<.52?'he':u<.66?'ht1':'hs'}},
 kst(q,dt){q.st='ks'},
 wade(q,dt){q.t2=(q.t2||0)+dt;q.st=q.h==='k'?Math.sin(q.t*1.7+q.u*6)>.6?'ka':'ks':Math.sin(q.t*.8+q.u*6)>.75?'ha':'hs';if(q.w>0){q.w-=dt;return}q.to??=[q.hx+rnd(7,-7),q.hz+rnd(5,-5)];if(pGo(q,q.to[0],q.to[1],1.3,dt)){q.to=null;q.w=rnd(5,1)}},
 cano(q,dt){q.st='hi';q.an_+=dt*(q.u<.5?1:-1)*3/((q.rx+q.rz)*.5);const p=wF(q.cx+Math.cos(q.an_)*q.rx,q.cz+Math.sin(q.an_)*q.rz);const dx=p[0]-q.x,dz=p[1]-q.z;if(Math.hypot(dx,dz)>60){q.x=p[0];q.z=p[1]}else{q.x=p[0];q.z=p[1];if(Math.hypot(dx,dz)>.005)pTurn(q,Math.atan2(dx,dz),dt*2.5)}},
 lie(q){q.st='hl'},
 bear(q,dt){let s_=nearScare(q,220),far=1;if(!s_){let b=62;for(const e of PPL)if(!e.an){const l=Math.hypot(e.x-q.x,e.z-q.z);if(l<b){b=l;s_=[e.x,e.z,1];far=0}}}
  if(s_&&!(q.run>0)){if(far||(q.sd=(q.sd||0)+dt)>2.6){q.run=rnd(8,5);q.sd=0;q.fst=far;q.ra=Math.atan2(q.x-s_[0],q.z-s_[1])+rnd(.5,-.5)}else{q.pz='s';pTurn(q,Math.atan2(s_[0]-q.x,s_[1]-q.z),dt*3);return}}
  if(q.run>0){q.run-=dt;q.pz=null;pGo(q,q.x+Math.sin(q.ra)*20,q.z+Math.cos(q.ra)*20,q.fst?26:7,dt);return}
  if(q.w>0){q.w-=dt;return}q.pz=null;const m=q.cub&&q.s?.on?.find(e=>e.m==='aU');q.to??=m?[m.x+rnd(9,-9),m.z+rnd(9,-9)]:[q.hx+rnd(34,-34),q.hz+rnd(30,-30)];if(pGo(q,q.to[0],q.to[1],q.cub?4.6:3,dt)){q.to=null;q.w=rnd(q.cub?5:13,2);q.pz=Math.random()<.65?'e':null}},
 turk(q,dt){let s_=nearScare(q,120);if(!s_)for(const e of PPL)if(!e.an&&Math.abs(e.x-q.x)+Math.abs(e.z-q.z)<44){s_=[e.x,e.z,1];break}if(s_&&!(q.run>0)){q.run=rnd(4,2.5);q.ra=Math.atan2(q.x-s_[0],q.z-s_[1])+rnd(.5,-.5)}if(q.run>0){q.run-=dt;q.pz=null;pGo(q,q.x+Math.sin(q.ra)*12,q.z+Math.cos(q.ra)*12,14,dt);return}if(q.w>0){q.w-=dt;return}q.pz=null;q.to??=[q.hx+rnd(16,-16),q.hz+rnd(14,-14)];if(pGo(q,q.to[0],q.to[1],2,dt)){q.to=null;q.w=rnd(9,2);q.pz=q.tm&&Math.random()<.6?'s':Math.random()<.5?'e':null}},
 soar(q,dt){const v=22;q.o_+=q.d_*v*dt/q.R_;const x=q.hx+Math.cos(q.o_)*q.R_,z=q.hz+Math.sin(q.o_)*q.R_;q.yaw=Math.atan2(-Math.sin(q.o_)*q.d_,Math.cos(q.o_)*q.d_);q.x=x;q.z=z;q.y=q.H_+5*Math.sin(q.t*.13+q.u*6)}};
// which shape to draw for each animal
const PKM={aU:(q,mv)=>mv?'aU'+((q.ph*.55|0)&3):q.pz==='s'?'aUs':q.pz==='e'?'aUe':'aU0',aV:(q,mv)=>mv?'aV'+((q.ph*.8|0)&3):q.pz==='e'?'aVe':'aV0',aE:(q,mv)=>q.run>0?'aE'+((q.ph*.27|0)&3):q.al>0?'aEs':'aEg',aT:(q,mv)=>q.pz==='s'?'aTs':q.pz==='e'?'aTe':'aT'+(mv?(q.ph|0)&1:0),aX:(q,mv)=>'aX'+(mv?(q.ph*.6|0)&3:0),aH:()=>'aH',aHe:()=>'aHe'};
/* where they can be. Called while the living world is laid out */
function wParkLife(hole,inB){const X=c=>c*WCW,put=(k,x,z,a,o={})=>{const p=wF(x,z);return lwSpot(k,p[0],p[1],wYaw(x,z,a),{z:'pk',gx:x,gz:z,...o})},sp=(k,x,z,o={})=>{if(x<30||z<30||x>WXM-30||z>WZM-30||wWet(x,z,45)||wRd(x,z,0)<24||hillY(x,z)>(o.hm??.4))return;const p=wF(x,z);if(inB(p[0],p[1],10))return;return lwSpot(k,p[0],p[1],lR(6.28),{z:'ru',gx:x,gz:z,...o})};
  trPts().forEach((T,j)=>{for(let i=5,k=0;i<T.length-4;i+=17,k++){const[x,z]=T[i];if(hole(x,z)||x<-800)continue;put('hike',x,z,0,{j,ti:i})}});
  for(const q of WI){const id=q.id,S=Math.sin(q.a),C=Math.cos(q.a),at=(k,u,v,a,o={})=>lwSpot(k,q.x+u*C+v*S,q.z+v*C-u*S,q.a+a,{z:'pk',gx:q.gx,gz:q.gz,...o});
   if(/^ovlk/.test(id))for(const[u,a]of[[-9,.2],[-3,-.1],[4,.1],[10,-.3]])at('look',u,-2.2,a,{y:q.y+3.2+.75});
   else if(/^vcent/.test(id)){at('rgr',14,22,0);at('talk',2,9,0);at('talk',36,12,1);at('sit',-4,-0+20.6,0,{b:1});at('sit',40,20.6,0,{b:1});at('look',-24,16,2.6);at('kid',-34,16,0,{t:'run'});at('kid',58,14,0,{t:'run'});at('dogw',-46,10,1);at('talk',-20,26,2);for(let k=0;k<6;k++)at('car',lR(44,-44),lR(48,34),lR(6),{car:1});at('sq',-58,-20,0);at('bird',60,30,0)}
   else if(/^pavil/.test(id)&&q.gz>wrz(26)){at('sit',-10,-6,0,{b:1});at('sit',0,-16,3.1,{b:1});at('sit',10,-6,0,{b:1});at('grill',24,-8,-1.57);at('kid',-34,6,0,{t:'run'});at('talk',10,8,1);at('sq',-26,-30,0)}
   else if(/^dock/.test(id)){at('fish',-1,-40,Math.PI,{y:1.95});at('look',-1,-24,Math.PI*.8,{y:1.95})}
   else if(/^kiosk/.test(id)&&q.gz>wrz(26)){at('look',1,5,Math.PI);at('talk',-9,8,2)}
   else if(/^pgate/.test(id))at('look',44,18,Math.PI)
   else if(/^ftwr/.test(id)&&q.gz>wrz(26))at('look',0,16,2)}
  // Mirror Lake: canoes, a beach on the north shore, people in the water
  for(let k=0;k<4;k++)put('cano',3500+(k-1.5)*90,8308,0,{cx:3500,cz:8308,rx:270-k*52,rz:66-k*13});for(let k=0;k<7;k++){const x=3425+k*29+lR(5,-5),s=1-((x-3500)/342)**2;put('beach',x,8308-108*Math.sqrt(s)+lR(3,-3),lR(.5,-.5)+Math.PI)}for(let k=0;k<5;k++)put('wade',3430+k*38,8308-78,0);for(const x of[3300,3700])put('wade',x,8308+62,0);
  // wild animals. Bears keep to the deep woods, elk to the open ground, turkeys along the edges
  let nb=0,ne=0;for(let r=1;r<WNR;r++)for(let c=0;c<WNC;c++){const b=WBK[r][c],x0=X(c),z0=wrz(r-1),G=()=>[x0+lR(WCW-40,40),z0+lR(WCD-30,30)],S_=r>25;if(!'Fo'.includes(b)&&!(S_&&'WQZ'.includes(b)))continue;
   const T=(k,o)=>{for(let i=0;i<4;i++)if(sp(k,...G(),o))return 1};if(b==='o'){T('elk');T('deer');T('deer');T('turk');T('fox');T('rab');if((c+r)%2)T('soar',{hm:60});for(let k=0;k<3;k++)T('bird')}else if(b==='F'){if(S_||(c+r)%2)T('turk');if((r*3+c)%(S_?3:7)===0){T('bear');nb++}if((r+c)%3===0)T('fox');if(S_)T('deer')}else{if((r+c)%3===0)T('turk');T('deer');T('sq')}}
  for(const[a,b,w,d,h]of HLS)if(h>100&&a>0&&a<WXM&&b<WZM+200)for(let k=0;k<2;k++)put('soar',a+lR(w*.5,-w*.5),Math.min(WZM,b-d*.35),0,{h:h*.7,eg:k});put('soar',3500,8300,0,{eg:1});put('soar',1000,6736,0,{eg:1})}
/* The camera rides up and down with the ground it is looking at, so you can zoom in on the side of a mountain.
   Where a ridge stands between the camera and that spot, the view goes to the ridge */
let pkH=0;const pkTop=()=>{const X=orb.tx+WO[0],Z=orb.tz+WO[1],E=LPX.eg,g=wG(X,Z,E&&Math.hypot(E[2]-X,E[3]-Z)<60?E:undefined);LPX.eg=[g[0],g[1],X,Z];let h=hillY(g[0],g[1]);if(!hillBox(g[0]-430,g[0]+430,g[1]-430,g[1]+430))return h;const t=Math.tan(clamp(orb.pit,.25,1.3)),t2=Math.tan(clamp(orb.pit+(ty||.15)*.98,.3,1.4)),s=Math.sin(orb.yaw),c=Math.cos(orb.yaw),L=Math.min(420,Math.max(29/tx,20/ty)*orb.z*1.05*Math.cos(orb.pit));let q=g;for(let d=14;d<L;d+=14){q=wG(X+s*d,Z+c*d,[q[0]+s*14,q[1]+c*14]);const y=hillY(q[0],q[1])+(d>30?3:0);h=Math.max(h,d>L*.55?y+4-L*t+Math.max(0,L-d)*t2:y-d*t)}return h},
 pkCam=dt=>{if(!OWN||camM==='in'){pkH=0;return}const X=orb.tx+WO[0],Z=orb.tz+WO[1],k=X+Z*7.13+orb.yaw*40+orb.pit*40+orb.z*5;if(LPX.ck==null||Math.abs(k-LPX.ck)>.7){LPX.ck=k;pkH=pkTop()}if(!KF&&Math.abs(orb.ty-5-pkH)>.05)orb.ty+=(5+pkH-orb.ty)*Math.min(1,dt*5)};
