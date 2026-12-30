const isAr=n=>/[^s]s$/.test(n)||/ and /.test(n)?'are':'is',hasAv=n=>isAr(n)==='are'?'have':'has',listN=L=>L.length<2?L[0]||'':L.slice(0,-1).join(', ')+' and '+L[L.length-1];

/* =====================================================================
   AIR: one cell per cubic foot, padded by one cell all round.
   T heat above room temp (°C), S smoke, O oxygen (1 = 21%), G unburned fuel gas, V steam, F flame
   ===================================================================== */
const PX=44,PY=PYN,PZ=28,PN=PX*PY*PZ,SY=PX*PZ;
const at=(x,y,z)=>((y+1+YB)*PZ+z+1)*PX+x+1,yOf=i=>(i/SY|0)-1-YB;
const roofY=z=>FLAT?RFH:FH+Math.min(z,26-z)*.5;                // underside of the roof
let u=F32(PN),v=F32(PN),w=F32(PN),u2=F32(PN),v2=F32(PN),w2=F32(PN);
let T=F32(PN),S=F32(PN),O=F32(PN).fill(1),G=F32(PN),V=F32(PN),T2=F32(PN),S2=F32(PN),O2=F32(PN).fill(1),G2=F32(PN),V2=F32(PN);
let Kb=F32(PN),Kn=F32(PN),Kb2=F32(PN),Kn2=F32(PN);
const F=F32(PN),fx=F32(PN),fy=F32(PN),fz=F32(PN),c=F32(PN),cp=F32(PN),lk=F32(PN),inv=F32(PN),p=F32(PN),div=F32(PN),exp=F32(PN),wo=F32(PN);
let R=F32(PN),R2=F32(PN);
const room=new Int8Array(PN).fill(-1);
// solid contents in each air cell: temperature, fuel left, original fuel, rate, ignition, smoke yield, char, water
const cT=F32(PN),cM=F32(PN),c0=F32(PN),cK=F32(PN),cI=F32(PN).fill(250),cS=F32(PN),cC=F32(PN),cW=F32(PN),cY=F32(PN),qM=F32(PN),qK=new Uint8Array(PN);
const L=[],LR=[],LB=[],topA=new Int32Array(26);
for(let z=0;z<26;z++)for(let x=0;x<42;x++){const top=OVER?16:Math.max(FH+1,Math.round(roofY(z+.5)));topA[z]=top-1;
  for(let y=BZ&&x>=BZ.x0&&x<BZ.x1&&z>=BZ.z0&&z<BZ.z1?-8:0;y<top;y++){const i=at(x,y,z);L.push(i);((x+y+z)&1?LR:LB).push(i);room[i]=y>=8?5:y<0?6:HOUSE.rooms.findIndex(r=>!r.attic&&!r.bs&&x>=r.x0&&x<r.x1&&z>=r.z0&&z<r.z1)}}
const cellAt=(x,y,z)=>{if(x<0||z<0||y<-YB||x>=42||z>=26||y>=PY-2-YB)return-1;const i=at(x|0,Math.floor(y),z|0);return room[i]<0?-1:i};

/* ---------- panels: every flat surface with its own cut mask, heat and char ---------- */
const PP=8,panels=[],P={};   // 8 mask pixels per foot
function panel(n,o,U,V_,wd,ht,q){const N=wd*ht,mw=wd*PP,mh=ht*PP;
  const s=(...a)=>a;const nrm=s(U[1]*V_[2]-U[2]*V_[1],U[2]*V_[0]-U[0]*V_[2],U[0]*V_[1]-U[1]*V_[0]),l=Math.hypot(...nrm);
  const lu=Math.hypot(...U),lv=Math.hypot(...V_);
  const a={n,o,U,V:V_,w:wd,h:ht,N:nrm.map(k=>k/l),lu,lv,mw,mh,mask:new Uint8Array(mw*mh*2),cov:new Uint8Array(mw*mh),vd:new Uint8Array(mw*mh),ia:new Int32Array(N).fill(-1),ib:new Int32Array(N).fill(-1),fi:new Int32Array(N).fill(-1),
    T:F32(N),M:F32(N),C:F32(N),D:F32(N),W:F32(N),A:F32(N),X:F32(N),open:F32(N),st:new Uint8Array(N*4),dm:true,ds:true,...q};
  a.M.fill(a.M0);panels.push(a);P[n]=a;return a}
const W_={conv:.045,rad:42,ign:260};
panel('front',[0,0,26],[1,0,0],[0,1,0],42,FH,{ext:1,M0:120,K:.22,...W_,kind:'wall'});
panel('rear',[42,0,0],[-1,0,0],[0,1,0],42,FH,{ext:1,M0:120,K:.22,...W_,kind:'wall'});
panel('left',[0,0,0],[0,0,1],[0,1,0],26,FH+7,{ext:1,M0:120,K:.22,...W_,kind:'wall'});
panel('right',[42,0,26],[0,0,-1],[0,1,0],26,FH+7,{ext:1,M0:120,K:.22,...W_,kind:'wall'});
panel('gdoor',[GDX,0,26.06],[1,0,0],[0,1,0],GDW,7,{ext:1,M0:1,K:0,conv:.12,rad:70,ign:9e9,kind:'steel'});
panel('roofF',FLAT?[-.02,RFH,26.02]:[-1,FH-.5,27],FLAT?[42.04/44,0,0]:[1,0,0],FLAT?[0,0,-26.04/28]:[0,.5,-1],44,14,{ext:1,M0:74,K:.4,conv:.1,rad:80,ign:265,kind:'roof'});
panel('roofB',FLAT?[42.02,RFH,-.02]:[43,FH-.5,-1],FLAT?[-42.04/44,0,0]:[-1,0,0],FLAT?[0,0,26.04/28]:[0,.5,1],44,14,{ext:1,M0:74,K:.4,conv:.1,rad:80,ign:265,kind:'roof'});
panel('ceil',[0,8,26],[1,0,0],[0,0,-1],42,26,{M0:TWO?120:78,K:0,conv:.05,rad:36,ign:225,kind:'dry',ax:'y'});
if(TWO&&!OVER)panel('ceil2',[0,16,26],[1,0,0],[0,0,-1],42,26,{M0:78,K:0,conv:.05,rad:36,ign:225,kind:'dry',ax:'y'});
panel('floor',[0,0,26],[1,0,0],[0,0,-1],42,26,{M0:1,K:0,conv:.05,rad:60,ign:9e9,kind:'floor'});
panel('wx13',[X1,0,0],[0,0,1],[0,1,0],26,8,{M0:62,K:.12,...W_,kind:'part',ax:'x'});
panel('wx29',[X2,0,0],[0,0,1],[0,1,0],26,8,{M0:62,K:.12,...W_,kind:'part',ax:'x'});
panel('wz13a',[X1,0,ZM],[1,0,0],[0,1,0],X2-X1,8,{M0:62,K:.12,...W_,kind:'part',ax:'z'});
panel('wz13b',[X2,0,ZM],[1,0,0],[0,1,0],42-X2,8,{M0:62,K:.12,...W_,kind:'part',ax:'z'});
// basement: block walls, a slab, and the first floor deck over it
if(BZ){const w_=BZ.x1-BZ.x0,d_=BZ.z1-BZ.z0,o_={ext:1,M0:1200,K:0,conv:.05,rad:42,ign:9e9,kind:'wall',bs:1};panel('bF',[BZ.x0,-8,BZ.z1],[1,0,0],[0,1,0],w_,8,o_);panel('bR',[BZ.x1,-8,BZ.z0],[-1,0,0],[0,1,0],w_,8,o_);panel('bL',[BZ.x0,-8,BZ.z0],[0,0,1],[0,1,0],d_,8,o_);panel('bD',[BZ.x1,-8,BZ.z1],[0,0,-1],[0,1,0],d_,8,o_);
 panel('bceil',[BZ.x0,0,BZ.z1],[1,0,0],[0,0,-1],w_,d_,{M0:96,K:0,conv:.05,rad:36,ign:225,kind:'dry',ax:'y',bs:1});panel('bfl',[BZ.x0,-8,BZ.z1],[1,0,0],[0,0,-1],w_,d_,{M0:1,K:0,conv:.05,rad:60,ign:9e9,kind:'floor',bs:1})}
