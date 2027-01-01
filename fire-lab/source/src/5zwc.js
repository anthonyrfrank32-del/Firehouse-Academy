/* =====================================================================
   ONE MAP FOR THE WHOLE VISIT. Laying out the county takes most of the
   time it takes to start, so it is done once, on the plain bent map, and
   kept. When a call comes in the kept map is turned so the block with the
   call sits straight, and only the few blocks around it, where the streets
   straighten out, are laid out again. Everything else just moves over.
   ===================================================================== */
let wcC=null,fgFix=0;const WG_S=32;
// what has to be right about a spot near the call: how far it is from the straight block, on the plan
const wcE=(x0,x1,z0,z1)=>{const b=wLoc.b;return Math.hypot(Math.max(b[0]-x1,0,x0-b[1]),Math.max(b[2]-z1,0,z0-b[3]))},wcNear=(x0,x1,z0,z1)=>wcE(x0,x1,z0,z1)<650;
/* ---------- the first time ---------- */
function wcMap(){let C=__E.keep.get('map');const G=GPU.kept;
  if(!C){const o=[WO[0],WO[1]],B={id:new Map(),ids:[],x:[]};wcB={wr:null,add(id,x,y,z,a){let k=B.id.get(id);if(k==null){k=B.ids.length;B.id.set(id,k);const M=LWM[id];B.ids.push([M.n,M.v])}B.x.push(k,x,y,z,a,lwU)}};
    wLoc=null;WO[0]=WO[1]=-1e7;wSKb=[];wSigKC();GPU.hold++;try{wLay();const St=wStat(),rb=[];wPlace();for(const q of wPlace.bad)rb.push(q);lwLay();
      C={wi:WI.slice(),rb,wl:Object.entries(WL_),wst:{...WST},wtg:WTG,mp:WMP,tg:WTGd,wsg:WSG.slice(),wad:WAD.slice(WA0),pads:PADS.slice(),trp:TRP,hgr:HGR.slice(),hov:HOV.slice(),wll:wLL.slice(),wbg:WBG.slice(),st:St,nn:WRL.nn,sz:WRL.sz,hd:HLB.d,hn:HLB.n,hr:HLB.R,rf:WRB.map(r=>r.f),lw:F32(B.x),li:B.ids,ln:LWX.n,lf:LWX.f,wk:LWX.wk,un:LWUN.slice(),sp:LSP.slice(),dv:[...LDV],wr:wcB.wr,scar:[],inv:wcInv()};
      G.set('map',{ta:wTa,tg:wTg})}finally{GPU.hold--;wcB=null}
    __E.keep.set('map',C);WO[0]=o[0];WO[1]=o[1];WI.length=0;LSP.length=0;LDV.clear();LWN.length=0;for(const k in WL_)delete WL_[k];for(const k in LWM)delete LWM[k];LWX.n=LWX.f=0;stF_=null;wrS=1}
  // the picture of the ground lives on the graphics card. If the card was reset it goes back up from the copy here
  let g=G.get('map');if(!g){GPU.hold++;const ta=tex(gl.TEXTURE_2D,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,C.mp.w,C.mp.h,0,gl.RGBA,gl.UNSIGNED_BYTE,C.mp.d);const tg=tex(gl.TEXTURE_2D,gl.NEAREST);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,WNC+1,WNR+1,0,gl.RGBA,gl.UNSIGNED_BYTE,C.tg);GPU.hold--;G.set('map',g={ta,tg})}
  wTa=g.ta;wTg=g.tg;return C}
