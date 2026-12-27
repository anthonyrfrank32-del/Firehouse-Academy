/* =====================================================================
   WHAT SITS ON THE ROOF. Air units, vents, cupola and chimney ride the
   sagging deck, lean into it, and come through when it lets go.
   ===================================================================== */
const RPROPS=[],RPL=F32(21);
function propAdd(k,x,z,w_,d,h,parts,o={}){RPROPS.push({k,x:x+w_/2,z:z+d/2,w:w_,d,h,parts,dy:0,v:0,a:0,c:0,va:0,vc:0,st:'up',...o})}
{const A='#a9aeb0',D='#5b6062',CB='#8f8c85';
 const rtu=(x,z)=>{const p=[[0,.15,0,2.3,.15,1.8,CB,7],[0,1.45,0,2,1.15,1.5,A,5],[0,2.66,0,1.2,.06,1.0,'#3d4245',5]];for(let i=0;i<8;i++)p.push([-1.55+i*.43,1.45,1.5,.15,.75,.03,D,5]);p.push([-2.4,1.0,.4,.45,.5,.6,'#8f969a',5]);propAdd('rtu',x-.3,z-.3,4.6,3.6,2.7,p,{wt:1})};
 const vent=(x,z)=>propAdd('vent',x-.2,z-.2,.4,.4,1.5,[[0,.75,0,.18,.75,.18,'#7b8083',5]],{wt:.02});
 if(FLAT&&!OVER){const hv=SET.load==='hvac';for(const[x,z]of HOUSE.saw?[[13.2,6],[27.2,14],...(hv?[[13.2,13],[27.2,4],[13.2,20],[27.2,20.4]]:[])]:[[7,8],[22,12],[34.5,7],...(hv?[[13.5,2.5],[28,16.5],[3,16.5],[15.5,18.5],[36,17]]:[])])rtu(x,z);for(const[x,z]of HOUSE.saw?[[15.2,2.4],[29.2,11],[1.6,4],[1.6,21]]:hv?[[5.6,3],[20.5,4.4],[34,21.6],[11.6,20]]:[[5.6,3],[17,4],[30,18],[12,20]])vent(x,z);
  if(BT==='strip'||BT==='rest')propAdd('hood',2,1.4,2.1,2.1,2.8,[[0,1.1,0,.8,1.1,.8,'#8d9295',5],[0,2.45,0,1.05,.25,1.05,'#757a7d',5]],{wt:.15});
  if(HOUSE.saw)for(const x of[2,16,30])propAdd('monitor',x,1,10,24,3.4,[[2.4,2.2,0,2.8,.08,12,'#aab0b2',5,-.52],[-2.4,2.2,0,.08,1.5,12,'#8fb1c0',5]],{wt:.5})}
 if(BT==='barn')propAdd('cupola',19.4,11.4,3.2,3.2,5.4,[[0,1.1,0,1.6,1.1,1.6,'#e9e6dc',0],[0,3.1,0,1.95,.5,1.95,'#6e7376',5],[0,4.0,0,.9,.5,.9,'#6e7376',5]],{wt:.3,by:-.9});
 if(HM)propAdd('chimney',24.2,8.4,2.4,2.4,9,[[0,4.45,0,1.2,4.45,1.2,'#8d5546',6],[0,9,0,1.4,.17,1.4,'#a8a49c',7]],{wt:0,st_:1,base:8.05});
 if(HOUSE.chim||BT==='apt')propAdd('chimney',30,8.4,2.2,2.2,7.8+(TWO?8:0),[[0,4,0,1.1,4,1.1,'#8d5546',6],[0,8,0,1.3,.15,1.3,'#a8a49c',7]],{wt:0,st_:1,base:8.05+(TWO?8:0)});
 for(const p of RPROPS)for(let k=Math.max(0,(p.x-p.w/2)/2|0);k<=Math.min(20,(p.x+p.w/2)/2|0);k++)RPL[k]+=p.wt*(SET.load==='hvac'?.05:.025)}
