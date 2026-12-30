/* =====================================================================
   EVERY BUILDING CAN BURN. The map is laid out the same way every time.
   Each building that faces a street has its own address. When a call goes
   to one, that building is swapped for one with an inside, right where it
   stands, and the ones around it stay put and can catch fire too.
   WAD entry: [inside, look, column, street, x on the plan, side, setback, sign]
   side 1: the street is to the south of it, -1: to the north
   ===================================================================== */
const WA0=WAD.length;WAD.forEach(a=>{a[4]=a[2]*WCW+320;a[5]=1});
// the address this page was opened for, handed over by the page before it
if(OWN&&WAX&&!WAD[OWX])WAD[OWX]=WAX.a;if(OWN&&OWX>=WA0&&WAD[OWX])OWA=OWX;
let ROADs=null;const wRoadS=()=>{const a=WAD[OWA];if(ROADs?.a===a)return ROADs;const A=AREA[warea(a)];return ROADs={...A,z:a[6]?26+clamp(a[6],33,130):A.z,a}};
/* give every building on the map its address */
// lots where the building has to sit a little to one side: a bend or a wide corner takes some of the room
const WLOT={'mixed,2849,587':[4,0],'dstore,2892,587':[4,0],'bar,3639,587':[4,0],'restr,6469,802':[8.9,0],'gasst,7102,802':[4,0],'gasst,8382,802':[6.5,0],'gasst,1722,1050':[-6.5,0],'mixed,2876,901':[4,0],'laund,3256,1083':[-4,0],'dstore,3412,1083':[4,0],'dstore,3248,901':[-4,0],'bar,4529,934':[6.4,0],'colon,1336,1297':[27.3,-1.6],'duplx,2992,1182':[30,0],'dbrick,3054,1182':[6.5,0],'frame2,4991,1431':[7.2,0],'autor,4556,1678':[4.4,0],'split,701,2423':[3.6,0],'farmh,3257,3415':[3.8,0],'dstore,3248,3629':[3.8,0],'cabin,7093,5955':[6.5,0],'cabin,6453,8142':[7.4,0],'offic,3334,835':[0,-3.8],'offic,3079,1083':[0,-3.8],'bung,4529,1182':[-3.5,0]};
function wAddr(){for(const q of WI)if(q.k==='b'){const m=WLOT[WL_[q.id][0]+','+Math.round(q.x)+','+Math.round(q.z)];if(m){q.x+=m[0];q.z+=m[1]}}WAD.length=WA0;let n=0,bi=0;for(const q of WI)if(q.k==='b'||q.k==='h')q.bi=bi++;for(const q of WI){if(q.k!=='b'||q.wd||q.adr!=null)continue;const look=WL_[q.id][0],L=LKM[look];if(!L||Math.abs(Math.sin(q.a))>.1)continue;const s=Math.cos(q.a)>0?1:-1,r=s>0?Math.ceil((q.z-124)/WCD-.01):Math.floor((q.z-124)/WCD+.01),c=Math.floor(q.x/WCW),set=Math.abs(wrz(r)-q.z);if(r<1||r>=WNR||c<0||c>=WNC||!WEK[r]?.[c]||set>150)continue;q.adr=WAD.length;WAD.push([L[0],look,c,r,Math.round(q.x*10)/10,s,Math.round(set),L[1]||0]);n++}return n}
/* how far the street runs each way from this address, in feet from the building */
const wExtA=a=>{const r=a[3],sg=a[5];let c0=a[2],c1=a[2];while(c0>0&&WEK[r][c0-1])c0--;while(c1<WNC-1&&WEK[r][c1+1])c1++;return[(c0*WCW-a[4])*sg+20,((c1+1)*WCW-a[4])*sg+20].sort((p,q)=>p-q)},wExt=()=>{const a=WAD[OWA];if(wExt.a!==a){wExt.a=a;wExt.v=wExtA(a)}return wExt.v};
// the pieces of the street that are closed for the call: its own block, and the next one when the trucks reach into it
const wCls=()=>{const a=WAD[OWA];if(wCls.a===a)return wCls.v;wCls.a=a;const o=new Set([a[2]]),u=[a[4]+a[5]*-110,a[4]+a[5]*215].sort((p,q)=>p-q);for(let c=Math.floor(u[0]/WCW);c<=Math.floor(u[1]/WCW);c++)if(c>=0&&c<WNC&&WEK[a[3]][c]&&Math.min(u[1],(c+1)*WCW)-Math.max(u[0],c*WCW)>60)o.add(c);return wCls.v=o};
// a crash or a spill needs a long enough piece of street
const IRD=new Set(['single','tbone','chain','roll','heavy','mfire','wire','manh','spill','fuel','ped','tree','debr']),wLong=a=>{const X=wExtA(a);return X[0]<-292&&X[1]>332},wNeed=k=>k==='mva'||IRD.has(k);
// a spot on the street of the call, e 1 to the right of the building as seen from the street, and the way in from that end only
function wEnd_(e,d=270){const a=WAD[OWA],r=a[3],sg=a[5],X=wExt(),sx=e>0?Math.min(20+d,X[1]-34):Math.max(20-d,X[0]+34);if(e>0?sx<76:sx>-36)return null;const u=a[4]+sg*(sx-20),c=clamp(Math.floor(u/WCW),0,WNC-1),out=sg*e>0;return{e:1,r,c,k:WEK[r][c],u,p:[u,wrz(r)],n:out?[[c,r,u-c*WCW,1],[c+1,r,(c+1)*WCW-u]]:[[c,r,u-c*WCW],[c+1,r,(c+1)*WCW-u,1]]}}
// is there street under a rig parked here
const spOK=(x,L)=>{if(!OWN)return true;const X=wExt();return x-L>X[0]+4&&x+L<X[1]-4};
/* ---------- the call building takes the place of the one on the map ---------- */
let WTN=[],WHY=[],SKT=null,wSKb=null;
const wS=(X,Z)=>[X-WO[0],Z-WO[1]];
function kBox(q){const F=wFoot(q);let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const[u,v]of[[-F.w,0],[F.w,0],[-F.w,-F.d],[F.w,-F.d]]){const x=q.x+u*F.c+v*F.s-WO[0],z=q.z+v*F.c-u*F.s-WO[1];x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}return[x0,x1,z0,z1]}
let KBQ=null;
function wHole(){try{const k=sessionStorage.getItem('bsfl_kb');sessionStorage.removeItem('bsfl_kb');KBQ=k?WI.find(q=>q.bi===+k)||null:null}catch{}const W=HOUSE.wing||{},a=WAD[OWA],P=[-(W.l||0)-(HOUSE.stack?27:HOUSE.steep?12:3),45+(W.r||0),-(W.b||0)-(HOUSE.stack?23:4),HOUSE.porch?34:29],near=ROAD_().z-ROAD_().h,del=new Set(),mv=[];if(KF){CALLQ=WI.find(q=>q.adr===OWA&&(q.k==='b'||q.k==='h'))||null;kitNeighbors();return}
  for(const q of WI){const p=wS(q.x,q.z);if(Math.abs(p[0]-21)>520||Math.abs(p[1]-20)>420)continue;if(q.adr===OWA&&q.k==='b'){del.add(q);continue}
    if(q.k==='b'){const b=kBox(q);if(b[1]<=P[0]||b[0]>=P[1]||b[3]<=P[2]||b[2]>=P[3])continue;/* a neighbor that is too close slides over, one behind it goes */
      const c=(b[0]+b[1])/2;if(c<-4||c>46)mv.push([q,b]);else del.add(q)}
    else if(q.k==='t'){if(p[0]>P[0]-3&&p[0]<P[1]+3&&p[1]>P[2]-3&&p[1]<P[3]+3||p[0]>-12&&p[0]<54&&p[1]>20&&p[1]<near+3||Math.abs(p[1]-ROAD_().z)<ROAD_().h+2)del.add(q)}
    else if(q.k==='s'){const r=q.id.startsWith('rowpk')?48:9;if(p[0]+r>-26&&p[0]-r<70&&p[1]+12>P[2]&&p[1]-20<near||p[0]+r>P[0]&&p[0]-r<P[1]&&p[1]+10>P[2]&&p[1]-11<P[3])del.add(q)}
    else if(q.k==='l'&&!q.id.startsWith('hyd')&&p[0]>P[0]&&p[0]<P[1]&&p[1]>P[2]&&p[1]<P[3])del.add(q)}
  // push the row along, closest first
  for(const sd of[-1,1]){const L_=mv.filter(m=>Math.sign((m[1][0]+m[1][1])/2-21)===sd).sort((m,n)=>Math.abs(m[1][0]+m[1][1]-42)-Math.abs(n[1][0]+n[1][1]-42));let e=sd<0?P[0]:P[1];const done=new Set(),push=(q,b)=>{if(done.has(q)||done.size>14)return;done.add(q);const d=sd<0?b[1]-e:e-b[0];if(d<=0)return;if(d>60){del.add(q);return}q.x+=sd*d;const n=kBox(q),o=e;e=sd<0?n[0]:n[1];for(const k of WI){if(k===q||k.k!=='b'||del.has(k)||done.has(k))continue;const p=wS(k.x,k.z);if(Math.abs(p[0]-21)>520||Math.abs(p[1]-20)>420)continue;const m=kBox(k);if(m[3]<=n[2]+1||m[2]>=n[3]-1||Math.sign((m[0]+m[1])/2-(n[0]+n[1])/2)!==sd)continue;if(sd<0?m[1]>n[0]+.2:m[0]<n[1]-.2)push(k,m)}e=o};for(const[q,b]of L_)push(q,b)}
  for(let i=WI.length-1;i>=0;i--)if(del.has(WI[i]))WI.splice(i,1);
wSites([wSKof(P[0]-3,P[1]+3,P[2]-3,P[3]+3),wSKof(-14,56,20,near),wSKof(-330,340,near-1,ROAD_().z+ROAD_().h+1)])}
const wSKof=(x0,x1,z0,z1)=>{const a=WAD[OWA],sg=a[5],u=[a[4]+sg*(x0-20),a[4]+sg*(x1-20)].sort((p,q)=>p-q),zc=wrz(a[3]),v=[zc+sg*(z0-ROAD_().z),zc+sg*(z1-ROAD_().z)].sort((p,q)=>p-q);return[...u,...v]};
// with the real building left alone, only the street in front has to be clear
let CALLQ=null;function kitNeighbors(){wSites([wSKof(-330,340,ROAD_().z-ROAD_().h-1,ROAD_().z+ROAD_().h+1)])}
function wSites(L_){wSK=L_[0];wSKb=L_;
  WTN=[];SKT=[];for(const q of WI){const p=wS(q.x,q.z);if(Math.abs(p[0]-21)>330||p[1]<-150||p[1]>175)continue;if(q.k==='t'&&!q.id.startsWith('bush')&&!q.hl)WTN.push({x:p[0],z:p[1],q});else if((q.k==='b'||q.k==='h')&&q!==CALLQ){const b=kBox(q),K=KTY[WL_[q.id][0]],f=Math.cos(q.a)>0?1:-1,hw=/^(high|hotel|hosp|offic|apt4|loft|court|cityh|cath|fact|mixed|dstore)$/.test(WL_[q.id][0]);SKT.push({kit:q,x:b[0],w:b[1]-b[0],d:b[3]-b[2],zf:f>0?b[3]:b[2],s:f,h:Math.min(K.h*.62,hw?40:22),top:K.h,y0:G0,wm:/brick|apt4|high|fact|hotel|court|chur|cath|libr|polic|elem|midsc|highs|hosp|gard3|loft|dstore|mixed|colon|fs/.test(WL_[q.id][0])?'brick':'lap',kd:WL_[q.id][0],cls:'ok',wc:Hx('#8d8778'),st:1,gl:false,lod:1})}}wHyds()}
