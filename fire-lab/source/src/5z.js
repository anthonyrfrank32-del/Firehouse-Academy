/* =====================================================================
   BASEMENT. Block walls, joists overhead, a stair under the main stair,
   window wells and a bulkhead. The floor over it can let go.
   ===================================================================== */
const STB=HOUSE.bst||null,inStB=(x,z)=>STB&&Math.abs(x-STB.x)<1.75&&z<STB.z0+.2&&z>STB.z1-.2,rampB=z=>-7.95*clamp((z-STB.z1)/(STB.z0-STB.z1),0,1);
const BWL=BZ?[['bF',0,-.34],['bR',0,.34],['bL',1,.34],['bD',1,-.34]]:[];
function baseDraw(b){if(!BZ)return;const lab=camM==='lab',low=lab?cutLv===0:eye[1]<1.2;
  // wells and bulkhead at grade
  if(!lab){for(const q of wins)if(P[q.p].bs){const a=P[q.p],m=pt(a,(q.u0+q.u1)/2,7.2),N=a.N,w_=(q.u1-q.u0)/2+.5;if(q.p==='bF'&&HOUSE.porch)continue;MT=MATS.metal;const c_=[m[0]+N[0]*1.3,-.62,m[2]+N[2]*1.3],X=sc(a.U,1/a.lu),gl_=hex('#8b9396');obb(b,[c_[0]+N[0]*1.2,c_[1],c_[2]+N[2]*1.2],sc(X,w_),[0,.22,0],sc(N,.06),gl_);for(const s of[-1,1])obb(b,c_.map((k,i)=>k+X[i]*w_*s),sc(X,.06),[0,.22,0],sc(N,1.2),gl_);MT=MATS.stone;obb(b,[c_[0],-.73,c_[2]],sc(X,w_),[0,.03,0],sc(N,1.2),hex('#1d1b19'))}
    const d=doors.find(d=>d.n==='Bulkhead door');if(d){const m=pt(P.bR,(d.u0+d.u1)/2,0);MT=MATS.stone;obb(b,[m[0],-.4,-2.6],[2.6,0,0],[0,.5,0],[0,0,2.5],hex('#9a958b'));MT=MATS.metal;for(const s of[-1,1]){const A=d.open?[s*.15,1.2,0]:[1.18,0,0],c_=d.open?[m[0]+s*2.5,1.3,-2.5]:[m[0]+s*1.2,.72,-2.5];obb(b,c_,A,d.open?[-s*.05,.0,.0].map((k,i)=>i===0?.06:0):[0,.06,.02],[0,d.open?-.35:-.62,2.4],hex('#5c6b72'))}if(d.open){MT=MATS.stone;obb(b,[m[0],.12,-2.5],[2.2,0,0],[0,.03,0],[0,0,2.2],hex('#0f0e0d'))}}}
  // stair down
  const st=STB;{const n=12,dz=(st.z0-st.z1)/n;MT=MATS.wx;for(let k=0;k<n;k++)obb(b,[st.x,-7.95+(n-k-.5)*0+(-7.95/n)*(k+.5)+7.95-.12*0,st.z1+dz*(k+.5)],[1.62,0,0],[0,.08,0],[0,0,dz*.56],hex(k%2?'#8a6a45':'#7d5f3d'),0,0,1);for(const s of[-1,1]){const l=Math.hypot(st.z0-st.z1,7.95)/2;obb(b,[st.x+s*1.66,-4.1,(st.z0+st.z1)/2],[.06,0,0],[0,.42,.3],[0,-7.95/2,(st.z0-st.z1)/2],hex('#6d5136'),0,0,1)}}
  if(!low){MT=0;return}
  // block lining, cut around the openings
  const BLK=hex('#a8a59b'),JO=hex('#8f714a');MT=MATS.stone;for(const[n,,] of BWL){const a=P[n];if(a.gh)continue;const L_=[...wins,...doors].filter(q=>q.p===n).sort((p,q)=>p.u0-q.u0);let u0=0;const pc=(ua,ub,va,vb)=>{if(ub-ua<.05||vb-va<.05)return;const c_=pt(a,(ua+ub)/2,(va+vb)/2);obb(b,c_.map((k,i)=>k-a.N[i]*.3),sc(a.U,(ub-ua)/2/a.lu),[0,(vb-va)/2,0],sc(a.N,.26),BLK,0,0,1)};for(const q of L_){pc(u0,q.u0,0,8);pc(q.u0,q.u1,0,q.v0||0);pc(q.u0,q.u1,q.v1,8);u0=q.u1}pc(u0,a.w,0,8)}
  // posts and beam
  MT=MATS.metal;for(const x of[8,17,34]){cyl(b,[x,-7.95,13],[x,-1.2,13],.17,.17,hex('#8d2f27'),0,0,1,10)}if(!lab){MT=MATS.wz;obb(b,[21,-1.05,13],[21,0,0],[0,.36,0],[0,0,.22],JO,0,0,1);if(SET.bsm!=='fin')for(let k=0;k<21;k++){const x=k*2+.7;if(STB&&Math.abs(x-STB.x)<1.9){obb(b,[x,-.42,6],[.07,0,0],[0,.36,0],[0,0,6],JO,0,0,1);continue}const q=BSEG[k*2],q2=BSEG[k*2+1];for(const[s,z]of[[q,6.5],[q2,19.5]])if(!s?.down)obb(b,[x,-.42-(s?.sag||0)*.5,z],[.07,0,0],[0,.36,0],[0,0,6.4],mixc(JO,VCH,s?clamp((1-s.s)*1.6,0,1):0),0,0,1)}}MT=0}
/* ---------- the first floor over a basement fire ---------- */
const BSEG=[];if(BZ)for(let k=0;k<21;k++)for(const h of[0,1])BSEG.push({k,h,s:1,sag:0,down:false,L:.3,bs:1});
