/* =====================================================================
   FIGHTING FIRE THAT IS THROUGH THE ROOF. Once it has burned its own way
   out, nobody goes up there to cut: the deck around the hole is what is
   burning. Anybody already up comes down. It gets hit from outside: deck
   guns, the aerial, and hose lines in the yard, over the eave and down
   into the hole.
   ===================================================================== */
const RFX={w:0,n:0,say:-99};
// burned through somewhere no crew cut
const rfHot=()=>!OVER&&RFB.n>=3&&RFB.T>300&&hrrS>.3,rfThru=()=>rfHot()&&(RFX.n>=5||RFB.on&&RFX.n>=3),rfOwn=(x,z)=>RVH.some(h=>Math.hypot(h.x-x,h.z-z)<Math.max(h.hu,h.hv)*1.25+2);
function rfCount(){let n=0;for(const k of RFB.L)if(!rfOwn(k%42+.5,(k/42|0)+.5))n++;RFX.n=n}
// the hottest opening, or the near one of two that are about the same
function rfSpot(from){if(!rfHot())return null;let b=null,bs=-1e9;for(const k of RFB.L){const x=k%42+.5,z=(k/42|0)+.5;let t=0;for(let y=topA[k/42|0];y>=Math.max(0,topA[k/42|0]-6);y--)t=Math.max(t,T[at(k%42,y,k/42|0)]);const s=t-Math.hypot(x-from[0],z-from[2])*5-Math.hypot(x-RFB.x,z-RFB.z)*4;if(s>bs){bs=s;b=[x,roofY(clamp(z,0,26))+.3,z]}}if(b)b.rf=1;return b}
// did the player point at it: the flames themselves, or the roof or rooms right by the hole
function rfAimed(o,d,p){if(!rfHot())return false;const q=wrpA([RFB.x,roofY(clamp(RFB.z,0,26))+RFB.h*.4,RFB.z]),r=q.map((v,j)=>v-o[j]),k=r[0]*d[0]+r[1]*d[1]+r[2]*d[2];if(k>0&&Math.hypot(...r.map((v,j)=>v-d[j]*k))<5+RFB.h*.45)return true;return!!p&&RFB.L.some(k=>Math.hypot(k%42+.5-p[0],(k/42|0)+.5-p[2])<6)}
// a drop on its way through the flames or down the hole
function rfDrop(q,x,y,z){if(x<-1||x>43||z<-1||z>27)return false;const ry=roofY(clamp(z,0,26));if(y>ry+RFB.h+2||y<ry-1.6)return false;RFX.w=Math.min(1,RFX.w+q.m*.0016);if(Math.random()<.10)puff(-1,x,y,z,rnd(3,-3),rnd(6,2),rnd(3,-3),rnd(1.1,.5),rnd(3,1.6),rnd(1.2,.6),.2,0,0);if(y>ry+2.4)return false;
  let b=-1;for(let j=-2;j<3&&b<0;j++)for(let i=-2;i<3;i++){const X=(x|0)+i,Z=(z|0)+j;if(X>=0&&X<42&&Z>=0&&Z<26&&sky[Z*42+X]>.3){b=Z*42+X;break}}if(b<0)return false;
  const X=b%42,Z=b/42|0,m=q.m*(q.k===2?.35:1);for(let y0=topA[Z],n=0;n<13&&y0>=0;n++,y0--)for(const[i,j,f]of[[0,0,1],[1,0,.5],[-1,0,.5],[0,1,.5],[0,-1,.5]]){if(X+i<0||X+i>41||Z+j<0||Z+j>25)continue;const c=at(X+i,y0,Z+j);chill(c,430*m*f);cW[c]=Math.min(2.5,cW[c]+.16*m*f);cT[c]*=1-.13*m*f;G[c]*=1-.12*m*f;F[c]*=1-.16*m*f}
  return Math.random()<.55}
/* ---------- a hose crew in the yard ---------- */
// true while they are working on the roof fire, so nothing else moves them
function rfLine(t,dt){const o=t.o,m=t.men[0];if(o.rf&&!rfHot()){if((o.rfe=(o.rfe||0)+dt)<3)return true;t.flow=null;say(`${t.n}: fire through the roof is knocked down.`,'',0,3);finish(t);return true}
  if(!rfHot()||t.pack||t.src===SPS||SCN?.road||inside(m)||m.lv||m.y>7||m.rw)return false;if(!o.rf){if(o.rfd||RFB.h<3.5||!t.line||!water_(t)||allMen().some(q=>inside(q)))return false}else o.rfe=0;
  const S=rfSpot([m.x,m.y+3,m.z]);if(!S)return false;
  // far enough back to see over the eave, close enough to reach
  const gap=Math.max(0,m.z-26,-m.z,m.x-42,-m.x),need=S[1]*.75+3,d=Math.hypot(S[0]-m.x,S[2]-m.z);if(gap<need-3||d>66){const s=m.z<0?-1:1,x=clamp(S[0]+((t.no%3)-1)*7,-8,50),z=s>0?26+need+1:-need-1;t.flow=null;if(!(leadTo(t,x,z,2.5,dt)||Math.hypot(m.x-x,m.z-z)<4)&&(o.rfp=(o.rfp||0)+dt)<16)return true}
  if(!o.rfs){o.rfs=1;say(`${t.n}: fire is through the roof. Hitting it from outside${o.rf?'':' before we go in'}.`,'',0,3)}
  spray(t,S,dt,0);if(!o.rf&&(o.rft=(o.rft||0)+dt)>32)o.rfd=1;return true}
/* ---------- streams that stay on it as it moves ---------- */
function rfKeep(d,from,dt){if(!d?.rf||!d.g)return;if((d.rt=(d.rt||0)-dt)<0){d.rt=1;const s=rfSpot(from);if(s)d.g=s}}
// a crew standing in the yard with nothing to do puts its line on it without being told. An order moves them
function rfSelf(dt){if(!OWN||SCN||OW.ph!=='run'||(RFX.sf=(RFX.sf||0)-dt)>0)return;RFX.sf=1;if(!rfThru()||RFB.h<4||allMen().some(inside))return;const H=teams.filter(q=>q.kd==='hose'&&q.rig?.st==='on'&&q.rig.k!=='bru'&&!q.don),on=H.filter(q=>q.o?.rf||q.o?.rfs&&q.flow).length;if(on>1)return;const t=H.find(q=>!q.o&&!q.men.some(m=>inside(m)||m.y>4)&&!(q.rfn>simT));if(!t)return;t.rfn=simT+20;const a=t.auto;give(t,{k:'attack',hose:1,rf:1,self:1});t.auto=a;say(`${t.n} is putting a line on the fire through the roof.${AUTO?'':' Give an order to move them.'}`,'',0,3)}
function rfTick(dt){RFX.w*=Math.exp(-dt/1.7);rfSelf(dt);if(aer?.pipe?.au&&!aer.pipe.rf&&RFB.h>6){const s=rfSpot(aerTip()||[21,30,60]);if(s){aer.pipe.g=s;aer.pipe.rf=1;say('Command to Ladder 1: put the master stream on the fire through the roof.','',0,4)}}}