const wHyds=()=>{WHY=[];for(const q of WI)if(q.id==='hyd'){const p=wS(q.x,q.z);if(Math.abs(p[0]-21)<310&&Math.abs(p[1]-ROAD_().z)<ROAD_().h+9)WHY.push([p[0],G0+1.3,p[1]])}WHY.sort((a,b)=>Math.abs(a[0]-21)-Math.abs(b[0]-21))},ROAD_=()=>ROAD;
/* the real neighbors, set up the way the exposure and path code wants them */
function siteKits(){if(!SKT)return;if(KWP)for(const g of SKT){const z0=Math.min(g.zf,g.zf-g.s*g.d),z1=Math.max(g.zf,g.zf-g.s*g.d);g.wb=[g.x,g.x+g.w,z0,z1];const zm=(z0+z1)/2,a=wun(g.x,0,clamp(20,z0,z1)),b=wun(g.x+g.w,0,clamp(20,z0,z1)),c=wun(g.x+g.w/2,0,z0)[2],e=wun(g.x+g.w/2,0,z1)[2];g.x=a[0];g.w=Math.max(2,b[0]-a[0]);g.d=Math.max(2,e-c);g.zf=g.s>0?e:c}for(const g of SKT){const q={n0:0,n:0,x:g.x+g.w/2,z:g.zf-g.s*g.d/2,r:Math.hypot(g.w,g.d)/2,h:g.top,home:g,kit:g.kit,kd:g.kd,top:g.top};runs.push(q)}
  // the closest one on each side gets the wall by wall model
  for(const sd of[-1,1]){const W=HOUSE.wing||{},e0=sd<0?-(W.l||0):42+(W.r||0);/* with the real building this is already on the plan */let b=null,bd=48;for(const g of SKT){if(g.kit===KBQ)continue;const gap=sd<0?e0-(g.x+g.w):g.x-e0,z0=Math.min(g.zf,g.zf-g.s*g.d),z1=Math.max(g.zf,g.zf-g.s*g.d);if(gap<-1||gap>bd||z1<4||z0>24)continue;bd=gap;b=g}if(!b)continue;const g=b,ax=sd<0?'x1':'x0',e={n:sd<0?'B exposure':'D exposure',g,x0:g.x,x1:g.x+g.w,z0:Math.min(g.zf,g.zf-g.s*g.d),z1:Math.max(g.zf,g.zf-g.s*g.d),y0:g.y0,h:g.h,top:g.top,ax,at:ax==='x1'?g.x+g.w:g.x,p:[],q:0,T:0,inv:0,in_:0,brick:g.wm==='brick',nU:9,nV:g.h>16?5:3},len=e.z1-e.z0;for(let v=0;v<e.nV;v++)for(let u=0;u<e.nU;u++)e.p.push({u,v,T:0,W:0,M:1,F:0,C:0,m:0,q:0,z:e.z0+(u+.5)*len/e.nU,y:e.y0+(v+.5)*(e.h-e.y0)/e.nV,r:Rn()});expo.push(e)}}
