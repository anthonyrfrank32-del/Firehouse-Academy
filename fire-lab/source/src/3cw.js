/* =====================================================================
   THE WALLS COME DOWN TOO. Every wall, inside and out, is a row of
   sections about seven feet wide. A section stands on what holds it: its
   studs or brick, the roof or floor that ties in its top, and the
   sections on each side. Burn or break enough of that and it goes, and
   what it was holding up goes with it. An explosion pushes them all at
   once.
   ===================================================================== */
const WSX=()=>HOUSE.ex||{w:cons===3?'brick':'siding',c:'#cfc9b8'};
const WSEC=[],WFL=[];let wsC=0,wsT=0;
// big pieces of floor and roof that come down whole and hang: hinged at one edge, resting on the other
const HNG=[];let hngN=0,wsP=-999;
const wsMas=()=>/brick|block|stone/.test(WSX().w),wsHard=()=>OVER||TY===1||RK==='con',WSN={front:'A side',left:'B side',rear:'C side',right:'D side'};
function wsReset(){WSEC.length=WFL.length=HNG.length=0;wsP=-999;wsC=0;wsT=0;const add=(n,v0,v1,ext,lv)=>{const a=P[n];if(!a||a.off||a.w<1)return;if(ext)a.cl=new Uint8Array(a.w*a.h);const m=Math.max(1,Math.round(a.w/(ext?7:6.5))),L=[];for(let k=0;k<m;k++)L.push({a,u0:a.w*k/m,u1:a.w*(k+1)/m,v0,v1,ext,lv,s:1,st:0,t:0,dm:0,rs:rnd(1.12,.92)});L.forEach((q,k)=>{q.L=L[k-1];q.R=L[k+1]});WSEC.push(...L);return L};
  for(const n of['front','rear','left','right']){const A=add(n,0,TWO?8:P[n].h,1,0);if(TWO){const B=add(n,8,P[n].h,1,1);A?.forEach((q,k)=>{q.up=B[k];B[k].dn=q})}}
  for(const n of['wx13','wx29','wz13a','wz13b'])add(n,0,8,0,0);for(const[n]of HOUSE.upw||[])add(n,0,8,0,1)}
// where a spot on a wall is on the plan
const wsXZ=(q,u,o=0)=>{const a=q.a,b=pt(a,u,q.v0);return[b[0]+a.N[0]*o,b[1],b[2]+a.N[2]*o]};
// how much of what ties in the top of a section is gone
function wsTop(q){const c=wsXZ(q,(q.u0+q.u1)/2),x=clamp(c[0],.5,41.5),z=clamp(c[2],.5,25.5);if(TWO&&!q.lv){let d=0,n=0;for(const e of[-3,0,3]){const s=segAt(clamp(x+(q.a.U[0]?e:0),.5,41.5),clamp(z+(q.a.U[2]?e:0),.5,25.5));n++;if(s?.down)d++}return d/n}
  if(OVER)return 0;const k=clamp(x/2|0,0,20);let d=0,n=0;for(let e=-1;e<=1;e++){const t=truss[k+e];if(t){n++;if(t.down)d++}}return n?d/n:0}
function wsStep(dt){if(HOUSE.open||wsHard())return;const mas=wsMas(),brg=mas&&(TY===3||TY===4),met=WSX().w==='metal';let lean=0;
  for(const q of WSEC){if(q.st)continue;const a=q.a;let M=0,h=0,o=0,n=0;const vt=Math.min(q.v1,q.v0+8);for(let v=q.v0|0;v<vt;v++)for(let u=Math.floor(q.u0);u<q.u1;u++){const k=v*a.w+u;M+=clamp(a.M[k]/a.M0,0,1);h+=a.T[k];o+=a.open[k]>.6?1:0;n++}if(!n)continue;const burn=1-M/n,hot=clamp((h/n-330)/350,0,1),top=wsTop(q),nb=((q.L?q.L.st>1:0)+(q.R?q.R.st>1:0))/2;
    q.s=(q.ext?brg?1-.3*burn-.52*top-.3*nb-.22*hot:met?1-.3*burn-.5*hot-.34*top-.22*nb:1-.92*burn-.34*top-.24*nb-.12*hot-.25*(o/n):1-.95*burn-.46*top-.2*nb-.35*(o/n))*q.rs-q.dm-(HOUSE.vacant?.05:0);
    if(q.dn&&q.dn.st>1){wsFall(q,{s:q.dn.sg});continue}
    if(q.s<.36){q.st=1;q.t=q.ext?rnd(16,7):rnd(4,1);q.sg=q.ext?(brg?Math.random()<.82:Math.random()<(top>.5?.42:.6))?1:-1:Math.random()<.5?1:-1;if(q.ext)lean++}}
  if(lean){const q=WSEC.find(q=>q.st===1&&q.ext&&!q.said);if(q){q.said=1;say(`The ${WSN[q.a.n]} wall is ${brg?'bowing out':'leaning'}. Keep everybody one and a half times its height away.`,'wl'+q.a.n,30,4);bang(.4,120);if(AUTO||!OWN)wsClear(q)}}}