// second floor walls: [name, axis, where, from, to]
for(const[n,ax,at_,a,e]of HOUSE.upw||[])panel(n,ax==='x'?[at_,8,a]:[a,8,at_],ax==='x'?[0,0,1]:[1,0,0],[0,1,0],e-a,8,{M0:62,K:.12,...W_,kind:'part',ax,hi:1});
const FACE={x:fx,y:fy,z:fz},STEP={x:1,y:SY,z:PX};
for(const a of panels)for(let vv=0;vv<a.h;vv++)for(let uu=0;uu<a.w;uu++){const k=vv*a.w+uu,q=a.o.map((o,j)=>o+a.U[j]*(uu+.5)+a.V[j]*(vv+.5)),e=.3;
  if(a.kind==='roof'){const x=q[0],z=q[2];if(x>0&&x<42&&z>0&&z<26)a.ia[k]=at(x|0,topA[z|0],z|0)}
  else if(a.ax){const d={x:[1,0,0],y:[0,1,0],z:[0,0,1]}[a.ax];a.ia[k]=cellAt(q[0]-d[0]*e,q[1]-d[1]*e,q[2]-d[2]*e);a.ib[k]=cellAt(q[0]+d[0]*e,q[1]+d[1]*e,q[2]+d[2]*e);if(a.ia[k]>=0&&a.ib[k]>=0)a.fi[k]=a.ib[k]}
  else if(a.kind==='floor')a.ia[k]=cellAt(q[0],q[1]+.5,q[2]);
  else a.ia[k]=cellAt(q[0]-a.N[0]*(e+(a.n==='gdoor'?.1:0)),q[1],q[2]-a.N[2]*(e+(a.n==='gdoor'?.1:0)))}

if(!HOUSE.gdoor){P.gdoor.off=P.gdoor.hideP=true;P.gdoor.ia.fill(-1)}
/* ---------- doors, windows and openings ---------- */
let doors=[],wins=[],covs=[];
const eachPx=(a,u0,u1,v0,v1,f)=>{for(let y=Math.round(v0*PP);y<Math.round(v1*PP);y++)for(let x=Math.round(u0*PP);x<Math.round(u1*PP);x++)if(x>=0&&y>=0&&x<a.mw&&y<a.mh)f(y*a.mw+x,x,y)};
let dirty=true;
function rebuild(){ // openings, cuts and burn-throughs become air paths
  for(const i of L){fx[i]=room[i-1]>=0?1:0;fy[i]=room[i-SY]>=0?1:0;fz[i]=room[i-PX]>=0?1:0;c[i]=cp[i]=0;lk[i]=room[i]===5&&(!TWO||yOf(i)>=FH)?.012:.0012}
  for(const a of panels){if(a.kind==='floor')continue;
    if(a.dm||a.dc){a.dc=false;for(let vv=0;vv<a.h;vv++)for(let uu=0;uu<a.w;uu++){let n=0;for(let y=vv*PP;y<vv*PP+PP;y++)for(let x=uu*PP;x<uu*PP+PP;x++){const j=y*a.mw+x;if(a.mask[j*2]&&!a.vd[j]){const e=a.cov[j];if(!e||covs[e].open)n++}}a.open[vv*a.w+uu]=n/(PP*PP)}}
    for(let k=0;k<a.w*a.h;k++){const f=a.open[k]*(a.kind==='roof'?1.1:1);
      if(a.ax){if(a.fi[k]>=0)FACE[a.ax][a.fi[k]]=f}
      else if(a.ia[k]>=0&&f>0){let q=windP(a);for(const n of fans)if(n.on&&n.a===a&&k%a.w+.5>n.u0-.2&&k%a.w+.5<n.u1+.2&&(k/a.w|0)<8)q+=n.psh;c[a.ia[k]]+=f;cp[a.ia[k]]+=f*q}}}
  for(const d of doors)if(!d.open){const k=(d.u0+.5|0),a=P[d.p],i=a.ia[k];if(a.ax){FACE[a.ax][a.fi[k]]=Math.max(FACE[a.ax][a.fi[k]],.012)}}
  if(ventOut&&FLAT&&!OVER)for(let x=0;x<42;x+=2){c[at(x,FH+2,0)]+=.09;c[at(x,FH+2,25)]+=.09}
  if(ventOut&&!FLAT)for(let x=0;x<42;x++){c[at(x,FH,0)]+=.11;c[at(x,FH,25)]+=.11;c[at(x,topA[13],13)]+=.1}
  for(const i of L){const s=fx[i]+fx[i+1]+fy[i]+fy[i+SY]+fz[i]+fz[i+PX]+c[i]+lk[i];inv[i]=s>1e-4?1/s:0}
  zones();dirty=false}
let wind=0,windDir=0;const fans=[];let leaking=false,leakedAt=-99;
const windP=a=>{if(!wind)return 0;const d=[Math.sin(windDir),0,-Math.cos(windDir)];const k=-(a.N[0]*d[0]+a.N[2]*d[2]);return wind*wind*.012*(k>0?k*.9:k*.4-.1)*(a.kind==='roof'?.4:1)};

