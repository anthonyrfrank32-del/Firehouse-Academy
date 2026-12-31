/* =====================================================================
   HOW IT COMES APART. Metal heats faster than the wood around it, so
   gusset plates, nails, screws, hangers and lintels let go before the
   wood burns through. Each kind of house fails its own way.
   ===================================================================== */
// fs: how fast fasteners lose their grip, cn: how much of the strength is in them, sh: shock passed to the neighbors
const FAILS=[{fs:.0112,cn:.60,sh:.34},{fs:.0058,cn:.36,sh:.12},{fs:.0054,cn:.36,sh:.12},{fs:.0050,cn:.34,sh:.15}];
const trussNew=()=>{for(const q of truss)Object.assign(q,{s:1,sag:0,down:false,pl:1,fall:0,hit:false,ch:0,t:0,sT:0,rs:rnd(1.3,.75)});sagV=1;evac=0;wsReset();for(const a of panels){a.vm=null;a.lean=0}};
let evac=0;
const ping=()=>{if(Math.random()<.5)bang(.07,rnd(4600,2800));else bang(.13,rnd(120,70))};
function plateBit(k){const x=k*2+1,z=[6.5,8.7,13,17.3,19.5][Math.random()*5|0];bitOf(x,z===8.7||z===17.3?8.3:roofY(z)-.4,z,[rnd(2,-2),rnd(1,-1),rnd(2,-2)],'#8d9194',.42,.02,.33,'metal')}
const FQ=()=>FRM[RK],FL=()=>({fs:FQ().fs,cn:FQ().cn,sh:FQ().sk,ck:FQ().ck}),RLOAD={none:0,hvac:.03,snow:.13},rLoad=()=>RLOAD[SET.load]||0;
function frame(dt){const f=FL(),li=RK==='v0',bar=!!FQ().st;let bad=0;
  for(let k=0;k<(OVER||RK==='con'?0:21);k++){const q=truss[k];
    if(q.fall>0&&q.fall<1){q.fall=Math.min(1,q.fall+dt*(.45+q.fall*2.6));sagV=1;if(q.fall>.4&&!q.hit){q.hit=true;openCeil(k);faSoon(.05)}if(q.fall>=1)land(k);continue}
    if(q.down)continue;let a=0,t=0,wt=0,n=0;for(let z=0;z<26;z++)for(let x=k*2;x<k*2+2;x++){const i=at(x,topA[z],z),j=at(x,FH,z);a+=cC[i]+cC[j];t+=Math.max(T[i],T[j]);wt+=Math.min(1,cW[j]);n++}a/=2*n;t/=n;wt/=n;q.ch=a;q.t=t;
    q.sT+=(t-q.sT)*Math.min(1,dt/(bar?60:16));const r=.62*clamp((q.sT-120)/330,0,1.7)*f.fs*q.rs*(1-.8*wt);q.pl=Math.max(0,q.pl-r*dt);if(r>0&&Math.random()<dt*.10)ping();
    if(q.pl<.7&&r>0)say(FQ().m,'gp',45);
    if(li&&!FLAT&&q.pl<.6&&r>0&&Math.random()<dt*.22)plateBit(k);
    const nb=((truss[k-1]?.down?1:0)+(truss[k+1]?.down?1:0))*(li?.13:.08);q.s=1-1.25*a*f.ck-(1-q.pl)*f.cn-nb-(WX[wx].load||0)-rLoad()-RPL[k]-(HOUSE.vacant?.06:0)-(bar?clamp((q.sT-300)/420,0,.8):0);
    if(q.s<.62){const g=(.62-q.s)*5.2;if(q.sag<g){q.sag=Math.min(g,q.sag+dt*(li?.045:.028)*(1+(.62-q.s)*5));sagV++}if(q.sag>.35){bad++;say(FQ().sg,'sag',50)}}
    if(q.s<.28||q.sag>1.75)collapse(k)}
  if(bad>2&&!OVER&&typeof pullOut==='function')pullOut('Command: roof is failing. All crews out. Going defensive.');
  propStep(dt);faStep(dt);if(step%10===0){skin(dt*10);floorStep(dt*10);wsStep(dt*10)}}