// crews in the way of a wall that is about to go are backed out, the ones you run yourself get told
function wsClear(q){if(typeof teams==='undefined')return;for(const t of teams){if(['drv','cmd','may','off'].includes(t.kd)||t.o?.k==='rit'||t.o?.k==='move')continue;const m=t.men.find(m=>wsIn(q,m.x,m.z,1.3));if(!m)continue;const c=wsXZ(q,(q.u0+q.u1)/2,30);give(t,{k:'move',x:clamp(c[0],-30,72),z:Math.max(c[2],44)});t.auto=AUTO}}
// is a spot on the ground where this section would land
function wsIn(q,x,z,f=1){const a=q.a,b=wsXZ(q,0),lu=Math.hypot(...a.U)||1,dx=x-b[0],dz=z-b[2],u=(dx*a.U[0]+dz*a.U[2])/lu,o=dx*a.N[0]+dz*a.N[2],H=(Math.min(q.v1,q.v0+9)-0)*f;return u>q.u0-1.5&&u<q.u1+1.5&&(q.sg===-1?o<1&&o>-H*.8:o>-1&&o<H)}
const wsCol=q=>{const e=hex(WSX().c||'#b9b4a8');return[q.ext?e:hex(cons?'#c3bdae':'#dcd8ce'),hex(cons?'#c3bdae':'#dcd8ce')]};
function wsFall(q,o={}){if(q.st>1)return;const a=q.a,mas=wsMas()&&q.ext;q.st=2;q.sg=o.s||q.sg||1;wsC++;const TS=[],stub=u=>q.lv?0:(mas?.9:.4)+noise(u*3.1+a.w,q.v0+7)*(mas?2.4:1.3),cw=2,ch=2;
  for(let v=q.v0;v<q.v1-.4;v+=ch)for(let u=q.u0;u<q.u1-.3;u+=cw){let on=0,n=0,c=0;eachPx(a,u+.2,Math.min(q.u1,u+cw)-.2,v+.2,v+ch-.2,(j,x,y)=>{n++;if(!a.mask[j*2]&&!a.vd[j]&&!a.cov[j])on++});if(!n||on/n<.35||v+ch<stub(u))continue;const k=clamp(v|0,0,a.h-1)*a.w+clamp(u|0,0,a.w-1);c=Math.max(a.C[k],a.D[k]);TS.push({u:u+cw/2,v:v-q.v0+ch/2,w:Math.min(cw,q.u1-u)/2,h:ch/2,c,t:a.T[k]})}
  const kill=e=>P[e.p]===a&&(e.u0+e.u1)/2>q.u0-.3&&(e.u0+e.u1)/2<q.u1+.3&&((e.v0??0)+(e.v1??6))/2>q.v0&&((e.v0??0)+(e.v1??6))/2<q.v1;for(const w of wins)if(kill(w)&&!w.open){w.open=true;bang(.3,2600)}for(const d of doors)if(kill(d)){d.gone=true;d.open=true}if(a.n==='front'&&HOUSE.gdoor&&!q.lv&&HOUSE.gdoor.u1>q.u0+1&&HOUSE.gdoor.u0<q.u1-1&&!GD.fell){GD.fell=true;P.gdoor.mask.fill(255);P.gdoor.dm=true}
  eachPx(a,q.u0-.12,q.u1+.12,q.v0,q.v1,(j,x,y)=>{const e=Math.min((x+.5)/PP-q.u0,q.u1-(x+.5)/PP);if((y+.5)/PP-q.v0<stub((x/3|0)/PP*3)||e<noise(y*.9,x*.2+q.u0)*.5&&(e<0||q.lv||(q.L&&e===(x+.5)/PP-q.u0?q.L.st<2:q.R&&q.R.st<2)))return;a.mask[j*2]=255;a.fr[j]=255});a.dm=true;touch(a);
  if(a.cl)for(let v=Math.floor(q.v0);v<Math.min(a.h,Math.ceil(q.v1));v++)for(let u=Math.floor(q.u0+.3);u<Math.min(a.w,Math.ceil(q.u1-.3));u++)if(v>1||q.lv)a.cl[v*a.w+u]=1;
  WFL.push({q,TS,th:.03,w:o.v??(o.b?2.6:.22),md:o.b?0:mas&&Math.random()<.4?1:0,t:0,C:wsCol(q),b:o.b||0});bang(1.1,110);bang(.8,320);shake=Math.max(shake,.3);
  for(const e of[q.L,q.R])if(e&&e.st<2)e.dm+=q.ext?rnd(.16,.05):.05;
  // the top can fold in while the bottom kicks out
  const io=q.ext&&!o.b&&q.sg>0&&Math.random()<.35;if(q.up)q.up.st<2&&later(.12+rnd(.2),()=>wsFall(q.up,{s:io?-1:q.sg,b:o.b}));
  // what it was holding up
  const p=wsXZ(q,(q.u0+q.u1)/2,-2),x=clamp(p[0],.5,41.5),z=clamp(p[2],.5,25.5);if(TWO&&!q.lv){for(const e of[-2.5,0,2.5]){const s=segAt(clamp(x+(a.U[0]?e:0),.5,41.5),z);if(s&&!s.down){s.s-=q.ext?.5:.3;if(q.ext&&Math.random()<.75)later(.25+rnd(.4),()=>floorDown(s))}}}
  if(q.ext&&!OVER&&(q.lv||!TWO))for(let k=0;k<21;k++){const X=k*2+1;if(a.U[0]?X>Math.min(p[0]-3.6,41)&&X<p[0]+3.6:Math.abs(X-p[0])<3)if(truss[k]&&!truss[k].down){truss[k].pl=Math.max(0,truss[k].pl-.55);if(Math.random()<.8)later(.2+rnd(.5),()=>collapse(k))}}
  const dn=WSEC.filter(e=>e.ext&&e.st>1).length,all=WSEC.filter(e=>e.ext).length;if(q.ext)say(dn>all*.55?`The whole ${HM?'house':'building'} is coming down.`:o.b?`The explosion took out the ${WSN[a.n]} wall.`:`The ${WSN[a.n]} wall came down ${q.sg>0?'into the yard':'into the building'}.`,'wf'+a.n+(dn>all*.55),9,5);else say('An inside wall came down.','wfi',14,3);if(q.ext)logC?.('Wall collapse, '+WSN[a.n]+'.')}