/* ---------- one step of air ---------- */
const DT=1/30;let its=16;
function air(dt){
  const n=L.length;
  for(let q=0;q<n;q++){const i=L[q];if(fy[i]){const b=(T[i]+T[i-SY])*.5;v[i]+=(30*b/(b+293)-V[i]*.5+(leaking?G[i]*26:0))*dt}}
  const adv=(a,i,U,Y,Z)=>{const m=a[i],k=dt*(Math.abs(U)+Math.abs(Y)+Math.abs(Z)),s=k>.9?.9/k*dt:dt;
    return m-s*(U*(U>0?m-a[i-1]:a[i+1]-m)+Y*(Y>0?m-a[i-SY]:a[i+SY]-m)+Z*(Z>0?m-a[i-PX]:a[i+PX]-m))};
  for(let q=0;q<n;q++){const i=L[q];
    if(fx[i])u2[i]=adv(u,i,u[i],(v[i]+v[i-1]+v[i+SY]+v[i-1+SY])*.25,(w[i]+w[i-1]+w[i+PX]+w[i-1+PX])*.25)*.997;else u2[i]=0;
    if(fy[i])v2[i]=adv(v,i,(u[i]+u[i-SY]+u[i+1]+u[i+1-SY])*.25,v[i],(w[i]+w[i-SY]+w[i+PX]+w[i+PX-SY])*.25)*.997;else v2[i]=0;
    if(fz[i])w2[i]=adv(w,i,(u[i]+u[i-PX]+u[i+1]+u[i+1-PX])*.25,(v[i]+v[i-PX]+v[i+SY]+v[i+SY-PX])*.25,w[i])*.997;else w2[i]=0}
  let t=u;u=u2;u2=t;t=v;v=v2;v2=t;t=w;w=w2;w2=t;
  for(let q=0;q<n;q++){const i=L[q],a=c[i];if(a){wo[i]/=1+Math.abs(wo[i])*dt*.45}else wo[i]=0;
    div[i]=u[i+1]*fx[i+1]-u[i]*fx[i]+v[i+SY]*fy[i+SY]-v[i]*fy[i]+w[i+PX]*fz[i+PX]-w[i]*fz[i]+a*wo[i]-exp[i]-cp[i]}
  const om=1.7;
  for(let k=0;k<its;k++)for(const Q of[LR,LB])for(let q=0,m=Q.length;q<m;q++){const i=Q[q];
    p[i]+=om*((fx[i]*p[i-1]+fx[i+1]*p[i+1]+fy[i]*p[i-SY]+fy[i+SY]*p[i+SY]+fz[i]*p[i-PX]+fz[i+PX]*p[i+PX]-div[i])*inv[i]-p[i])}
  const M=17;
  for(let q=0;q<n;q++){const i=L[q],k=p[i];
    if(fx[i])u[i]=clamp(u[i]-k+p[i-1],-M,M);if(fy[i])v[i]=clamp(v[i]-k+p[i-SY],-M,M);if(fz[i])w[i]=clamp(w[i]-k+p[i-PX],-M,M);
    if(c[i])wo[i]=clamp(wo[i]+k-cp[i]/c[i],-24,24)}
  // carry heat, smoke, oxygen, fuel gas and steam through open faces only
  for(let q=0;q<n;q++){const i=L[q];
    let a=u[i]*fx[i],b=-u[i+1]*fx[i+1],d=v[i]*fy[i],e=-v[i+SY]*fy[i+SY],g=w[i]*fz[i],h=-w[i+PX]*fz[i+PX],o=-wo[i]*c[i];
    a=a>0?a*dt:0;b=b>0?b*dt:0;d=d>0?d*dt:0;e=e>0?e*dt:0;g=g>0?g*dt:0;h=h>0?h*dt:0;o=o>0?o*dt:0;
    // light turbulent mixing
    const m=.01;a+=m*fx[i];b+=m*fx[i+1];g+=m*fz[i];h+=m*fz[i+PX];
    let s=a+b+d+e+g+h+o;if(s>.95){const k=.95/s;a*=k;b*=k;d*=k;e*=k;g*=k;h*=k;o*=k;s=.95}
    const r=1-s,I=i+1,D=i-SY,E=i+SY,Y=i-PX,Z=i+PX,A=i-1;
    T2[i]=T[i]*r+T[A]*a+T[I]*b+T[D]*d+T[E]*e+T[Y]*g+T[Z]*h;
    S2[i]=S[i]*r+S[A]*a+S[I]*b+S[D]*d+S[E]*e+S[Y]*g+S[Z]*h;
    Kb2[i]=Kb[i]*r+Kb[A]*a+Kb[I]*b+Kb[D]*d+Kb[E]*e+Kb[Y]*g+Kb[Z]*h;
    Kn2[i]=Kn[i]*r+Kn[A]*a+Kn[I]*b+Kn[D]*d+Kn[E]*e+Kn[Y]*g+Kn[Z]*h;
    G2[i]=G[i]*r+G[A]*a+G[I]*b+G[D]*d+G[E]*e+G[Y]*g+G[Z]*h;
    V2[i]=V[i]*r+V[A]*a+V[I]*b+V[D]*d+V[E]*e+V[Y]*g+V[Z]*h;
    O2[i]=O[i]*r+O[A]*a+O[I]*b+O[D]*d+O[E]*e+O[Y]*g+O[Z]*h+o}
  t=T;T=T2;T2=t;t=S;S=S2;S2=t;t=Kb;Kb=Kb2;Kb2=t;t=Kn;Kn=Kn2;Kn2=t;t=G;G=G2;G2=t;t=V;V=V2;V2=t;t=O;O=O2;O2=t;
}

