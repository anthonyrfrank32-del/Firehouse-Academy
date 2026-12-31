/* =====================================================================
   GARAGES AND SHEDS THAT CATCH FROM NEXT DOOR. The fire works through the
   wall, then it has a room to burn in: it needs air, it fills up with
   hot smoke, it takes off when a door opens, and it eats out through the
   roof and siding a foot at a time until the roof comes down. The doors
   can be forced, the overhead door and the roof can be cut, and a crew
   can take a line in and put it out from the inside.
   ===================================================================== */
const OBK=/^(dgarg|shed|dwork|pole|bathh|outh)$/,OBN=4,OBW=64,OBH=96,OBG=62,OBR=46;let OBL=[],obDt=null,obTx=null;
const obOk=q=>!!q&&OBK.test(WL_[q.id]?.[0]||'');
/* s: which way it faces. A face is front 0, back 1, left 2, right 3. Inside, x runs left to right and z runs from the front wall back, both in feet */
function obMake(e,q){const I=inOf(q),K=I.K,b=K.b[0],R=K.r[0],o={e,q,I,W:b[1]-b[0],D:b[3]-b[2],x0:b[0]-KTY[I.look].w/2,pl:b[5],ri:R?.[5]||3,dir:R?.[6]||'z',C:Math.cos(q.a),S:Math.sin(q.a),X:q.x-WO[0],Y:q.y||0,Z:q.z-WO[1],nm:KTY[I.look].n.toLowerCase(),F:0,fx:0,Q:0,T:20,G:0,fu:1,pen:0,cl:0,ro:0,wl:0,w:0,on:0,op:[],sl:-1,hf:0,seat:[0,0],v:0,said:{}};
  const F={f:0,b:1,l:2,r:3},add=(k,g,n)=>{const f=F[g[0]],L=f<2?o.W:o.D,off=f===0?g[1]+g[3]-b[0]:f===1?b[1]-(g[1]-g[3]):f===2?g[3]+(g[2]+b[3]):g[3];const u0=f===0?g[1]-b[0]+g[3]:f===1?g[3]:g[3];o.op.push({k,f,u0:clamp(u0,0,L),u1:clamp(u0+g[5],0,L),y0:g[4],y1:g[4]+g[6],st:0,n,h:0})};
  for(const g of K.g)add('gd',g,'garage door');for(const g of K.d)add(g[5]>5?'dd':'d',g,g[5]>5?'double doors':'side door');for(const g of K.w)if(g[4]+g[6]<o.pl+1)add('w',g,'window');o.op=o.op.slice(0,6);if(!o.op.some(p=>p.k!=='w'))o.op.unshift({k:'d',f:0,u0:o.W/2-1.6,u1:o.W/2+1.6,y0:-.75,y1:6.4,st:0,n:'door',h:0,nw:1});o.a=o.W*o.D;OBL.push(o);return o}
// a spot in it, on the map and on the plan
const obM=(o,x,y,z)=>{const X=x+o.x0,Z=-z;return[o.X+X*o.C+Z*o.S,o.Y+y,o.Z+Z*o.C-X*o.S]},obP=(o,x,y,z)=>{const p=obM(o,x,y,z);return KWP?wun(p[0],p[1],p[2]):p},obL=(o,p)=>{let X=p[0],Z=p[2];if(KWP){wrp(p[0],p[1],p[2]);X=wX;Z=wZ}const a=X-o.X,b=Z-o.Z;return[a*o.C-b*o.S-o.x0,p[1]-o.Y,-(a*o.S+b*o.C)]};
// a spot on a wall: u along it seen from outside, d feet out from it
const obU=(o,f,u,d=0)=>f===0?[u,-d]:f===1?[o.W-u,o.D+d]:f===2?[-d,o.D-u]:[o.W+d,u],obAt=(o,f,u,y,d=0)=>{const q=obU(o,f,u,d);return obP(o,q[0],y,q[1])},obYaw=(o,f)=>o.q.a+[0,Math.PI,-Math.PI/2,Math.PI/2][f],obMid=p=>(p.u0+p.u1)/2;
const obA=p=>{const w=p.u1-p.u0,h=p.y1-p.y0;return!p.st?0:p.st==='cut'?w*h*.36:p.st==='up'?w*h*.9:w*h},obOpen=p=>!!p.st,obDoor=p=>p.k!=='w';
/* ---------- the skin: one square for about every foot of wall and roof. Red is char, green is gone, blue is heat ---------- */
const obIx=(o,x,y)=>((o.sl*OBH+y)*OBW+x)*4;
function obSkin(o){if(o.c)return;let s=0;while(OBL.some(b=>b.sl===s))s++;if(s>=OBN){// the ones that burned out long ago give their place up
    const old=OBL.filter(b=>b.sl>=0&&b.F<.02&&b.fx<.02&&b.T<60).sort((a,b)=>b.t-a.t)[0];if(!old)return;s=old.sl;old.sl=-1;old.c=null}
  if(!obDt){obDt=new Uint8Array(OBW*OBH*OBN*4);obTx=tex(gl.TEXTURE_2D,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,OBW,OBH*OBN,0,gl.RGBA,gl.UNSIGNED_BYTE,obDt)}o.sl=s;o.c=F32(OBW*OBH);o.o=F32(OBW*OBH);o.n=F32(OBW*OBH);for(let y=0;y<OBH;y++)for(let x=0;x<OBW;x++)o.n[y*OBW+x]=.55+.9*(.5*Rn()+.25*(Math.sin(x*.7+s*3)*.5+.5)+.25*(Math.sin(y*.9+x*.31)*.5+.5));o.dirty=1}