const wSigKC=()=>{for(const k in wSigK)delete wSigK[k]};
// the way back from the bent map to the plan, for the whole county, as how far each knot has to move
function wcInv(){const x0=-1700,z0=-1700,s=WG_S,w=Math.ceil((WXM+3400)/s)+1,h=Math.ceil((WZM+3400)/s)+1,o=F32(w*h*2);let up=new Float64Array(w*2);for(let j=0;j<h;j++){let lx=0,lz=0;for(let i=0;i<w;i++){const X=x0+i*s,Z=z0+j*s;let x=j?X+up[i*2]:X+lx,z=j?Z+up[i*2+1]:Z+lz;for(let k=0;k<16;k++){const p=wF0(x,z),ex=X-p[0],ez=Z-p[1];x+=ex;z+=ez;if(Math.abs(ex)+Math.abs(ez)<.04)break}lx=x-X;lz=z-Z;up[i*2]=lx;up[i*2+1]=lz;const k=(j*w+i)*2;o[k]=lx;o[k+1]=lz}}return{x:x0,z:z0,s,w,h,o}}
let iX=0,iZ=0;const wcG=(X,Z)=>{const I=wcC.inv,u=clamp((X-I.x)/I.s,0,I.w-1.001),v=clamp((Z-I.z)/I.s,0,I.h-1.001),i=u|0,j=v|0,f=u-i,g=v-j,o=I.o,a=(j*I.w+i)*2,b=a+I.w*2,A=(1-f)*(1-g),B=f*(1-g),c=(1-f)*g,d=f*g;iX=X+o[a]*A+o[a+2]*B+o[b]*c+o[b+2]*d;iZ=Z+o[a+1]*A+o[a+3]*B+o[b+1]*c+o[b+3]*d};
/* ---------- from the kept map to the one for this call ---------- */
// a turn about the call, plus a small push near it where the streets straighten out
const WMR=1536,WMN=2*WMR/32+1,wmD=F32(WMN*WMN*2);let mvX=0,mvZ=0,mvL=null;
function wcTurn(){const L=mvL=wLoc;for(let j=0,k=0;j<WMN;j++)for(let i=0;i<WMN;i++,k+=2){const X=L.X-WMR+i*32,Z=L.Z-WMR+j*32;wcG(X,Z);const x=iX,z=iZ,e=wcE(x,x,z,z);if(e>=640){wmD[k]=wmD[k+1]=0;continue}const p=wF0(x,z),q=wF(x,z),dx=p[0]-L.X,dz=p[1]-L.Z;wmD[k]=q[0]-(L.X+dx*L.c-dz*L.s);wmD[k+1]=q[1]-(L.Z+dx*L.s+dz*L.c)}}
function wM(X,Z){const L=mvL,dx=X-L.X,dz=Z-L.Z;mvX=L.X+dx*L.c-dz*L.s;mvZ=L.Z+dx*L.s+dz*L.c;const u=(dx+WMR)/32,v=(dz+WMR)/32;if(u<0||v<0||u>=WMN-1||v>=WMN-1)return;const i=u|0,j=v|0,f=u-i,g=v-j,a=(j*WMN+i)*2,b=a+WMN*2,A=(1-f)*(1-g),B=f*(1-g),c=(1-f)*g,d=f*g;mvX+=wmD[a]*A+wmD[a+2]*B+wmD[b]*c+wmD[b+2]*d;mvZ+=wmD[a+1]*A+wmD[a+3]*B+wmD[b+1]*c+wmD[b+3]*d}
const wcFar=(X,Z)=>Math.abs(X-mvL.X)>=WMR||Math.abs(Z-mvL.Z)>=WMR,wcTr=()=>Math.atan2(mvL.s,mvL.c),
 // which way something points once it is moved
 wcA=(X,Z,a)=>{if(wcFar(X,Z))return a-wcTr();const s=Math.sin(a)*3,c=Math.cos(a)*3;wM(X-s,Z-c);const x=mvX,z=mvZ;wM(X+s,Z+c);return Math.atan2(mvX-x,mvZ-z)};
