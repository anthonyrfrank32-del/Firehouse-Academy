/* =====================================================================
   SAWS ON THE REAL ROOF. In the sandbox the chainsaw and the K-12 work on
   the roof you see, not on the plan of it. A line is a thin cut that stays
   where you put it. A box, or four lines that meet, comes out as a clean
   square hole with the rafters showing, and heat and smoke come through it.
   ===================================================================== */
const RSC={q:[],lines:[],p:null,on:0};
// where the pointer lands on the real roof
function rsRay(){if(!RVF)return null;const[o,d]=ray();if(d[1]>-.02)return null;let mx=0;for(let k=0;k<RVF.h.length;k+=5)if(RVF.h[k]>mx)mx=RVF.h[k];let t=(mx+4-o[1])/d[1];const e=(0-o[1])/d[1];for(;t<e;t+=.3){const X=o[0]+d[0]*t,Z=o[2]+d[2]*t,k=rqK(X,Z);if(k<0||RVF.cp[k]<0)continue;const y=rqY(X,Z);if(y>2&&o[1]+d[1]*t<=y+.02){let a=t-.3,b=t;for(let i=0;i<7;i++){const m=(a+b)/2,x=o[0]+d[0]*m,z=o[2]+d[2]*m,h=rqY(x,z);if(h>-50&&o[1]+d[1]*m<=h)b=m;else a=m}return{t:b,X:o[0]+d[0]*b,Y:o[1]+d[1]*b,Z:o[2]+d[2]*b,k}}}return null}
const rsOut=()=>!!(KF&&KWP&&RVF&&camM==='out');
function rsStart(){if(!rsOut())return false;const p=rsRay();if(!p||hit?.a&&hit.a.kind!=='roof'&&hit.t<p.t-2.5)return false;if(!eng[tool]){say('The saw is not running. Pull the starter.','eng',2);return true}if(RVF.ny[p.k]<.35)return false;
  // directions on this slope: U along the eave, V down the slope
  const n=[RVF.nx[p.k],RVF.ny[p.k],RVF.nz[p.k]],g=Math.hypot(n[0],n[2]),flat=n[1]>.985;let D=flat?[0,1]:[n[0]/g,n[2]/g];if(flat&&CALLQ){const s=Math.sin(CALLQ.a),c=Math.cos(CALLQ.a);D=[s,c]}const U=[-D[1],0,D[0]],V=[D[0]*n[1],flat?0:-g,D[1]*n[1]];if(flat){V[0]=D[0];V[2]=D[1]}
  const A=[p.X,p.Y,p.Z];let a0=[0,0];for(const l of RSC.lines)if(l.cp===RVF.cp[p.k])for(const e of[l.P0,l.P1]){const d=Math.hypot(e[0]-A[0],e[1]-A[1],e[2]-A[2]);if(d<1.1&&d>.01){A[0]=e[0];A[1]=e[1];A[2]=e[2];break}}
  cut0={rs:1,A,n,U,V,flat,cp:RVF.cp[p.k],b:a0,P:[[0,0]],tool};return true}
// the spot under the pointer in feet along and down that slope
function rsDrag(){const c=cut0,[o,d]=ray(),q=d[0]*c.n[0]+d[1]*c.n[1]+d[2]*c.n[2];if(Math.abs(q)<.02)return;const t=((c.A[0]-o[0])*c.n[0]+(c.A[1]-o[1])*c.n[1]+(c.A[2]-o[2])*c.n[2])/q,r=[0,1,2].map(j=>o[j]+d[j]*t-c.A[j]);let u=r[0]*c.U[0]+r[1]*c.U[1]+r[2]*c.U[2],v=r[0]*c.V[0]+r[1]*c.V[1]+r[2]*c.V[2];
  // stay on this side of the ridge and inside the edges
  for(let i=0;i<24;i++){const X=c.A[0]+c.U[0]*u+c.V[0]*v,Z=c.A[2]+c.U[2]*u+c.V[2]*v,k=rqK(X,Z);if(k>=0&&RVF.cp[k]===c.cp)break;u*=.93;v*=.93}
  if(cutMode==='free'){const l=c.P[c.P.length-1];if(Math.hypot(u-l[0],v-l[1])>.35)c.P.push([u,v])}else if(cutMode==='line'){const l=Math.hypot(u,v);if(l>.3){let a=Math.atan2(v,u);const h=Math.round(a/(Math.PI/2))*(Math.PI/2),f=Math.round(a/(Math.PI/4))*(Math.PI/4);if(Math.abs(a-h)<.30)a=h;else if(Math.abs(a-f)<.12)a=f;u=Math.cos(a)*l;v=Math.sin(a)*l;
    // the end of this line catches the end of one that is already there
    for(const q of RSC.lines)if(q.cp===c.cp)for(const e of[q.P0,q.P1]){const w=[0,1,2].map(j=>e[j]-c.A[j]),eu=w[0]*c.U[0]+w[1]*c.U[1]+w[2]*c.U[2],ev=w[0]*c.V[0]+w[1]*c.V[1]+w[2]*c.V[2];if(Math.hypot(eu-u,ev-v)<1){u=eu;v=ev}}}}
  c.b=[u,v]}
