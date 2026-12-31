/* =====================================================================
   NOTHING FLOATS. When a floor, a ceiling, a roof or a wall goes, what
   stood on it, hung from it or was fixed to it goes too. Furniture falls
   and tips toward the hole, tall things go over, what is under it all
   gets crushed, and an inside wall comes down with the floor it stands on.
   ===================================================================== */
const FAL=[],FA={t:0,d:0,w:0};
const faBB=o=>{const B={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const b of o.b){B.x0=Math.min(B.x0,b.x);B.x1=Math.max(B.x1,b.x+b.sx);B.y0=Math.min(B.y0,b.y);B.y1=Math.max(B.y1,b.y+b.sy);B.z0=Math.min(B.z0,b.z);B.z1=Math.max(B.z1,b.z+b.sz)}return B};
// the floors of the plan: ground, the next one up, and an attic with things in it
const FAL_=TWO?[0,8,16]:[0,8],faLv=y=>y>15.4&&TWO?2:y>7.4?1:0;
// is there still a floor here to stand on
const faGone=(x,z,l)=>{if(!l||x<0||x>42||z<0||z>26)return false;if(TWO&&l===1)return!!segAt(x,z)?.down;const t=truss[clamp(x/2|0,0,20)];return!!t&&t.down&&t.fall>.4};
const faHole=(B,l)=>{let n=0,d=0,X=0,Z=0;for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=lerp(B.x0,B.x1,(i+.5)/4),z=lerp(B.z0,B.z1,(j+.5)/4);n++;if(faGone(x,z,l)){d++;X+=x;Z+=z}}return{k:d/n,x:d?X/d:0,z:d?Z/d:0}};
/* tilt: squash first, then roll, then pitch, about the middle of the bottom. dy lifts it so its lowest corner is on the floor */
function faMat(B,a,c,sy=1){const px=(B.x0+B.x1)/2,pz=(B.z0+B.z1)/2,ca=Math.cos(a),sa=Math.sin(a),cc=Math.cos(c),sc_=Math.sin(c);let lo=1e9;for(const x of[B.x0-px,B.x1-px])for(const y of[0,(B.y1-B.y0)*sy])for(const z of[B.z0-pz,B.z1-pz]){const Y=(x*sc_+y*cc)*ca-z*sa;lo=Math.min(lo,Y)}return{x:px,y:B.y0,z:pz,sy,dy:-lo,m:[cc,-sc_,0,sc_*ca,cc*ca,-sa,sc_*sa,cc*sa,ca]}}
/* start one falling. y: where it lands. o.fl while it moves, o.ps once it lies there */
function faDrop(o,y,h,wt=0){if(o.fl)return;const B=faBB(o),w=B.x1-B.x0,d=B.z1-B.z0,t=B.y1-B.y0,cx=(B.x0+B.x1)/2,cz=(B.z0+B.z1)/2,far=B.y0-y,p=o.ps||{a:0,c:0,sy:1};let ta,tc;
  // tall and narrow goes all the way over, the rest ends up crooked. It leans toward the hole
  const sx=h?Math.sign(h.x-cx)||1:Math.random()<.5?1:-1,sz=h?Math.sign(h.z-cz)||1:Math.random()<.5?1:-1;if(t>1.7*Math.min(w,d)&&t>1.4){const r=rnd(1.62,1.3);if(w<=d){tc=-sx*r;ta=rnd(.18,-.18)}else{ta=sz*r;tc=rnd(.18,-.18)}}else{const k=clamp(3.4/Math.max(w,d),.35,1);ta=sz*rnd(.42,.10)*k;tc=-sx*rnd(.42,.10)*k}
  o.fl={w:wt,B,far,y,Y:0,v:0,a0:p.a,c0:p.c,s0:p.sy,ta,tc,ts:Math.min(p.sy,far>5?rnd(.96,.74):rnd(1,.9)),n:0,of:o.of,ch:0};o.st0=1;FAL.push(o);objDirty=true}