function openCeil(k){const C_=TWO&&P.ceil2||P.ceil;const x0=k*2,hold=faWalls(TWO?1:0,x0-1,x0+3);eachPx(C_,x0,x0+2,0,26,(j,x,y)=>{C_.fr[j]=255;if(noise(x+k*5,y)>.2||!hold((x+.5)/PP,26-(y+.5)/PP))C_.mask[j*2]=255});C_.dm=true;dirty=true;for(let m=0;m<4;m++)bits(C_,x0+1,rnd(25,1),1.4,cons?'plas':'gyp',false,4);if(cons===2)bits(C_,x0+1,13,4,'lath',false,6);if(cons===3)bits(C_,x0+1,13,4,'wire',false,2)}
function collapse(k){const q=truss[k];if(q.down)return;q.down=true;q.fall=.01;const r=HOUSE.rooms.find(r=>!r.attic&&k*2+1>=r.x0&&k*2+1<r.x1),f=FL();for(let d=1;d<4;d++)for(const e of[k-d,k+d])if(truss[e]&&!truss[e].down)truss[e].pl=Math.max(0,truss[e].pl-f.sh/d);bang(1,90);bang(.7,240);shake=Math.max(shake,.25);
  say(FQ().dn.replace('@',r?r.n.toLowerCase():'building'),'col',4,3)}
function land(k){const x0=k*2,x1=x0+2,big=small_?1:2;faUnder(x0,x1,0,26,TWO?1:0,.75);faSoon(.1);for(const q of vics)if(q.st==='in'&&q.x>x0-1.6&&q.x<x1+1.6&&!q.hitR){q.hitR=true;hurt(q,'roof')}
  for(const a of[P.roofF,P.roofB])eachPx(a,a===P.roofF?x0+1-.5:43-x1-.5,a===P.roofF?x1+1.5:43-x0+.5,.7,13.6+rnd(.6),(j,x,y)=>{a.fr[j]=255;if(noise(x*2+k*9,y*2)>.12||x%16>4&&x%16<12)a.mask[j*2]=255});
  for(const a of[P.roofF,P.roofB])a.dm=true;dirty=true;const dk=truss[k].ch>.35;
  // broken members, slabs of deck with shingles still on, plates
  for(let m=0;m<5*big;m++){const z=rnd(25,1);chunk(rnd(x1,x0),rnd(5,2),z,rnd(2,-2),rnd(1,-4),rnd(2,-2),FQ().st?['#6b3a2e','#8d9497'][m&1]:dk?['#231d1a','#2d2521'][m&1]:['#8a6a45','#6d5136'][m&1],m&1?rnd(7,3.5):.13,m&1?.13:rnd(.3,.2),m&1?.29:rnd(7,3.5),240)}
  for(let m=0;m<3*big;m++)bitOf(rnd(x1,x0),rnd(5,3),rnd(24,2),[rnd(2,-2),rnd(0,-3),rnd(2,-2)],m%3?'#37322f':FQ().st?'#9aa0a3':dk?'#2a231f':'#a07c50',rnd(3.2,1.6),.09,rnd(3,1.4),m%3?'stone':'wx');
  if(RK==='v0'&&!FLAT)for(let m=0;m<4*big;m++)plateBit(k);for(let m=0;m<8*big;m++)bitOf(rnd(x1,x0),rnd(6,3),rnd(25,1),[rnd(2,-2),rnd(-1,-4),rnd(2,-2)],'#8f8c86',.4,.2,.4,'cloth','f',2.5);
  shake=Math.max(shake,.5);bang(1.2,80);bang(.8,200);for(let m=0;m<6;m++)puff(0,rnd(x1,x0),rnd(4,1),rnd(25,1),rnd(9,-9),rnd(3),rnd(9,-9),rnd(2,1),rnd(4,2.4),rnd(5,3),.5,.35,0,0,.2);
  for(let z=1;z<25;z++)for(let x=x0;x<x1;x++){const i=at(x,0,z);cM[i]+=11;c0[i]=Math.max(c0[i],cM[i]);cK[i]=Math.max(cK[i],.1);cS[i]=Math.max(cS[i],.6);if(truss[k].t>150)cT[i]=Math.max(cT[i],300);if(truss[k].t>150)T[i]=Math.max(T[i],240);S[i]+=.6}
  if(truss[k].t>120)for(let m=0;m<46;m++){const z=rnd(26);spark(rnd(x1,x0),rnd(8,2),z,rnd(8,-8),rnd(18,4),rnd(8,-8),[1,.7,.25],rnd(2.4,.8))}
  for(const q of vics)if(q.st==='in'&&q.x>x0-1&&q.x<x1+1){q.blood-=.12;q.still=0}sagV++;
  hngRoof(k,clamp(truss[k].ch*1.3,0,1));const n=truss.filter(q=>q.down).length;if(n>=8)say(`The roof is down over most of the ${HM?"house":"building"}. What is left of the walls has no bracing.`,'rd',60,3);
  if((TY===3||TY===4)&&!OVER)for(const[a,l]of[[P.left,[0,1,2]],[P.right,[18,19,20]]])if(!a.lean&&l.filter(e=>truss[e].down).length>1){a.lean=simT+rnd(15,9);say(`The side ${a===P.left?'B':'D'} ${FLAT?'wall':'brick gable'} lost its roof and is leaning. Clear one and a half times its height.`,'',0,5);if(typeof teams!=='undefined')for(const t of teams){const m=t.men[0],s=a===P.left?-1:1;if((s<0?m.x<1&&m.x>-26:m.x>41&&m.x<68)&&m.z>-14&&m.z<42&&!['ems','drv','cmd','may','off'].includes(t.kd)&&t.o?.k!=='rit'){give(t,{k:'move',x:s<0?16:26,z:47});t.auto=AUTO}}}}
