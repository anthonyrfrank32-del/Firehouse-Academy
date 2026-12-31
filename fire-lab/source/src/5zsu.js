/* =====================================================================
   PROJECT FIREGROUND STUDIO, part 1: the changes. The county is made by
   the game itself, so what the Studio saves is a list of what is
   different: this thing moved, that one is gone, these are new. The list
   is put on the kept map (5zwc.js) before a call is fitted into it, so
   the crews, the trucks and the fires all meet the changed map.
   Players get the live list. The draft is only seen in the Studio.
   ===================================================================== */
const FGE=(()=>{let s=__E.keep.get('studio');if(!s){let v=null;try{v=JSON.parse(document.getElementById('fgLive')?.textContent||'null')}catch{}
  __E.keep.set('studio',s={srv:!!v,live:fgClean(v?.doc),draft:null,on:0,n:0,undo:[],redo:[],sel:[],cam:null,ui:{},clip:null,dirty:0,saved:0,base:0})}
  // the menu always shows the live game
  if(MENU)s.on=0;return s})();
// nothing gets on the map unless it is a number that makes sense
function fgClean(d){const o={fg:1,rev:0,t:0,obj:{},fold:{}};if(!d||typeof d!=='object')return o;const N=(v,a,b,z=0)=>Number.isFinite(+v)?Math.min(b,Math.max(a,+v)):z,T=(v,n=60)=>String(v??'').slice(0,n);o.rev=N(d.rev,0,1e9);o.t=N(d.t,0,1e15);
  for(const k in d.fold||{}){const f=d.fold[k];if(/^f:[\w-]{1,24}$/.test(k)&&f)o.fold[k]={n:T(f.n)||'Folder',...(f.lk?{lk:1}:{}),...(f.hd?{hd:1}:{}),...(f.gr?{gr:1}:{})}}
  let c=0;for(const k in d.obj||{}){const s=d.obj[k];if(!/^[wpn]:[\w.~@,:-]{1,60}$/.test(k)||!s||!Array.isArray(s.g)||typeof s.id!=='string'||!/^_?[\w~]{1,24}$/.test(s.id)||++c>40000)continue;const q={id:s.id,g:[N(s.g[0],-3000,20000),N(s.g[1],-3000,20000)],y:N(s.y,-60,600),a:N(s.a,-1e3,1e3)};if(Array.isArray(s.r)&&(+s.r[0]||+s.r[1]))q.r=[N(s.r[0],-7,7),N(s.r[1],-7,7)];if(Array.isArray(s.s)&&s.s.some(v=>+v!==1))q.s=[0,1,2].map(i=>N(s.s[i],.05,20,1));if(s.n)q.n=T(s.n);if(s.f&&o.fold[s.f])q.f=s.f;for(const e of['lk','hd','dl'])if(s[e])q[e]=1;o.obj[k]=q}return o}