function wsMove(dt){if(HNG.length)hngMove(dt);for(let i=0;i<WSEC.length;i++){const q=WSEC[i];if(q.st===1){q.t-=dt;if(q.ext&&Math.random()<dt*1.4)ping();if(q.ext&&Math.random()<dt*9){const p=wsXZ(q,rnd(q.u1,q.u0),.2),y=rnd(q.v1-.5,q.v0+.5);puff(0,p[0],y,p[2],q.a.N[0]*rnd(2,.6),rnd(2.4,.8),q.a.N[2]*rnd(2,.6),rnd(.7,.3),rnd(1.5,.7),rnd(3.5,1.8),.34,.6,0,0,.15);if(Math.random()<.3)bitOf(p[0],y,p[2],[q.a.N[0]*rnd(2),0,q.a.N[2]*rnd(2)],wsMas()?'#a29a8d':'#cfcabf',rnd(.35,.1),.12,rnd(.3,.1),'stone')}if(q.t<0)wsFall(q)}}
  for(let i=WFL.length-1;i>=0;i--){const f=WFL[i],q=f.q,H=Math.min(q.v1-q.v0,TWO?10:12);f.t+=dt;if(f.md){ // straight down, like a curtain
      for(let k=f.TS.length-1;k>=0;k--){const s=f.TS[k];if(f.t>.05+s.v*.07){wsBreak(f,s,.2);f.TS.splice(k,1)}}if(!f.TS.length){wsLand(f);WFL.splice(i,1)}continue}
    f.w+=1.5*26/H*Math.sin(f.th)*dt+(q.lv?.8*dt:0);f.th+=f.w*dt;if(q.lv)f.y=Math.max(-7.6,(f.y||0)-Math.min(16,f.t*26)*dt*(f.th>.5?1:.25));if(f.th>(q.lv?1.1:1.46)||f.t>3.5){for(const s of f.TS)wsBreak(f,s,1);wsLand(f);WFL.splice(i,1)}}}
