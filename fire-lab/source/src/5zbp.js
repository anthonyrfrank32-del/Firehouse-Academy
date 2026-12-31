/* =====================================================================
   SELECT ANYTHING TO BURN. In Host you can point at a building, a car, a
   dumpster, a tree, a bush, a fence or a patch of grass. The call goes to
   the closest address, and the fire starts in the thing you picked.
   ===================================================================== */
let bpAt=null;
const BPT={rof:'Dumpster fire',tcn:'Trash fire',bag:'Trash fire',cbd:'Trash fire',shd:'Shed fire',wpl:'Wood pile fire',fwd:'Fence fire',fpk:'Fence fire',frl:'Fence fire',bsh:'Brush fire',hdg:'Brush fire',brn:'Brush fire',tgr:'Grass fire',cat:'Brush fire',pal:'Rubbish fire',hbl:'Hay fire',upl:'Pole fire',lgf:'Brush fire',sap:'Tree fire',lpl:'Leaf fire',flw:'Mulch fire',gdn:'Brush fire'},bpA=n=>{const l=n==='Dog house'?'dog house':n.toLowerCase();return/s$/.test(l)&&!/(ss|bus)$/.test(l)?l:(/^[aeio]/.test(l)?'an ':'a ')+l},
 bpBr=q=>{const p=q.id[1]==='p',b=q.id[0]==='b';return{n:b?'Bushes':p?'Pine tree':'Tree',r:b?2.6:p?6:9,h:b?3.4:p?36:32,t:!b}};
// how well the ground burns at a spot on the plan: 0 is pavement, water or bare dirt
const GRCL=[.24,.70,1,.80,0,.92,.16,.05,0,.12,.36,.05,0];
function grVal(gx,gz){if(!(gx>0&&gz>0&&gx<WXM&&gz<WZM))return 0;const w=((gz/5|0)*WMP.w+(gx/5|0))*4,D=WMP.d;if(D[w]>60||D[w+1]>110||D[w+2]>110||wRd(gx,gz,0)<1)return 0;const s=wRd(gx,gz,1);if(s<0&&s>-8)return 0;return GRCL[Math.round(D[w+3]/20)]??.3}
// where a tap meets the ground, hills included
function bpGround(o,d){if(d[1]>-.02)return null;let h=0,p=null,t=0;for(let i=0;i<9;i++){t=(G0+h-o[1])/d[1];p=[o[0]+d[0]*t,G0+h,o[2]+d[2]*t];const g=wG(p[0]+WO[0],p[2]+WO[1]),n=hilM(g[0],g[1]);if(Math.abs(n-h)<.4){p.g=g;break}h=(h+n)/2;p.g=g}p.t=t;return p}
// the thing under your finger: a prop, a car, a tree, a bush
function bpThing(o,d,G){const tol=(matchMedia('(pointer:coarse)').matches?1.5:.7)*Math.max(.6,orb.z*.55);let b=null,s=1e9;const at=(x,y,z,r,h,tr)=>{let m=1e9,T=0;for(const[f,k]of tr?[[.12,.16],[.45,.6],[.7,.62],[.9,.3]]:[[.2,.8],[.7,.8]]){const p=[x-o[0],y+h*f-o[1],z-o[2]],t=p[0]*d[0]+p[1]*d[1]+p[2]*d[2];if(t<0)continue;const l=Math.hypot(p[0]-d[0]*t,p[1]-d[1]*t,p[2]-d[2]*t)-r*k;if(l<m){m=l;T=t}}return[m,T]},
  see=(q,x,y,z,r,h,tr)=>{const[m,t]=at(x,y,z,r,h,tr);if(m>tol)return;const v=m<=0?t*.02-10+(tr?3:0):m*4+(tr?3:0);if(v<s){s=v;b={...q,t,x,y,z,r,h}}};
  const X=G[0]+WO[0],Z=G[2]+WO[1];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const c=LWC.get((Math.floor(X/LWS)+i+64)*512+Math.floor(Z/LWS)+j+64);if(c)for(const id in c){const M=LWM[id],B=BRN[M.n];if(!B||!lwOn(M.n))continue;const a=c[id];for(let k=0;k<a.length;k+=4)if(a[k+1]>-100)see({n:M.n,v:M.v,a:a[k+3],nm:B.n,X:a[k],Z:a[k+2],k:'lw',car:B.car},a[k]-WO[0],G0+a[k+1],a[k+2]-WO[1],B.r,B.h)}}
  for(const q of WI)if(q.k==='t'&&Math.abs(q.x-X)<190&&Math.abs(q.z-Z)<190&&!/^rock/.test(q.id)&&!q.hl){const B=bpBr(q);see({n:'wi',nm:B.n,X:q.x,Z:q.z,k:'wi'},q.x-WO[0],G0+(q.y||0),q.z-WO[1],B.r,B.h,B.t)}return b}