/* ---------- burning, radiation and heat into fuel ---------- */
const stat=RN.map(()=>({top:0,low:0,o:1,F:0,flux:0,flash:false,lv:[0,0,0,0,0],g:0,s:0,b:0,n:0,v:0,cf:0,rich:-99,pf:0}));
let hrr=0,hrrS=0,step=0,simT=0,maxP=0,glowN=0;const hot=[];
// a real contents fire grows with the square of time. This holds a new fire near that curve until it has the room
const growQ=t=>.6+.00011*t*t;const FBK=new Float32Array(T.length); // foam or powder clinging to a surface
let grT=0,LEAK=.008;
function fire(dt,gdt){let fq=1;if(gdt<dt*.9&&hrrS>growQ(grT))fq=Math.max(.12,(growQ(grT)/hrrS)**2);const gq=dt/gdt; // gdt: growth clock for solids, runs faster in time lapse
  let burned=0;hot.length=0;const n=L.length;
  for(let q=0;q<n;q++){const i=L[q];let t=T[i];const g0=G[i];
    if(t<=230&&g0>(t>35?.045:.11)&&(F[i-1]*fx[i]>.12||F[i+1]*fx[i+1]>.12||F[i-SY]*fy[i]>.12||F[i+SY]*fy[i+SY]>.12||F[i-PX]*fz[i]>.12||F[i+PX]*fz[i+PX]>.12))t=T[i]=330; // flash through vapor
    let r=0;if(g0>.001&&t>230&&V[i]<1.15){const om=clamp(.72-t/1500,.14,.66),o=O[i]-om;if(o>0){r=Math.min(g0*Math.min(.45,8*dt)*(o>.2?1:o/.2)*(V[i]>.25?clamp(1.15-V[i],0,.9)/.9:1),O[i]*.4);G[i]-=r;O[i]-=r;T[i]=Math.min(1080,t+1500*r);const sm=r*(.16+1.1*(1-O[i]));S[i]+=sm;Kb[i]+=sm*(.55+.45*(1-O[i]))}}
    burned+=r;const f=r*18;F[i]=f>F[i]?F[i]*.3+f*.7:F[i]*.72+f*.28;exp[i]=r?Math.min(7,1500*r/(t+293)/dt*.24):0;
    if(F[i]>.06)hot.push(i);
    // radiation field
    if(O[i]<.9)O[i]+=(.9-O[i])*LEAK*dt; // no house is airtight
    const T4=(T[i]+20)*.001,e=T4*T4*T4*T4*(.1+Math.min(.9,S[i]*1.3))+F[i]*.34;
    const a=fx[i],b=fx[i+1],d=fy[i],h=fy[i+SY],k=fz[i],l=fz[i+PX];
    R2[i]=(R[i-1]*a+R[i+1]*b+R[i-SY]*d+R[i+SY]*h+R[i-PX]*k+R[i+PX]*l+R[i]*.82*(6-a-b-d-h-k-l))*.1628+e*.026;
    if(T[i]>1)T[i]-=T[i]*.03*dt;if(V[i]>0)V[i]*=1-.35*dt;
    // contents: furniture, framing, carpet
    if(cM[i]>0){let t=cT[i];const rad=R2[i],own=Math.min(1,F[i]*2.2+F[i+SY]*fy[i+SY]),nb=Math.min(1,(F[i-1]*fx[i]+F[i+1]*fx[i+1]+F[i-PX]*fz[i]+F[i+PX]*fz[i+PX]+F[i-SY]*fy[i])*.9);
      t+=((T[i]-t)*.3+Math.min(1.4,rad)*120+own*84+nb*34)*gdt*(1-.75*FBK[i])-t*.03*gdt;if(t>cI[i]+25&&G[i]>.015&&cW[i]<.1&&T[i]<300)T[i]=300;
      if(cW[i]>0){const e=Math.min(cW[i],(.0012+Math.max(0,T[i]-25)*.00005+Math.min(1.4,rad)*.016+own*.012)*gdt);cW[i]-=e;if(T[i]>70){V[i]=Math.min(2.2,V[i]+e*.5);T[i]-=Math.min(T[i]-60,e*170)}if(t>78)t-=(t-78)*Math.min(1,(cW[i]>.1?7:1.5)*gdt)}
      if(t>105&&t<cI[i]&&cW[i]<.2){S[i]+=(t-105)*.0000042*gdt*c0[i]*.12;cC[i]=Math.min(Math.max(cC[i],.34),cC[i]+(t-105)*.000032*gdt)}
      if(t>cI[i]&&cW[i]<.1){const e=Math.min(cM[i],fq*cK[i]*Math.min(1.25,(t-cI[i])/210+.05)*(1-.45*Math.max(0,cC[i]-.34)*1.5)*gdt);cM[i]-=e;G[i]+=e*gq;{const sm=e*cS[i]*.5*gq,hot_=clamp((t-cI[i]-20)/70,0,1);S[i]+=sm;Kn[i]+=sm*cY[i]*(.35+.6*hot_);Kb[i]+=sm*cB[i]*hot_*.95}cC[i]=Math.min(1,1.15*(1-cM[i]/c0[i]));t-=35*gdt*fq}
      cT[i]=Math.min(t,720)}
    // poured liquids
    if(qM[i]>0){const Lq=LIQ[LK[qK[i]]],x=(T[i]+Math.min(1.4,R2[i])*420)-Lq.ign;let e=Lq.amb;if(x>0&&F[i]+F[i+SY]>.02||x>60)e+=Lq.K*clamp(x/170,.08,1)*(cW[i]>.2?.35:1);e=Math.min(qM[i],e*dt*(1-.985*FBK[i]));qM[i]-=e*(gdt/dt);G[i]+=e;S[i]+=e*Lq.soot*.45;Kb[i]+=e*Lq.soot*.42;if(e>.01&&cW[i]<.25)cT[i]=Math.max(cT[i],Math.min(420,cT[i]+260*dt));if(qM[i]<=0){qM[i]=0;puddleGone(i)}}
  }
  {const t=R;R=R2;R2=t}
  {const h=burned/dt*.07;hrr=h<12?h:12+26*(1-Math.exp((12-h)/75))}hrrS+=(hrr-hrrS)*.06}
function puddleGone(i){if(yOf(i)!==0)return;const j=i-PX-1-SY*(1+YB),x=j%PX,z=(j/PX|0);if(j<0||z>25)return;const a=P.floor,v0=25-z;for(let y=0;y<PP;y++)for(let k=0;k<PP;k++)a.mask[((v0*PP+y)*a.mw+x*PP+k)*2+1]=0;a.dm=true;a.C[v0*a.w+x]=Math.min(1,a.C[v0*a.w+x]+.5)}