function obPut(o){if(!o.dirty||o.sl<0)return;o.dirty=0;const u=new Uint8Array(OBW*OBH*4),h=clamp((o.T-60)/1200,0,1)*255;for(let i=0;i<OBW*OBH;i++){const k=i*4;u[k]=clamp(o.c[i],0,1)*255;u[k+1]=clamp(o.o[i],0,1)*255;u[k+2]=h*clamp((o.c[i]-.62)*1.9+(o.o[i]>.02?.45:0),0,1);u[k+3]=255}bind(10,gl.TEXTURE_2D,obTx);gl.texSubImage2D(gl.TEXTURE_2D,0,0,o.sl*OBH,OBW,OBH,gl.RGBA,gl.UNSIGNED_BYTE,u)}
const obWallC=(o,f,u,y)=>(f*12+clamp(y+.75|0,0,11))*OBW+clamp(u/(f<2?o.W:o.D)*OBG|0,0,OBG-1),obRoofC=(o,x,z)=>(48+clamp(z/o.D*OBR|0,0,OBR-1))*OBW+clamp(x/o.W*OBG|0,0,OBG-1);
const obRY=(o,x,z)=>o.pl+o.ri*(1-Math.abs(o.dir==='z'?x/o.W-.5:z/o.D-.5)*2);
/* ---------- how it burns ---------- */
const obSay=(o,k,t,p=4)=>{if(!o.said[k]){o.said[k]=1;say(t,'',0,p)}};
function obLight(o,x,z,f=.05){if(o.fu<=.02||o.cl)return;if(o.F<.02)obSay(o,'in',`Fire is inside the ${o.nm} now.`,6);o.F=Math.max(o.F,f);o.T=Math.max(o.T,90);o.seat=[clamp(x,2,o.W-2),clamp(z,2,o.D-2)];o.on=1;obSkin(o)}
// air coming in when something opens. A room full of hot, unburned smoke takes off
function obVent(o,p,st){const was=o.T,g=o.G;p.st=st;o.v++;o.mesh=null;if(g>.35&&was>330&&o.fu>.05){o.F=Math.min(1,o.F+.35+g*.4);o.G*=.3;const f=p.f??0,m=p.u0!=null?obMid(p):0;for(let k=0;k<16;k++){const q=p.u0!=null?obAt(o,f,lerp(p.u0,p.u1,Math.random()),lerp(p.y0,p.y1,Math.random()),.5):obP(o,o.seat[0]+rnd(3,-3),o.pl+o.ri,o.seat[1]+rnd(3,-3)),v=p.u0!=null?[Math.sin(obYaw(o,f)),Math.cos(obYaw(o,f))]:[0,0];puff(1,...q,v[0]*rnd(17,7),rnd(8,2),v[1]*rnd(17,7),rnd(3.4,1.6),rnd(2,.5),rnd(1.3,.6),1,0,0,rnd(1,.7))}bang(.8,150);say(`The ${o.nm} took off when it got air. Get water on it.`,'warn',0,6)}}
function obStep(o,q,d){const e=o.e,am=o.a*.0929;o.t=(o.t||0)+d;
  // from outside: the wall that faces the heat
  if(o.hf===0&&!o.hs){o.hs=1;const l=obL(o,[21,2,13]),c=[-l[2],l[2]-o.D,-l[0],l[0]-o.W];o.hf=c.indexOf(Math.max(...c))}
  const ig=e.B.ig;if(e.W>0)o.fx=Math.max(0,o.fx-d*(e.W>.1?.4:.03));else if(e.T>ig&&o.fu>.03&&!o.cl)o.fx=Math.min(1,(o.fx||.04)+d*.0095);if(e.T<ig*.7&&o.fx>0)o.fx=Math.max(0,o.fx-d*.05);
  if(o.fx>.04)o.on=1;if(!o.on)return;obSkin(o);
  if(o.fx>.15&&o.F<.02){let w=0;for(const p of o.op)if(p.f===o.hf&&p.st)w=1;if((o.pen+=d*o.fx*(w?.035:.0125)*(o.wl>0?2.5:1))>1){const u=(o.hf<2?o.W:o.D)*(.35+.3*Rn()),l=obU(o,o.hf,u,-2.4);obLight(o,l[0],l[1])}}
  /* inside. The air that gets in sets how big it can be: 1.5 megawatts for each square meter of opening times the root of its height */
  let Av=.05+am*.0021;for(const p of o.op)if(p.st)Av+=obA(p)*.0929*Math.sqrt((p.y1-p.y0)*.3048);Av+=o.ro*am*1.5+(o.hole||0)*.0929*1.1+o.wl*am*.8;const Qa=1.5*Av,Qm=am*.4,Qf=o.F*Qm;let Q=Math.min(Qf,Qa);
  if(o.F>0){const wet=o.w>0;if(wet){const k=Math.min(o.w,3.2*d)*2.1;o.w=Math.max(0,o.w-3.2*d);o.F=Math.max(0,o.F-k/(7+am*.62));o.T-=(o.T-55)*Math.min(.8,k*.17);o.G*=.9;o.so=Math.min(1,(o.so||0)+k*.004)}
    else if(Qf<Qa*.92){o.so=Math.max(0,(o.so||0)-d*.0006);o.F=Math.min(1,o.F+o.F*(1-o.F)*d*(.012+.00005*Math.max(0,o.T-100))*(1-o.so*.85)+.0004*d)}else{o.F=Math.max(Math.min(o.F,.045),o.F-(Qf-Qa)/Qm*d*.05);o.G=Math.min(1,o.G+d*.006*(o.T>220?1:.3))}
    if(o.F<.006){o.F=0;Q=0}o.fu=Math.max(0,o.fu-Q*d/(am*230));if(o.fu<=0)o.F=Math.max(0,o.F-d*.012)}
  if(Qa>2)o.G=Math.max(0,o.G-d*.05);const Tt=20+Math.min(1010,6.85*Math.cbrt((Q*1000)**2/(Av*.03*(am*3.4)+1e-3)));o.T+=(Tt-o.T)*Math.min(1,d/(Tt>o.T?22:46));o.Q=Q;
  o.sm=Math.min(.92,(o.sm||0)+d*Math.max(0,o.T-240)*1.1e-5);if(o.T>520&&o.F>.55)obSay(o,'fl',`The ${o.nm} is fully involved.`,6);
  // glass goes, then doors
  for(const p of o.op){{const h=(o.T>260?(o.T-260)*.001:0)+(p.f===o.hf&&o.fx>.35&&!(e.W>0)?o.fx*(p.k==='w'?.045:p.k==='gd'?.3:.34):0);p.h=h?p.h+d*h:Math.max(0,p.h-d*.02)}if(p.st)continue;if(p.k==='w'&&p.h>rnd(9,3)*.6){obVent(o,p,'open');bang(.5,2600)}else if(p.k==='gd'&&p.h>74){obVent(o,p,'gone');bang(.9,200);say(`The garage door fell out of the ${o.nm}.`,'',0,3)}else if((p.k==='d'||p.k==='dd')&&p.h>(p.k==='dd'?52:88))obVent(o,p,'gone')}
  // the skin burns through: high on the walls and over the seat first. Outside flame starts from the other side
  const c=o.c;if(c){const wd=o.q.id.startsWith('pole')?2.3:1,kr=d/(430*165*wd),kw=d/(430*330*wd);let on=0,wn=0,wt=0;const gone=(i,k)=>o.o[i+k]>.5;
    if(o.T>200||o.fx>.1){for(let j=0;j<OBR;j++)for(let i=0;i<OBG;i++){const x=(i+.5)/OBG*o.W,z=(j+.5)/OBR*o.D,k=(48+j)*OBW+i,ds=Math.hypot(x-o.seat[0],z-o.seat[1])/Math.hypot(o.W,o.D),hx=o.hf<2?o.hf?o.D-z:z:o.hf===2?x:o.W-x,h=Math.max(0,o.T-330)*(1.15-ds*.7)+(o.fx>.25&&hx<5?o.fx*250*(1-hx/5):0),nb=(i&&gone(k,-1)?1:0)+(i<OBG-1&&gone(k,1)?1:0)+(j&&gone(k,-OBW)?1:0)+(j<OBR-1&&gone(k,OBW)?1:0);if(o.so>.5&&h<200)continue;c[k]+=h*kr*o.n[k]*(1+nb*.8);if(c[k]>1&&o.o[k]<1)o.o[k]=Math.min(1,o.o[k]+d*.09*(1+nb))}
      for(let f=0;f<4;f++){const L=f<2?o.W:o.D,hot=f===o.hf?o.fx*470:0;for(let y=0;y<12;y++)for(let i=0;i<OBG;i++){const k=(f*12+y)*OBW+i,Y=y-.25,h=Math.max(0,o.T-380)*clamp(.35+Y/o.pl*.9,.3,1.2)+hot*(1.1-Math.abs(i/OBG-.5)*.8);c[k]+=h*kw*o.n[k]*(o.o[k-OBW]>.5&&y<11?1:1);if(c[k]>1.15&&Y>.6&&o.o[k]<1&&(y>8||o.o[k+OBW]>.4||o.n[k]>1.12))o.o[k]=Math.min(1,o.o[k]+d*.06)}}o.dirty=1}
    if((o.cn=(o.cn||0)-d)<0){o.cn=1.1;for(let j=0;j<OBR;j++)for(let i=0;i<OBG;i++)if(o.o[(48+j)*OBW+i]>.5)on++;for(let f=0;f<4;f++)for(let y=1;y<o.pl;y++)for(let i=0;i<OBG;i++){wt++;if(o.o[(f*12+y)*OBW+i]>.5)wn++}o.ro=on/(OBR*OBG);o.wl=wn/(wt||1);let s=0;for(let i=0;i<OBG*OBR;i+=7)s+=Math.min(1,c[(48+(i/OBG|0))*OBW+i%OBG]);e.C=Math.max(e.C,Math.min(1,s/(OBG*OBR/7)*.9))}}
  if(o.ro>.05)obSay(o,'rf',`Fire is through the roof of the ${o.nm}.`,5);if(o.ro>.26&&!o.cl)obSay(o,'wk',`The roof of the ${o.nm} is getting weak. Everybody out of it.`,8);
  if(o.ro>.46&&!o.cl)obFall(o);if(o.cl&&o.cl<1)o.cl=Math.min(1,o.cl+d*1.2);
  // what the rest of the scene goes by: how much flame shows, and whether there is still work here
  const vis=Math.min(1,o.Q/(Qm*.7)*clamp(Av*.35+.12,0,1));e.F=Math.max(o.fx*.8,vis,o.F>.015?.1:0);e.T=Math.max(e.T,o.F>.02?ig*.62:0);e.L=o.fu;if(o.F<=0&&o.fx<=.03&&o.T<75&&e.T<120){e.F=0;if(!o.out&&o.said.in){o.out=1;say(`Fire in the ${o.nm} is out.`,'',0,4);logC?.(`${o.nm[0].toUpperCase()+o.nm.slice(1)} fire is out.`)}}else if(o.F>.05)o.out=0}