/* brick gable falls outward in one piece, then breaks up */
function gableDown(a){a.lean=1e9;faSoon(.3);const s=a.N[0];eachPx(a,0,a.w,3.4,a.h,(j,x,y)=>{if(y/PP>5+noise(x*1.4,3)*2.6||noise(x*2,y*2)>.72){a.mask[j*2]=255;a.fr[j]=255}});a.dm=true;dirty=true;for(let k=0;k<(small_?60:150);k++){const U=rnd(26),Y=rnd(14,5),b=pt(a,U,Math.min(Y,7+Math.min(U,26-U)*.55));bitOf(b[0]+s*.4,b[1],b[2],[s*rnd(4+b[1]*1.5,1),rnd(1.5,-2),rnd(1.5,-1.5)],['#7d3a2b','#8c4635','#6b3226','#a29a8d'][k%4],k%7?.66:rnd(2.2,1.2),k%7?.21:.33,k%7?.33:rnd(1.6,.9),'stone')}
  for(let k=0;k<14;k++)puff(0,a.o[0]+s*rnd(12,1),rnd(3,.5),rnd(26),s*rnd(12,2),rnd(3),rnd(3,-3),rnd(2.4,1.2),rnd(5,3),rnd(6,3),.55,.25,0,0,.1);shake=1;bang(1.6,70);bang(1.1,190);say('Brick gable is down. That is why the collapse zone is one and a half times the height.','',0,5)}
