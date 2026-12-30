/* =====================================================================
   INSIDE THE STATIONS. Bay doors that open and close, exhaust hoses on
   an overhead rail, power cords on reels, and the crew coming down to
   gear up when a call drops.
   ===================================================================== */
const STD={};for(const s in SBAY)STD[s]=Array.from({length:SBAY[s].n},()=>({o:0,w:0,x:1,p:1,hz:null}));
let stPk=null;const stT_={};
function stFrame(s){let f=stT_[s];if(f&&f.v===WST[s])return f;if(!WST[s])return null;const p=wF(WST[s][0],WST[s][1]),a=wTurn(WST[s][0],WST[s][1]);return stT_[s]={v:WST[s],p,a,C:Math.cos(a),S:Math.sin(a),w:(KTY[s]||SBAY[s]).w,hy:SBAY[s].v?hillY(WST[s][0],WST[s][1]-14):0}}
// a point inside a station (x from its left corner, z out from its front wall) on the ground you are playing on
const stP=(f,x,z)=>{const u=x-f.w/2;return[f.p[0]+u*f.C+z*f.S-WO[0],f.p[1]+z*f.C-u*f.S-WO[1]]},stLoc=(f,X,Z)=>{const dx=X+WO[0]-f.p[0],dz=Z+WO[1]-f.p[1];return[dx*f.C-dz*f.S+f.w/2,dx*f.S+dz*f.C]};
const stIn=r=>{const q=OWN&&wSlot(r.k);if(!q)return false;const p=wSite(q.X,q.Z);return Math.hypot(p[0]-r.x,p[1]-r.z)<3},bayX=k=>SBAY[WSLOT[k][0]].x0+10+WSLOT[k][1]*17;
/* the call drops: people run from the crew side, grab gear off the rack, climb on. Returns how long that takes */
function stOut(r){if(WSLOT[r.k][0]===VF.s){const v=vfOut(r);if(v)return v}
  // nobody waits in a bay at the tower. The lookout comes down the stairs and runs to the truck
  if(SBAY[WSLOT[r.k][0]].v){const[s,n_]=WSLOT[r.k],bx=bayX(r.k),tx=SBAY[s].w/2-33,P=[[tx,-64],[tx+10,-52]],Q=[[tx+10,-52],[bx-8,-2.6-r.L*1.5],[bx-5.8,-2.6-r.L*.62]],l=L=>L.slice(1).reduce((a,p,i)=>a+Math.hypot(p[0]-L[i][0],p[1]-L[i][1]),0),a=l(P),b=l(Q),v=12.5,t0=2.5+n_*1.1,T=t0+a/v+.02+b/v;r.tn={t:0,T:T+.9,men:[{P,Q,a,b,v,t0,g:.02,sh:-1,c:0}],s,n:n_,un:true,wl:true};return T+.9}const[s,n]=WSLOT[r.k],B=SBAY[s],bx=bayX(r.k),N=Math.min(6,r.crew.reduce((a,c)=>a+c[2],0)),qx=s==='fs3'?B.x0+B.n*17-1.5:B.x0+1.5,men=[],near=Math.abs(bx-qx),un=icUni(r)||wlOn(r);let T=0;for(let k=0;k<N;k++){const side=k&1?1:-1,rx=clamp((s==='fs3'&&n===2?bx-17:bx)+(k%3-1)*3.2,B.x0+3,B.x0+B.n*17-3),P=[[qx,-34-k*1.6],[s==='fs3'?Math.max(rx,qx-6):Math.min(rx,qx+6),-B.d+7.5],[rx,-B.d+4.2]],Q=un?[[bx+side*6.2,-B.d+9],[bx+side*5.8,-2.6-r.L*.62]]:[[rx,-B.d+4.2],[bx+side*6.2,-B.d+7],[bx+side*5.8,-2.6-r.L*.62]],len=L=>L.slice(1).reduce((a,p,i)=>a+Math.hypot(p[0]-L[i][0],p[1]-L[i][1]),0),a=len(P),b=len(Q),v=Math.max(12.5,(a+b)/5.2),t0=k*.28;if(un){P[1]=[s==='fs3'?Math.max(rx,qx-6):Math.min(rx,qx+6),-B.d+10];P[2]=Q[0].slice()}const g=un?.02:DONT+(k*37%5)*.12;men.push({P,Q,a,b,v,t0,g,sh:side,c:k});T=Math.max(T,t0+a/v+g+b/v)}
  r.tn={t:0,T:T+.9,men,s,n,un,wl:wlOn(r)};const d=STD[s][n];d.w=1;return T+.9}
