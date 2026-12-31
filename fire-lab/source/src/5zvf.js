/* =====================================================================
   STATION 4 IS VOLUNTEER. Nobody lives there. When a rig is toned out its
   members drive in from home in their own cars, park in the gravel lot,
   run in and gear up, and the rig rolls when they are all aboard. They
   go home again a while after the rig is back.
   ===================================================================== */
const VF={s:'fs4',lot:[101,168,24,65],dx:94,az:55,sz:35.5,n:7,sx:k=>108+k*8.6},vfX=x=>WST.fs4[0]+x-KTY.fs4.w/2,vfZ=z=>WST.fs4[1]+z,vfCars=()=>OW.cars.filter(q=>q.vf);
const vfBlk=()=>{const[c,r]=STN.fs4;return[c,r]};
// a way home: from the station back along the streets, so the drive in is that walked the other way
function vfRoute(D,k){const[c,r]=vfBlk();for(let t=0;t<14;t++){const e=k&1?[c,r]:[c+1,r],o=k&1?[c+1,r]:[c,r],P=[o,e];let d=Math.abs(vfX(VF.dx)-e[0]*WCW);while(d<D){const A=P[P.length-1],B=P[P.length-2],L=wNb(...A).filter(n=>!(n[0]===B[0]&&n[1]===B[1])&&n[1]>r-12&&!wShut(A,n));if(!L.length)break;const n=L[Math.random()*L.length|0];P.push([n[0],n[1]]);d+=n[0]!==A[0]?WCW:WCD}if(d>=D)return{P:P.reverse(),d,over:d-D}}return null}
function vfSpawn(rk,j,D){const used=new Set(vfCars().map(q=>q.vf.k));let k=0;while(used.has(k))k++;if(k>=VF.n)return null;
  for(let t=0;t<10;t++){const R=vfRoute(D+t*30,Math.random()*2|0);if(!R)continue;const q={A:R.P[0],B:R.P[1],rt:R.P.slice(2),t:['pickup','suv','pickup','sedan','suv','mini','pickup'][(k+j*3)%7],c:pick_(PAINT),c2:pick_(VAN2),c3:pick_(PAINT),f:1.3,v:30,tr:0,pl:0,nx:null,ok:0,wt:0,dw:null,dt:null};[q.L,q.w]=CTY[q.t];wSeg(q);
    const a=wNode(...q.A);q.s=clamp(R.over-q.a0,4,q.len-20);q.x=q.p0[0]+q.d[0]*q.s+q.n[0]*q.o;q.z=q.p0[1]+q.d[1]*q.s+q.n[1]*q.o;if(OW.cars.some(o=>Math.hypot(o.x-q.x,o.z-q.z)<40))continue;q.vf={k,rk,st:0,t:0,est:D/44+4};wOutXY(q);OW.cars.push(q);return q}return null}
/* the crew of one rig, called in from home. Gives the seconds until it rolls, or nothing if they are already at the station */
function vfOut(r){if(vfCars().some(q=>q.vf.rk===r.k&&q.vf.st===2)){for(const q of vfCars())if(q.vf.rk===r.k)q.vf.w=0;return 0}
  for(const q of vfCars())if(q.vf.rk===r.k&&q.vf.st<2){q.gone=1}OW.cars=OW.cars.filter(q=>!q.gone);
  const[s,n]=WSLOT[r.k],B=SBAY[s],bx=bayX(r.k),N=Math.min(6,r.crew.reduce((a,c)=>a+c[2],0)),un=icUni(r),men=[],len=L=>L.slice(1).reduce((a,p,i)=>a+Math.hypot(p[0]-L[i][0],p[1]-L[i][1]),0),o_=rigs.filter(o=>o.tn?.vf&&o!==r).length;
  for(let k=0;k<N;k++){const q=vfSpawn(r.k,k,300+o_*80+k*105+Math.random()*60),side=k&1?1:-1,rx=clamp(bx+(k%3-1)*3.2,B.x0+3,B.x0+B.n*17-3),x0=q?VF.sx(q.vf.k)-4:VF.dx,z0=q?VF.sz:52,in_=[[x0,z0],[x0,z0-13],[Math.min(x0,VF.dx+2),17],[bx+6.4,13],[bx+6.4,-4]],end=[bx+side*5.8,-2.6-r.L*.62],P=un?[...in_.slice(0,4),...(side>0?[]:[[bx-6.2,13]]),end]:[...in_,[bx+6.2,-B.d+8],[rx,-B.d+4.2]],Q=un?[end,[end[0]-side*.6,end[1]]]:[[rx,-B.d+4.2],[bx+side*6.2,-B.d+7],end],a=len(P),b=len(Q);men.push({P,Q,a,b,v:16.5,t0:q?1e9:2+k,g:un?.02:DONT+(k*37%5)*.12,sh:side,c:k,q})}
  r.tn={t:0,T:1e9,men,s,n,un,vf:1,dr:1e9};say('Station 4 volunteers are on their way in.','',0,1);return vfHold(r)}