/* siding, lintels, drywall screws, concrete, open stud bays */
function skin(dt){
  for(const a of[P.front,P.rear,P.left,P.right]){if(a.lean&&simT>a.lean&&a.lean<1e8)gableDown(a);
    if(cons===0){a.vm??=F32(a.w*a.h);for(let k=0;k<a.w*a.h;k++){if(a.ia[k]<0&&a.T[k]<60)continue;const q=(a.T[k]>300?(a.T[k]-300)/200:0)+a.A[k]*1.3;if(q<=0||a.vm[k]>=1)continue;a.vm[k]+=q*dt*.13;if(a.vm[k]>=1){const u0=k%a.w,v0=k/a.w|0,n=peel(a,[0],u0-.15,u0+1.15,v0-.2,v0+1.15,(X,V_)=>noise(X*14,V_*3)>.2);if(n){if(Math.random()<.5)bits(a,u0+.5,v0+.5,.4,'side',true,1);const b=pt(a,u0+.5,v0+.5);if(Math.random()<.4)puff(0,b[0]+a.N[0]*.4,b[1],b[2]+a.N[2]*.4,rnd(1,-1),2,rnd(1,-1),.5,1.6,rnd(3,1.5),.35,.7,0,0,.05);say('Vinyl siding is softening and dropping off the wall.','vs',60)}}}}
  }
  if(cons===3)for(const q of[...wins,...doors]){if(!q.open||q.r2>=0||q.lin>=1)continue;const a=P[q.p],k=(Math.min(7,q.v1|0)*a.w+(q.u0+q.u1)/2)|0,i=a.ia[k];if(i<0||T[i]<300)continue;q.lin=(q.lin||0)+dt*(T[i]-200)/30000;if(q.lin>=1){const m=(q.u0+q.u1)/2,w_=(q.u1-q.u0)/2;eachPx(a,q.u0-.4,q.u1+.4,q.v1,7.9,(j,x,y)=>{const e=Math.abs((x+.5)/PP-m)/(w_+.4);if((y+.5)/PP-q.v1<1.25*(1-e*e)+noise(x*3,y)*.2){a.mask[j*2]=255;a.fr[j]=255}});a.dm=true;dirty=true;for(let n=0;n<26;n++){const b=pt(a,rnd(q.u1,q.u0),q.v1+rnd(.8));bitOf(b[0]+a.N[0]*.3,b[1],b[2]+a.N[2]*.3,[a.N[0]*rnd(4,1),rnd(1,-1),a.N[2]*rnd(4,1)],['#7d3a2b','#8c4635','#a29a8d'][n%3],.66,.21,.33,'stone')}bang(.9,160);say(`Steel lintel softened and sagged. Masonry over the ${q.n.toLowerCase()} came down.`,'',0,4)}}
  // garage slab
  if(stat[0].top>330&&Math.random()<dt*.5){const x=rnd(12,1),z=rnd(25,1);for(let k=0;k<5;k++)bitOf(x,.1,z,[rnd(5,-5),rnd(13,6),rnd(5,-5)],['#8f8d88','#a3a19b'][k&1],rnd(.4,.12),.06,rnd(.35,.1),'stone');bang(.4,1500);say('Concrete is spalling. Water trapped in the slab is flashing to steam.','sp',60)}}
/* a sheet of ceiling drops when the screws or lath nails give up */
function sheetDrop(a,U,Y){nearVic(U,26-Y,2.4,q=>{if(!q.hitS){q.hitS=true;hurt(q,'sheet')}});const s=CN().rs,x0=Math.floor((U+1)/s)*s-1,w_=cons===0?2*s:s,h=cons===0?rnd(4,2):rnd(1.6,.8),n=peel(a,[2,3],x0,x0+w_,Y-h/2,Y+h/2,()=>true);if(!n)return;if(insul<.5||cons>1)peel(a,0,x0,x0+w_,Y-h/2,Y+h/2,()=>true,true);const b=pt(a,U,Y);
  if(cons===0)for(let k=0;k<2;k++)bitOf(clamp(b[0]+k*1.6-.8,.5,41.5),7.6,b[2]+rnd(.4,-.4),[rnd(1,-1),-1,rnd(1,-1)],k?'#8b8478':'#5b5249',rnd(3.4,2),.045,rnd(2.4,1.4),'stone');bits(a,U,Y,1.1,cons===0?'gyp':'plas',false,6);if(cons===2)bits(a,U,Y,.9,'lath',false,6);if(cons===3)bits(a,U,Y,.9,'wire',false,1);if(insul<.5)bits(a,U,Y,1,'blow',false,9);bang(.6,260);say(cons===0?'Drywall screws pulled through. A sheet of ceiling dropped.':cons===2?'Plaster and lath are letting go of the ceiling.':cons===3?'Plaster ceiling is hanging by the wire lath.':'Plaster and gypsum lath are dropping.','ds',22)}