function stBack(r){const[s,n]=WSLOT[r.k];const d=STD[s][n];d.x=d.p=0;d.back=2.2}
function stTick(dt){stPk=null;if(!OWN)return;vfTick(dt);if(camM==='out'&&!teach.on)for(const s in SBAY){const f=stFrame(s);if(!f)continue;const q=stLoc(f,orb.tx,orb.tz),K=KTY[s];if(orb.z<({fs1:3.7,fs2:2.3,fs3:2.7,fs4:2.7,fs5:2.5})[s]&&q[0]>-22&&q[0]<K.w+22&&q[1]>-K.d-14&&q[1]<20)stPk=s}
  const nice=CLK.t>7.5&&CLK.t<19.5&&MNS.sea!=='winter'&&(wx==='clear')&&!MENU;
  for(const r of rigs)if(r.tn){r.tn.t+=dt;const d=STD[r.tn.s][r.tn.n];if(vfDoor(r.tn))d.w=1;if(r.tn.t>r.tn.T+9||r.st==='on')r.tn=null}
  for(const k in WSLOT){const[s,n]=WSLOT[k],d=STD[s][n],r=rigOf(k),f=stFrame(s);if(!f)continue;let w=nice&&!r?1:0,at=!r&&!oos[k];if(r){const q=stLoc(f,r.x,r.z),dx=Math.abs(q[0]-bayX(k));if(r.tn&&vfDoor(r.tn)&&q[1]<r.L+8)w=1;if(dx<8&&q[1]<r.L+10&&q[1]>-60&&!(r.tn&&!vfDoor(r.tn)))w=1;if(r.st==='ret'&&(r.rvs||Math.hypot(q[0]-bayX(k),q[1])<230))w=1;
      if(r.tn&&dx<4&&q[1]<4){d.x=q[1]-r.L<-7?1:Math.max(0,d.x-dt*2.6);d.p=r.tn.t<(r.tn.vf?r.tn.dr+8:1.6)?1:Math.max(0,d.p-dt*4)}else{d.x=Math.max(0,d.x-dt*2.6);d.p=Math.max(0,d.p-dt*4)}d.rz=q[1]}
    else if(at){if(d.back>0){d.back-=dt;w=1}else{d.x=Math.min(1,d.x+dt*.9);d.p=Math.min(1,d.p+dt*.9)}}
    d.w=w;d.o=clamp(d.o+(w?dt/2.6:-dt/4.2),0,1)}}
/* doors in two foot sections. Sections past the header have rolled back under the ceiling */
const SDM={fs1:k=>k<2?'ds1':'dg1',fs2:k=>k===5?'dg2':'ds2',fs3:()=>'ds3',fs4:k=>k===2?'dg4':'ds4',fs5:k=>k===2?'dg5':'ds5'},SDF={fs1:'df1',fs2:'df2',fs3:'df3',fs4:'df4',fs5:'df5'};
function stDraw(dr,sh){if(!OWN||pzF>5)return;for(const s in SBAY){if(SBAY[s].v)continue;const f=stFrame(s);if(!f)continue;const c=stP(f,SBAY[s].x0+SBAY[s].n*8.5,0);if(Math.hypot(c[0]-orb.tx,c[1]-orb.tz)>pzF*RW*1.1+160)continue;STD[s].forEach((d,n)=>{const p=stP(f,SBAY[s].x0+10+n*17,-.62);if(d.o<.02||pzF>1.6){if(d.o<.55)dr(SDF[s],p[0],G0,p[1],f.a);return}for(let k=0;k<7;k++){const y=k*2+d.o*14;if(y<13)dr(SDM[s](k),p[0],G0+y,p[1],f.a)}})}
  if(sh&&small_)return;for(const o of ST_M)stGear.push(o)}