/* ---------- walls, ceiling, roof ---------- */
let holed=false;
function surfaces(dt){
  for(const a of panels){const n=a.w*a.h;let ch=false;
    for(let k=0;k<n;k++){const i=a.ia[k],j=a.ib[k];if(i<0&&j<0)continue;
      let g=0,rad=0,s=0;if(i>=0){g=T[i];rad=R[i];s=S[i];}if(j>=0&&(i<0||a.kind!=='dry'&&T[j]>g||a.kind==='dry'&&T[j]>g+150)){g=T[j];rad=Math.max(rad,R[j])}
      const o=a.open[k];if(i>=0&&T[i]>2)T[i]-=(T[i]-a.T[k]*.6)*.11*dt*(1-o);if(j>=0&&T[j]>2)T[j]-=(T[j]-a.T[k]*.6)*.11*dt*(1-o);
      let t=a.T[k];t+=((g-t)*a.conv+Math.min(1.3,rad)*a.rad-t*.012)*dt;
      if(a.W[k]>0){a.W[k]=Math.max(0,a.W[k]-(.0012+Math.max(0,g-25)*.00006+Math.min(1.3,rad)*.018)*dt);if(t>80)t-=(t-80)*Math.min(1,6*dt)}
      // inside face darkens with soot then char, outside face from A (fire venting under it)
      a.C[k]=Math.min(1,a.C[k]+(s*.012*(a.C[k]<.42?1:0)+Math.max(0,t-150)*.00013+Math.max(0,g-320)*.00006)*dt);
      if(j>=0)a.D[k]=Math.min(1,a.D[k]+(S[j]*.012*(a.D[k]<.42?1:0)+Math.max(0,t-190)*.0001+Math.max(0,T[j]-320)*.0001)*dt);
      else if(a.ext){if(a.A[k]>0){t+=a.A[k]*150*dt;a.D[k]=Math.min(1,a.D[k]+a.A[k]*.09*dt);a.A[k]*=1-1.5*dt}
        const thr=a.kind==='roof'?430:a.kind==='steel'?320:400;if(t>thr)a.D[k]=Math.min(a.kind==='steel'?.7:1,a.D[k]+(t-thr)*.00022*dt)}
      if(a.pp)paperBurn(a,k,t,i,j,dt);
      if(t>a.ign&&a.W[k]<.12&&a.M[k]>0){const e=a.K?a.K*Math.min(1.3,(t-a.ign)/200)*dt:(t-a.ign)*.0017*dt;a.M[k]-=e;if(a.K&&i>=0){G[i]+=e*.8*(1-o);const sr=a.kind==='roof'?.95:.42;S[i]+=e*sr*(1-o);Kn[i]+=e*(a.kind==='roof'?.12:.40)*(1-o);if(a.kind==='roof')Kb[i]+=e*.75*(1-o)}
        const f=a.M[k]/a.M0;if(f<.4){ // burn-through opens along the grain of the noise
          const uu=k%a.w,vv=k/a.w|0;let hit=false;for(let y=vv*PP;y<vv*PP+PP;y++)for(let x=uu*PP;x<uu*PP+PP;x++){const m=y*a.mw+x;if(f<.10&&!a.fr[m]&&noise(x*.9+3,y*.35+a.h)>.28+f*6){a.fr[m]=255;hit=true}if(!a.mask[m*2]&&!a.vd[m]&&noise(x*1.3+a.w,y*1.3)*.85+.05>f*2.3){a.mask[m*2]=255;hit=true}else if(!a.mask[m*2])a.mask[m*2+1]=Math.max(a.mask[m*2+1],1)}
          if(hit){ch=true;if(a.kind==='roof')say('Fire is through the roof.','roof',90);if(a.kind==='dry'&&Math.random()<.25)debris(a,uu+.5,vv+.5,.7,true);if(a.kind==='dry'&&Math.random()<.05)sheetDrop(a,uu+.5,vv+.5);if(a.kind==='dry')say('Ceiling failing. Fire can extend to the attic.','dry',90)}}}
      a.T[k]=Math.min(t,680)}
    if(ch){a.dm=true;holed=true;dirty=true}
    if(step%6===panels.indexOf(a)%6)pack(a)}
}
function pack(a){const sw=a.kind==='part'&&a.N[a.ax==='x'?0:2]<0,A=sw?a.D:a.C,B=sw?a.C:a.D;for(let k=0,n=a.w*a.h;k<n;k++){a.st[k*4]=A[k]*255;a.st[k*4+1]=clamp(a.T[k]*.32,0,255);a.st[k*4+2]=B[k]*255;a.st[k*4+3]=clamp(a.W[k],0,1)*255}a.ds=true}
function glassAndDoors(dt){
  for(const q of wins){if(q.open)continue;const a=P[q.p];let h=0,n=0,s=0;for(let x=q.u0+.5;x<q.u1;x++){const i=a.ia[(q.v1-.6|0)*a.w+(x|0)];h+=T[i];s+=S[i];n++}h/=n;q.soot=Math.min(1,(q.soot||0)+s/n*.05*dt);q.heat=Math.max(0,q.heat+(h>220?(h-220)*.0125:-1.5)*dt);q.t=h;
    if(q.seal)continue;const hot_=Math.min(1,q.heat/q.lim),f=Math.max(hot_,PR[q.r]/(q.str*(1-.8*hot_)));
    if(q.cv==='plexi'&&f>.45)say(q.n+': Plexiglas is softening and starting to sag.','px'+q.n,30);if(q.cv&&q.cv!=='glass'){if(hot_>=1)meltOut(q);else if(PR[q.r]>q.str*(1-.8*hot_))clearW(q,q.n+(q.cv==='board'?': plywood was blown off by the pressure.':': Plexiglas was blown out of the frame.')),jet(a,q,1,1,q.r),relief(q.r);continue}if(f>.42&&!q.ck){crack(q,3);say(q.n+' is cracking.','ck'+q.n,20)}else if(f>.72&&q.ck===1)crack(q,4);
    if(hot_>=1)blowOut(q,Math.max(500,PR[q.r]),q.n+(PR[q.r]>500?' blew out. Heat and pressure.':' blew out from the heat. New flow path.'))}
  for(const d of doors){if(d.gone)continue;const a=P[d.p],k=(5*a.w+d.u0+1)|0,i=a.ia[k],j=a.ib[k];const h=Math.max(i>=0?T[i]:0,j>=0?T[j]:0);d.wet=Math.max(0,(d.wet||0)-(.0012+h*.00006)*dt);doorBurn(d,i,j,dt);if(h>300&&d.wet<.2)d.char=Math.min(1,(d.char||0)+(h-300)*.00006*dt*(d.p==='front'||d.p==='rear'?.6:1));if(d.char>=1){if(!d.open)blowOut(d,900,d.n+(d.gl?': the glass let go.':' burned through and let go.'));else{d.gone=true;touch(P[d.p])}}}
}

/* ---------- a sealed house: hot gas swells, has nowhere to go, and pressure climbs until the weakest thing lets go ----------
   Rooms joined by open doors share one pressure. Net swelling of the gas is pushed through a small crack area:
   dP = rho/2 * (flow / (Cd * area))^2. Cooling and hose water pull the same way in reverse. */
const PR=F32(NR),VD=F32(NR),H0=F32(NR),H1=F32(NR),OUT=F32(NR),VOL=F32(NR),zone=Array.from({length:NR},(_,k)=>k),surge=[];let ventOut=false,pFirst=true;
const CRACK=[1.05,.34,.42,.30,.30,1.2,.5];                    // sq ft of leakage left in each room
for(const i of L)VOL[room[i]]++;
function zones(){OUT.fill(0);const A=F32(NR*NR),lnk=(i,j,f)=>{if(f>.02&&room[i]!==room[j])A[room[i]*NR+room[j]]+=f};for(const i of L){OUT[room[i]]+=c[i];if(fx[i])lnk(i,i-1,fx[i]);if(fy[i])lnk(i,i-SY,fy[i]);if(fz[i])lnk(i,i-PX,fz[i])}
  for(let k=0;k<NR;k++)zone[k]=k;for(let a=0;a<NR;a++)for(let b=0;b<NR;b++)if(A[a*NR+b]+A[b*NR+a]>1.2){const f=zone[a],t=zone[b];if(f!==t)for(let k=0;k<NR;k++)if(zone[k]===f)zone[k]=t}}
const ventArea=z=>{let a=0;for(let r=0;r<NR;r++)if(zone[r]===z)a+=OUT[r];return a};
function pressure(dt){H1.fill(0);for(const i of L)H1[room[i]]+=Math.log((T[i]+293)/293)+V[i]*.1;
  for(let r=0;r<NR;r++){VD[r]+=((pFirst||simT<1?0:(H1[r]-H0[r])/dt)-VD[r])*Math.min(1,dt*7);H0[r]=H1[r]}pFirst=false;
  for(let z=0;z<NR;z++){let q=0,a=0,vol_=0,any=false;for(let r=0;r<NR;r++)if(zone[r]===z){any=true;q+=VD[r];a+=CRACK[r]+OUT[r];vol_+=VOL[r]}if(!any)continue;
    const t=clamp(Math.sign(q)*.6*(.508*q/a)**2,-3000,14000),lim=101325*Math.abs(q)/vol_*dt+40;for(let r=0;r<NR;r++)if(zone[r]===z){const e=(t-PR[r])*Math.min(1,dt*3.5);PR[r]+=t>PR[r]&&PR[r]>=0?Math.min(e,lim):e}}
  if(simT<2)return;
  let best=null,f=1;const see=(k,q)=>{if(k>f){f=k;best=q}};
  for(const q of wins)if(!q.open&&!q.seal)see(PR[q.r]/(q.str*(1-.8*Math.min(1,q.heat/q.lim))),q);
  for(const d of doors)if(!d.open&&!d.gone)see(Math.abs(d.r2>=0?PR[d.r]-PR[d.r2]:PR[d.r])/(d.str*(1-.6*(d.char||0))),d);
  if(HOUSE.gdoor&&gdShut&&OUT[0]<8)see(PR[0]/gdStr,'gd');if(!ventOut&&OUT[5]<4)see(PR[5]/3200,'attic');
  if(!best)return;
  if(best==='gd'){say('Garage door blew off its tracks.','gdb',5,3);blowGarage(PR[0]);relief(0)}
  else if(best==='attic'){ventOut=true;dirty=true;say(FLAT?'Pressure in the cockloft lifted the roof edge. Smoke is pushing at the parapet.':'Pressure blew the soffits and ridge vent open.','atb',5,3);shake=Math.max(shake,.35);bang(.9,150);for(let k=0;k<16;k++){const f_=k&1,x=rnd(41,1);bitOf(x,7.4,f_?27.2:-1.2,[rnd(3,-3),rnd(4,-1),(f_?1:-1)*rnd(15,6)],'#e6e5df',rnd(3.4,1.2),.05,.9,'paint');puff(0,x,7.4,f_?27.3:-1.3,rnd(2,-2),2,(f_?1:-1)*rnd(12,5),1.2,2.6,rnd(4.5,2.5),.6,stat[5].b,0,0,stat[5].n)}relief(5)}
  else blowOut(best,Math.abs(best.r2>=0?PR[best.r]-PR[best.r2]:PR[best.r]))}