// the rafters let go: the roof lands on what is inside
function obFall(o){o.cl=.01;for(let j=0;j<OBR;j++)for(let i=0;i<OBG;i++){const k=(48+j)*OBW+i;o.o[k]=1;o.c[k]=1}for(let f=0;f<4;f++)for(let y=5;y<12;y++)for(let i=0;i<OBG;i++){const k=(f*12+y)*OBW+i;if(o.c[k]>.62||Rn()<(y-5)*.07)o.o[k]=1}for(const p of o.op)if(!p.st&&(p.k==='w'||p.k==='gd'))p.st='gone';o.dirty=1;o.v++;o.mesh=null;o.ro=1;bang(1,90);shake=Math.max(shake,.3);const h=o.F>.1;for(let k=0;k<46;k++){const p=obP(o,Math.random()*o.W,rnd(o.pl+2,2),Math.random()*o.D),a=Math.random()*6.28;puff(k%3&&h?1:0,...p,Math.cos(a)*rnd(14,4),rnd(12,3),Math.sin(a)*rnd(14,4),rnd(3,1.4),rnd(5,2),k%3&&h?rnd(1.2,.6):rnd(5,2),k%3&&h?1:.6,.6,0,rnd(1,.6))}
  for(let k=0;k<40;k++){const p=obP(o,Math.random()*o.W,3,Math.random()*o.D);spark(...p,rnd(14,-14),rnd(20,6),rnd(14,-14),[1,.65,.25],rnd(2.4,1))}say(`The roof of the ${o.nm} came down.`,'warn',0,8);logC?.(`${o.nm[0].toUpperCase()+o.nm.slice(1)} roof collapse.`)}