/* ---------- picking one ---------- */
// what is handed to the next page: the address, how wide to build it, and its name
function wHand(i){const a=WAD[i];if(!a)return null;{const q=WI.find(q=>q.adr===i);if(KOP[a[1]])return{i,a:a.length>6?a:[...a.slice(0,6),Math.round(Math.abs(wrz(a[3])-(q?.gz??q?.z??wrz(a[3])-66))),0],v:q?WL_[q.id][1]:0,fl:1+(Math.random()*5|0),nm:KTY[a[1]].n,sg:0,w:null}}const K=KTY[a[1]],H=BLDS[a[0]],m=Math.max(0,(K.w-42)/2),fl=H.roof==='flat'&&a[1]!=='dstore';let w=null;if(H.k==='motel')w={l:Math.round(m/14)*14,r:Math.round(m/14)*14,h:20.4};else if(H.k==='mix'&&fl)w=m>12?{l:m,r:m,h:20.4}:null;else if(fl&&m>3)w={l:Math.min(140,m),r:Math.min(140,m),...(K.d>58&&m>48&&!H.two?{b:Math.min(84,Math.round(K.d-26))}:{}),...(H.two?{h:null}:{})};else if(H.k==='gas'||H.k==='conv'||H.k==='laund')w=null;return{i,a,w:i<WA0?undefined:w,nm:i<WA0?0:K.n,sg:a[7]||0}}
const wCat=[['Homes',34],['Apartments',10],['Commercial',20],['Hotels',3],['Industrial',11],['Public',9],['Rural',9],['Vacant',4]];
function wPick(need,row,cat){const on=new Set(WI.filter(q=>q.adr!=null).map(q=>q.adr)),by={};WAD.forEach((a,i)=>{if(i===OWA||!on.has(i)||OW.log.slice(-6).includes(i)||need&&!wLong(a)||row&&a[3]!==row)return;const c=BLDS[a[0]].cat;if(cat&&c!==cat)return;(by[c]??=[]).push(i)});const L=wCat.filter(c=>by[c[0]]);if(!L.length)return row||cat?wPick(need):0;let u=Math.random()*L.reduce((a,c)=>a+c[1],0),C=L[0];for(const c of L)if((u-=c[1])<=0){C=c;break}
  // one kind of building first, then one of those, so the rare ones get their turn
  const T={};for(const i of by[C[0]])(T[WAD[i][1]]??=[]).push(i);const k=Object.keys(T);let l=null;for(let n=0;n<6;n++){l=T[k[Math.random()*k.length|0]];if(WAD[l[0]][0]!==BT)break}return l[Math.random()*l.length|0]}