function relief(r){const z=zone[r];let vol_=0;for(let k=0;k<NR;k++)if(zone[k]===z)vol_+=VOL[k];surge.push({z:zone.map(q=>q===z),q:Math.max(0,PR[r])/101325/.35+.05,t:.35});for(let k=0;k<NR;k++)if(zone[k]===z)PR[k]*=.15}
function crack(q,n){q.ck=(q.ck||0)+1;q.cl=q.cl||[];bang(.16,4300);const add=(U,Y,a,s,g)=>{for(let k=0;k<s;k++){const l=rnd(.75,.3),x=U+Math.cos(a)*l,y=Y+Math.sin(a)*l;if(x<q.u0||x>q.u1||y<q.v0||y>q.v1)return;q.cl.push([U,Y,x,y]);U=x;Y=y;a+=rnd(.7,-.7);if(g&&Math.random()<.34)add(U,Y,a+(Math.random()<.5?1:-1)*rnd(1.2,.6),s-k,false)}};
  for(let k=0;k<n;k++){const e=Math.random()*4|0,U=e===0?q.u0+.05:e===1?q.u1-.05:rnd(q.u1,q.u0),Y=e===2?q.v0+.05:e===3?q.v1-.05:rnd(q.v1,q.v0);add(U,Y,Math.atan2((q.v0+q.v1)/2-Y,(q.u0+q.u1)/2-U)+rnd(.6,-.6),14,true)}}
// smoke and flame leave through the new hole hard and fast
function jet(a,q,k,dir,r){const s=stat[r],hot_=clamp((s.top-90)/420,0,1),X=a.N[0]*dir,Z=a.N[2]*dir,b_=s.s>.02?s.b:.3;
  for(let n=0;n<34;n++){const b=pt(a,rnd(q.u1,q.u0),rnd(q.v1,q.v0)),e=rnd(30,9)*k;if(s.s>.02)puff(0,b[0]+X*.3,b[1],b[2]+Z*.3,X*e+rnd(3,-3),rnd(5,-1),Z*e+rnd(3,-3),rnd(1.4,.7),rnd(4.6,2.4)*k,rnd(5,2.4),clamp(.3+s.s*.7,0,.92),b_,0,0,s.n)}
  if(s.top>230||s.g>.03)for(let n=0;n<10+26*hot_;n++){const b=pt(a,rnd(q.u1,q.u0),rnd(q.v1,q.v0)),e=rnd(24,5)*k;puff(1,b[0]+X*.4,b[1],b[2]+Z*.4,X*e+rnd(2,-2),rnd(7,1),Z*e+rnd(2,-2),rnd(2.4,1.2),rnd(3.4,1.4),rnd(1.15,.5),1,0,0,rnd(1,.6));if(n%2)spark(b[0],b[1],b[2],X*e+rnd(6,-6),rnd(12,2),Z*e+rnd(6,-6),[1,.7,.25],rnd(1.7,.5))}}
function blowOut(q,Pa,t){if(q.open)return;{const a_=P[q.p],c_=pt(a_,(q.u0+q.u1)/2,3);if(q.win&&PR[q.r]<0)nearVic(c_[0],c_[2],7,e=>hurt(e,'glass'))}const a=P[q.p],k=clamp(Math.sqrt(Math.max(Pa,300)/2400),.4,1.8);let dir=1,r=q.r;if(q.r2>=0&&PR[q.r2]>PR[q.r]){dir=-1;r=q.r2}
  if(q.win&&q.cv&&q.cv!=='glass')clearW(q,t||q.n+' blew out.');else if(q.win){breakWin(q,t||q.n+' blew out.');for(let n=0;n<16;n++){const b=pt(a,rnd(q.u1,q.u0),rnd(q.v1,q.v0)),e=rnd(26,7)*k;bitOf(b[0]+a.N[0]*.2,b[1],b[2]+a.N[2]*.2,[a.N[0]*e+rnd(4,-4),rnd(6,-1),a.N[2]*e+rnd(4,-4)],n%3?'#a9bdc0':'#3c4345',rnd(.8,.2),.025,rnd(.7,.15),'glass')}
    for(let n=0;n<3;n++){const b=pt(a,rnd(q.u1,q.u0),rnd(q.v1,q.v0)),e=rnd(18,8)*k;bitOf(b[0]+a.N[0]*.3,b[1],b[2]+a.N[2]*.3,[a.N[0]*e,rnd(5,1),a.N[2]*e],'#e4e1d8',rnd(2.6,1.2),.12,.14,'paint')}}
  else{q.gone=q.open=q.blown=true;touch(a);say(t||q.n+(q.r2>=0?' was blown off its hinges.':' blew off its frame.'),'',0,2);const m=pt(a,(q.u0+q.u1)/2,3.4),e=rnd(22,15)*k,n=chunks.length;bitOf(m[0]+a.N[0]*dir*.4,3.5,m[2]+a.N[2]*dir*.4,[a.N[0]*dir*e+rnd(1,-1),rnd(6,3),a.N[2]*dir*e+rnd(1,-1)],(q.char||0)>.6?'#2b2420':q.c,2.8,.14,6.6,'paint');const g=chunks[chunks.length-1];if(chunks.length>=n&&g?.sz===6.6){g.a=a.N[0]?.8:0;g.b=a.N[0]?.7:1.5;g.wa=rnd(2.4,-2.4);g.wb=rnd(-1,-3)}
    for(let n_=0;n_<7;n_++){const b=pt(a,n_&1?q.u0:q.u1,rnd(6.8,.4));bitOf(b[0],b[1],b[2],[a.N[0]*dir*rnd(14,5)+rnd(3,-3),rnd(5),a.N[2]*dir*rnd(14,5)+rnd(3,-3)],'#e4e1d8',rnd(1.8,.5),.1,.2,'wx')}syncDoors()}
  jet(a,q,k,dir,r);shake=Math.max(shake,.22+.3*k);bang(.7+.4*k,q.win?420:150);bang(.6,95);relief(r)}
