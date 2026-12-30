/* =====================================================================
   FIRE OUT THE ROOF. Once there is a hole up there with fire under it the
   roof is the easiest way out for the heat, so the flames come through and
   stand over the building. How tall they stand comes from how much is
   burning and how big the hole is. An attic that lights off all at once
   blows its own hole.
   ===================================================================== */
const RFB={on:0,h:0,n:0,t:0,L:[],T:0,x:21,z:13};
function rfBlow(dt){rfTick(dt);if(OVER||!skyL.length||hrrS<.8){if(RFB.n&&hrrS<.3||!skyL.length)RFB.n=0;RFB.h=Math.max(0,RFB.h-dt*9);if(!skyL.length)RFB.on=0;return}
  if((RFB.t-=dt)<0){RFB.t=.35;const L_=RFB.L;L_.length=0;let m=0,X=0,Q=0,w=0;for(const k of skyL){if(sky[k]<.3)continue;const x=k%42,z=k/42|0;let t=0;for(let y=topA[z];y>=Math.max(0,topA[z]-7);y--)t=Math.max(t,T[at(x,y,z)]);if(t>300){L_.push(k);m=Math.max(m,t);X+=x*t;Q+=z*t;w+=t}}if(w){RFB.x=X/w+.5;RFB.z=Q/w+.5}RFB.T=m;RFB.n=L_.length;rfCount()}
  const n=RFB.n;if(n<4||RFB.T<340){if(n<2||RFB.T<250)RFB.on=0;RFB.h=Math.max(0,RFB.h-dt*7);return}
  // flame height for a fire this size over an opening this wide
  const D=Math.sqrt(n*.0929*4/3.1416),q=hrrS*1000*Math.min(1,.3+n*.012)*Math.min(1,(RFB.T-280)/260),H=clamp((.235*Math.pow(q,.4)-.72*D)*3.28,5,TWO?34:30)*(1-.82*RFX.w);RFB.h+=(H-RFB.h)*Math.min(1,dt*1.1);
  if(!RFB.on&&n>=9){RFB.on=1;if(simT-(RFB.s??-99)>150){RFB.s=simT;rfPuff(1.5);bang(.8,130);bang(.5,420);shake=Math.max(shake||0,.45);say(`Fire blew through the roof. Flames are ${Math.max(10,Math.round(H/5)*5)} feet over it.`,'rfb',60,6)}}
  const h=RFB.h,wx=Math.sin(windDir)*wind*.45,wz=-Math.cos(windDir)*wind*.45,L_=RFB.L;let c=dt*Math.min(110,26+n*1.2)*clamp(h/15,.55,1.5)*(small_?.62:1);
  // one body of fire, wide where it leaves the deck and pulled together toward the tip
  while(c>0){if(Math.random()>c)break;c--;const k=L_[Math.random()*L_.length|0],lo=Math.random()<.42,u=lo?0:Math.pow(Math.random(),1.8),g=u*.62+.12,x=lerp(k%42+Math.random(),RFB.x,g),z=lerp((k/42|0)+Math.random(),RFB.z,g),l=rnd(1,.55);puff(1,x+wx*u*.7,roofY(clamp(z,0,26))+(lo?rnd(.4,-1.6):rnd(1.2,-.8))+u*h*.6,z+wz*u*.7,wx*.45+rnd(1,-1),h*(lo?rnd(.2,.06):rnd(.42,.2))/l,wz*.45+rnd(1,-1),rnd(4.6,2.7)*clamp(.5+h*.03,.7,1.4)*(1-u*.42),rnd(1,.1),l,1,0,0,rnd(1,.7))}
  if(Math.random()<dt*Math.min(9,2+n*.08)){const k=L_[Math.random()*L_.length|0],x=k%42,z=k/42|0;puff(0,x,roofY(z)+h*rnd(.95,.6),z,wx*.6+rnd(1.5,-1.5),rnd(15,9),wz*.6+rnd(1.5,-1.5),rnd(3.4,2),rnd(5,3),rnd(8,5),.86,.96,0,0,.12)}
  if(Math.random()<dt*Math.min(20,4+h*.6)){const k=L_[Math.random()*L_.length|0];spark(k%42,roofY(k/42|0)+rnd(h*.6),k/42|0,wx+rnd(4,-4),rnd(20,9),wz+rnd(4,-4),[1,.7,.25],rnd(2.6,1.1))}
  extL.push([L_[0]%42*.3+14.7,roofY(13)+h*.4,(L_[0]/42|0)*.3+9,Math.min(1.25,.35+h*.035)])}
// the burst when it first lets go
function rfPuff(s,k0){const L_=k0?[k0]:RFB.L;if(!L_.length)return;for(let n=0;n<34*s;n++){const k=L_[Math.random()*L_.length|0],x=k%42+rnd(1.5,-1.5),z=(k/42|0)+rnd(1.5,-1.5);puff(1,x,roofY(clamp(z,0,26))+rnd(1),z,rnd(6,-6),rnd(26,9)*Math.min(1.2,s),rnd(6,-6),rnd(3.8,2),rnd(3,1),rnd(1.2,.6),1,0,0,rnd(1,.75));if(n%2)spark(x,roofY(clamp(z,0,26)),z,rnd(18,-18),rnd(30,12),rnd(18,-18),[1,.72,.3],rnd(2,.7));if(n%4===0)puff(0,x,roofY(clamp(z,0,26))+2,z,rnd(7,-7),rnd(20,9),rnd(7,-7),rnd(3.6,2.2),rnd(6,3),rnd(6,3.5),.9,.96,0,0,.1)}}
// an attic that lights off all at once lifts the deck off where it is hottest
function rfPop(){if(OVER||simT-(RFB.p??-99)<25||skyN>260)return;let b=-1,s=0;for(let n=0;n<90;n++){const x=3+Math.random()*36|0,z=3+Math.random()*20|0,i=at(x,topA[z],z),v=T[i]+G[i]*300+rnd(60);if(sky[z*42+x]<.2&&v>s){s=v;b=z*42+x}}if(b<0||s<330)return;RFB.p=simT;const x=b%42,z=b/42|0,f=z>=13,r=rnd(3.8,2.4);if(pull(P[f?'roofF':'roofB'],f?x+1:43-x,f?27-z:z+1,r)){rfPuff(1.1,b);say('The attic lit off and blew a hole in the roof.','rfp',40,6)}}