function propReset(){for(const p of RPROPS)Object.assign(p,{dy:0,v:0,a:0,c:0,va:0,vc:0,st:'up',said:0})}
const propY=p=>p.base??(FLAT?RFH-sagAt(p.x,p.z):roofY(p.z)+(p.by||0)-sagAt(p.x,p.z)),PNM={rtu:'Rooftop air unit',vent:'Roof vent',hood:'Exhaust fan',cupola:'Cupola',monitor:'Roof monitor',chimney:'Chimney'};
function propStep(dt){for(const p of RPROPS){if(p.st==='down'){if(TWO&&p.on2&&segAt(p.x,p.z)?.down){p.st='fall';p.on2=false;p.v=0}continue}
  const k0=Math.max(0,(p.x-p.w/2)/2|0),k1=Math.min(20,(p.x+p.w/2)/2|0);
  if(p.st==='up'){let n=0,d=0;for(let k=k0;k<=k1;k++){n++;if(truss[k].down&&truss[k].fall>.5)d++}const s0=sagAt(p.x-1,p.z),s1=sagAt(p.x+1,p.z);p.c=clamp((s0-s1)*.5,-.5,.5);p.a=clamp((sagAt(p.x,p.z+1)-sagAt(p.x,p.z-1))*.5,-.5,.5);
    if(p.wt>=.15&&!p.said&&sagAt(p.x,p.z)>.5){p.said=1;say(`${PNM[p.k]} is leaning into the sag. Its weight is right over that spot.`,'pl',18,3)}
    if(d/n>=(p.st_?.99:.5)){p.st='fall';p.Y=propY(p);p.v=p.st_?0:-3;p.va=rnd(.9,-.9);p.vc=rnd(.9,-.9)}continue}
  p.v-=26*dt;p.Y+=p.v*dt;p.a+=p.va*dt;p.c+=p.vc*dt;const f2=TWO&&!segAt(p.x,p.z)?.down&&p.Y>7?8.05:0;if(p.Y<=f2+.1){p.Y=f2+.1;p.st='down';p.on2=f2>1;p.a=clamp(p.a,-.7,.7);p.c=clamp(p.c,-.7,.7);propLand(p)}}}
function propLand(p){const big=p.wt>=.15||p.st_,n=big?small_?10:22:4;bang(big?1.3:.5,big?70:400);if(big){bang(.9,1400);shake=Math.max(shake,.5)}for(let m=0;m<n;m++)bitOf(p.x+rnd(p.w,-p.w)*.7,p.Y+rnd(2,.3),p.z+rnd(p.d,-p.d)*.7,[rnd(6,-6),rnd(6,1),rnd(6,-6)],p.st_?['#7d3a2b','#8c4635','#a29a8d'][m%3]:['#9aa0a3','#5b6062','#3b3f42'][m%3],rnd(1.2,.3),.06,rnd(1,.3),p.st_?'stone':'metal');
  if(big)for(let m=0;m<6;m++)puff(0,p.x+rnd(3,-3),p.Y+rnd(2),p.z+rnd(3,-3),rnd(9,-9),rnd(3),rnd(9,-9),rnd(2,1),rnd(4,2),rnd(4,2),.5,.35,0,0,.2);
  if(p.st_)for(let m=0;m<(small_?18:46);m++){const s=rnd(1);bitOf(p.x+rnd(1.6,-1.6)*(1+s*3),p.Y+rnd(5),p.z+rnd(1.6,-1.6)*(1+s*3),[rnd(7,-7),rnd(3),rnd(7,-7)],['#7d3a2b','#8c4635','#6b3226'][m%3],.66,.21,.33,'stone')}
  const r=TWO&&p.on2?upAt(p.x,p.z)?.n:RN[roomAt(p.x,p.z)];if(big)say(`${PNM[p.k]} came through the roof into the ${(r||'building').toLowerCase()}.`,'pd',2,4);
  const lv=p.on2?1:0;for(const v of vics)if(v.st==='in'&&Math.abs(v.x-p.x)<p.w/2+1&&Math.abs(v.z-p.z)<p.d/2+1&&(v.y>6)===!!lv&&big&&!v.hitP){v.hitP=true;hurt(v,'roof')}
  if(big&&typeof teams!=='undefined')for(const t of teams.slice())for(const m of t.men.slice())if(inside(m)&&(m.lv||0)===lv&&Math.abs(m.x-p.x)<p.w/2+.8&&Math.abs(m.z-p.z)<p.d/2+.8&&!['may','off'].includes(t.kd))mayday(m,'trap')}
function propDraw(b){for(const p of RPROPS){if(p.st==='up'&&camM==='lab')continue;if(p.st==='down'&&p.on2&&hideUp(p.Y))continue;const Y=p.st==='up'?propY(p):p.Y,ca=Math.cos(p.a),sa=Math.sin(p.a),cc_=Math.cos(p.c),sc_=Math.sin(p.c),X=[cc_,sc_,0],U_=[-sc_*ca,cc_*ca,sa],Z=[sc_*sa,-cc_*sa,ca],ins=p.st==='up'?0:1,sq=p.st==='down'&&p.k!=='vent'&&!p.st_?.86:1;if(p.st==='down'&&p.st_)continue;
  for(const[cx,cy,cz,hx,hy,hz,cl,m,t]of p.parts){const c_=[0,1,2].map(j=>[p.x,Y,p.z][j]+X[j]*cx+U_[j]*cy*sq+Z[j]*cz);MT=m;let A=sc(X,hx),B=sc(U_,hy*sq);if(t){const ct=Math.cos(t),st=Math.sin(t);A=[0,1,2].map(j=>X[j]*ct*hx+U_[j]*st*hx);B=[0,1,2].map(j=>-X[j]*st*hy+U_[j]*ct*hy)}obb(b,c_,A,B,sc(Z,hz),p['_'+cl]??=hex(cl),0,0,ins)}}MT=0}
