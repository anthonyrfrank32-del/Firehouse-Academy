/* =====================================================================
   INSIDE THE STATIONS. Bay doors that open and close, exhaust hoses on
   an overhead rail, power cords on reels, and the crew coming down to
   gear up when a call drops.
   ===================================================================== */
const STD={};for(const s in SBAY)STD[s]=Array.from({length:SBAY[s].n},()=>({o:0,w:0,x:1,p:1,hz:null}));
let stPk=null;const stT_={};
function stFrame(s){let f=stT_[s];if(f&&f.v===WST[s])return f;if(!WST[s])return null;const p=wF(WST[s][0],WST[s][1]),a=wTurn(WST[s][0],WST[s][1]);return stT_[s]={v:WST[s],p,a,C:Math.cos(a),S:Math.sin(a),w:KTY[s].w}}
// a point inside a station (x from its left corner, z out from its front wall) on the ground you are playing on
const stP=(f,x,z)=>{const u=x-f.w/2;return[f.p[0]+u*f.C+z*f.S-WO[0],f.p[1]+z*f.C-u*f.S-WO[1]]},stLoc=(f,X,Z)=>{const dx=X+WO[0]-f.p[0],dz=Z+WO[1]-f.p[1];return[dx*f.C-dz*f.S+f.w/2,dx*f.S+dz*f.C]};
const stIn=r=>{const q=OWN&&wSlot(r.k);if(!q)return false;const p=wSite(q.X,q.Z);return Math.hypot(p[0]-r.x,p[1]-r.z)<3},bayX=k=>SBAY[WSLOT[k][0]].x0+10+WSLOT[k][1]*17;
/* the call drops: people run from the crew side, grab gear off the rack, climb on. Returns how long that takes */
function stOut(r){const[s,n]=WSLOT[r.k],B=SBAY[s],bx=bayX(r.k),N=Math.min(6,r.crew.reduce((a,c)=>a+c[2],0)),qx=s==='fs3'?B.x0+B.n*17-1.5:B.x0+1.5,men=[],near=Math.abs(bx-qx);let T=0;for(let k=0;k<N;k++){const side=k&1?1:-1,rx=clamp(bx+(k%3-1)*3.2,B.x0+3,B.x0+B.n*17-3),P=[[qx,-34-k*1.6],[s==='fs3'?Math.max(rx,qx-6):Math.min(rx,qx+6),-B.d+7.5],[rx,-B.d+4.2]],Q=[[rx,-B.d+4.2],[bx+side*6.2,-B.d+7],[bx+side*5.8,-2.6-r.L*.62]],len=L=>L.slice(1).reduce((a,p,i)=>a+Math.hypot(p[0]-L[i][0],p[1]-L[i][1]),0),a=len(P),b=len(Q),v=Math.max(12.5,(a+b)/5.2),t0=k*.28;men.push({P,Q,a,b,v,t0,g:1.6+k%2*.3,sh:side,c:k});T=Math.max(T,t0+a/v+1.9+b/v)}
  r.tn={t:0,T:T+.9,men,s,n};const d=STD[s][n];d.w=1;return T+.9}
function stBack(r){const[s,n]=WSLOT[r.k];const d=STD[s][n];d.x=d.p=0;d.back=2.2}
function stTick(dt){stPk=null;if(!OWN)return;if(camM==='out'&&!teach.on)for(const s in SBAY){const f=stFrame(s);if(!f)continue;const q=stLoc(f,orb.tx,orb.tz),K=KTY[s];if(orb.z<({fs1:3.7,fs2:2.3,fs3:2.7})[s]&&q[0]>-22&&q[0]<K.w+22&&q[1]>-K.d-14&&q[1]<20)stPk=s}
  const nice=CLK.t>7.5&&CLK.t<19.5&&MNS.sea!=='winter'&&(wx==='clear')&&!MENU;
  for(const r of rigs)if(r.tn){r.tn.t+=dt;const d=STD[r.tn.s][r.tn.n];if(r.tn.t>1.1)d.w=1;if(r.tn.t>r.tn.T+9||r.st==='on')r.tn=null}
  for(const k in WSLOT){const[s,n]=WSLOT[k],d=STD[s][n],r=rigOf(k),f=stFrame(s);if(!f)continue;let w=nice&&!r?1:0,at=!r&&!oos[k];if(r){const q=stLoc(f,r.x,r.z),dx=Math.abs(q[0]-bayX(k));if(r.tn&&r.tn.t>1.1&&q[1]<r.L+8)w=1;if(dx<8&&q[1]<r.L+10&&q[1]>-60&&!(r.tn&&r.tn.t<=1.1))w=1;if(r.st==='ret'&&(r.rvs||Math.hypot(q[0]-bayX(k),q[1])<230))w=1;
      if(r.tn&&dx<4&&q[1]<4){d.x=q[1]-r.L<-7?1:Math.max(0,d.x-dt*2.6);d.p=r.tn.t<1.6?1:Math.max(0,d.p-dt*4)}else{d.x=Math.max(0,d.x-dt*2.6);d.p=Math.max(0,d.p-dt*4)}d.rz=q[1]}
    else if(at){if(d.back>0){d.back-=dt;w=1}else{d.x=Math.min(1,d.x+dt*.9);d.p=Math.min(1,d.p+dt*.9)}}
    d.w=w;d.o=clamp(d.o+(w?dt/2.6:-dt/4.2),0,1)}}