let gdShut=true,gdStr=2400;
function blowGarage(Pa){GD.fell=true;GD.f=0;const a=P.gdoor,k=clamp(Math.sqrt(Pa/2400),.6,1.7);for(let j=0;j<a.mw*a.mh;j++)a.mask[j*2]=255;a.dm=true;dirty=true;gdShut=false;for(let n=0;n<4;n++)bitOf(rnd(8,5),.9+n*1.7,26.7,[rnd(3,-3),rnd(8,2),rnd(20,11)*k],'#d9dad6',rnd(8.6,6),.1,1.65,'metal');jet(a,{u0:.4,u1:8.6,v0:.4,v1:6.8},k,1,0);shake=Math.max(shake,.7);bang(1.2,120);bang(.8,700)}
const touch=a=>{a.dc=true;dirty=true};
function breakWin(q,t){if(q.xw)return xwBreak(q,t);if(q.open)return;q.open=true;touch(P[q.p]);const a=P[q.p];for(let k=0;k<26;k++){const U=rnd(q.u1,q.u0),y=rnd(q.v1,q.v0),b=pt(a,U,y);spark(b[0],b[1],b[2],a.N[0]*rnd(5,1)+rnd(2,-2),rnd(2,-1),a.N[2]*rnd(5,1)+rnd(2,-2),[.8,.93,.97],1.1)}bang(.5,2600);say(t||q.n+' cleared.')}
function setDoor(d,o,f){if(d.gone||d.open===o)return;if(o&&d.cv==='board'){if(!f)return;pryDoor(d,true)}d.open=o;touch(P[d.p]);bang(.25,500);syncDoors();if(o){const e=d.r2>=0?PR[d.r]-PR[d.r2]:PR[d.r];if(Math.abs(e)>350&&(e>0||d.r2>=0)){const f=e>0;jet(P[d.p],d,clamp(Math.sqrt(Math.abs(e)/2400),.4,1.2),f?1:-1,f?d.r:d.r2);say(d.n+' flew open. The room was under pressure.');relief(f?d.r:d.r2)}}}
const pt=(a,U,Y)=>[a.o[0]+a.U[0]*U+a.V[0]*Y,a.o[1]+a.U[1]*U+a.V[1]*Y,a.o[2]+a.U[2]*U+a.V[2]*Y];

/* ---------- objects ---------- */
let objs=[];
function addObj(d,x,y,z){const o={d,x,y,z,b:[],hard:d.metal};const seen=new Set();
  for(const k of d.b){const b={x:x+k[0],y:y+k[1],z:z+k[2],sx:k[3],sy:k[4],sz:k[5],c:hex(k[6]),o:k[7],oy:y,oz:z,i:-1};
    b.i=cellAt(b.x+b.sx/2,b.y+b.sy/2,b.z+b.sz/2);o.b.push(b);
    for(let X=Math.floor(b.x);X<b.x+b.sx;X++)for(let Y=Math.floor(b.y);Y<Math.max(b.y+b.sy,Math.floor(b.y)+.1);Y++)for(let Z=Math.floor(b.z);Z<b.z+b.sz;Z++){const i=cellAt(X+.5,Y+.5,Z+.5);if(i>=0)seen.add(i)}}
  o.cells=[...seen];for(const i of o.cells){const f=fuelOf(d);cM[i]+=d.M;c0[i]=cM[i];cK[i]=Math.max(cK[i],f.K);cI[i]=Math.min(cI[i],f.ig);cS[i]=f.s;cY[i]=f.w;cB[i]=f.b;cN[i]=MK.indexOf(f.k);cC[i]=0}
  o.x1=Math.max(...o.b.map(b=>b.x+b.sx));o.x0=Math.min(...o.b.map(b=>b.x));o.y1=Math.max(...o.b.map(b=>b.y+b.sy));o.z0=Math.min(...o.b.map(b=>b.z));o.z1=Math.max(...o.b.map(b=>b.z+b.sz));objs.push(o);objDirty=true;return o}

/* ---------- roof framing: trusses every two feet lose strength as they char ---------- */
const truss=Array.from({length:21},()=>({s:1,sag:0,down:false}));let sagV=0;

/* ---------- loose bits ---------- */
const chunks=[],sparks=[],small_=__E.lite>0||matchMedia('(pointer:coarse)').matches,CHM=small_?800:2400;
function chunk(x,y,z,vx,vy,vz,cl,sx,sy,sz,life=14){if(chunks.length>CHM)chunks.shift();chunks.push({x,y,z,vx,vy,vz,c:hex(cl),sx,sy,sz,a:rnd(6),b:rnd(6),wa:rnd(5,-5),wb:rnd(5,-5),l:life})}
function spark(x,y,z,vx,vy,vz,cl,l){if(sparks.length<360)sparks.push({x,y,z,vx,vy,vz,c:cl,l})}

/* ---------- radio, stages ---------- */
const said={};let sayHold=0,inSim=false;const FLNM=KF?.two&&KF.k?['second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth','thirteenth','fourteenth','fifteenth','sixteenth'][KF.k]||'upper':'';function say(t,key,gap=8,hold=0){window.SAYL&&SAYL.push(Math.round(simT)+" "+t);if(FLNM&&t)t=t.replace(/\b([Ss])econd floor/g,(m,s)=>(s==='S'?FLNM[0].toUpperCase()+FLNM.slice(1):FLNM)+' floor');if(inSim&&OWN&&!rigs.some(r=>r.st==='on'))return; // nobody is there to see it yet
  const now=performance.now()/1000;if(key&&now<sayHold&&!hold)return;if(hold)sayHold=now+hold;if(key){if(now-(said[key]??-999)<gap)return;said[key]=now}$('radio').textContent=t}