/* ---------- water ---------- */
const obIn=(o,l,m=0)=>l[0]>-m&&l[0]<o.W+m&&l[2]>-m&&l[2]<o.D+m;
// what a drop does: through an opening it works on the fire, anywhere else it wets the outside
function obDrop(o,q,x,y,z){const l=obL(o,[x,y,z]),m=q.m;if(q.ev&&q.ev.obi===o){const p=obL(o,[q.px??q.x,q.py??q.y,q.pz??q.z]),in_=obIn(o,l,0)&&l[1]<o.pl+o.ri;if(in_?l[1]>7.2||l[1]<.4||l[0]<.8||l[0]>o.W-.8||l[2]<.8||l[2]>o.D-.8:obIn(o,p,0)&&p[1]<o.pl+o.ri){o.w=Math.min(9,o.w+m*.11);const e=[clamp(l[0],.1,o.W-.1),l[1],clamp(l[2],.1,o.D-.1)];if(o.sl>=0&&l[1]>5)obWetC(o,e,m);return true}return in_||obIn(o,l,6)?'on':false}
  if(!obIn(o,l,.7)||l[1]>o.pl+o.ri+2)return false;
  // still outside of the wall?
  const pl=obL(o,[q.px??q.x,q.py??q.y,q.pz??q.z]),was=obIn(o,pl,0)&&pl[1]<obRY(o,pl[0],pl[2]);if(was){if(l[1]<.4||!obIn(o,l,0)){o.w=Math.min(9,o.w+m*.09);return true}return'on'}
  if(!obIn(o,l,0))return'on';if(l[1]>o.pl-.2){const Y=obRY(o,l[0],l[2]);if(l[1]>Y+.4)return'on';if(o.o&&o.o[obRoofC(o,l[0],l[2])]>.5||o.hole&&Math.hypot(l[0]-o.hx,l[2]-o.hz)<2.6)return'on'}
  else{const c=[l[2],o.D-l[2],l[0],o.W-l[0]],f=c.indexOf(Math.min(...c)),u=f===0?l[0]:f===1?o.W-l[0]:f===2?o.D-l[2]:l[2];if(o.op.some(p=>p.st&&p.f===f&&u>p.u0&&u<p.u1&&l[1]>p.y0&&l[1]<(p.st==='cut'?p.y0+(p.y1-p.y0)*.75:p.y1)))return'on';if(o.o&&o.o[obWallC(o,f,u,l[1])]>.5)return'on';if(q.big)for(const p of o.op)if(p.k==='w'&&!p.st&&p.f===f&&u>p.u0-.5&&u<p.u1+.5&&l[1]>p.y0-.5&&l[1]<p.y1+.5){obVent(o,p,'open');bang(.5,2600)}}
  const e=o.e,k=m/(1+Math.sqrt(e.B.fl)*.11);e.W=Math.min(1.3,e.W+.05*k);e.T*=1-Math.min(.5,.045*k);o.fx=Math.max(0,o.fx-.034*k);if(o.sl>=0)obWetC(o,l,m);return true}