/* doors in two foot sections. Sections past the header have rolled back under the ceiling */
const SDM={fs1:k=>k<2?'ds1':'dg1',fs2:k=>k===5?'dg2':'ds2',fs3:()=>'ds3'},SDF={fs1:'df1',fs2:'df2',fs3:'df3'};
function stDraw(dr,sh){if(!OWN||pzF>5)return;for(const s in SBAY){const f=stFrame(s);if(!f)continue;const c=stP(f,SBAY[s].x0+SBAY[s].n*8.5,0);if(Math.hypot(c[0]-orb.tx,c[1]-orb.tz)>pzF*RW*1.1+160)continue;STD[s].forEach((d,n)=>{const p=stP(f,SBAY[s].x0+10+n*17,-.62);if(d.o<.02||pzF>1.6){if(d.o<.55)dr(SDF[s],p[0],G0,p[1],f.a);return}for(let k=0;k<7;k++){const y=k*2+d.o*14;if(y<13)dr(SDM[s](k),p[0],G0+y,p[1],f.a)}})}
  // people on the way to the rig
  if(sh&&small_)return;for(const r of rigs){const q=r.tn;if(!q)continue;const f=stFrame(q.s);for(const m of q.men){let t=q.t-m.t0;if(t<0)continue;const run=(L,d)=>{let i=0;for(;i<L.length-2;i++){const l=Math.hypot(L[i+1][0]-L[i][0],L[i+1][1]-L[i][1]);if(d<=l)break;d-=l}const A=L[i],B=L[i+1],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,u=Math.min(1,d/l);return[lerp(A[0],B[0],u),lerp(A[1],B[1],u),Math.atan2(B[0]-A[0],B[1]-A[1])]};
      let P,g=false,w=true;if(t<m.a/m.v)P=run(m.P,t*m.v);else if((t-=m.a/m.v)<m.g){P=[m.P[2][0],m.P[2][1],Math.PI];w=false;g=t>m.g*.55}else if((t-=m.g)<m.b/m.v){P=run(m.Q,t*m.v);g=true}else continue;const p=stP(f,P[0],P[1]),ph=(q.t*2.6+m.c*1.7);
      if(!g)dr(w?'w'+((ph*3|0)&7):'s',p[0],G0,p[1],P[2]+f.a,hex('#1d2733'),hex('#171b22'),hex(['#e3b896','#8d5a3c','#c98f6a','#6b432c'][m.c%4]),hex('#2a211b'));else{const M=q.mm??=[],o=M[m.c]??=mkMan({roles:r.crew.flatMap(c=>c[4]||[]),kd:'hose'},m.c,r,0,0);Object.assign(o,{x:p[0],y:G0,z:p[1],yaw:P[2]+f.a,pose:w?null:'fs',mv:w?.2:0,ph:q.t*9,g:0,nt:true,tool:null});stGear.push(o)}}}}
const stGear=[];
// hoses and cords
function stLive(b){if(!OWN||pzF>1.5)return;const N=[0,1,2,3,4,5,6,7];for(const k in WSLOT){const[s,n]=WSLOT[k],f=stFrame(s);if(!f)continue;const c=stP(f,bayX(k),-20);if(Math.hypot(c[0]-orb.tx,c[1]-orb.tz)>pzF*RW*.8+70)continue;const d=STD[s][n],L=RIGS[k].L,r=rigOf(k),z0=r&&d.rz!=null&&(d.x>0||r.tn)?d.rz:-L-2.6,bx=bayX(k),P=(x,y,z)=>{const p=stP(f,x,z);return[p[0],G0+y,p[1]]};
    // exhaust: a trolley on the rail follows the tailpipe to the door, then lets go and swings back
    {const zt=clamp(z0-L*.42,-SBAY[s].d+9,-3),hz=d.hz=d.hz==null?zt:lerp(d.hz,d.x>.5?zt:clamp(-L*1.3,-SBAY[s].d+9,-8),d.x>.5?1:.06),A=P(bx+4.75,13.2,hz),sw=d.x>0&&d.x<1&&r?Math.sin(CLK_()*7)*(1-d.x)*1.2:0,B=[P(bx+4.15,1.9,zt),P(bx+4.75+sw,6.6,hz)],e=B[0].map((v,j)=>lerp(B[1][j],v,d.x>.99?1:d.x*d.x)),C=P(bx+5.6,lerp(9.2,5.2,d.x),hz+.6),pt=t=>[0,1,2].map(j=>(1-t)*(1-t)*A[j]+2*t*(1-t)*C[j]+t*t*e[j]);MT=MATS.rubber;let q=A;for(let i=1;i<=9;i++){const w=pt(i/9);cyl(b,q,w,.34,.34,i===9?hex('#17181a'):hex(i%2?'#d9b21f':'#c9a21a'),0,0,0,7);q=w}MT=MATS.metal;cyl(b,P(bx+4.75,13.5,hz-.5),P(bx+4.75,13.5,hz+.5),.28,.28,hex('#23282b'),0,0,0,6);MT=0}
    // shore power: plugged in by the driver's door, ejects when the rig starts
    {const A=P(bx-4.6,12.8,-19.9),zc=z0+L*.34,B=P(bx-4.05,5.2,zc),H=P(bx-4.6,8.6,-19.9),e=B.map((v,j)=>lerp(H[j],v,d.p)),C=P(bx-5.4,lerp(9.5,4.4,d.p),lerp(-19.9,(zc-19.9)/2,d.p)),pt=t=>[0,1,2].map(j=>(1-t)*(1-t)*A[j]+2*t*(1-t)*C[j]+t*t*e[j]);MT=MATS.rubber;let q=A;for(let i=1;i<=8;i++){const w=pt(i/8);cyl(b,q,w,.07,.07,hex('#e0701c'),0,0,0,5);q=w}cyl(b,q,[q[0],q[1]-.5,q[2]],.15,.12,hex('#1b1d1f'),0,0,0,6);MT=0}}}
const CLK_=()=>clockT;
