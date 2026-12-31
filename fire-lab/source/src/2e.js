/* =====================================================================
   BUILDING SETUP. What the user picked for this building: construction
   type, framing, floors, status, systems, fuel and burn time. Read before
   anything is built, so the plan, the frame and the skin all follow it.
   ===================================================================== */
const TYN={1:{n:'Type I',s:'Fire resistive',t:'Concrete and protected steel. The frame does not burn and holds for hours. Heat stays in, so crews work in an oven, and wind through an open window can turn the hall into a blowtorch.'},
 2:{n:'Type II',s:'Noncombustible',t:'Masonry or metal walls with bare steel. It adds no fuel, but unprotected steel loses about half its strength near 1,100°F. Expect the roof to fail early.'},
 3:{n:'Type III',s:'Ordinary',t:'Brick or block walls with wood joists inside. Void spaces hide fire, joists sit in wall pockets, and walls can fall outward once the floors and roof let go.'},
 4:{n:'Type IV',s:'Heavy timber',t:'Masonry walls around thick posts and beams. Slow to fail because timber chars at the surface, but once it is going it throws tremendous heat.'},
 5:{n:'Type V',s:'Wood frame',t:'Wood walls, floors and roof. The structure is part of the fuel load. Newer lightweight members fail fastest.'}};
/* framing. g gable, f flat; cons is the interior finish to draw; fs how fast connections let go, cn how much strength is in them, sh shock to the next member, ck how much char costs it */
const FRM={
 v0:{n:'Lightweight trusses',y:'1990 on',ty:[5,3],sh:'gf',cons:0,fs:.0112,cn:.60,sk:.34,ck:1,sg:'Truss roof is sagging. It can fall with no more warning.',dn:'Truss let go over the @. The ones beside it are taking the load.',m:'Gusset plates are heating and curling out of the truss joints.',t:'2x4 trusses held by thin gusset plates. They fail with little warning.'},
 v1:{n:'Solid wood joists',y:'1950s',ty:[5],sh:'gf',cons:1,fs:.0058,cn:.36,sk:.12,ck:1,sg:'Roof is sagging. Collapse risk.',dn:'Rafters are down over the @.',m:'Nails are losing their grip where the rafters meet the wall.',t:'Solid 2x lumber. It holds longer than trusses.'},
 v2:{n:'Balloon frame',y:'1910s',ty:[5],sh:'g',cons:2,fs:.0054,cn:.36,sk:.12,ck:1,sg:'Roof is sagging. Collapse risk.',dn:'Rafters are down over the @.',m:'Nails are losing their grip where the rafters meet the wall.',t:'Open stud bays from the sill to the attic. Fire runs the walls.'},
 j3:{n:'Wood joists in brick',y:'1920s',ty:[3],sh:'gf',cons:3,fs:.0050,cn:.34,sk:.15,ck:1,sg:'Roof is sagging and pulling on the brick. Collapse risk.',dn:'Joists are down over the @. Watch the brick above it.',m:'Rafter ends are burning in the wall pockets.',t:'Joists rest in pockets in the brick. The ends burn where nobody can see.'},
 bow:{n:'Bowstring trusses',y:'1930s',ty:[3,4],sh:'f',cons:3,fs:.0058,cn:.44,sk:.95,ck:1,sg:'Bowstring truss roof is sagging. It drops all at once. Get everyone out and out of the collapse zone.',dn:'Bowstring truss let go over the @. It is pulling the rest of the roof down with it.',m:'Bowstring truss is burning at the heel, where it sits in the wall pocket.',t:'Long timber trusses with a curved top. The whole roof drops at once.'},
 bar:{n:'Steel bar joists',y:'1980s on',ty:[2,3],sh:'f',cons:3,fs:.0074,cn:.30,sk:.10,ck:0,st:1,sg:'Steel joists are sagging. The deck between them goes next.',dn:'Bar joists folded over the @. The rest of the roof is still up.',m:'Steel bar joists are heating and starting to twist.',t:'Open web steel under a metal deck, no fire protection on it.'},
 stt:{n:'Steel trusses',y:'1970s on',ty:[2],sh:'g',cons:0,fs:.0060,cn:.30,sk:.18,ck:0,st:1,sg:'Steel trusses are sagging. The deck goes next.',dn:'Steel trusses folded over the @. The rest of the roof is still up.',m:'Steel trusses are heating and starting to twist.',t:'Light steel trusses under a metal deck, no fire protection on them.'},
 tim:{n:'Heavy timber',y:'1900s',ty:[4],sh:'gf',cons:3,fs:.0013,cn:.14,sk:.05,ck:.42,sg:'The timber roof is sagging. When it goes it takes the walls with it.',dn:'Heavy timbers came down over the @.',m:'Timbers are charred at the joints and pulling on their iron plates.',t:'Thick posts, beams and plank decks. Char protects the core for a long time.'},
 con:{n:'Concrete on protected steel',y:'Any',ty:[1],sh:'gf',cons:3,fs:0,cn:0,sk:0,ck:0,sg:'',dn:'',m:'',t:'Concrete deck on steel wrapped in fireproofing. Rated for two to three hours.'}};