// something heavy came down on it
function faCrush(o,k=1){if(o.fl||o.cr||o.d.n==='Stairs')return;const B=faBB(o),t=B.y1-B.y0;if(t<.5)return;o.cr=1;faDrop(o,B.y0,null,rnd(.35));const f=o.fl;f.far=0;f.ts=Math.min(f.ts,o.d.metal?rnd(.9,.7):rnd(.78,.5)*k+(1-k)*.3);if(t<=1.7*Math.min(B.x1-B.x0,B.z1-B.z0)){f.ta*=.5;f.tc*=.5}}
/* look over everything after something gave way */
function faCheck(){const sup=[];
  for(const o of objs){if(o.fl||o.hideV)continue;const B=faBB(o),l=faLv(B.y0+.4),L=FAL_[l]??0,cx=(B.x0+B.x1)/2,cz=(B.z0+B.z1)/2;if(cx<-.5||cx>42.5||cz<-.5||cz>26.5||B.y0<-1.5)continue;const H=faHole(B,l),base=B.y0-L,st=o.d.n==='Stairs'||B.y1-B.y0>7&&base<.6;if(st&&l===0)continue;
    const down=()=>{let k=l;while(k>0&&faHole(B,k).k>=.45)k--;return FAL_[k]+(k<l?rnd(.7,.1):.02)};
    if(H.k>=.45){faDrop(o,down(),H,rnd(.25));continue}
    if(base<.75)continue;
    // it is up off the floor: standing on something, fixed to a wall, or hanging from the ceiling
    const on=objs.find(e=>{if(e===o||e.fl)return false;const b=e.bb||(e.bb=faBB(e));return Math.abs(b.y1-B.y0)<.5&&b.x0<cx+.3&&b.x1>cx-.3&&b.z0<cz+.3&&b.z1>cz-.3||e.ps&&Math.hypot((b.x0+b.x1)/2-cx,(b.z0+b.z1)/2-cz)<1.6&&b.y1>B.y0-.6&&b.y0<B.y0-.6});if(on){if(on.ps||on.cr)sup.push([o,on]);continue}
    if(B.y1>L+6.2&&faHole(B,l+1).k>.4){faDrop(o,down(),null,rnd(.3));continue}
    let up=0,dn=0;for(const q of WSEC){if((q.lv?1:0)!==Math.min(l,1)&&TWO)continue;const p=wsXZ(q,0),a=q.a,lu=Math.hypot(...a.U)||1,dx=cx-p[0],dz=cz-p[2],u=(dx*a.U[0]+dz*a.U[2])/lu,n=Math.abs(dx*a.N[0]+dz*a.N[2]),hw=Math.abs(a.N[0])>.5?(B.x1-B.x0)/2:(B.z1-B.z0)/2;if(u>q.u0-.4&&u<q.u1+.4&&n-hw<.9){if(q.st>1)dn++;else{let a_=0,b_=0;const hu=(Math.abs(q.a.N[0])>.5?B.z1-B.z0:B.x1-B.x0)/2,ym=TWO&&l?B.y0-8+(q.v0||0):B.y0;eachPx(q.a,u-hu-1,u+hu+1,Math.max(q.v0,B.y0-1),Math.min(q.v1,B.y1+1),j=>{if(q.a.cov[j])return;b_++;if(q.a.mask[j*2])a_++});b_>8&&a_/b_>.72?dn++:up++}}}
    if(dn&&!up)faDrop(o,down(),null,rnd(.2))}
  // what stood on a table that went over goes with it
  for(const[o,e]of sup)if(!o.fl){const B=faBB(o);faDrop(o,(FAL_[faLv(B.y0+.4)]??0)+.02,{x:B.x0+rnd(2,-2),z:B.z0+rnd(2,-2)},rnd(.3,.1))}
  // an inside wall upstairs stands on the floor under it
  if(TWO)for(const q of WSEC){if(q.ext||!q.lv||q.st>1||q.fw)continue;let n=0,d=0,X=0,Z=0;for(let i=0;i<6;i++){const p=wsXZ(q,lerp(q.u0,q.u1,(i+.5)/6)),x=clamp(p[0],.5,41.5),z=clamp(p[2],.5,25.5);n++;if(segAt(x,z)?.down)d++}if(d/n>=.34){q.fw=1;const p=wsXZ(q,(q.u0+q.u1)/2),a=segAt(clamp(p[0]+q.a.N[0]*2.5,.5,41.5),clamp(p[2]+q.a.N[2]*2.5,.5,25.5))?.down;later(rnd(.7,.15),()=>{if(q.st<2)wsFall(q,{s:a?1:-1})})}}
  faSliver();
  // glass does not stay up in a wall that is gone
  for(const w of wins){if(w.open||w.xw)continue;const a=P[w.p];let n=0,g=0;eachPx(a,w.u0-.9,w.u1+.9,Math.max(0,w.v0-.9),w.v1+.9,(j,x,y)=>{const u=(x+.5)/PP,v=(y+.5)/PP;if(u>w.u0-.05&&u<w.u1+.05&&v>w.v0-.05&&v<w.v1+.05||a.cov[j])return;n++;if(a.mask[j*2])g++});if(n>8&&g/n>.62){w.open=true;bang(.4,2400)}}
  // dormers and high windows go when the roof they sit in goes
  for(const x of XW){if(x.gone||x.s[1]<(TWO?FH-1:7.6))continue;const k=clamp(x.s[0]/2|0,0,20);let n=0,d=0;for(let e=-1;e<=1;e++)if(truss[k+e]){n++;if(truss[k+e].down&&truss[k+e].fall>.4)d++}if(d/n>.5){if(!x.open)xwBreak(x);x.gone=1}}
  }