const rsAt=(c,u,v,h=0)=>[0,1,2].map(j=>c.A[j]+c.U[j]*u+c.V[j]*v+c.n[j]*h);
// keep the newest eight. Holes stay, thin cuts drop off first
const rsPut=h=>{RVH.push(h);while(RVH.length>8){const i=RVH.findIndex(q=>q.ln);if(i<0){RVH.shift();continue}const l=RVH.splice(i,1)[0],k=RSC.lines.indexOf(l);if(k>=0)RSC.lines.splice(k,1)}};
const rsMk=(C,U,V,n,hu,hv,o)=>{const p=wun(...C);return{C,U,V,n,hu,hv,cut:0,ins:0,op:0,com:rvCom(),flat:n[1]>.985,x:p[0],z:p[2],t:simT,sm:0,sb:1,...o}};
function rsLine(c,a,b,tl){const du=b[0]-a[0],dv=b[1]-a[1],l=Math.hypot(du,dv);if(l<.35)return;const e=[0,1,2].map(j=>(c.U[j]*du+c.V[j]*dv)/l),w=[0,1,2].map(j=>(c.V[j]*du-c.U[j]*dv)/l),m=rsAt(c,(a[0]+b[0])/2,(a[1]+b[1])/2),h=rsMk(m.map((v,j)=>v+w[j]*.2),e,w,c.n,l/2,.2,{ln:1,cp:c.cp,P0:rsAt(c,...a),P1:rsAt(c,...b),tl,len:l,ax:Math.abs(dv)<l*.08?'u':Math.abs(du)<l*.08?'v':null});RSC.q.push(h)}
function rsEnd(){const c=cut0;cut0=null;const[u,v]=c.b;if(cutMode==='box'){let w=u,h=v;if(Math.hypot(w,h)<.5)return say('Drag out a box. The saw cuts all four sides.','cl',3);w=Math.max(1,Math.abs(w))*(Math.sign(w)||1);h=Math.max(1,Math.abs(h))*(Math.sign(h)||1);RSC.q.push(rsMk(rsAt(c,w/2,h/2),c.U,c.V,c.n,Math.abs(w)/2,Math.abs(h)/2,{tl:c.tool,cp:c.cp}));return}
  if(cutMode==='line'){if(Math.hypot(u,v)<.5)return say('Drag to set the line. The saw follows it.','cl',3);return rsLine(c,[0,0],[u,v],c.tool)}
  // freehand: a loop comes out as a square piece, anything else stays a cut
  const P=c.P;if(P.length<3)return;const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),e=P[P.length-1];if(Math.hypot(e[0]-P[0][0],e[1]-P[0][1])<Math.max(1.2,(x1-x0+y1-y0)*.16)&&x1-x0>1&&y1-y0>1){RSC.q.push(rsMk(rsAt(c,(x0+x1)/2,(y0+y1)/2),c.U,c.V,c.n,(x1-x0)/2,(y1-y0)/2,{tl:c.tool,cp:c.cp}));return}
  const dp=(a,b)=>{let m=0,k=-1;const A=P[a],B=P[b],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1;for(let i=a+1;i<b;i++){const d=Math.abs((B[0]-A[0])*(P[i][1]-A[1])-(B[1]-A[1])*(P[i][0]-A[0]))/l;if(d>m){m=d;k=i}}return m>.5&&k>0?[...dp(a,k),...dp(k,b).slice(1)]:[a,b]},K=dp(0,P.length-1);for(let i=1;i<Math.min(K.length,6);i++)rsLine(c,P[K[i-1]],P[K[i]],c.tool)}
// four cuts that meet around a piece: it comes out
function rsJoin(n){const L=RSC.lines.filter(l=>l.cp===n.cp&&l.ax&&l.cut>=.99),U=L.filter(l=>l.ax==='u'),V=L.filter(l=>l.ax==='v');if(U.length<2||V.length<2)return;const O=U[0].P0,e=U[0].U,w=U[0].V,uv=p=>{const r=[0,1,2].map(j=>p[j]-O[j]);return[r[0]*e[0]+r[1]*e[1]+r[2]*e[2],r[0]*w[0]+r[1]*w[1]+r[2]*w[2]]},f=l=>{const a=uv(l.P0),b=uv(l.P1);return l.ax==='u'?{l,p:(a[1]+b[1])/2,a:Math.min(a[0],b[0]),b:Math.max(a[0],b[0])}:{l,p:(a[0]+b[0])/2,a:Math.min(a[1],b[1]),b:Math.max(a[1],b[1])}},Q=U.map(f),R=V.map(f);
  for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++)for(let a=0;a<R.length;a++)for(let b=a+1;b<R.length;b++){const v0=Math.min(Q[i].p,Q[j].p),v1=Math.max(Q[i].p,Q[j].p),u0=Math.min(R[a].p,R[b].p),u1=Math.max(R[a].p,R[b].p);if(v1-v0<.8||u1-u0<.8||![Q[i],Q[j],R[a],R[b]].some(q=>q.l===n))continue;const g=1;if([Q[i],Q[j]].some(q=>q.a>u0+g||q.b<u1-g)||[R[a],R[b]].some(q=>q.a>v0+g||q.b<v1-g))continue;
    for(const q of[Q[i],Q[j],R[a],R[b]]){let k=RVH.indexOf(q.l);if(k>=0)RVH.splice(k,1);k=RSC.lines.indexOf(q.l);if(k>=0)RSC.lines.splice(k,1)}const C=[0,1,2].map(k=>O[k]+e[k]*(u0+u1)/2+w[k]*(v0+v1)/2),h=rsMk(C,e,w,n.n,(u1-u0)/2,(v1-v0)/2,{cp:n.cp,cut:4,dn:.01});rsPut(h);RSC.op=h;return}}