/* by type: how long walls, partitions, ceilings and roofs hold (times stock), how well they burn, and how freely fire moves inside the walls */
const TYM={1:{M:{wall:9,part:4,dry:6,roof:9},K:{wall:0,part:0,roof:0},v:0,a:0},2:{M:{wall:9,part:2,dry:2.4,roof:3},K:{wall:0,part:0,roof:.10},v:0,a:0},3:{M:{},K:{wall:.02},v:1,a:1},4:{M:{wall:9,part:2.6,dry:3.6,roof:3.4},K:{wall:.02,part:.16},v:.3,a:.8},5:{M:{},K:{},v:1,a:1}};
const DTY={shed:[5,'v0'],burn:[1,'con'],cabn:[5,'v0'],house:[5,'v0'],strip:[3,'bow'],shop:[3,'bow'],apt:[5,'v0'],barn:[5,'v1'],frame:[5,'v0'],farm:[5,'v2'],vac:[5,'v2'],bung:[3,'j3'],mobl:[5,'v0'],dgar:[5,'v0'],pole:[5,'v0'],agst:[5,'v1'],rest:[2,'bar'],groc:[2,'bar'],bigb:[2,'bar'],gas:[2,'bar'],ware:[2,'bar'],metal:[2,'bar'],auto:[2,'bar'],gard:[5,'v0'],dup:[5,'v1'],brk4:[3,'j3'],high:[1,'con'],mix:[3,'bow'],motel:[2,'bar'],fact:[4,'tim'],hotel:[1,'con']};
const DSP={high:'on',hotel:'on',groc:'on',bigb:'on',ware:'on',auto:'on'},DST={high:'on',hotel:'on',brk4:'bad'},DAL={high:'on',hotel:'on',groc:'on',bigb:'on',ware:'on',auto:'on',gard:'on',brk4:'on',motel:'on',house:'on',frame:'on',apt:'on',rest:'on',fact:'bad',dup:'bad'};
const rfFor=(k,ty)=>Object.keys(FRM).filter(r=>FRM[r].ty.includes(ty)&&FRM[r].sh.includes(BLDS[k].roof==='flat'?'f':'g'));
const flFor=k=>{const H=BLDS[k];return H.two?H.roof==='flat'&&H.k!=='motel'?[2,3,4,6,8,10,12]:[2]:[1]};
function setDef(k){const H=BLDS[k],[ty,rf]=DTY[k];return{ty,rf:rfFor(k,ty).includes(rf)?rf:rfFor(k,ty)[0],fl:H.two?2+(H.over||0):1,occ:H.vacant?'vac':'occ',spr:DSP[k]||'none',stp:DST[k]||'none',alm:H.vacant?'none':DAL[k]||'none',fuel:'ord',age:0,load:'none',ppl:2,wind:0,bsm:'none'}}
/* basements: which plans have one, and where the stair goes down. st: center, foot of the stair, top of the stair */
const BSPEC={};{const h=[15,[22,25.4,1.6,12.6],[7.2,10.4],{x:23.7,z0:24.4,z1:12.8}];for(const k of['frame','farm','vac'])BSPEC[k]=h;BSPEC.bung=[16,[22.6,26,4.4,13.4],[6.6,10],{x:24.3,z0:21.4,z1:12.4}]}
const BY=-7.95;
function addBase(o,k,fin){const[x1,g,dr,st]=BSPEC[k],hb=(n,x,z,c)=>[Fn(n),x,BY,z];o.bsmt={x0:0,x1:42,z0:0,z1:26};o.bst=st;o.rooms=[...o.rooms,{n:'Basement',x0:0,x1:42,z0:0,z1:26,bs:1,cam:[3,-2.4,23.6,.9,-.2]}];o.fl=[...(o.fl||[]).slice(0,5),1,fin?3:1];
  o.gaps=[...o.gaps,{p:'bceil',u0:g[0],u1:g[1],v0:g[2],v1:g[3]},{p:'floor',u0:g[0],u1:g[1],v0:g[2],v1:g[3]}];o.doors=[...o.doors,{n:'Basement door',p:'wz13a',u0:dr[0],u1:dr[1],v1:6.8,c:'#c9b48f'},{n:'Bulkhead door',p:'bR',u0:5,u1:9,v1:6.8,c:'#6d7a80'}];
  const w=(n,p,a)=>({n,p,u0:a,u1:a+3.2,v0:5.7,v1:7.3});o.wins=[...o.wins,w('Front basement window','bF',5),w('Right front basement window','bF',33),w('Rear basement window','bR',29),w('Side basement window','bL',9)];
  o.bspots=[[7,18,.1],[33,18,1.3],[12,7,2.6],[35,7,1.5]];const f0=o.furn;
  o.furn=()=>[...f0(),hb('Water heater',29,1),[{...Fn('Water heater'),n:'Furnace',b:[bx(0,0,0,2.6,6,2.4,'#aeb5b6','metal',.05),bx(.2,.4,2.38,2.2,1.6,.06,'#3a4043','metal',.03),bx(.8,6,.5,1.1,1.5,1.1,'#9aa1a3','metal',.03)]},25.2,BY,.8],[Fn('Shelves'),1,BY,.4],['boxes',10,BY,.8],...(fin?[['couch',5,BY,20],[Fn('Coffee table'),5.6,BY,16],[Fn('TV stand'),.4,BY,14],[Bd[1],33.6,BY,13.6],[Fn('Dresser'),36,BY,23.6]]:[['boxes',2,BY,20],['mattress',4,BY,12],['cloth',11,BY,20],[bench(6),30,BY,23.4],['crib',36,BY,14],['trash',33,BY,8]]),['bags',14,BY,2],[Fn('Desk'),18,BY,.4]]}