// which list counts right now
const fgDoc=()=>FGE.on&&FGE.draft||FGE.live,FGL=()=>FGE.on===1;
/* ---------- one kind of thing ---------- */
// id is the shape and which version of it: "ranch1", or "_bnc~0" for the small things
const fgKit=id=>{if(id[0]==='_'){const[n,v]=id.slice(1).split('~');return LWT[n]?{sm:1,n,v:+v||0,K:KTY['_'+n],nm:FGN_[n]||n}:null}const W=WL_[id];if(W&&KTY[W[0]])return{n:W[0],v:W[1],K:KTY[W[0]],nm:KTY[W[0]].n};for(let i=id.length;i>0;i--){const n=id.slice(0,i),v=id.slice(i);if(KTY[n]&&/^\d*$/.test(v))return{n,v:+v||0,K:KTY[n],nm:KTY[n].n}}return null};
const FGN_={bsh:'Bush',hdg:'Hedge',flw:'Flower bed',gdn:'Garden',tgr:'Tall grass',wed:'Weeds',cat:'Reeds',lvs:'Leaves',lpl:'Leaf pile',brn:'Branches',lgf:'Fallen log',stm:'Stump',sap:'Young tree',fcl:'Chain-link fence',fbw:'Barbed wire fence',fpk:'Picket fence',fwd:'Wood fence',frl:'Rail fence',fwr:'Wire fence',upl:'Utility pole',mbx:'Mailbox',tcn:'Trash carts',bag:'Trash bags',ltr:'Litter',cbd:'Cardboard boxes',bnc:'Bench',ptb:'Picnic table',bbh:'Basketball hoop',bst:'Bus shelter',bsp:'Bus stop sign',sct:'Scooter',con:'Traffic cones',bar:'Barricade',wks:'Work zone sign',wkz:'Work zone',pth:'Pothole',crk:'Cracks',ptc:'Road patch',mnh:'Manhole cover',mtr:'Parking meter',trc:'Trash can',npb:'Newspaper box',ptr:'Planter',ctb:'Cafe table',bkr:'Bike rack',fnt:'Fountain',gaz:'Gazebo',grl:'Grill',ptf:'Patio furniture',lch:'Lawn chairs',swg:'Swing set',trm:'Trampoline',pol:'Pool',shd:'Small shed',dgh:'Dog house',toy:'Toys',cse:'Cooler',mat:'Mattress',trs:'Tires',wpl:'Wood pile',psg:'Yard sign',ctn:'Shipping container',pal:'Pallets',drm:'Drums',pip:'Pipes',trl:'Trailer',rcr:'Rail car',frk:'Forklift',rof:'Roof unit',exc:'Excavator',frm:'Tractor',ppn:'Propane tank',wml:'Windmill',dch:'Ditch grass',hbl:'Hay bale',snk:'Snow bank',snp:'Snow pile',tnt:'Tent',tpr:'Tarp',crb:'Crib',bpk:'Backpack',abn:'Abandoned car',pcS:'Car',pcV:'Van',pcU:'Pickup truck',pcP:'SUV',pcM:'Minivan',pcO:'Old car'};
const fgKind=(id)=>{const k=fgKit(id);if(!k)return's';if(k.sm)return'l';if(/^(bush|td|tw|tp|rock)$/.test(k.n))return't';if(/^(lamp|sig|hyd|dryh|stop|spd|wdeer|wcurv|wfire|wschl|hsgn|tb\d|rxs|gore|mile|welc|sg[PCWR]$|sn[EV]|kiosk|tpost|dock|ftsg|pgate)/.test(k.n))return'l';if(/^(cellt|ftwr|ovlk)$/.test(k.n))return'h';if(/^(dump|bales|rowpk|play|plwt|gpil|ftbx|fisl|silo)$/.test(k.n))return's';return'b'};
// what an address needs: a look with an inside, square to a street, and not too far from it. Same rule as the rest of the map
function fgAdr(id,gx,gz,a,y=0){const k=fgKit(id);if(!k||k.sm||Math.abs(y)>1)return null;const L=LKM[k.n];if(!L||Math.abs(Math.sin(a))>.02)return null;const s=Math.cos(a)>0?1:-1,r=s>0?Math.ceil((gz-124)/WCD-.01):Math.floor((gz-124)/WCD+.01),c=Math.floor(gx/WCW),set=Math.abs(wrz(r)-gz);if(r<1||r>=WNR||c<0||c>=WNC||!WEK[r]?.[c]||set>150||set<33)return null;return[L[0],k.n,c,r,Math.round(gx*10)/10,s,Math.round(set),L[1]||0]}
const fgAt=(x,z)=>Math.round(x*10)+','+Math.round(z*10),fgWK=q=>'w:'+q.id+'@'+fgAt(q.gx,q.gz);
/* ---------- put the list on the kept map ---------- */
function fgApply(C){const D=fgDoc(),sig=(FGE.on?'d'+FGL():'l')+':'+D.rev+':'+(FGE.on?FGE.n:0)+':'+Object.keys(D.obj).length+(MENU?'m'+OWA:'');if(C.sig===sig)return C;C.sig=sig;if(!C.wi0){C.wi0=C.wi;C.lw0=C.lw;C.wad0=C.wad;C.wr0=C.wr}
  C.wi=C.wi0;C.wad=C.wad0;C.wr=C.wr0;C.drop=null;C.sup=null;C.supw=null;C.fx=[];C.wax={};const ks=Object.keys(D.obj);if(!ks.length)return C;
  fgIdx(C);
  const ed=new Map(),add=[],drop=new Set(),sup={},supw=new Set(),gone=[];C.wad=C.wad0.slice();const hid=s=>s.dl||s.hd||s.f&&D.fold[s.f]?.hd;
  const mk=(k,s,b)=>{const q=fgIt(k,s,b);if(!q)return null;if(!C.wl.some(e=>e[0]===q.id)){const K=fgKit(s.id);C.wl.push([q.id,[K.sm?'_'+K.n:K.n,K.v]])}
    if(fgKind(s.id)==='b'){q.bi??=1e5+add.length;const e=q.S?null:fgAdr(s.id,...s.g,s.a,s.y);if(e){if(b?.adr!=null){q.adr=b.adr;C.wax[b.adr]=e}else{q.adr=WA0+C.wad.length;C.wad.push(e)}}}return q};
  for(const k of ks){const s=D.obj[k];if(k[0]==='w'){const i=C.wix.get(k);if(i==null)continue;const b=C.wi0[i];/* the title screen always has its burning house */if(MENU&&b.adr===OWA)continue;if(b.u!=null)supw.add(k);if(b.k==='b')gone.push(fgWrB(b));ed.set(i,hid(s)?null:mk(k,s,b))}
    else if(k[0]==='p'){const i=C.pix.get(k);if(i==null)continue;drop.add(i);const n=C.li[C.lw0[i]][0],g=k.split('@')[1].split(',');(sup[n]||(sup[n]=[])).push([+g[0]/10,+g[1]/10]);if(n==='upl')gone.push([C.lw0[i+1],C.lw0[i+3]]);if(!hid(s))add.push([k,s])}
    else if(!hid(s))add.push([k,s])}
  if(ed.size)C.wi=C.wi0.map((q,i)=>ed.has(i)?ed.get(i):q).filter(Boolean);else C.wi=C.wi0.slice();
  // small things go in with the rest of the small things, unless they are stretched or tipped, or the Studio is open
  for(const[k,s]of add){const K=fgKit(s.id);if(!K)continue;if(K.sm&&!FGL()&&!s.s&&!s.r)C.fx.push([K.n,K.v,...s.g,s.y,s.a]);else{const q=mk(k,s,null);if(q)C.wi.push(q)}}
  if(drop.size)C.drop=drop;if(drop.size)C.sup=sup;if(supw.size)C.supw=supw;
  // a pole that is gone takes its wires with it, and a house takes the one that runs to it
  if(gone.length){const near=(x,z)=>gone.some(g=>Math.hypot(g[0]-x,g[1]-z)<(g[2]||4));C.wr=C.wr0.filter(w=>!near(w[0],w[1])&&!near(w[3],w[4]))}
  return C}