// run the saw along what has been marked
function rsStep(dt){const o=RSC.op;if(o){o.dn+=dt;if(o.dn>.7){const f=clamp((o.dn-.7)/.7,0,1);if(!o.op)bang(.6,260);o.op=Math.max(.03,f);if(f>=.5&&!o.po_){o.po_=1;rvOpen(o);relief?.(0)}if(f>=1){o.op=1;RSC.op=null;say(`${(o.hu*2).toFixed(0)} by ${(o.hv*2).toFixed(0)} foot hole. Open the ceiling below to vent the rooms.`,'',0,3)}}}
  const h=RSC.q[0];RSC.p=null;if(!h)return;if(!eng[h.tl]){RSC.q.length=0;return}if(!h.in_){h.in_=1;rsPut(h);if(h.ln)RSC.lines.push(h)}let s=CUT[h.tl].roof*1.35*dt;if(h.ln){h.cut=Math.min(1,h.cut+s/h.len);const p=rsEnds(h,h.cut);RSC.p={p,d:h.U,n:h.n,t:h.tl};rvDust(p,h.U,h.com,dt)}else{const L_=[2*h.hu,2*h.hv,2*h.hu,2*h.hv],i=Math.min(3,h.cut|0);h.cut=Math.min(4,h.cut+s/L_[i]);const p=rvSide(h,h.cut),d=i===0?h.U:i===1?h.V:i===2?h.U.map(v=>-v):h.V.map(v=>-v);RSC.p={p:p.slice(0,3),d,n:h.n,t:h.tl};rvDust(p,d,h.com,dt)}sawS.busy=1;
  if(h.cut>=(h.ln?1:4)){RSC.q.shift();bang(.25,480);if(h.ln)rsJoin(h);else{h.dn=.01;RSC.op=h}}}
const rsEnds=(h,f)=>[0,1,2].map(j=>h.P0[j]+(h.P1[j]-h.P0[j])*f);
// the marks before the saw gets there, and the saw itself, in the street's own coordinates
function rsPrev(){const f0=FWM;FWM=0;rsPrev0();FWM=f0}
function rsPrev0(){const c=cut0,ln=(A,B,k)=>{for(const p of[A,B])fv(...p,...k,1)};if(c?.rs){const o=[1,.55,.1],q=(u,v)=>rsAt(c,u,v,.07);if(cutMode==='box'){const[u,v]=c.b,K=[q(0,0),q(u,0),q(u,v),q(0,v),q(0,0)];for(let i=1;i<5;i++)ln(K[i-1],K[i],o)}else if(cutMode==='free')for(let i=1;i<c.P.length;i++)ln(q(...c.P[i-1]),q(...c.P[i]),o);else ln(q(0,0),q(...c.b),o)}
  for(const h of RSC.q){const k=[.95,.95,.95],up=p=>p.map((v,j)=>v+h.n[j]*.07);if(h.ln)ln(up(rsEnds(h,h.cut)),up(h.P1),k);else for(let i=Math.floor(h.cut);i<4;i++)ln(up(rvSide(h,Math.max(i,h.cut)).slice(0,3)),up(rvSide(h,i+.9999).slice(0,3)),k)}}
function rsDraw(b,now){if(!rsOut())return false;let p=RSC.p;if(!p){if(!(tool in eng)||!(ptr.seen||ptr.on)||crewOn)return false;if(cut0?.rs)p={p:rsAt(cut0,...cut0.b),d:cut0.U,n:cut0.n,t:tool};else{const r=rsRay();if(!r||hit?.a&&hit.a.kind!=='roof'&&hit.t<r.t-2.5)return false;const n=[RVF.nx[r.k],RVF.ny[r.k],RVF.nz[r.k]],g=Math.hypot(n[0],n[2]);p={p:[r.X,r.Y,r.Z],d:g<.1?[1,0,0]:[-n[2]/g,0,n[0]/g],n,t:tool}}}const w0=WMD,j=RSC.p?.03:eng[p.t]?.012:0;WMD=3;sawModel(b,p.p.map(k=>k+rnd(j,-j)),p.d,p.n,p.t,eng[p.t]?now:0);WMD=w0;return true}
const rsClear=()=>{RSC.q.length=0;RSC.lines.length=0;RSC.op=RSC.p=null};