// after a floor bay or a stretch of roof landed: what was under it
function faUnder(x0,x1,z0,z1,l,k){for(const o of objs){const B=faBB(o),cx=(B.x0+B.x1)/2,cz=(B.z0+B.z1)/2;if(faLv(B.y0+.4)!==l||cx<x0-.4||cx>x1+.4||cz<z0||cz>z1)continue;if(Math.random()<k)faCrush(o,k)}}
const faSoon=(t=.12)=>{FA.t=FA.t>0?Math.min(FA.t,t):t;FA.d=3};
function faStep(dt){if(FA.d>0){if((FA.t-=dt)<=0){FA.d--;FA.t=FA.d?.8:0;faCheck()}}
  for(let i=FAL.length-1;i>=0;i--){const o=FAL[i],f=o.fl;if(!objs.includes(o)){FAL.splice(i,1);continue}if(f.w>0){f.w-=dt;continue}f.t=(f.t||0)+dt;
    if(f.far>.05){f.v+=30*dt;f.Y=Math.min(f.far,f.Y+f.v*dt);f.k=clamp(f.Y/f.far,0,1)**1.5*.75}else f.k=.0;
    if(f.Y>=f.far-.001){f.e=(f.e||0)+dt*(f.far>1?6:3.4);f.k=Math.max(f.k,Math.min(1,(f.far>.05?.75:0)+f.e*(f.far>.05?.25:1)));if(!f.hit){f.hit=1;faHit(o,f)}if(f.e>=1){FAL.splice(i,1);faRest(o,f)}}}}
function faHit(o,f){const B=f.B,m=Math.min(1,(B.x1-B.x0)*(B.z1-B.z0)*(B.y1-B.y0)/60),big=f.far>3;if(big&&simT-(FA.b||0)>.12){FA.b=simT;bang(.25+m*.6,o.d.metal?620:190)}if(big)for(let k=0;k<(small_?1:2);k++)puff(0,rnd(B.x1,B.x0),f.y+.4,rnd(B.z1,B.z0),rnd(4,-4),rnd(2),rnd(4,-4),rnd(1,.4),rnd(2.6,1.2),rnd(3,1.4),.4,.2,0,0,.1);
  const n=big?small_?2:4:1;for(let k=0;k<n;k++){const c=o.b[Math.random()*o.b.length|0];bitOf(rnd(B.x1,B.x0),f.y+rnd(1,.3),rnd(B.z1,B.z0),[rnd(5,-5),rnd(5,1),rnd(5,-5)],'#'+c.c.map(v=>Math.round(clamp(v,0,1)*255).toString(16).padStart(2,'0')).join(''),rnd(1.1,.3),.08,rnd(.8,.2),o.d.metal?'metal':'wx')}
  // the fire that was on it comes along
  if(f.far>3)for(const v of vics)if(v.st==='in'&&v.x>B.x0-.8&&v.x<B.x1+.8&&v.z>B.z0-.8&&v.z<B.z1+.8&&v.y<f.y+3&&!v.hitR){v.hitR=true;v.still=0;hurt(v,'sheet')}}