// a whole mesh
function wcMesh(d,n){const o=d.slice(0,n*BST),L=mvL,c=L.c,s=L.s,LX=L.X,LZ=L.Z,bx=LX-LX*c+LZ*s,bz=LZ-LX*s-LZ*c;for(let k=0,e=n*BST;k<e;k+=BST){const X=o[k],Z=o[k+2],nx=o[k+3],nz=o[k+5];if(X-LX<WMR&&X-LX>-WMR&&Z-LZ<WMR&&Z-LZ>-WMR){wM(X,Z);o[k]=mvX;o[k+2]=mvZ}else{o[k]=bx+X*c-Z*s;o[k+2]=bz+X*s+Z*c}o[k+3]=nx*c-nz*s;o[k+5]=nx*s+nz*c}return o}
// the way back to the plan, for the ground picture. It reaches as far as the map does, whichever way it is turned
function wcInvTex(){const s=small_?44:32,L=wLoc,m=1500,P=[[0,0],[WXM,0],[0,WZM],[WXM,WZM],[WXM/2,0],[WXM/2,WZM],[0,WZM/2],[WXM,WZM/2]].map(p=>wF(...p)),x0=Math.floor((Math.min(...P.map(p=>p[0]))-m)/s)*s,z0=Math.floor((Math.min(...P.map(p=>p[1]))-m)/s)*s,w=Math.ceil((Math.max(...P.map(p=>p[0]))+m-x0)/s)+1,h=Math.ceil((Math.max(...P.map(p=>p[1]))+m-z0)/s)+1,o=F32(w*h*4);Object.assign(WIV,{x:x0,z:z0,s,w,h});
  for(let j=0,q=0;j<h;j++)for(let i=0;i<w;i++,q+=4){const X=x0+i*s,Z=z0+j*s,dx=X-L.X,dz=Z-L.Z;wcG(L.X+dx*L.c+dz*L.s,L.Z-dx*L.s+dz*L.c);let x=iX,z=iZ;if(dx<1500&&dx>-1500&&dz<1500&&dz>-1500&&wcE(x,x,z,z)<760)for(let k=0;k<12;k++){const p=wF(x,z),ex=X-p[0],ez=Z-p[1];x+=ex*L.c+ez*L.s;z+=ez*L.c-ex*L.s;if(Math.abs(ex)+Math.abs(ez)<.1)break}o[q]=x-X;o[q+1]=z-Z}
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const q=(j*w+i)*4,a=i?q-4:q,b=i<w-1?q+4:q,c=j?q-w*4:q,d=j<h-1?q+w*4:q,dx=(b-a)/4*s,dz=(d-c)/4/w*s,xx=1+(o[b]-o[a])/dx,xz=(o[d]-o[c])/dz,zx=(o[b+1]-o[a+1])/dx,zz=1+(o[d+1]-o[c+1])/dz;o[q+2]=1/Math.sqrt(xx*xx+xz*xz);o[q+3]=1/Math.sqrt(zx*zx+zz*zz)}
  WIV.o=o;WIV.t=tex(gl.TEXTURE_2D,gl.NEAREST);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,w,h,0,gl.RGBA,gl.FLOAT,o)}
/* ---------- a new call: the land and what stands on it ---------- */
const wcIt=(q,x,z,a)=>({id:q.id,x,y:q.y,z,a,h:q.h,r:q.r,k:q.k,adr:q.adr,bi:q.bi,gx:q.gx,gz:q.gz,ga:q.ga,wd:q.wd,hl:q.hl,ed:q.ed,ek:q.ek,S:q.S,m3:null,off:0});
function wcSet(){ROADs=null;const C=wcC=fgApply(wcMap());
  for(const[k,v]of C.wl)WL_[k]=v;Object.assign(WST,C.wst);WTG=C.wtg;WMP=C.mp;WTGd=C.tg;WSG.length=0;WSG.push(...C.wsg);PADS.length=0;PADS.push(...C.pads);TRP=C.trp;C.hgr.forEach((v,i)=>HGR[i]=v);C.hov.forEach((v,i)=>HOV[i]=v);WBG.length=0;WBG.push(...C.wbg);WRL.nn=C.nn;WRL.sz=C.sz;WAD.length=WA0;for(const a of C.wad)WAD.push(a.slice());for(const i in C.wax)WAD[i]=C.wax[i].slice();
  // grass that burned on the last call has grown back
  if(C.scar.length){const W=C.mp.w,S=C.scar;let x0=1e9,x1=0,z0=1e9,z1=0;for(let i=S.length-2;i>=0;i-=2){C.mp.d[S[i]]=S[i+1];const p=S[i]>>2,x=p%W,z=p/W|0;x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}C.scar.length=0;const w=x1-x0+1,h=z1-z0+1,o=new Uint8Array(w*h*4);for(let j=0;j<h;j++)o.set(C.mp.d.subarray(((z0+j)*W+x0)*4,((z0+j)*W+x0+w)*4),j*w*4);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,wTa);gl.texSubImage2D(gl.TEXTURE_2D,0,x0,z0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,o)}
  wset();ROAD=wRoadS();wcTurn();wcInvTex();wRibs();WRB.forEach((r,i)=>r.f=C.rf[i]);
  wLL.length=0;for(const q of C.wll){wM(q.x,q.z);const x=mvX,z=mvZ;wLL.push({...q,x,z,a:wcA(q.x,q.z,q.a)})}
  wSt_={b:{d:wcMesh(C.st.b.d,C.st.b.n),n:C.st.b.n},n1:C.st.n1};HLB.d=wcMesh(C.hd,C.hn);HLB.n=C.hn;HLB.R=C.hr.map(r=>{wM(r[2],r[3]);return[r[0],r[1],mvX,mvZ,r[4],r[5]]});
  // what stands on the map. Around the call it goes back to its place on the plan and is fitted in again
  C.nu=C.un.map(u=>wcNear(...u));const L=mvL,c=L.c,s=L.s,LX=L.X,LZ=L.Z,f=wcTr(),N=[],FX=[];WI.length=0;
  for(const q of C.wi){if(q.u!=null&&C.nu[q.u])continue;const e=wcE(q.gx,q.gx,q.gz,q.gz);if(e<640){N.push(wcIt(q,q.gx,q.gz,q.ga));continue}const dx=q.x-LX,dz=q.z-LZ,o=wcIt(q,LX+dx*c-dz*s,LZ+dx*s+dz*c,q.a-f);WI.push(o);if(e<1000&&q.k==='b')FX.push(o)}
  for(const q of C.rb)if(wcE(q.gx,q.gx,q.gz,q.gz)<640)N.push(wcIt(q,q.gx,q.gz,q.ga));
  wPlace(N,FX);for(const q of N)WI.push(q);wRoofs();wHole();siteKey=''}