function obWetC(o,l,m){const k=l[1]>o.pl-.5?obRoofC(o,l[0],l[2]):-1;if(k>=0)for(const d of[0,1,-1,OBW,-OBW])if(o.c[k+d]>.05&&o.c[k+d]<1)o.c[k+d]=Math.max(.05,o.c[k+d]-.0006*m)}
/* ---------- flame and smoke ---------- */
function obFx(o,dt){if(o.cp?.length)o.cp=o.cp.filter(c=>simT-c[2]<.2).slice(-6);if(!o.on)return;const wx_=Math.sin(windDir)*wind*.45,wz=-Math.cos(windDir)*wind*.45,hot=o.T>330,k=o.Q/(o.a*.0929*.4);
  // the outside of the wall that caught
  if(o.fx>.04){const L=o.hf<2?o.W:o.D;for(let c=26*o.fx*dt*(L/20);c>0;c--)if(Math.random()<c){const u=L/2+(Math.random()-.5)*L*Math.min(1,.3+o.fx),p=obAt(o,o.hf,u,rnd(o.pl+1,.3),.3);puff(1,...p,rnd(1,-1)+wx_*.4,rnd(6,2.4),rnd(1,-1)+wz*.4,rnd(2.1,.9),rnd(1.2,.3),rnd(.95,.45),1,0,0,rnd(1,.7))}if(Math.random()<dt*4*o.fx){const p=obAt(o,o.hf,L*Math.random(),o.pl+1,.5);puff(0,...p,wx_*.6,rnd(9,5),wz*.6,rnd(2.2,1.1),rnd(4,2),rnd(7,4),.62,.6,0,0,.1)}}
  if(o.F>.012){// in the room
    const s=o.seat,r=Math.sqrt(o.F)*Math.max(o.W,o.D)*.62;const sz_=.7+Math.min(1.15,.3*Math.sqrt(o.Q));for(let c=(5+Math.min(80,10*o.Q))*dt;c>0;c--)if(Math.random()<c){const a=Math.random()*6.283,R=r*Math.sqrt(Math.random()),x=clamp(s[0]+Math.cos(a)*R,.8,o.W-.8),z=clamp(s[1]+Math.sin(a)*R,.8,o.D-.8);if(o.cp?.some(c=>Math.hypot(c[0]-x,c[1]-z)<5))continue;const p=obP(o,x,rnd(hot&&!o.cl?6.6:3.4,.2),z);puff(1,...p,rnd(.8,-.8),rnd(o.cl?7:3.6,1.2),rnd(.8,-.8),rnd(2.4,1)*sz_,rnd(.9,.2),rnd(.8,.35),1,0,0,rnd(1,.6))}
    if(!o.cl&&Math.random()<dt*7*Math.min(1,o.T/300)){const p=obP(o,rnd(o.W-1,1),rnd(7.4,5),rnd(o.D-1,1));puff(0,...p,rnd(1,-1),rnd(.6,-.2),rnd(1,-1),rnd(2,1.2),rnd(1.4,.6),rnd(2.6,1.4),.42,.75,0,0,.2)}
}
  if(o.T>70)for(const p of o.op){const A=obA(p);if(!A){// what leaks around a shut door
      if(Math.random()<dt*Math.min(3.2,(o.T-60)/130)*(p.k==='w'?.4:1)){const q=obAt(o,p.f,lerp(p.u0,p.u1,Math.random()),p.y1-.1,.25);puff(0,...q,Math.sin(obYaw(o,p.f))*rnd(1.6,.5),rnd(3,1.4),Math.cos(obYaw(o,p.f))*rnd(1.6,.5),rnd(.8,.35),rnd(2.4,1.2),rnd(3.4,1.8),.5,clamp((o.T-60)/420,.25,.85),0,0,.25)}continue}
    const yw=obYaw(o,p.f),n=[Math.sin(yw),Math.cos(yw)],sz=Math.sqrt(A);for(let c=dt*Math.min(9,1.5+sz*.8)*Math.min(1.6,(o.T-60)/260);c>0;c--)if(Math.random()<c){const q=obAt(o,p.f,lerp(p.u0+.3,p.u1-.3,Math.random()),lerp(p.y0,p.y1,rnd(1,.72)),.3);puff(0,...q,n[0]*rnd(6,2.4)+wx_*.4,rnd(6,2.4),n[1]*rnd(6,2.4)+wz*.4,rnd(1.1,.6)*Math.min(2.4,.6+sz*.18),rnd(4.6,2.4),rnd(6.5,3.6),clamp(.35+(o.T-60)/900,.3,.85),clamp((o.T-60)/420,.3,.9),0,0,.12)}
    if(o.T>430&&o.F>.3)for(let c=dt*(3+sz*2.4)*Math.min(1.3,k*1.5);c>0;c--)if(Math.random()<c){const q=obAt(o,p.f,lerp(p.u0+.3,p.u1-.3,Math.random()),lerp(p.y0,p.y1,rnd(1,.45)),.2);puff(1,...q,n[0]*rnd(8,3),rnd(7,2.5),n[1]*rnd(8,3),rnd(2.6,1.2),rnd(1,.3),rnd(1,.5),1,0,0,rnd(1,.7))}}
  const hl=o.ro>.004?o.ro:0;if((hl||o.hole)&&o.T>70){for(let c=dt*Math.min(26,2+Math.sqrt(hl*o.a+(o.hole||0))*2.1)*Math.min(1.5,o.T/330);c>0;c--)if(Math.random()<c){let x=o.hx,z=o.hz;if(!o.hole||Math.random()<.5&&hl){let n=0;do{x=Math.random()*o.W;z=Math.random()*o.D}while(++n<14&&o.o[obRoofC(o,x,z)]<.5);if(n>=14)continue}else{x+=rnd(1.6,-1.6);z+=rnd(1.6,-1.6)}const p=obP(o,x,o.cl?rnd(5,1):obRY(o,x,z)+.3,z);if(o.T>430&&Math.random()<Math.min(.85,k*1.4))puff(1,...p,wx_*.4+rnd(1.4,-1.4),rnd(12,5),wz*.4+rnd(1.4,-1.4),rnd(2.7,1.2),rnd(1.2,.3),rnd(1.2,.6),1,0,0,rnd(1,.7));else puff(0,...p,wx_*.5+rnd(1,-1),rnd(12,6),wz*.5+rnd(1,-1),rnd(2.4,1.2),rnd(4.4,2.4),rnd(8,4.5),clamp(.35+o.T/1300,.3,.85),clamp(o.T/480,.3,.9),0,0,.1);if(Math.random()<k*.12)spark(...p,wx_+rnd(4,-4),rnd(15,6),wz+rnd(4,-4),[1,.7,.25],rnd(2,1))}}
  if(o.so>.2&&o.T>60&&o.F<.05&&Math.random()<dt*3){const p=obP(o,rnd(o.W-1,1),rnd(5,1),rnd(o.D-1,1));puff(-1,...p,rnd(1,-1),rnd(4,1.5),rnd(1,-1),rnd(1.6,.8),rnd(3,1.6),rnd(3.4,1.8),.4,.1,0,0,.3)}}