/* one thing, ready for the map as it lies now. b is what it was made from, if it was there before.
   A building that is stretched or tipped is scenery: it stands there and is solid, but the inside only fits the real size */
function fgIt(k,s,b){const K=fgKit(s.id);if(!K)return null;const p=wF(...s.g),kd=b?.k||fgKind(s.id),S=s.s||s.r?[...(s.s||[1,1,1]),...(s.r||[0,0])]:undefined,sc=S?Math.max(S[0],S[2]):1;
  return{id:K.sm?'_'+K.n+'~'+K.v:s.id,x:p[0],y:s.y,z:p[1],a:s.a+wTurn(...s.g),h:(K.K.h||4)*(S?S[1]:1),r:(K.sm?9:Math.max(3,Math.hypot(K.K.w/2,K.K.d)))*sc,k:S&&kd==='b'?'h':kd,adr:undefined,bi:b?.bi,gx:s.g[0],gz:s.g[1],ga:s.a,wd:b?.wd,hl:b?.hl,ed:1,ek:k,S,m3:null,off:0}}
// where a wire to this building would end: anywhere on it. In the numbers of the kept map
const fgWrB=b=>{const K=KTY[WL_[b.id]?.[0]]||fgKit(b.id)?.K,d=K?.d||30;return[b.x-Math.sin(b.a)*d/2,b.z-Math.cos(b.a)*d/2,Math.hypot((K?.w||30)/2,d/2)+3]};
/* ---------- how something was before anyone touched it ---------- */
const fgInv=(X,Z)=>{const o=wcC||__E.keep.get('map'),w=wcC;wcC=o;wcG(X,Z);wcC=w;let x=iX,z=iZ;for(let i=0;i<8;i++){const p=wF0(x,z),ex=X-p[0],ez=Z-p[1];x+=ex;z+=ez;if(Math.abs(ex)+Math.abs(ez)<.004)break}return[Math.round(x*100)/100,Math.round(z*100)/100]},fgTrn0=(x,z)=>{const p=wF0(x-4,z),q=wF0(x+4,z);return Math.atan2(q[0]-p[0],q[1]-p[1])-Math.PI/2},fgR4=v=>Math.round(v*1e4)/1e4,fgWr_=a=>{a=(a+Math.PI)%6.283185307;return fgR4((a<0?a+6.283185307:a)-Math.PI)};
function fgBase(k){const C=wcC;if(k[0]==='w'){fgIdx(C);const b=C.wi0[C.wix.get(k)];if(!b)return null;const g=fgInv(b.x,b.z);return{id:b.id,g,y:Math.round((b.y||0)*100)/100,a:b.k==='t'?fgWr_(b.a-fgTrn0(...g)):fgWr_(b.ga)}}
  if(k[0]==='p'){fgIdx(C);const i=C.pix.get(k);if(i==null)return null;const L=C.lw0,g=fgInv(L[i+1],L[i+3]);return{id:'_'+C.li[L[i]].join('~'),g,y:Math.round(L[i+2]*100)/100,a:fgWr_(L[i+4]-fgTrn0(...g))}}return null}