/* ---------- and the rest, once the block of the call is set up ---------- */
function wcPut(){const C=wcC,L=mvL,c=L.c,s=L.s,LX=L.X,LZ=L.Z,f=wcTr(),hole=(x,z)=>wSKb.some(k=>x>k[0]-4&&x<k[1]+4&&z>k[2]&&z<k[3]);
  LWX.wk=C.wk;LWX.f=C.lf;C.li.forEach(([n,v])=>{const id=n+'~'+v;LWM[id]={n,v,T:LWT[n],id}});
  const D=C.lw,ids=C.li.map(([n,v])=>n+'~'+v);let kc=-1,cl=null;for(let i=0;i<D.length;i+=6){const u=D[i+5];if(u>=0&&C.nu[u]||C.drop&&C.drop.has(i))continue;const X=D[i+1],Z=D[i+3],dx=X-LX,dz=Z-LZ;if(u<0&&dx<WMR&&dx>-WMR&&dz<WMR&&dz>-WMR){wcG(X,Z);if(wcE(iX,iX,iZ,iZ)<640){if(!hole(iX,iZ)){const a=wcA(X,Z,D[i+4]);wM(X,Z);const M=C.li[D[i]];lwAdd(M[0],M[1],mvX,mvZ,a,D[i+2])}continue}}
    const x=LX+dx*c-dz*s,z=LZ+dx*s+dz*c,k=lwK_(x,z);if(k!==kc){kc=k;cl=LWC.get(k);if(!cl)LWC.set(k,cl={})}const id=ids[D[i]];(cl[id]||(cl[id]=[])).push(x,D[i+2],z,D[i+4]-f);LWX.n++}
  for(const q of C.sp){if(q.un>=0&&C.nu[q.un])continue;const n=q.un<0&&wcE(q.gx??1e6,q.gx??1e6,q.gz??0,q.gz??0)<640;if(n&&hole(q.gx,q.gz))continue;let x,z,a;if(n){a=wcA(q.x,q.z,q.a);wM(q.x,q.z);x=mvX;z=mvZ}else{const dx=q.x-LX,dz=q.z-LZ;x=LX+dx*c-dz*s;z=LZ+dx*s+dz*c;a=q.a-f}const o={...q,x,z,a,i:LSP.length};LSP.push(o);const k=lwK_(x,z),l=LSC.get(k);l?l.push(o):LSC.set(k,[o])}
  for(const[k,l]of C.dv)LDV.set(k,l.map(e=>({...e})));
  fgFix=1;for(const[n,v,gx,gz,y,a]of C.fx||[]){const p=wF(gx,gz);lwAdd(n,v,p[0],p[1],a+wTurn(gx,gz),y)}fgFix=0;
  const wr=lwLay(wcNear)||[];C.wrn=wr.length;for(const l of LWC.values())for(const id in l)if(Array.isArray(l[id]))l[id]=F32(l[id]);
  for(const q of C.wr)if(!(q[7]>=0&&C.nu[q[7]])){const dx=q[0]-LX,dz=q[1]-LZ,ex=q[3]-LX,ez=q[4]-LZ;wr.push([LX+dx*c-dz*s,LZ+dx*s+dz*c,q[2],LX+ex*c-ez*s,LZ+ex*s+ez*c,q[5],q[6]])}C.wrs=wr;lwWires(wr);hySet();
  wcKit();const mk=(d,n)=>{const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,d.subarray(0,n*BST),gl.STATIC_DRAW);return wcVao(vb)};
  wIb=gl.createBuffer();wVao=wcVao(GPU.kept.get('kit').vb);gl.bindBuffer(gl.ARRAY_BUFFER,wIb);gl.bufferData(gl.ARRAY_BUFFER,wIA.byteLength,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(4);gl.vertexAttribPointer(4,4,gl.FLOAT,false,16,0);gl.vertexAttribDivisor(4,1);
  const St=wSt_;wSV={v:mk(St.b.d,St.b.n),n:St.b.n,n1:St.n1};wSt_=null;HLB.v=mk(HLB.d,HLB.n);HLB.d=null;KB_.m=KB_.d=KB_.e=null;for(const q of WI)if(q.S||q.ek&&FGL()||q.ed&&q.id[0]==='_')FGX.push(q);else(WG_[q.id]=WG_[q.id]||[]).push(q);gl.bindVertexArray(null)}