// its light: from the room when the fire is in there, from the wall when it is only outside
function obGlow(){for(const o of OBL){if(!o.on)continue;if(o.F>.012){const l=obP(o,o.seat[0],o.cl?6:4,o.seat[1]);extL.push([l[0],l[1],l[2],Math.min(1.3,.12+Math.sqrt(o.Q)*.3)])}if(o.fx>.15){const p=obAt(o,o.hf,(o.hf<2?o.W:o.D)/2,o.pl*.7,4);extL.push([p[0],p[1],p[2],Math.min(.9,o.fx*.7)])}}}
/* ---------- drawing ---------- */
// the inside: the same room you see when you open it up, with rafters over it, and the roof on the floor after it falls
function obMesh(o){const q=o.q,I=o.I,b=o.b||(o.b=boxBuf(small_?16000:26000));b.n=0;b.cars=[];b.wr=[];inFill(b,I.K,0,I.L[0],0,1,inKd(I.look,0),I.look,((q.x*7+q.z*13|0)&0xffff)*7919+17,null,I.S);const bk=hex('#17130f'),wd=hex('#a98a5c'),cap=b.cap-900;
  MT=MATS.wx||0;RR=0;const X=x=>x+o.x0+KTY[I.look].w/2,B=(x,y,z)=>[X(x),y,26-z];MT=MATS.wood||MATS.wx||0;
  if(!o.cl){const zd=o.dir==='z',L=zd?o.D:o.W,H=zd?o.W:o.D;for(let s=1;s<L&&b.n<cap;s+=2)for(const g of[0,1]){const A=zd?B(g?H-.3:.3,o.pl-.42,s):B(s,o.pl-.42,g?H-.3:.3),C=zd?B(H/2,o.pl+o.ri-.5,s):B(s,o.pl+o.ri-.5,H/2),m=[0,1,2].map(j=>(A[j]+C[j])/2),d=[0,1,2].map(j=>(C[j]-A[j])/2),l=Math.hypot(...d);const n=zd?[d[1]/l,-d[0]/l,0]:[0,-d[2]/l,d[1]/l];obb(b,m,d,n.map(v=>v*.24),zd?[0,0,.07]:[.07,0,0],wd)}}
  else{let sd=o.q.x*31|0;const R=()=>{sd=Math.imul(sd,1103515245)+12345&0x7fffffff;return(sd>>>8)/0x7fffff};for(let k=0;k<Math.min(70,o.a/7)&&b.n<cap;k++){const x=1+R()*(o.W-2),z=1+R()*(o.D-2),a=R()*6.28,l=1.4+R()*4,t=(R()-.5)*.7,c=[x,.25+R()*2.1*(1-Math.hypot(x/o.W-.5,z/o.D-.5)),z];if(k%4===0)obb(b,B(...c),[Math.cos(a)*l*.6,t*.6,Math.sin(a)*l*.6],[0,.09,0],[-Math.sin(a)*1.5,.1,Math.cos(a)*1.5],hex('#241f1b'),1);else obb(b,B(...c),[Math.cos(a)*l,t,Math.sin(a)*l],[0,.17,0],[-Math.sin(a)*.09,0,Math.cos(a)*.09],bk,1)}}
  // doors that were opened stand open
  for(const p of o.op){if(p.st!=='open'||p.k==='w')continue;const w=p.k==='dd'?(p.u1-p.u0)/2:p.u1-p.u0;for(const s of p.k==='dd'?[0,1]:[0]){const hu=s?p.u1:p.u0,q_=obU(o,p.f,hu,.1),t=obU(o,p.f,hu+(s?.35:-.35)*w,.1+w*.94),c=[(q_[0]+t[0])/2,(p.y0+p.y1)/2,(q_[1]+t[1])/2];MT=MATS.paint;obb(b,B(...c),[(t[0]-q_[0])/2,0,-(t[1]-q_[1])/2],[0,(p.y1-p.y0)/2-.05,0],[(t[1]-q_[1])/2/w*.16,0,(t[0]-q_[0])/2/w*.16],hex('#7d7f80'))}}MT=0;
  const S=o.S,C=o.C,d=b.d,w2=KTY[I.look].w/2;for(let k=0,e=b.n*BST;k<e;k+=BST){const x=d[k]-w2,z=d[k+2]-26,nx=d[k+3],nz=d[k+5];d[k]=o.X+x*C+z*S;d[k+1]+=o.Y;d[k+2]=o.Z+z*C-x*S;d[k+3]=nx*C+nz*S;d[k+5]=nz*C-nx*S}upBox(b);b.wa=q.a;for(const c of b.cars){const x=c[0]-w2,z=c[2]-26;c[0]=q.x+x*C+z*S;c[2]=q.z+z*C-x*S;c[1]+=o.Y;c[3]+=q.a}o.mesh=1}