/* ---------- getting dressed at the rack: pants and boots, hood, coat, helmet ---------- */
const DONT=6.5,DK=(h,ln,f,w,hd=0)=>({h,ln,f,w,hd}),F0=[[.24,-.06,0],[.24,.08,0]],DNK_=[
[0,DK([3.04,0],.04,F0,[[-.55,2.8,.3],[.55,2.8,.3]])],
[.35,DK([3.0,-.12],.30,[[1.30,.34,0],[.24,.05,0]],[[-.45,2.7,.75],[.5,2.8,.55]],.35)],
[.68,DK([3.02,-.03],.18,[[.24,.12,0],[.24,.02,0]],[[-.5,2.75,.6],[.5,2.75,.6]],.3)],
[1.0,DK([3.0,-.12],.30,[[.24,.12,0],[1.30,.34,0]],[[-.5,2.8,.55],[.45,2.7,.75]],.35)],
[1.3,DK([3.02,0],.2,[[.24,.12,0],[.24,.12,0]],[[-.48,2.6,.6],[.48,2.6,.6]],.3)],
[1.62,DK([2.62,-.62],1.18,[[.24,.12,0],[.24,.12,0]],[[-.44,1.05,.42],[.44,1.05,.42]],.3)],
[2.25,DK([3.04,0],.05,[[.24,.12,0],[.24,.12,0]],[[-.52,3.15,.32],[.52,3.15,.32]],.1)],
[2.5,DK([3.04,0],.0,[[.24,.12,0],[.24,.12,0]],[[-.42,4.55,.48],[.42,4.55,.48]],.1)],
[2.75,DK([3.04,0],.12,[[.24,-.05,0],[.24,.15,0]],[[-.24,4.05,.95],[.24,4.05,.95]],.25)],
[3.08,DK([3.04,0],-.04,[[.24,-.05,0],[.24,.15,0]],[[-.32,6.15,.18],[.32,6.15,.18]],-.1)],
[3.38,DK([3.04,0],.08,[[.24,-.05,0],[.24,.15,0]],[[-.34,5.0,.32],[.34,5.0,.32]],.15)],
[3.6,DK([3.04,0],.05,[[.24,-.05,0],[.24,.15,0]],[[-.40,4.7,.35],[.40,4.7,.35]],0)],
[3.95,DK([3.04,.08],.14,[[.24,-.3,.1],[.24,.35,0]],[[-.40,5.05,1.45],[.40,5.05,1.45]],-.1)],
[4.25,DK([3.04,0],.04,[[.24,-.3,.1],[.24,.35,0]],[[-.55,4.55,1.0],[.45,4.75,1.0]],0)],
[4.55,DK([3.04,0],-.08,[[.24,-.2,0],[.24,.25,0]],[[-1.45,4.45,-.35],[.9,5.1,.35]],.05)],
[4.85,DK([3.04,0],-.02,[[.24,-.1,0],[.24,.15,0]],[[-.95,3.7,.55],[1.4,4.5,-.45]],.05)],
[5.1,DK([3.04,0],.10,F0,[[-.30,4.35,.72],[.30,4.35,.72]],.3)],
[5.35,DK([3.02,-.04],.18,F0,[[-.12,3.05,.80],[.14,4.45,.62]],.4)],
[5.6,DK([3.04,.08],.10,[[.24,-.3,.1],[.24,.3,0]],[[-.42,5.35,1.35],[.42,5.35,1.35]],-.1)],
[5.95,DK([3.04,0],-.03,F0,[[-.50,6.35,.25],[.50,6.35,.25]],-.05)],
[6.2,DK([3.04,0],.03,F0,[[-.52,5.85,.22],[.52,5.85,.22]],.05)],
[6.5,DK([3.04,0],.06,F0,[[-.62,2.95,.45],[.62,2.95,.45]],0)]];
// the pants stand on the floor, everything else hangs behind him, so he turns for the coat and the helmet
const DYAW=[[0,0],[3.6,0],[3.92,2.75],[4.15,2.75],[4.75,0],[5.35,0],[5.58,2.75],[5.7,2.75],[6.0,0],[9,0]];
let ST_M=[];
function stPose(){ST_M=[];if(!OWN||pzF>5)return;const SK=['#e3b896','#8d5a3c','#c98f6a','#6b432c'],run=(L,d)=>{let i=0;for(;i<L.length-2;i++){const l=Math.hypot(L[i+1][0]-L[i][0],L[i+1][1]-L[i][1]);if(d<=l)break;d-=l}const A=L[i],B=L[i+1],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,u=Math.min(1,d/l);return[lerp(A[0],B[0],u),lerp(A[1],B[1],u),Math.atan2(B[0]-A[0],B[1]-A[1])]};
  for(const r of rigs){const q=r.tn;if(!q)continue;const f=stFrame(q.s);if(!f)continue;const c0=stP(f,bayX(r.k),-20);if(Math.hypot(c0[0]-orb.tx,c0[1]-orb.tz)>pzF*RW*1.1+140)continue;for(const m of q.men){let t=q.t-m.t0;if(t<0)continue;let P,st=0,td=0;if(t<m.a/m.v)P=run(m.P,t*m.v);else if((t-=m.a/m.v)<m.g){P=[m.P.at(-1)[0],m.P.at(-1)[1],0];st=1;td=t/m.g*DONT}else if((t-=m.g)<m.b/m.v){P=run(m.Q,t*m.v);st=2}else continue;
      const p=stP(f,P[0],P[1]),M=q.mm??=[],o=M[m.c]??=mkMan({roles:r.crew.flatMap(c=>c[4]||[]),kd:r.crew[0]?.[3]||'hose'},m.c,r,0,0),sk=hex(SK[m.c%4]);Object.assign(o,{x:p[0],y:G0+f.hy,z:p[1],yaw:P[2]+f.a,ph:q.t*9,g:0,nt:true,tool:null,an:null,anP:null,antl:null,rg:r,sk});
      if(q.wl&&st===2)Object.assign(o,{wl:1,du:0,tr:null,hh:null,nh:false,pose:null,mv:.2});else if(st===0||q.un)Object.assign(o,{wl:0,du:1,tr:'dut',hh:'hD',nh:true,pose:null,mv:.2});else if(st===2)Object.assign(o,{du:0,tr:'trc',hh:null,nh:false,pose:null,mv:.2});
      else{o.yaw+=RLy(DYAW,td);const b=feBody(feSeg(DNK_,td));b.du=td<4.72?1:0;b.lo=1;b.pt=td<1.45?0:ease((td-1.62)/.62)*.86+.14;if(td>2.3)b.pt=1;b.cs=[td>4.3?ease((td-4.35)/.3):0,td>4.6?ease((td-4.62)/.3):0];const hd=['hD','hF','hN'][td<3.2?0:td<3.55?1:2],hp=f=>feWld(o,f),mid=(a,b_)=>{const W=feSeg(DNK_,td).w;return[(W[0][0]+W[1][0])/2,(W[0][1]+W[1][1])/2+a,(W[0][2]+W[1][2])/2+b_]},hel=HSH[o.role]||(r.k==='lad'?'hL':r.k==='res'?'hR':'hE'),tl=[];
        if(td<1.62)tl.push({n:'bkp',p:[o.x,G0,o.z],yaw:P[2]+f.a,pit:0});if(td>2.66&&td<3.2)tl.push({n:'hdp',p:hp(mid(.05,.12)),yaw:o.yaw,pit:0});
        if(td>3.95&&td<4.55)tl.push({n:'ctp',p:hp(mid(-.05,.05)),yaw:o.yaw,pit:0});else if(td>=4.55&&td<4.82)tl.push({n:'ctp',p:hp([-.1,4.75,-.5]),yaw:o.yaw,pit:-.12});
        const on=td>6.1;if(td>5.6&&!on)tl.push({n:hel,p:hp(mid(-.32,-.02)),yaw:o.yaw,pit:0,c:HCOL[o.role]||HCOL.f});Object.assign(o,{an:b,antl:tl,du:1,tr:td<4.82?'dut':'trc',hh:hd,nh:!on,pose:'fs',mv:0})}
      ST_M.push(o)}}
  // the lookouts, up on the catwalk, walking around the cab and stopping to look. 
  if(pzF<2.6)for(const[k_,h_]of[['f20',0]]){if(rigOf(k_)||oos[k_])continue;const f=stFrame('ftw');if(f){const u=(clockT*.012+h_)%1*4,s=u|0,w=u-s,e=w<.4?w/.4:1,c=[[-1,1],[1,1],[1,-1],[-1,-1]],A=c[s],B=c[(s+1)%4],g=7.7,tx=SBAY.ftw.w/2-33,X=tx+lerp(A[0],B[0],e)*g,Z=-73+lerp(A[1],B[1],e)*g,p=stP(f,X,Z);if(Math.hypot(p[0]-orb.tx,p[1]-orb.tz)<pzF*RW*1.1+140){const o=IDL[k_]??=mkMan({roles:['Firefighter'],kd:'hose'},9,{k:'f20',n:''},0,0),out=Math.atan2(X-tx,Z+73);Object.assign(o,{x:p[0],y:G0+f.hy+72.6,z:p[1],yaw:f.a+(w<.4?Math.atan2(B[0]-A[0],B[1]-A[1]):out),pose:w<.4?null:'fs',mv:w<.4?.2:0,ph:clockT*5,g:0,nt:true,tool:null,an:null,anP:null,antl:null,wl:1,du:0,tr:null,hh:null,nh:false,sk:hex(SK[h_?0:2])});ST_M.push(o)}}}
  // the rest of the shift, out on the floor
  if(stPk&&!small_||stPk&&pzF<1.6){const f=stFrame(stPk),B=SBAY[stPk];for(let k=0;k<3;k++){const ks=Object.keys(WSLOT).filter(q=>WSLOT[q][0]===stPk&&!rigOf(q)&&!oos[q]);if(k>=ks.length)break;const x=B.x0+10+WSLOT[ks[k]][1]*17+7.6,T_=clockT*.055+k*.37,u=T_%1,L=B.d-16,go=u<.32?u/.32:u<.5?1:u<.82?1-(u-.5)/.32:0,mv=u<.32||u>=.5&&u<.82,z=-6-go*L*.8,p=stP(f,x,z),o=IDL[k]??=mkMan({roles:['Firefighter'],kd:'hose'},k,{k:'eng',n:''},0,0);Object.assign(o,{x:p[0],y:G0,z:p[1],yaw:f.a+(mv?u<.32?Math.PI:0:u<.5?Math.PI/2:-Math.PI/2),pose:mv?null:'fs',mv:mv?.2:0,ph:clockT*5.2,g:0,nt:true,tool:null,an:null,anP:null,du:1,tr:'dut',hh:'hD',nh:true,sk:hex(SK[(k+1)%4])});ST_M.push(o)}}}