const wcVao=vb=>{const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,vb);for(let k=0;k<4;k++){gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,3,gl.FLOAT,false,BST*4,k*12)}return v};
/* the shapes of everything on the map stay on the graphics card. At the end of them is room for the building on the call,
   which gets its windows and doors cut out, and for anything the last layout brought in that was not there before */
const WCX=70000,lwKn=(n,v)=>'_'+n+(LWT[n].t==='pc'?'':v||'');
function wcKit(){let K=GPU.kept.get('kit');const need=()=>{const L_=[];for(const id in WL_){if(!WP[id]&&id[0]!=='_')L_.push([id,...WL_[id]]);if(WL_[id][0]==='td'&&!WP['tw'+id.slice(2)])L_.push(['tw'+id.slice(2),'tw',WL_[id][1]])}const done=new Set();for(const id in WL_)if(id[0]==='_'){const M=fgKit(id),k=M&&lwKn(M.n,M.v);if(k&&!WP[k]&&!done.has(k)){done.add(k);L_.push([k,'_'+M.n,LWT[M.n].t==='pc'?0:M.v,0])}}for(const id in LWM){const M=LWM[id],k=lwKn(M.n,M.v);if(!WP[k]&&!done.has(k)){done.add(k);L_.push([k,'_'+M.n,M.T.t==='pc'?0:M.v,0])}}return L_};
  if(!K){WPB.d=F32(620000*BST);WPB.n=0;for(const q of need())kPut(...q);const n=WPB.n,vb=(GPU.hold++,gl.createBuffer());GPU.hold--;gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,(n+WCX)*BST*4,gl.STATIC_DRAW);gl.bufferSubData(gl.ARRAY_BUFFER,0,WPB.d,0,n*BST);GPU.kept.set('kit',K={vb,n,cap:n+WCX,wp:Object.entries(WP).map(([k,v])=>[k,{...v}])})}
  else for(const[k,v]of K.wp)WP[k]={...v};
  // the building on the call comes back off the card, so it can be cut up
  const q=CALLQ,P_=q&&WP[q.id],m=P_?P_.n:0;WPB.d=F32((m*2+30000)*BST);WPB.n=m;if(m){gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,K.vb);gl.getBufferSubData(gl.ARRAY_BUFFER,P_.n0*BST*4,WPB.d,0,m*BST);const n0=P_.n0;P_.n0=0;callKit();P_.n0=n0}
  const nw=[];for(const l of need())nw.push(kPut(...l));if(WP.call)nw.push(WP.call);let n=WPB.n-m;if(K.n+n>K.cap){console.warn('no room for the call building',n);n=K.cap-K.n}
  gl.bindBuffer(gl.ARRAY_BUFFER,K.vb);gl.bufferSubData(gl.ARRAY_BUFFER,K.n*BST*4,WPB.d,m*BST,n*BST);for(const p of nw)p.n0+=K.n-m;WPB.n=K.n+n;WPB.nv=WPB.n;WPB.d=null}
// how big each shape really is, for picking things up in the Studio
function wcBox(P){if(P.bb)return P.bb;const K=GPU.kept.get('kit'),n=P.n,d=F32(n*BST);gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,K.vb);gl.getBufferSubData(gl.ARRAY_BUFFER,P.n0*BST*4,d);const b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let i=0;i<d.length;i+=BST)for(let j=0;j<3;j++){const v=d[i+j];if(v<b[j])b[j]=v;if(v>b[j+3])b[j+3]=v}return P.bb=b}