// this frame: the outside goes on the list with the rest of the map
function obDraw(o){const q=o.q,P=WP[q.id];if(!P||wN>=WCAP)return;kitOff(o.e,q);const open=PKB&&PKB.q===q&&camM==='out';if(open){PKB.ob=o;return}if(!o.mesh)obMesh(o);const i=wN*4;wIA[i]=q.x;wIA[i+1]=o.e.hy;wIA[i+2]=q.z;wIA[i+3]=q.a;wN++;const e=[P.n0,P.n,wN-1,1,'b',null,.02,0,0,4];e[13]=o;wGr.push(e);inPark(o.b)}
const obO=F32(24),obF=F32(24);
function obUni(U,o,md){gl.uniform1f(U.uShl,md);if(!U.uObP)return;obPut(o);bind(10,gl.TEXTURE_2D,obTx);gl.uniform4f(U.uObP,o.X+o.x0*o.C,o.Z-o.x0*o.S,o.C,o.S);gl.uniform4f(U.uObD,o.W,o.D,o.pl,o.sl);gl.uniform4f(U.uObE,o.Y,OBN,o.hole?o.hx:-99,o.hole?o.hz:-99);obO.fill(-9);obF.fill(-9);o.op.slice(0,6).forEach((p,i)=>{obO.set([p.u0,p.u1,p.y0,p.y1],i*4);obF.set([p.f,!p.st?0:p.k==='w'?4:p.st==='cut'?3:p.st==='up'?2:1,p.st==='up'?.86:1,0],i*4)});gl.uniform4fv(U.uObO,obO);gl.uniform4fv(U.uObF,obF)}
// the rooms, with the same holes in them
function obRooms(U){for(const o of OBL){if(o.sl<0||!o.b||!o.mesh||!o.b.n||PKB&&PKB.q===o.q&&camM==='out'||!inV(o.X,o.Z,40,30))continue;gl.uniform4f(U.uBnd,0,0,0,0);gl.uniform1f(U.uMode,0);gl.uniform1f(U.uCut,1e3);gl.uniform1f(U.uCh,clamp(Math.max(o.e.C*1.1,o.sm||0),0,1));gl.uniform1f(U.uHt,o.F>.2?300+o.F*190:0);obUni(U,o,5);gl.bindVertexArray(o.b.vao);gl.drawArrays(gl.TRIANGLES,0,o.b.n);gl.uniform1f(U.uShl,0);gl.uniform1f(U.uCh,0);gl.uniform1f(U.uHt,0)}}
const obReset=()=>{for(const o of OBL)if(o.b){gl.deleteVertexArray(o.b.vao);gl.deleteBuffer(o.b.vb)}OBL=[]};