function faRest(o,f){const dy=-f.far;o.y+=dy;for(const k of['y0','y1'])if(o[k]!=null)o[k]+=dy;for(const b of o.b){b.y+=dy;b.oy+=dy;b.i=cellAt(b.x+b.sx/2,b.y+b.sy/2,b.z+b.sz/2)}o.ps={a:f.ta,c:f.tc,sy:f.ts};o.bb=null;o.fl=null;o.oy=null;objDirty=true;if(f.far>1)faSoon(.3)}
// one on its way down, drawn on its own
function faDraw(b){for(const o of FAL){const f=o.fl;if(!f||o.hideV)continue;const k=f.k||0,Y=f.B.y0-f.Y;if(camM==='lab'&&cutLv===1&&Y>7.4)continue;const T=faMat(f.B,lerp(f.a0,f.ta,k),lerp(f.c0,f.tc,k),lerp(f.s0,f.ts,k));T.dy-=f.Y;oT=T;if(KWP&&o.of){WMD=2;oX=o.of.x;oZ=o.of.z;oA=o.of.a;oC=o.of.c;if(f.oy1==null)f.oy1=furnFit(f.B.x0,f.B.x1,f.B.z0,f.B.z1,o.y-f.far).y;oY=lerp(o.of.y,f.oy1,f.far>.05?f.Y/f.far:0)}
    for(const q of o.b){const i=q.i;shape(b,q,i>=0?clamp(cC[i],0,1):0)}oT=null;WMD=0;oA=oC=1}}

// true close to a wall that is still standing on that floor
function faWalls(lv,x0,x1){const W=[];for(const q of WSEC){if(q.st>1||TWO&&(q.lv?1:0)!==lv)continue;const a=wsXZ(q,q.u0),b=wsXZ(q,q.u1),r=[Math.min(a[0],b[0])-.8,Math.max(a[0],b[0])+.8,Math.min(a[2],b[2])-.8,Math.max(a[2],b[2])+.8];if(r[1]>x0&&r[0]<x1)W.push(r)}return(x,z)=>W.some(r=>x>r[0]&&x<r[1]&&z>r[2]&&z<r[3])}
/* what is left between two sections that both came down, or over a floor that is gone, has nothing to stand on */
function faSliver(){for(const q of WSEC){if(q.st<3)continue;const a=q.a,mas=wsMas()&&q.ext;for(const[e,u]of[[q.L,q.u0],[q.R,q.u1]]){if(e&&e.st<3||(q.sv??=new Set()).has(u))continue;q.sv.add(u);const v0=q.v0+(q.lv?0:(mas?2.2:1.2));eachPx(a,Math.max(0,u-1),Math.min(a.w,u+1),v0,q.v1,j=>{a.mask[j*2]=255;a.fr[j]=255});a.dm=true;touch(a)}if(q.lv&&!q.sb){let d=0;for(let i=0;i<4;i++){const p=wsXZ(q,lerp(q.u0,q.u1,(i+.5)/4));if(segAt(clamp(p[0],.5,41.5),clamp(p[2],.5,25.5))?.down)d++}if(d>1){q.sb=1;eachPx(a,Math.max(0,q.u0-.3),Math.min(a.w,q.u1+.3),q.v0,q.v1,j=>{a.mask[j*2]=255;a.fr[j]=255});a.dm=true;touch(a)}}}}