const vfHold=r=>{const q=r.tn;let T=0;for(const m of q.men)T=Math.max(T,(m.t0<1e8?m.t0:Math.max(q.t+2.5,m.q.vf.est+1))+m.a/m.v+m.g+m.b/m.v);q.T=T+.9;return Math.max(.1,q.T-q.t)};
const vfDoor=q=>q.t>(q.vf?q.dr:1.1);
function vfTick(dt){if(!OW.cars)return;let g=0;for(const q of OW.cars)if(q.gone)g=1;if(g)OW.cars=OW.cars.filter(q=>!q.gone);
  for(const r of rigs){const n=r.tn;if(!n?.vf)continue;let wait=0;for(const m of n.men){if(m.t0>1e8){const v=m.q.vf;if(v?.st===2||!OW.cars.includes(m.q)){m.t0=n.t+.7+(m.c%2)*.3;n.dr=Math.min(n.dr,m.t0+2)}else if(n.t>v.est+24)vfPark(m.q);wait=1}}if(wait||r.hold>0&&n.T>n.t+r.hold+.3)r.hold=vfHold(r)}
  // home again
  for(const q of vfCars()){const v=q.vf;if(v.st===2){if(rigOf(v.rk))v.w=0;else if((v.w=(v.w||0)+dt)>26+v.k*5&&!vfCars().some(o=>o!==q&&(o.vf.st===1||o.vf.st===3||o.vf.st===4)))vfLeave(q)}}}