// where a piece of a falling section is, and which way is up and out for it
function wsAt(f,s){const q=f.q,a=q.a,c=Math.cos(f.th),n=Math.sin(f.th)*q.sg,lu=Math.hypot(...a.U)||1,b=pt(a,s.u,q.v0);return{p:[b[0]+a.N[0]*s.v*n,b[1]+(f.y||0)+s.v*c+.12,b[2]+a.N[2]*s.v*n],U:a.U.map(k=>k/lu),V:[a.N[0]*n,c,a.N[2]*n],N:[a.N[0]*c,-n,a.N[2]*c]}}
const wsTone=k=>'#'+hex(WSX().c||'#8a4a3a').map(v=>Math.round(clamp(v*k,0,1)*255).toString(16).padStart(2,'0')).join('');
function wsBreak(f,s,k){const q=f.q,A=wsAt(f,s);if(!q.ext){A.p[0]=clamp(A.p[0],.5,41.5);A.p[2]=clamp(A.p[2],.5,25.5)}const mas=wsMas()&&q.ext,sp=f.w*s.v*.45*k,v=()=>[A.N[0]*q.sg*sp+rnd(2,-2),Math.max(-6,A.N[1]*sp)+rnd(1.5,-1),A.N[2]*q.sg*sp+rnd(2,-2)],dk=s.c>.45,big=small_?1:2;
  if(mas){for(let m=0;m<3*big;m++)bitOf(A.p[0]+rnd(1,-1),Math.max(.2,A.p[1]+rnd(.6,-.6)),A.p[2]+rnd(1,-1),v(),WSX().w==='brick'?m%4===3?'#a29a8d':wsTone(rnd(.86,.58)):['#a29a8d','#8f8c86','#b3aea2'][m%3],m%3?rnd(1.1,.6):rnd(2.4,1.3),m%3?.3:.45,m%3?rnd(.7,.35):rnd(1.7,.9),'stone')}
  else if(!q.ext&&Math.random()<.45){}else{const c=f.C[0].map(k=>k*(dk?.22:.92));bitOf(...A.p,v(),dk?'#221d1a':'#'+c.map(k=>Math.round(clamp(k,0,1)*255).toString(16).padStart(2,'0')).join(''),s.w*2,.12,s.h*2,WSX().w==='metal'?'metal':'wx');if(q.ext||Math.random()<.4)bitOf(A.p[0],A.p[1]+.2,A.p[2],v(),dk?'#2a231f':'#a8845a',.14,.3,rnd(6,3),'wx');if(big>1&&Math.random()<.5)bitOf(A.p[0]+rnd(.8,-.8),A.p[1]+.1,A.p[2]+rnd(.8,-.8),v(),dk?'#4a443d':'#cfcabf',rnd(1.8,.8),.06,rnd(1.6,.7),'stone')}
  if(s.t>200&&Math.random()<.6)for(let m=0;m<4;m++)spark(...A.p,rnd(5,-5),rnd(10,3),rnd(5,-5),[1,.7,.25],rnd(1.6,.6))}