const curve=[];let stage='Ready',peak=0;
function events(s,k){ // backdraft: hot, fuel rich and out of air, then air gets in
  if(s.o<.52&&s.g>.09&&s.top>150)s.rich=simT;
  if(k<5&&s.o<.5&&s.g>.14&&s.top>170&&s.F<6)say('Backdraft conditions in '+RN[k]+': hot, fuel rich, no air. Black glass and no visible flame. Vent high before you open it.','bdc'+k,60);
  if(k<5&&(s.gp||0)>.15&&s.o>.58&&s.F-s.pf>24&&simT-(s.ex??-99)>6){s.ex=simT;const r=HOUSE.rooms[k];if(srcs.some(q=>q.gas)||leakedAt>simT-60){say('Gas explosion in '+RN[k]+'.','gx'+k,5,4);blast((r.x0+r.x1)/2,4,(r.z0+r.z1)/2,5+Math.min(8,s.gp*17))}else{say('Smoke gases ignited in '+RN[k]+'.','sg'+k,9,2);shake=Math.max(shake,.25);bang(.7,130)}}s.gp=s.g;
  if(!(k===5&&truss.some(q=>q.down))&&simT-s.rich<5&&s.F-s.pf>26&&s.F>34){s.rich=-99;say('Backdraft, '+RN[k].toLowerCase()+'.','bd'+k,4,4);shake=.9;bang(1.2,110);if(k===5)rfPop();const r=HOUSE.rooms[k];
    for(const q of wins){if(q.open||q.seal&&teach.on&&SLIDES[teach.i].n!=='Backdraft')continue;const a=P[q.p],c_=pt(a,(q.u0+q.u1)/2,4);if(k<5&&c_[0]>=r.x0-.5&&c_[0]<=r.x1+.5&&c_[2]>=r.z0-.5&&c_[2]<=r.z1+.5){q.seal=false;blowOut(q,5200,'Backdraft, '+RN[k].toLowerCase()+'. '+q.n+' blew out.')}}
    for(const d of doors)if(!d.open&&!d.gone&&(d.r===k||d.r2===k)&&Math.random()<.75)blowOut(d,5200,'Backdraft, '+RN[k].toLowerCase()+'. '+d.n+' blew out.')
    for(let n=0;n<70;n++)spark(rnd(r.x1??42,r.x0??0),rnd(7,2),rnd(r.z1??26,r.z0??0),rnd(16,-16),rnd(12,0),rnd(16,-16),[1,.7,.25],rnd(1.4,.4))}
  s.pf=s.F}
// water: knockdown, and what is drying back out
let wetAt=-99;
function soaked(s,k){const now=simT;if(s.F>16)s.big=now;if(simT-wetAt<4&&s.F<2&&now-(s.big??-99)<14&&now-(s.big??-99)>1.2){s.big=-99;say(RN[k]+' '+isAr(RN[k])+' darkened down. Soak the hot spots so it cannot light back up.','dk'+k,12,2)}
  if(s.wt>.3)s.wasWet=true;else if(s.wasWet&&s.wt<.1){s.wasWet=false;if(s.top>90)say(RN[k]+' has dried out. The heat pulled the water off and it can burn again.','dry_'+k,25)}}
function watch(){
  for(const s of stat){s.top=s.low=s.o=s.flux=s.F=s.nt=s.nl=0;s.g=s.s=s.b=s.n=s.v=s.cf=s.na=s.wt=s.wn=0;s.lv.fill(0);s.ln=[0,0,0,0,0]}
  for(const i of L){const s=stat[room[i]],y=yOf(i)+(room[i]===6?8:0);s.F+=F[i];s.g+=G[i];s.s+=S[i];s.b+=Kb[i];s.n+=Kn[i];s.v+=V[i];s.na++;if(cM[i]>0&&y<6){s.wt+=Math.min(1,cW[i]);s.wn++}if(room[i]!==5&&y>=6&&F[i]>.05)s.cf++;if(room[i]===5){s.top+=T[i];s.nt++;s.o+=O[i];s.nl++;continue}
    if(y>=6){s.top+=T[i];s.nt++}else if(y<4){s.low+=T[i];s.o+=O[i];s.nl++}if(y===0)s.flux+=R[i];const b=y>>1;s.lv[b]+=T[i];s.ln[b]++}
  maxP=0;let fl=null;
  stat.forEach((s,k)=>{s.top/=s.nt;s.low/=s.nl||1;s.o/=s.nl||1;s.g/=s.na;s.b/=s.s+.001;s.n/=s.s+.001;s.s/=s.na;s.v/=s.na;s.cf/=Math.max(1,s.nt);s.wt/=s.wn||1;soaked(s,k);events(s,k);if(k!==5){s.lv=s.lv.map((q,j)=>q/(s.ln[j]||1));const r=HOUSE.rooms[k];s.flux=s.flux/((r.x1-r.x0)*(r.z1-r.z0))*150;
    if((s.low>330||s.flux>30)&&s.top>470&&s.F>8){if(!s.flash){s.flash=true;say(RN[k]+' '+hasAv(RN[k])+' flashed over.')}fl=RN[k]}else if(s.top<260)s.flash=false;if(s.flash)fl=RN[k]}});
  peak=Math.max(peak*.999,hrrS);const lowO=stat.some((s,k)=>k<5&&s.top>150&&s.o<.74);
  stage=hrrS<.05?(simT>4&&peak>.5?'Under control':'Ready'):fl?(hrrS<peak*.45&&!lowO?'Decay':'Fully developed: '+fl):lowO?'Ventilation-limited':hrrS<peak*.55&&peak>1?'Decay':hrrS<.6?'Incipient':'Growth';
  if(hidN>.5&&hrrS<.35)stage='Hidden fire in a wall';
  if(lowO&&!fl)say('Ventilation-limited. Opening a door or cutting a hole adds air, and heat release will climb.','vl',50);
  s_roll:for(let k=0;k<5;k++){const s=stat[k];if(!s.flash&&s.cf>.16&&s.low<240&&s.top>330){say('Rollover in '+RN[k]+'. Flame is running the ceiling. Flashover is close.','ro'+k,25);break s_roll}}
  if(stat[5].top>230)say(`Fire is in ${AT}.`,'attic',120);
}
// how fast a fire grows against the clock. 1 is the old quick fire, kept for the slides and for jumping ahead
let FSP=.38;
// nothing is burning and nothing is hot: look in on it four times less often. The first spark puts it straight back to full speed
let coldN=0;function simCold(){if(!OWN||warp>0||teach.on||intro.on)return false;if(step%4)return coldN>40;const c=hrrS<.004&&!hot.length&&hidF<.01&&!srcs.length&&!surge.length&&!chunks.length&&!EVB.length&&!(GR&&GR.n)&&(OW.ph==='quiet'||SCN&&SCN.g!=='haz')&&!OW.self&&!expo.some(e=>e.in_>0||e.inv>0||e.T>30)&&!VH.some(v=>v.lit)&&stat.every(s=>s.top<45);coldN=c?coldN+1:0;return false}
function sim(k){inSim=true;if(KF&&step%5===0)xwStep();if(!(teach.on||intro.on||warp>0))k*=FSP;const dt=DT;wsMove(dt);grT+=warp>0?dt*12:dt;step++;simT+=dt;if(warp>0&&OW.pre)preStep();if(simCold()&&step%4){inSim=false;return}if(dirty)rebuild();sources(dt*k);for(let q=surge.length-1;q>=0;q--){const e=surge[q];for(const i of L)if(e.z[room[i]])exp[i]+=e.q;if((e.t-=dt)<0)surge.splice(q,1)}air(dt);fire(dt,dt*k);if(step%3===0)pressure(dt*3);if(step&1){surfaces(dt*2*k);glassAndDoors(dt*2*k)}if(step%10===0)frame(dt*10*k);if(step%3===0){voidStep(dt*3*k);eaveStep(dt*3*k);skyVent(dt*3)}gdStep(dt,dt*6*k);if(step%3===0)pool(dt*3);plume(dt);exposures(dt*k);
  if(step%8===0)watch();if(step%24===0)matWatch();if(step%30===7)floorChar();if(step%15===0){if(step%30===0){curve.push([simT,hrrS]);if(curve.length>900)curve.splice(0,curve.length-900)}}inSim=false}