function vfPark(q){const v=q.vf;q.x=vfX(VF.sx(v.k));q.z=vfZ(VF.sz);q.y=Math.PI;q.v=0;q.tr=0;v.st=2;v.w=0;wOutXY(q)}
const vfLn=(P,R,vm)=>wLine(P,R,vm);
function vfLeave(q){const v=q.vf,x=q.x,z=q.z,az=vfZ(VF.az);v.st=3;v.t=0;v.s=0;v.l=vfLn([[x,z],[x,az],[x+13,az]],12,6)}
/* one step of a member's car. true: it was moved here and the street code leaves it alone */
function vfStep(q,dt,hot){const v=q.vf;v.t+=dt;if(v.st===2){q.v=0;return true}
  if(v.st===0){q.pw=1e3;if(!q.tr&&!q.ok&&q.len-q.s<26&&q.v<15){const N=wNode(...q.B);if((v.sw=(v.sw||0)+dt)>.5&&!OW.cars.some(o=>o!==q&&Math.hypot(o.x-N[0],o.z-N[1])<58&&o.v>5&&(o.tr||o.d[0]*q.d[0]+o.d[1]*q.d[1]===0))){q.ok=1;v.sw=0}}if(q.tr||q.rt.length||q.nx||q.A[1]!==STN.fs4[1]||q.B[1]!==q.A[1])return false;const dx=vfX(VF.dx),g=(dx-q.x)*q.d[0]-16;if(g>0){q.pw=Math.sqrt(14*14+2*9*g);return false}
    const lf=q.d[0]>0,busy=lf&&OW.cars.some(o=>o!==q&&!o.vf&&!o.tr&&o.d?.[0]===-1&&Math.abs(o.z-q.z)<16&&o.x-dx>-14&&o.x-dx<70&&o.v>4)||rigs.some(r=>Math.abs(r.gx-dx)<60&&Math.abs(r.gz-q.z)<34&&(r.v||0)>.5)||vfCars().some(o=>o!==q&&o.vf.st===4);if(busy&&(v.hd=(v.hd||0)+dt)<9){q.pw=0;return false}
    const sx=vfX(VF.sx(v.k)),az=vfZ(VF.az),l=vfLn([[q.x,q.z],[dx,q.z],[dx,az],[sx,az],[sx,vfZ(VF.sz)]],13,24);v.st=1;v.l=l;v.s=0}
  const l=v.l;let vm=wAt(l,v.s),i=vm[2],want=Math.min(l.v[i]*.9,24,Math.sqrt(2*8*Math.max(.05,l.L-v.s))+.6);
  if(v.st===4&&l.L-v.s<60&&!v.gn){const E=[l.gx[l.N-1],l.gz[l.N-1]];if(l.L-v.s<46&&(hot.length||OW.cars.some(o=>o!==q&&!o.vf&&!o.tr&&Math.abs(o.z-E[1])<13&&(E[0]-o.x)*(o.d?.[0]||1)>-20&&(E[0]-o.x)*(o.d?.[0]||1)<170&&o.v>3)))want=0;else if(l.L-v.s<44)v.gn=1}if(v.st===4)want=Math.min(l.v[i]*.9,24);if(v.st===3)want=Math.min(want,6);
  // nose to tail in the lot
  if(v.st!==3)for(const o of vfCars())if(o!==q&&(o.vf.st===1||o.vf.st===3)){const X=o.x-q.x,Z=o.z-q.z,f=X*Math.sin(q.y)+Z*Math.cos(q.y),s=X*Math.cos(q.y)-Z*Math.sin(q.y);if(f>0&&f<30&&Math.abs(s)<7&&(o.vf.st===1?o.vf.t<v.t||o.vf.s>v.s:1)&&(v.jm=(v.jm||0)+dt)<12)want=Math.min(want,Math.max(0,(f-q.L-o.L-3)*.8))}
  q.v+=clamp(want-q.v,-20*dt,8*dt);v.s=Math.min(l.L,v.s+Math.max(.02,q.v)*dt);const a=wAt(l,v.s),n=a[2],m=Math.min(l.N-1,n+1),f=l.s[m]>l.s[n]?(v.s-l.s[n])/(l.s[m]-l.s[n]):0;q.x=lerp(l.gx[n],l.gx[m],f);q.z=lerp(l.gz[n],l.gz[m],f);const p0=Math.max(0,n-1),p1=Math.min(l.N-1,n+2),y=Math.atan2(l.gx[p1]-l.gx[p0],l.gz[p1]-l.gz[p0])+(v.st===3?Math.PI:0);q.y+=wrapA(y-q.y)*Math.min(1,dt*8);
  if(v.s>=l.L-.15){if(v.st===1){vfPark(q)}else if(v.st===3){const d=Math.random()<.5?1:-1,dx=vfX(VF.dx),[c,r]=vfBlk(),z=wrz(r)+d*wLn([c,r],[c+1,r]);v.st=4;v.s=0;v.d=d;q.v=0;v.l=vfLn([[q.x,q.z],[dx,q.z],[dx,z],[dx+d*70,z]],14,24)}else{const[c,r]=vfBlk(),d=v.d;q.A=d>0?[c,r]:[c+1,r];q.B=d>0?[c+1,r]:[c,r];q.vf=null;q.rt=null;q.nx=null;q.tr=0;q.pl=0;q.f=1;q.ok=0;wSeg(q);q.s=(q.x-q.p0[0])*q.d[0];wOutXY(q);return false}}
  if(!Number.isFinite(q.x+q.z)){q.gone=1;q.x=q.z=0;return true}wOutXY(q);return true}
// a red light on the dash while they are responding
const vfLit=q=>q.vf&&q.vf.st<2&&((clockT*2.9+q.vf.k*.37)%1<.55);
function vfGlo(glo){if(!OWN||pzF>4)return;for(const q of OW.cars)if(vfLit(q)){const S=Math.sin(q.Y),C=Math.cos(q.Y),h=CTY[q.t]?.[0]||8;glo([q.X-WO[0]+S*h*.18,G0+q.hy+(q.t==='sedan'?5.3:6.4),q.Z-WO[1]+C*h*.18],1.6,[1.7,.12,.08],night?.95:.8)}}