function wsLand(f){const q=f.q,a=q.a;q.st=3;faSoon(.05);bang(1.5,70);bang(1,180);shake=Math.max(shake,.7);const H=Math.min(q.v1,q.v0+9);
  for(let k=0;k<(small_?10:22);k++){const u=rnd(q.u1,q.u0),o=rnd(H*1.15,0)*q.sg*(f.md?.4:1),p=wsXZ(q,u,o),fa=k&1;puff(0,p[0],rnd(2.5,.3),p[2],a.N[0]*q.sg*rnd(fa?15:7,1)+rnd(5,-5),rnd(fa?2:4.5,.3),a.N[2]*q.sg*rnd(fa?15:7,1)+rnd(5,-5),rnd(3,1.3),rnd(6,3),rnd(fa?10:7,4),.5,.12,0,0,.08)}
  if(q.ext&&typeof teams!=='undefined'&&teams.length&&simT-wsP>80){wsP=simT;later(1.2,()=>{for(let k=0;k<3;k++)setTimeout(()=>bang(.5,900),k*420)});later(7,()=>{if(teams.length)parCheck()})}
  // what falls in keeps burning, and buries what was there
  if(q.sg<0||!q.ext)for(let k=0;k<26;k++){const p=wsXZ(q,rnd(q.u1,q.u0),rnd(H*.7)*q.sg),i=cellAt(clamp(p[0],.3,41.7),.5,clamp(p[2],.3,25.7));if(i<0)continue;if(!(wsMas()&&q.ext)){cM[i]+=3;c0[i]=Math.max(c0[i],cM[i]);cK[i]=Math.max(cK[i],.1);cS[i]=Math.max(cS[i],.5)}S[i]+=.25}
  for(const v of vics)if((v.st==='in'||v.st==='out')&&wsIn(q,v.x,v.z)&&!v.hitW){v.hitW=true;v.still=0;hurt(v,'roof')}
  if(typeof teams!=='undefined')for(const t of teams.slice())for(const m of t.men.slice())if(!['may','off'].includes(t.kd)&&m.y<9&&wsIn(q,m.x,m.z)){m.hp=Math.min(m.hp??1,.6);mayday(m,'trap')}
  for(const v of VH)if(!v.in_&&q.ext&&q.sg>0&&wsIn(q,v.x,v.z,1.1)){v.roof=1;for(const k in v.gl)v.gl[k].st=2}}
function wsDraw(b){if(HNG.length)hngDraw(b,false);for(const f of WFL){if(f.md&&f.t<0)continue;const q=f.q,mas=wsMas()&&q.ext,ins=q.ext?0:1,t=mas?.3:.2;for(const s of f.TS){const A=wsAt(f,s);if(!q.ext&&(A.p[0]<.2||A.p[0]>41.8||A.p[2]<.2||A.p[2]>25.8))continue;const D=k=>A.p.map((v,j)=>v+A.N[j]*k),ch=Math.min(1,s.c),w=sc(A.U,s.w),h=A.V.map(k=>k*s.h);MT=q.ext?(WSX().w==='brick'?MATS.brick:mas?MATS.stone:WSX().w==='metal'?MATS.metal:MATS.lap):0;obb(b,D(t*.5),w,h,sc(A.N,t*.5),f.C[0],ch,s.t*.5,ins);MT=0;obb(b,D(-t*.5),w,h,sc(A.N,t*.4),f.C[1],ch,s.t*.5,1)}MT=0}}
// an explosion: what is close goes at once, what is a little further is left hanging and may go later
function wsBlast(x,y,z,Rb,o={}){if(HOUSE.open)return;const hard=wsHard(),mas=wsMas();for(const q of WSEC){if(q.st>1)continue;const c=wsXZ(q,(q.u0+q.u1)/2),d=Math.hypot(c[0]-x,(c[1]+4-y)*.8,c[2]-z),R=Rb*(q.ext?hard?.5:mas?.95:1.25:1.35)*(o.steam?.55:1),dir=(c[0]-x)*q.a.N[0]+(c[2]-z)*q.a.N[2]>=0?1:-1;if(d<R)later(d/55+rnd(.12),()=>wsFall(q,{s:q.ext?1:dir,b:1,v:1.2+2.6*(1-d/R)}));else if(d<R*1.5){q.dm+=rnd(.4,.2)*(1.5-d/R)*2;if(q.dm>.45&&Math.random()<.6){q.st=1;q.t=rnd(14,2);q.sg=q.ext?1:dir}}}
  if(Rb>8.5&&!OVER)for(let k=0;k<21;k++){const d=Math.abs(k*2+1-x);if(d<Rb*.62&&truss[k]&&!truss[k].down)later(.35+d*.04+rnd(.25),()=>collapse(k));else if(d<Rb*1.1&&truss[k])truss[k].pl=Math.max(0,truss[k].pl-.4)}
  if(TWO&&Rb>7)for(const s of FSEG)if(!s.down){const d=Math.hypot(s.k*2+1-x,s.h*13+6.5-z);if(d<Rb*.75)later(.3+rnd(.4),()=>floorDown(s));else if(d<Rb*1.2)s.s-=.3}}