// the address a crew would be sent to for something standing at that spot
function bpNear(X,Z){let b=-1,bd=1e9;for(const h of WI){if(h.adr==null)continue;const dx=X-h.x,dz=Z-h.z;if(Math.abs(dx)>270||Math.abs(dz)>270)continue;const S=Math.sin(h.a),C=Math.cos(h.a),x=dx*C-dz*S,z=26+dx*S+dz*C;if(Math.abs(x)>205||z<-125||z>165)continue;const l=Math.abs(x)*.8+Math.abs(z-10)-(h.adr===OWA&&OW.rdy?70:0);if(l<bd){bd=l;b=h.adr}}return b}
// a tap in Host. gives back what goes in the bar at the bottom, or null when a building should answer
function bpTap(o,d,tb){const G=bpGround(o,d);if(!G)return null;const q=bpThing(o,d,G);let P=null,m=null;if(q&&q.t<tb+3){P={k:q.k,n:q.n,v:q.v,a:q.a,X:q.X,Z:q.Z,nm:q.nm,car:q.car?1:0};m={p:[q.x,q.y+.2,q.z],r:Math.max(3,q.r+1)}}else if(tb<1e8)return null;else{const v=grVal(G.g[0],G.g[1]);if(!(v>.15))return{n:'That will not burn',s:wWet(G.g[0],G.g[1])?'Water. Tap something else.':'Pavement and bare ground do not burn. Tap grass, a tree, a car, a building or anything else.'};P={k:'gr',n:'gr',X:G[0]+WO[0],Z:G[2]+WO[1],nm:v>.8?'Woods and brush':v>.6?'Tall grass':'Grass'};m={p:[G[0],G[1]+.2,G[2]],r:9}}
  /* kept as a place on the plan, because the ground is laid out fresh around every address */{const g=wG(P.X,P.Z);P.gx=g[0];P.gz=g[1];if(P.a!=null)P.a-=wYaw(g[0],g[1],0)}mark={...m,t:60};const i=bpNear(P.X,P.Z);return i<0?{n:P.nm,s:'Too far from any address for a crew to reach. Pick something closer to a road.'}:{i,bp:P,n:P.nm,s:'Near '+wname(WAD[i])}}
// the pick, once that address is ready. Called by outPick after everything around it is listed
function bpOut(){const P=BPQ;BPQ=null;{const p=wF(P.gx,P.gz);P.X=p[0];P.Z=p[1]}bpAt=[P.X-WO[0],P.Z-WO[1]];if(P.k==='gr'){const x=P.X-WO[0],z=P.Z-WO[1];return[['gr',P.nm==='Woods and brush'?'Brush fire':'Grass fire',P.nm==='Woods and brush'?'brush on fire in the woods. It is moving':'a grass fire. It is moving'],1,null,[x,z]]}
  const find=()=>{let b=null,m=12;for(const e of EV){if((e.M?.n||e.k)!==P.n)continue;const l=Math.hypot(e.X+WO[0]-P.X,e.Z+WO[1]-P.Z);if(l<m){m=l;b=e}}return b};let b=find();
  // small things are set out again around every address, so put the one that was picked back where it stood
  if(!b&&P.k==='lw'){const c=LWC.get(lwK_(P.X,P.Z)),id=P.n+'~'+(P.v||0);if(c?.[id]&&!Array.isArray(c[id]))c[id]=Array.from(c[id]);lwAdd(P.n,P.v||0,P.X,P.Z,wYaw(P.gx,P.gz,P.a||0),hilM(P.gx,P.gz));evBuild();b=find()}if(!b)return null;const c=b.B.car,n=b.B.n;return[[c?'car':P.n,c?'Vehicle fire':BPT[P.n]||(b.k==='wi'?n==='Bushes'?'Brush fire':'Tree fire':n+' fire'),bpA(n)+' on fire'],1,[b]]}
// grass at one exact spot
function bpGrass(p){const g=GR;let b=-1,m=60;for(let k=0;k<g.G.length;k++)if(g.G[k]>.08&&!g.D[k]){const q=grXY0(k),l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(l<m){m=l;b=k}}if(b<0)return false;if(grDry()<.4)wetG=0;for(const j of[0,1,-1,GRX,-GRX])if(g.G[b+j]>.05){g.F[b+j]=j?.45:.7;g.M[b+j]=Math.max(g.M[b+j],1.6)}g.n=1;return true}