const IDL=[],RLy=(L_,t)=>{for(let i=0;i<L_.length-1;i++)if(t<=L_[i+1][0])return lerp(L_[i][1],L_[i+1][1],ease((t-L_[i][0])/(L_[i+1][0]-L_[i][0])));return 0};
const stGear=[];
// hoses and cords
function stLive(b){if(!OWN||pzF>1.5)return;const N=[0,1,2,3,4,5,6,7];for(const k in WSLOT){const[s,n]=WSLOT[k],f=stFrame(s);if(!f||SBAY[s].v)continue;const c=stP(f,bayX(k),-20);if(Math.hypot(c[0]-orb.tx,c[1]-orb.tz)>pzF*RW*.8+70)continue;const d=STD[s][n],L=RIGS[k].L,r=rigOf(k),z0=r&&d.rz!=null&&(d.x>0||r.tn)?d.rz:-L-2.6,bx=bayX(k),P=(x,y,z)=>{const p=stP(f,x,z);return[p[0],G0+y,p[1]]};
    // exhaust: a trolley on the rail follows the tailpipe to the door, then lets go and swings back
    {const zt=clamp(z0-L*.42,-SBAY[s].d+9,-3),hz=d.hz=d.hz==null?zt:lerp(d.hz,d.x>.5?zt:clamp(-L*1.3,-SBAY[s].d+9,-8),d.x>.5?1:.06),A=P(bx+4.75,13.2,hz),sw=d.x>0&&d.x<1&&r?Math.sin(CLK_()*7)*(1-d.x)*1.2:0,B=[P(bx+4.15,1.9,zt),P(bx+4.75+sw,6.6,hz)],e=B[0].map((v,j)=>lerp(B[1][j],v,d.x>.99?1:d.x*d.x)),C=P(bx+5.6,lerp(9.2,5.2,d.x),hz+.6),pt=t=>[0,1,2].map(j=>(1-t)*(1-t)*A[j]+2*t*(1-t)*C[j]+t*t*e[j]);MT=MATS.rubber;let q=A;for(let i=1;i<=9;i++){const w=pt(i/9);cyl(b,q,w,.34,.34,i===9?hex('#17181a'):hex(i%2?'#d9b21f':'#c9a21a'),0,0,0,7);q=w}MT=MATS.metal;cyl(b,P(bx+4.75,13.5,hz-.5),P(bx+4.75,13.5,hz+.5),.28,.28,hex('#23282b'),0,0,0,6);MT=0}
    // shore power: plugged in by the driver's door, ejects when the rig starts
    {const A=P(bx-4.6,12.8,-19.9),zc=z0+L*.34,B=P(bx-4.05,5.2,zc),H=P(bx-4.6,8.6,-19.9),e=B.map((v,j)=>lerp(H[j],v,d.p)),C=P(bx-5.4,lerp(9.5,4.4,d.p),lerp(-19.9,(zc-19.9)/2,d.p)),pt=t=>[0,1,2].map(j=>(1-t)*(1-t)*A[j]+2*t*(1-t)*C[j]+t*t*e[j]);MT=MATS.rubber;let q=A;for(let i=1;i<=8;i++){const w=pt(i/8);cyl(b,q,w,.07,.07,hex('#e0701c'),0,0,0,5);q=w}cyl(b,q,[q[0],q[1]-.5,q[2]],.15,.12,hex('#1b1d1f'),0,0,0,6);MT=0}}}
const CLK_=()=>clockT;