/* ---------- floors and roof that come down in one piece ---------- */
// a floor bay goes down on the side that lost its support: lean-to when a wall is gone, a V when the middle burned out, flat when nothing is left to hold it
function hngFloor(k,h,ch){const X=k*2+1,wall=WSEC.find(q=>q.ext&&!q.lv&&q.a.n===(h?'front':'rear')&&(h?X:42-X)>=q.u0-.1&&(h?X:42-X)<=q.u1+.1),out=wall&&wall.st>1,mid=FSEG[k*2+(h?0:1)]?.down,md=out&&mid?'pan':out?'lean':'v';HNG.push({f:1,k,h,md,t:0,p:0,w:.2,ch,r:Math.random(),j:[0,1,2,3,4,5].map(()=>Math.random())})}
// a stretch of roof: the rafters break at the ridge and hang from the wall, or the whole slope drops flat
function hngRoof(k,ch){if(FLAT||OVER||Math.random()<.35)return;for(const h of[0,1]){if(Math.random()<.3)continue;const X=k*2+1,wall=WSEC.find(q=>q.ext&&q.lv===(TWO?1:0)&&q.a.n===(h?'front':'rear')&&(h?X:42-X)>=q.u0-.1&&(h?X:42-X)<=q.u1+.1);HNG.push({f:0,k,h,md:wall&&wall.st>1?'pan':'v',t:0,p:0,w:.2,ch,r:Math.random(),j:[0,1,2,3,4,5].map(()=>Math.random())})}}
function hngMove(dt){let on=0;for(const q of HNG)if(q.p<1){on=1;q.t+=dt;q.w+=5.5*dt;q.p=Math.min(1,q.p+q.w*dt);if(q.p>=1){bang(.7,110);debDirty=true;shake=Math.max(shake,.25);for(let k=0;k<3;k++)puff(0,q.k*2+rnd(2),1,q.h?rnd(24,14):rnd(12,2),rnd(5,-5),rnd(3),rnd(5,-5),rnd(1.6,.8),rnd(4,2),rnd(5,2),.45,.2,0,0,.1)}}return on}
function hngDraw(b,rest){for(const q of HNG){if((q.p>=1)!==!!rest)continue;const L=q.f?13:14.2,Y0=q.f?8:FH-.3,Yb=q.f?.35:(TWO&&!FSEG[q.k*2+q.h]?.down?8.4:.6),x=q.k*2+1,s=q.h?1:-1,e=q.p*q.p,dk=q.ch>.35;
    // the hinge: in the middle for a lean-to, at the outside wall for a V
    const hz=q.md==='lean'?13:q.h?25.7:.3,dir=q.md==='lean'?s:-s,a1=Math.asin(clamp((Y0-Yb)/L,0,.98)),fl=q.md==='pan',a=fl?0:a1*e,y0=fl?lerp(Y0,Yb+q.r*.7,e):Y0,n=5,l=L/n;for(let i=0;i<n;i++){if(q.j[i]<(i===n-1?.55:.13))continue;const d=(i+.5)*l,z=hz+dir*d*Math.cos(a),y=y0-d*Math.sin(a),D=[0,-Math.sin(a),dir*Math.cos(a)],N=[0,Math.cos(a),dir*Math.sin(a)],w=.98-(i===n-1?q.r*.35:0),tw=(q.j[i]-.5)*.08*e;MT=q.f?MATS.wx:MATS.shg;const c=q.f?(dk?[.13,.1,.085]:[.46,.30,.17]):[.21,.19,.18];obb(b,[x+(i===n-1?(q.r-.5)*.5:0),y,z],[w,tw,0],N.map(k=>k*.07),D.map(k=>k*l*.5),c,Math.min(1,q.ch*(.7+q.j[i]*.6)),0,1)}
    MT=MATS.wx;for(const o of[-.62,.62]){const d=L*(.5-(o>0?q.r:1-q.r)*.09),z=hz+dir*d*Math.cos(a),y=y0-d*Math.sin(a)-.42;obb(b,[x+o,y,z],[.07,0,0],[0,Math.cos(a)*.36,dir*Math.sin(a)*.36],[0,-Math.sin(a)*d,dir*Math.cos(a)*d],dk?[.09,.075,.065]:[.56,.41,.25],Math.min(1,q.ch*1.2),0,1)}MT=0}}