// which building is under the pointer. o and d are in feet from the call building
function wKitAt(o,d){let b=null,bt=1e9;for(const q of WI){if(q.k!=='b'&&q.k!=='h')continue;const K=KTY[WL_[q.id][0]],p=wS(q.x,q.z),cx=p[0]-Math.sin(q.a)*K.d/2-o[0],cz=p[1]-Math.cos(q.a)*K.d/2-o[2],k=cx*d[0]+cz*d[2]+(K.h*.3-o[1])*d[1];if(k<0||Math.hypot(cx-d[0]*k,cz-d[2]*k,K.h*.3-o[1]-d[1]*k)>Math.hypot(K.w,K.d)*.6+K.h*.5)continue;const S=Math.sin(q.a),C=Math.cos(q.a),ox=o[0]-p[0],oz=o[2]-p[1],L=[ox*C-oz*S,o[1],ox*S+oz*C],D=[d[0]*C-d[2]*S,d[1],d[0]*S+d[2]*C],mn=[-K.w/2,G0-1,-K.d],mx=[K.w/2,K.h*.8,0];let lo=0,hi=1e9;for(let j=0;j<3&&lo<=hi;j++){if(Math.abs(D[j])<1e-6){if(L[j]<mn[j]||L[j]>mx[j])hi=-1;continue}let t0=(mn[j]-L[j])/D[j],t1=(mx[j]-L[j])/D[j];if(t0>t1)[t0,t1]=[t1,t0];lo=Math.max(lo,t0);hi=Math.min(hi,t1)}if(lo<=hi&&lo<bt){bt=lo;b=q}}return b}

// a building with no address of its own, like a garage or a cabin in the woods: the closest address it can be fought from
function wNear(q){let b=-1,bd=1e9;for(const h of WI){if(h.adr==null||h===q)continue;const dx=q.x-h.x,dz=q.z-h.z;if(Math.abs(dx)>260||Math.abs(dz)>260)continue;const S=Math.sin(h.a),C=Math.cos(h.a),x=dx*C-dz*S,z=26+dx*S+dz*C;if(Math.abs(x)>200||z<-80||z>118||Math.abs(x)<48&&z>-14&&z<40)continue;const l=Math.abs(x)*.8+Math.abs(z-10);if(l<bd){bd=l;b=h.adr}}return b}