const SKEY=['bsm','ty','rf','fl','occ','spr','stp','alm','fuel','age','load','ppl','wind'];
let SET=null;
function setRead(k){const d=setDef(k);try{const s=JSON.parse(sessionStorage.getItem('bsfl_set')||'null');if(s&&s.k===k)for(const q of SKEY)if(s[q]!=null)d[q]=s[q]}catch{}
  d.ty=TYN[d.ty]?+d.ty:setDef(k).ty;if(!rfFor(k,d.ty).includes(d.rf))d.rf=rfFor(k,d.ty)[0];if(!flFor(k).includes(+d.fl))d.fl=setDef(k).fl;d.fl=+d.fl;d.bsm='none';d.age=+d.age||0;return d}
const setSave=(k,s)=>{try{s?sessionStorage.setItem('bsfl_set',JSON.stringify({k,...s})):sessionStorage.removeItem('bsfl_set')}catch{}};
const X_=H=>H.x1>8?H.x1:14;
// the building as picked: same plan, different bones
function setApply(H,s){const o={...H},R=FRM[s.rf];if(s.bsm!=='none'&&BSPEC[H.k])addBase(o,H.k,s.bsm==='fin');o.cons=[R.cons];if(H.two)o.over=Math.max(0,s.fl-2);if(H.two&&H.roof==='flat'&&!o.over&&H.over)o.over=0;if(s.occ==='vac')o.vacant=1;else if(H.vacant)o.vacant=0;
  if(s.occ==='occ'&&H.k==='vac')o.furn=BLDS.frame.furn;
  if(s.occ==='vac'&&!H.vacant){const f0=o.furn;o.furn=()=>{let n=0;const l=f0().filter(([d])=>{const D=typeof d==='string'?null:d;return D&&(D.metal||/Stair|Counter|tub|Rack|rack/i.test(D.n||''))||n++%4===0});return[...l,...fitIn(H,l,[['trash',2,2],['bags',X_(H)-4,2],['mattress',2,18]])]}}
  if(H.ex){const w=H.ex.w,soft=w==='siding'||w==='wood'||w==='metal';let ex={...H.ex};if((s.ty===3||s.ty===4)&&w!=='brick'&&w!=='block')ex={...ex,w:'brick',c:'#8a4a3a'};else if(s.ty===1&&soft)ex={...ex,w:'stucco',c:'#bdb8ac'};else if(s.ty===2&&(w==='siding'||w==='wood'))ex={...ex,w:H.roof==='flat'?'block':'metal',c:'#a9b0b3'};else if(s.ty===5&&w==='block')ex={...ex,w:'siding',c:'#b9b3a2'};o.ex=ex}
  // the four first buildings have no outside material of their own, so a different type needs one
  else if(H.k!=='house'){const g=H.k==='apt'||H.k==='barn';o.ex=s.ty===5?g?null:{w:'siding',c:'#b9b3a2'}:!g?null:s.ty===2?{w:'metal',c:'#a9b0b3'}:s.ty===1?{w:'block',c:'#b3afa6'}:{w:'brick',c:'#8a4a3a'};if(!o.ex)delete o.ex}
  return o}