const fgIdx=C=>{if(!C.wi0){C.wi0=C.wi;C.lw0=C.lw;C.wad0=C.wad;C.wr0=C.wr}if(!C.wix){C.wix=new Map();C.wi0.forEach((q,i)=>{const k=fgWK(q);if(!C.wix.has(k))C.wix.set(k,i)})}if(!C.pix){C.pix=new Map();for(let i=0;i<C.lw0.length;i+=6){const k=fgLK(C,i);if(!C.pix.has(k))C.pix.set(k,i)}}};
// the name of a small thing: what it is and where it stood on the plan when the map was made
function fgLK(C,i){const M=C.li[C.lw0[i]],o=wcC;wcC=C;wcG(C.lw0[i+1],C.lw0[i+3]);wcC=o;return'p:'+M[0]+'~'+M[1]+'@'+fgAt(iX,iZ)}
// the block of the call is laid out again. Leave out what was moved or taken away
const fgSup=(n,x,z)=>{const L=wcC?.sup?.[n];if(!L||!wLoc)return false;const g=wG(x,z);for(let i=0;i<L.length;i++)if(Math.hypot(L[i][0]-g[0],L[i][1]-g[1])<(L[i][2]?0:7)){return true}return false};
/* ---------- stretched and tipped things are drawn one by one ---------- */
const fgM3=q=>{const[sx,sy,sz,rx,rz]=q.S,a=q.a,c=Math.cos(a),s=Math.sin(a),cx=Math.cos(rx),nx=Math.sin(rx),cz=Math.cos(rz),nz=Math.sin(rz),
  // turn, then tip forward, then tip sideways, then stretch
  A=[c*cz+s*nx*nz,cx*nz,-s*cz+c*nx*nz],B=[-c*nz+s*nx*cz,cx*cz,s*nz+c*nx*cz],D=[s*cx,-nx,c*cx];return F32([...A.map(v=>v*sx),...B.map(v=>v*sy),...D.map(v=>v*sz)])};
const FGX=[],fgWP=id=>WP[id]||(id[0]==='_'?(k=>k&&WP[lwKn(k.n,k.v)])(fgKit(id)):null);
// what is drawn for the changed things. The ones in their real size go out together by kind, a stretched one goes by itself
let fgXn=-1,fgXd=0,fgE1=null;
function fgPush(q){const P=fgWP(q.id);if(!P||wN>=WCAP)return;const sm=q.id[0]==='_',K=sm?fgKit(q.id):null;if(sm&&!lwOn(K.n)&&!FGL())return;const k0=sm?q.k:fgKind(q.id),i=wN*4;wIA[i]=q.x;wIA[i+1]=q.y||0;wIA[i+2]=q.z;wIA[i+3]=q.S?0:q.a;if(!q.S&&fgE1&&fgE1.i===q.id&&fgE1.e[2]+fgE1.e[3]===wN){fgE1.e[3]++;wN++;return}
  const e=[P.n0,k0==='t'?(pzF>.62?P.m:P.n):sm?P.n:pzF>3.4?P.m:P.n,wN,1,sm?'p':k0==='l'?'s':k0,k0==='t'?lwTint(q.id.startsWith('td')?'td':q.id.startsWith('bush')?0:'tp',+q.id.slice(2)||0):sm?lwTint(LWT[K.n].t,K.v):null,k0==='b'?litOf(q.id):0];if(q.S)e[12]=q.m3||(q.m3=fgM3(q));fgE1=q.S?null:{i:q.id,e};wGr.push(e);wN++}
function fgDraw(){if(fgXd||fgXn!==FGX.length){FGX.sort((a,b)=>(a.S?1:0)-(b.S?1:0)||(a.id<b.id?-1:a.id>b.id?1:0));fgXn=FGX.length;fgXd=0}fgE1=null;for(const q of FGX){if(q.off||q===CALLQ||!inV(q.x-WO[0],q.z-WO[1],q.r+q.h*.5+4,(q.y||0)+q.h))continue;fgPush(q)}}
