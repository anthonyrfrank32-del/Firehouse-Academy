/* =====================================================================
   FLOOR LAYOUTS. One list per building, set out room by room. A(what,turn,
   x,z,floor) puts the near left corner of a piece at x,z. turn is quarter
   turns: 0 faces the street, 1 faces right, 2 faces the rear, 3 faces left
   for anything drawn facing the street. Nothing stands in a doorway, in a
   wall, or in another piece, and beds, screens and refrigerators face the room.
   ===================================================================== */
Object.assign(STUFF,{
 bags:{n:'Trash bags',M:88,K:2.2,ign:205,soot:1.5,soft:1,b:[[0,0,0,1.6,1.5,1.5,'#17181a',{s:'ell',m:'paint'}],[1.2,0,.4,1.5,1.3,1.6,'#1d1f22',{s:'ell',m:'paint'}],[.4,0,1.3,1.7,1.4,1.4,'#141517',{s:'ell',m:'paint'}],[.6,1,.6,1.3,1.2,1.3,'#e6e6e2',{s:'ell',m:'paint'}]]},
 news:{n:'Newspapers',M:150,K:1.5,ign:215,soot:.6,b:[bx(0,0,0,1.1,2.6,.9,'#b9b19c','cloth',.02),bx(1.15,0,.05,1.05,1.9,.9,'#a89f89','cloth',.02),bx(.1,0,.95,1.1,3.1,.85,'#c3bba7','cloth',.02),bx(1.25,0,1,.95,2.3,.8,'#9e9580','cloth',.02)]},
 cloth:{n:'Clothes pile',M:92,K:2.0,ign:210,soot:.9,soft:1,b:[FB(0,0,0,2.6,.8,2.2,'#5a5f73',.3),FB(.3,.6,.3,1.9,.7,1.5,'#7c4b45',.28),FB(.9,.9,.1,1.3,.6,1.2,'#8f8a7c',.25),FB(.2,.8,1.1,1.3,.5,1,'#3f5a4e',.22)]}});
const TURN=new Map();
function turned(d,q){const D=typeof d==='string'?STUFF[d]:d,k=q&3;let m=TURN.get(D);if(!m)TURN.set(D,m=[]);if(m[k])return m[k];
  let ax=1e9,az=1e9,bx_=-1e9,bz=-1e9;for(const b of D.b){ax=Math.min(ax,b[0]);az=Math.min(az,b[2]);bx_=Math.max(bx_,b[0]+b[3]);bz=Math.max(bz,b[2]+b[5])}
  const W=bx_-ax,H=bz-az,sw=o=>{if(!o||!(k&1))return o;const r={...o};if(r.s==='cx')r.s='cz';else if(r.s==='cz')r.s='cx';if(r.m==='wx')r.m='wz';else if(r.m==='wz')r.m='wx';return r};
  return m[k]={...D,w:k&1?H:W,dp:k&1?W:H,b:D.b.map(b=>{const x=b[0]-ax,z=b[2]-az,r=b.slice();if(k===0){r[0]=x;r[2]=z}else if(k===2){r[0]=W-x-b[3];r[2]=H-z-b[5]}else{r[3]=b[5];r[5]=b[3];if(k===1){r[0]=z;r[2]=W-x-b[3]}else{r[0]=H-z-b[5];r[2]=x}}r[7]=sw(b[7]);return r})}}
const A=(d,q,x,z,y=0)=>[turned(d,q),x,y,z],
 // base cabinets with a sink, any width: it sits under a window without covering it
 KB=(w,sink=1)=>{const n=Math.max(1,Math.round(w/1.4)),u=w/n;return{n:'Counter',M:162*w/5.6,K:.92,ign:250,soot:.5,b:[bx(0,.35,0,w,2.5,2,'#dcdacf','paint',.02),bx(.05,0,.05,w-.1,.35,1.75,'#2a2a2a','paint',0),bx(-.02,2.85,0,w+.04,.13,2.13,'#4a4b4d','stone',.03),bx(-.02,2.98,0,w+.04,.35,.08,'#4a4b4d','stone',.01),
  ...Array.from({length:n},(_,k)=>[bx(.05+k*u,.45,2,u-.1,2.3,.06,'#e6e4da','paint',.03),bx(.22+k*u,.65,2.05,u-.44,1.9,.025,'#d5d3c8','paint',.02),bx(u*(k+1)-.2,2.05,2.08,.05,.45,.07,'#9aa0a3','chrome',.02)]).flat(),...(sink&&w>2.4?[bx(w/2-.85,2.94,.5,1.7,.06,1.2,'#8f979b','metal',.03),bx(w/2-.72,2.96,.62,1.44,.05,.96,'#3d4347','metal',.02),cv_(w/2,2.98,.34,.05,.85,'#b9bfc2','chrome'),bx(w/2-.04,3.76,.34,.08,.07,.5,'#b9bfc2','chrome',.02)]:[])]}},
 WARD={n:'Wardrobe',M:170,K:1,ign:245,soot:.6,b:[bx(0,.15,0,3.7,6.3,1.85,WD,'wy',.03),bx(-.05,6.45,-.02,3.8,.14,1.98,WD,'wx',.03),bx(.08,.35,1.84,1.72,5.9,.06,WL,'wy',.02),bx(1.9,.35,1.84,1.72,5.9,.06,WL,'wy',.02),bx(1.62,3,1.9,.07,.7,.07,'#b9bfc2','chrome',.02),bx(2,3,1.9,.07,.7,.07,'#b9bfc2','chrome',.02)]},
 BOOK={n:'Bookcase',M:150,K:1.1,ign:235,soot:.7,b:[bx(0,0,0,.1,6,1.1,WD,'wy',.01),bx(3.9,0,0,.1,6,1.1,WD,'wy',.01),bx(0,0,0,4,6,.07,WD,'wy',.01),...[0,1.45,2.9,4.35,5.9].map(y=>bx(.05,y,0,3.9,.1,1.08,WD,'wx',.01)),...Array.from({length:32},(_,i)=>{const s=i>>3,j=i%8;return bx(.16+j*.46,.1+s*1.45,.14,.38,.85+((i*7)%5)*.09,.72,['#7a2f2a','#2f4a63','#c9b48f','#3f5b43','#8a6a3a','#d8d2c4','#4b3d58','#23282b'][(i*5+s)%8],'paint',.01)})]},
 LAMP={n:'Floor lamp',M:14,K:1,ign:230,soot:1,b:[cv_(.65,0,.65,.5,.1,'#2a2c2f','metal'),cv_(.65,.1,.65,.045,4.7,'#2a2c2f','metal'),cv_(.65,4.6,.65,.62,.95,'#efe6d2','cloth',.44)]},
 VAN={n:'Bathroom',M:14,K:.7,ign:290,soot:1.4,metal:1,b:[bx(0,0,.2,1.3,1.3,1.8,'#f0eee9','paint',.2),bx(-.05,1.3,0,1.4,1.3,.7,'#f0eee9','paint',.08),bx(1.9,0,0,2.4,2.8,1.7,'#8a6644','wx',.03),bx(1.8,2.8,0,2.6,.12,1.8,'#dcd9d0','stone',.03),bx(2.1,3.7,0,2,2.4,.1,'#56636a','glass',.02)]};
// guard rail around the stair opening on the floor above: left side, right side, foot
const GRD=(l,r,e,L_=10.3,W=3.5)=>{const H_=3,C1='#e4e0d6',C2='#6b4a2f',o=[],side=x=>{const n=Math.round(L_/.9);for(let k=0;k<=n;k++)o.push(bx(x-.04,0,k*(L_-.1)/n,.08,H_,.08,C1,'paint',.01));o.push(bx(x-.08,H_,0,.16,.14,L_,C2,'wz',.03))};if(l)side(0);if(r)side(W);if(e){for(let k=1;k<4;k++)o.push(bx(k*W/4-.04,0,L_-.14,.08,H_,.08,C1,'paint',.01));o.push(bx(0,H_,L_-.18,W,.14,.16,C2,'wx',.03))}return{n:'Stair rail',M:14,K:.9,ign:250,soot:.4,thin:1,b:o}};
const KIT=(x,z,y,w,l=0)=>l?[A(Fn('Fridge'),3,x,z,y),A(KB(w),0,x+2.58,z,y),A(Fn('Stove'),0,x+2.68+w,z,y)]:[A(Fn('Stove'),0,x,z,y),A(KB(w),0,x+2.68,z,y),A(Fn('Fridge'),3,x+2.78+w,z,y)];
{const F=Fn,[Q,S]=Bd,TV=F('TV stand'),CT=F('Coffee table'),KT=F('Kitchen table'),DR_=F('Dresser'),NS=F('Nightstand'),DK=F('Desk'),SV=F('Stove'),FR=F('Fridge'),SH7=F('Shelves'),Y=Y2,B=BLDS,put=(k,f)=>{B[k].furn=f},pick=(k,f)=>{const o=B[k].furn;B[k].furn=()=>{const l=o();return f(l,(n,j=0)=>{const i=l.map((q,i)=>[typeof q[0]==='string'?STUFF[q[0]].n:q[0].n,i]).filter(q=>q[0]===n)[j]?.[1];return i})}},
  // small edits to a list: [name, which one, new x, new z, turn] or [name, which one] to leave it out
  fix=(k,E,add=[])=>pick(k,(l,at_)=>{const ix=E.map(e=>at_(e[0],e[1]));E.forEach((e,j)=>{const i=ix[j];if(i==null)return;l[i]=e.length<3?null:A(l[i][0],e[4]||0,e[2],e[3],l[i][2])});return[...l.filter(Boolean),...add]});
 /* ---------- homes ---------- */
 put('house',()=>[...FURN0.filter(f=>f[0].n==='Curtains'),
  A('couch',3,22.4,15.8),A('chair',2,18.7,22.8),A(CT,1,18.6,17.6),A(TV,2,13.15,17.2),A(LAMP,0,23.4,24.2),
  A(Q,0,34.8,19),A(NS,0,39.9,17.3),A(DR_,0,32.5,13.2),A(S,0,34.8,2),A(DK,0,29.4,.25),A(WARD,2,35.6,10.95),
  ...KIT(18.12,.12,0,5.6),A(KT,0,22,5.1),
  [F('Car'),3.6,0,9.3],A(SH7,0,1,.3),A(F('Water heater'),0,11.05,3.15),[F('Electrical panel'),.05,0,5.4],A('boxes',0,8.9,.7)]);
 const twoS=()=>[[stair(),22,0,13.8],[GRD(1,1,1),21.95,Y,14],
  A(TV,2,.3,15.4),A('couch',3,8.7,14.4),A(CT,1,4.8,16.2),A('chair',2,3.4,22.8),A(LAMP,0,.5,21.4),A('couch',0,5.6,.35),A(BOOK,1,.2,3.6),
  ...KIT(18.12,.12,0,2.95).slice(0,1),A(KB(5.6),0,20.8,.12),A(FR,3,26.45,.12),A(KT,0,21.4,5),
  A(KT,0,34,18.2),A(DR_,0,36.2,13.2),A(DK,0,33.6,.25),A(SH7,0,34,11.2),A('boxes',0,38.2,.5),
  A(Q,2,.3,18.8,Y),A(NS,0,.3,17.2,Y),A(DR_,0,8,13.2,Y),A(S,2,.3,1.8,Y),A(DR_,0,10.2,.25,Y),A('cloth',0,8.4,6.4,Y),A(tub,0,16,.35,Y),
  A(Q,0,34.8,19.4,Y),A(NS,0,40.2,17.7,Y),A(DR_,0,34.2,13.2,Y),A(S,0,34.8,2.2,Y),A(DK,0,29.4,.25,Y),A('chair',2,36.6,9.8,Y)];
 put('frame',twoS);put('farm',twoS);
 fix('vac',[['Clothes pile',0,31.4,20.4],['Debris',2,21.6,2.4]],[[GRD(1,1,0),21.95,Y,14]]);
 B.bung.doors.find(d=>d.n==='Front bedroom door').u0=22.4;B.bung.doors.find(d=>d.n==='Front bedroom door').u1=25.4;
 put('bung',()=>[[{...stair(),b:stair().b.map(q=>{const r=q.slice();r[2]=r[2]*.86;r[5]*=.86;return r})},22.6,0,13.05],[GRD(1,1,0,5.6),22.55,Y,13.2],
  A(TV,0,14.2,7.4),A('couch',1,3.4,6),A(CT,1,8.4,7.8),A('chair',0,9,2.4),A(BOOK,0,3,.2),A(KT,0,4.4,17.4),A(DR_,3,14.2,19.2),A(LAMP,0,1,3.4),
  A(SV,0,16.2,.12),A(KB(3.9),0,22.95,.12),A(FR,2,24.2,2.7),A(dtable,0,18.4,4.6),
  A(Q,0,34.8,19),A(DR_,0,29.4,13.2),A(NS,0,40.2,17.3),A(S,0,34.8,2),A(DK,0,28.3,.25),A(WARD,2,33.6,10.95),
  A(S,2,2.2,10.6,Y),A(DR_,0,12,11.9,Y),A(DK,0,32,10,Y),A('couch',0,29,14.6,Y),A('boxes',0,15,15.4,Y),A('cloth',0,9.6,14.4,Y)]);
 put('mobl',()=>[A(TV,2,.25,4.4),A('couch',3,8.2,3.4),A(CT,1,4.6,5),A('chair',0,3.2,.5),A(dtable,0,5.4,15.6),A('boxes',0,1,23.4),
  A(SV,0,15.25,.12),A(KB(5.5),0,17.95,.12),A(FR,0,15.2,5.4),A(dtable,0,21.2,4.2),
  A('couch',2,18,22.8),A(HEATER,0,25.6,19.6),A(LAMP,0,16,23.6),A(CT,0,19.8,19),
  A(Q,0,34.8,19),A(NS,0,40.2,17.3),A(DR_,0,32.5,12.2),A(S,0,34.8,2),A('boxes',0,29,.6),A(WARD,2,34.4,9.95)]);
 // detached garage and barns
 fix('dgar',[['Mower and gas cans',0,10.1,2],['Workbench',0],['Tires',0,15,8]],[A(bench(4.6),0,14.4,.4)]);
 fix('barn',[['Pallets',0,13.6,.9],['Stall wall',0],['Straw bale',1,37,22.6]],[A(stallw(9),0,32.6,19.4)]);
 fix('agst',[['Ammonium nitrate fertilizer',2,9.4,3],['Oil drums',1,14.7,3.6],['Pallets',0,15,14.6],['Oil drums',2,23.6,15.2]]);
 /* ---------- duplex: both stairs run up the party wall ---------- */
 {const D=B.dup;D.doors.find(d=>d.n==='Unit B front door').u0=26.4;D.doors.find(d=>d.n==='Unit B front door').u1=29.4;D.gaps=[{p:'wx29',u0:17,u1:23,v0:0,v1:7},{p:'wz13a',u0:4.4,u1:9.4,v0:0,v1:7},{p:'ceil',u0:17.3,u1:20.7,v0:1.6,v1:12},{p:'ceil',u0:21.3,u1:24.7,v0:1.6,v1:12}];D.stair={x:19,z0:24.6,z1:13.6};D.stair2={x:23,z0:24.6,z1:13.6}}
 put('dup',()=>[[stair(),17.3,0,13.8],[stair(),21.3,0,13.8],[GRD(1,0,1),17.25,Y,14],[GRD(0,1,1),21.25,Y,14],
  A(TV,2,.25,16),A('couch',3,8.1,14.8),A(CT,1,4.6,16.8),A('chair',2,3.4,22.8),A(LAMP,0,.5,21.8),A(SV,0,1.4,.12),A(KB(5.6),0,4.1,.12),A(FR,0,.2,3.4),A(KT,0,8.2,4.8),A(BOOK,3,19.8,4),
  A(KB(3.4),0,21.2,.12),A(SV,0,28.4,.12),A(FR,0,21.2,3.2),A(dtable,0,25.4,4.4),
  A('couch',2,33.6,22.8),A(TV,1,34.6,13.2),A(CT,0,35.4,18.8),A(LAMP,0,40.4,13.4),A(dryr(2),0,33.6,.25),A(VAN,2,36.6,10.9),A('cloth',0,38.8,4),
  A(Q,2,.3,18.8,Y),A(NS,0,.3,17.2,Y),A(DR_,0,10.4,13.2,Y),A(S,2,.3,2,Y),A(DK,0,12.4,.25,Y),A(WARD,3,18.9,4,Y),
  A(Q,0,34.8,19.4,Y),A(NS,0,40.2,17.7,Y),A(DR_,0,26.6,13.2,Y),A(S,0,34.8,2,Y),A(DK,0,22,.25,Y),A(WARD,0,26.6,.2,Y),A('cloth',0,29,6,Y)]);
 /* ---------- garden and brick apartments ---------- */
 const one=()=>[A(S,2,.3,2.9),A(DR_,0,.6,.25),A(NS,0,.3,7.3),A(FR,2,13.15,.2),A(SV,3,13.65,2.85),A(KB(4.8),3,13.75,5.5),A(dtable,0,9.2,5),
   A(TV,0,14.2,20.6),A('couch',1,2.4,18.2),A(CT,1,7.6,19.8),A('chair',0,2.4,14.4),A(LAMP,0,.4,24.2)],
  two=()=>[A('couch',1,31,17.4),A(CT,1,35.8,19),A(TV,0,40.2,18.4),A('chair',2,36.2,22.9),...KIT(31.7,13.12,0,4.6),A(LAMP,0,30.8,24.5),A(Q,0,34.8,1.2),A(NS,0,40.2,6.6),A(DR_,0,25.6,.25),A(VAN,2,34.2,10.9)];
 put('apt',()=>[...one(),...two(),A(dryr(2),1,16.15,2.8),A('cloth',0,21.2,6),A('trash',0,16.5,8.6)]);
 {const G=B.gard;G.stair.x=20.3;Object.assign(G.gaps[0],{u0:18.6,u1:22});Object.assign(G.doors.find(d=>d.n==='Apartment 2 door'),{u0:17,u1:20})}
 const gd=()=>[[stair(),18.6,0,13.8],[GRD(1,1,1),18.55,Y,14],...one(),...two(),A(dryr(2),3,21.35,2.8),A('trash',0,22.2,8.6),
  A(FR,3,1.4,.12,Y),A(SV,0,4.0,.12,Y),A(KB(5),0,6.7,.12,Y),A(dtable,0,3,5,Y),A('chair',3,12.7,2,Y),
  A(S,2,.3,19,Y),A(NS,0,.3,17.4,Y),A(DR_,0,2.4,13.2,Y),A(TV,0,14.2,18.6,Y),A(WARD,2,11.2,23.9,Y),
  ...KIT(31,.12,Y,5),A(dtable,0,37,5,Y),A('couch',1,24.3,1,Y),
  A(Q,0,34.8,19.2,Y),A(NS,0,40.2,17.6,Y),A(DR_,0,34.6,13.2,Y),A(TV,2,24.25,18.4,Y),A('chair',1,24.4,14.4,Y)];
 put('gard',gd);put('brk4',gd);
 /* ---------- high-rise and hotel ---------- */
 const lob=()=>[[stair(),16.3,0,.4],[GRD(1,1,0,9.2),16.25,Y,.6],A(cntr(5,'#4a2f1d'),1,16.6,17.4),A('couch',3,23.9,17.2),A(CT,1,21.2,18.6)];
 put('high',()=>[...lob(),...KIT(.4,.12,0,4.6),A(dtable,0,1.6,5),A(Q,0,7.9,4.6),A(TV,2,.25,15.6),A('couch',3,8.6,14.6),A(CT,1,4.8,16.2),A('chair',2,3.2,22.8),A(LAMP,0,.4,21.6),
  A('couch',1,31,16.6),A(CT,1,35.8,18),A(TV,0,40.2,17.2),...KIT(31,12.12,0,4.4),A('chair',2,36.2,22.9),A('bags',0,29,1),A('bags',0,33,1),A('boxes',0,37.4,1),
  A(Q,2,.3,20.4,Y),A(NS,0,.3,18.8,Y),A(SV,0,.3,15.12,Y),A(KB(4.4),0,3,15.12,Y),A('couch',3,11.9,18.5,Y),
  A(S,2,15.3,21.4,Y),A(SV,0,15.25,15.12,Y),A(FR,3,25.3,15.12,Y),A(KB(4.2),3,25.8,18,Y),A('chair',3,24.7,22.6,Y),
  A(Q,0,34.8,20.4,Y),A(SV,0,33.5,15.12,Y),A(KB(2.9),0,36.2,15.12,Y),A(FR,3,39.3,15.12,Y),A('chair',1,28.4,22.4,Y),A(TV,2,28.25,17.3,Y),
  A(S,2,.3,1,Y),A(DR_,0,8,.25,Y),A('chair',1,.4,6.4,Y),A(S,0,34.8,1,Y),A(DR_,0,29,.25,Y),A('chair',3,38.7,6.4,Y)]);
 put('hotel',()=>[...lob(),A(Q,0,7.9,3.4),A(NS,0,13.2,1.8),A(TV,2,.25,3.6),A(DR_,0,1.2,.25),A('couch',3,8.6,15.4),A(CT,1,4.8,17),A('chair',1,1.2,18),A(LAMP,0,1.4,22),
  A(Q,0,34.8,19.4),A(NS,0,40.2,17.8),A(DR_,0,34,12.2),A(TV,2,27.25,18.4),A('chair',2,30.8,22.8),A(dryr(3),0,28.2,.3),A('cloth',0,37,4),A('boxes',0,38,.8),
  ...[[0,15],[15,28],[28,42]].flatMap(([a,e],i)=>i<2?[A(Q,2,a+.3,20.2,Y),A(NS,0,a+.3,18.6,Y),A(TV,0,e-1.8,19,Y),A('chair',2,e-5,22.8,Y),A(DR_,0,a+.4,15.2,Y)]:[A(Q,0,34.8,20.2,Y),A(NS,0,40.2,18.6,Y),A(TV,2,28.25,18.4,Y),A(DR_,0,36.6,15.2,Y),A('chair',2,30.6,22.8,Y)]),
  A(S,2,.3,1,Y),A(TV,0,13.2,1,Y),A(VAN,2,2.4,8,Y),A(S,0,34.8,1,Y),A(TV,2,28.25,1,Y),A(VAN,2,36,8,Y)]);
 /* ---------- motel: beds head to the wall, bath at the rear of every room ---------- */
 put('motel',()=>[0,14,28].flatMap(x=>[A(Q,2,x+.3,18.6),A(Q,2,x+.3,10.6),A(NS,0,x+.3,16.6),A(TV,0,x+12.2,12.2),A(tub,0,x+1,.3),A(LAMP,0,x+.4,24.4),
   A(Q,2,x+.3,18.6,Y),A(Q,2,x+.3,10.6,Y),A(NS,0,x+.3,16.6,Y),A(TV,0,x+12.2,12.2,Y),A(tub,0,x+1,.3,Y),A('chair',0,x+8.6,4.6,Y)]));
 /* ---------- stores ---------- */
 put('mix',()=>[[stair(),.6,0,12.4],[GRD(0,1,1),.55,Y,12.6],A(shelf(8,'#33383c','#c0392b','#c9a227'),0,10,11.6),A(shelf(8,'#2f6da8','#33383c','#d1702e'),0,10,16.6),A(cntr(5,'#4a2f1d'),0,23,19.4),A(shelf(6,...SH),0,21.4,12.4),A(rack(8,['#a8855a','#97754c']),0,9.6,.4),A('boxes',0,25,.8),
  A(cntr(5,'#6b4326'),0,36.2,12.4),A(dtable,0,30.4,14.2),A(dtable,0,37.4,17.2),A(line_k(5),0,29.7,.4),A(frypot,0,39.5,.4),
  A('couch',2,11,22.8,Y),A(TV,1,12.2,13.2,Y),A(CT,0,12.8,18.6,Y),...KIT(19,13.12,Y,4.8),A(KT,0,20.8,17.4,Y),A(BOOK,3,30,20.4,Y),A(Q,0,34.8,19,Y),A(NS,0,40.2,17.3,Y),A(DR_,0,33.4,13.2,Y),
  A('couch',0,9.6,.3,Y),A(TV,3,12.4,11.3,Y),A(CT,0,11.4,5.6,Y),...KIT(17.2,.12,Y,5),A(dtable,0,20.4,4.8,Y),A(S,0,34.8,2,Y),A(DR_,0,29.4,.25,Y),A('cloth',0,30,8,Y),A(VAN,2,34.4,10.9,Y)]);
 fix('strip',[['Fryer',0,9.3,.5],['Fridge',0,11.35,.2,3],['Cardboard',0,10.4,3.1],['Shelves',0,14.2,.35],['Fridge',1,39.2,9.6,2],['Shelves',3,40.2,.5,1],['Pallets',0,28.3,3],['Cardboard',1,28.4,.6]]);
 fix('shop',[['Tires',0,23.6,.5],['Tires',1,26.2,.5],['Pallets',0,23.4,9],['Couch',0,33,13.2],['Cardboard',0,38.2,8.8]]);
 fix('rest',[['Bar',0],['Cook line',0,15.4,.35],['Fryer',0,15.4,4.6,1],['Prep table',0,19,5.4],['Fridge',0,25.1,7.2,2],['Dining table',2,31.4,13.4],['Dining table',3,37.2,13.4],['Dining table',4,31.4,20],['Dining table',5,37.2,20]],[A(barc(6),2,20.8,19.9)]);
 fix('groc',[['Pallets',0,23.2,3.6],['Pallet rack',1,38.7,3.2,1],['Cardboard',1,29,4.6]]);
 fix('bigb',[['Pallet rack',2,15,2.7],['Pallet rack',3,15,9.6]]);
 fix('ware',[['Pallet rack',2,15,2.7],['Pallet rack',3,15,9.2]]);
 fix('gas',[['Cooler case',0],['Shelves',2,40.3,9,1],['Cardboard',0,26.3,.6],['Counter',0,32.2,14.4],['Tires',0,6.8,.7]],[A(cooler(7.2),0,12.3,8.2),A(cooler(4.8),0,23.4,8.2)]);
 fix('metal',[['Oil drums',0,14.4,.5],['Oil drums',1,14.4,3.6]]);
 fix('auto',[['Conveyor',0],['Conveyor',1],['Car body',0],['Robot',0,14.3,9.2],['Robot',1,25.1,11.4,2]],[A(convey(14),1,20.5,4.6),[{...F('Car'),n:'Car body',b:F('Car').b.map(q=>{const r=q.slice();r[1]=q[1]+1.55;return r}).filter((q,i)=>i<5)},19.4,0,4.6]]);
 fix('fact',[['Pallet rack',0,14.6,8.6]],[[GRD(1,1,1),37.85,Y,14]]);
}
/* ---------- where people are found: on open floor, not inside the furniture ---------- */
function openSpots(H,F){const bs=F.map(([d,x,y,z])=>{const D=typeof d==='string'?STUFF[d]:d,r={u:y>4?1:0,x0:1e9,z0:1e9,x1:-1e9,z1:-1e9};if(D.thin)return null;for(const b of D.b){r.x0=Math.min(r.x0,x+b[0]);r.z0=Math.min(r.z0,z+b[2]);r.x1=Math.max(r.x1,x+b[0]+b[3]);r.z1=Math.max(r.z1,z+b[2]+b[5])}return r}).filter(Boolean);
  for(const g of H.gaps)if(g.p==='ceil'&&g.u1-g.u0<5)bs.push({u:1,x0:g.u0,x1:g.u1,z0:26-g.v1,z1:26-g.v0});
  const run=(L,u,R)=>(L||[]).map(([x,z,a])=>{const rm=R.find(r=>x>=r.x0&&x<r.x1&&z>=r.z0&&z<r.z1)||{x0:0,x1:42,z0:0,z1:26},B_=bs.filter(b=>b.u===u&&b.x1>rm.x0&&b.x0<rm.x1&&b.z1>rm.z0&&b.z0<rm.z1),bad=(X,Z,A_)=>{let c=0;for(let k=-3;k<=3;k++){const px=X+Math.cos(A_)*k*.95,pz=Z+Math.sin(A_)*k*.95;if(px<rm.x0+.8||px>rm.x1-.8||pz<rm.z0+.8||pz>rm.z1-.8){c+=3;continue}for(const b of B_)if(px>b.x0-.7&&px<b.x1+.7&&pz>b.z0-.7&&pz<b.z1+.7)c+=px>b.x0&&px<b.x1&&pz>b.z0&&pz<b.z1?3:1}return c};
    let best=[bad(x,z,a)*10,x,z,a];if(best[0])for(let X=rm.x0+1;X<rm.x1;X+=.5)for(let Z=rm.z0+1;Z<rm.z1;Z+=.5)for(const A_ of[a,.1,1.57,.78,2.36]){const s=bad(X,Z,A_)*10+Math.hypot(X-x,Z-z)*.6;if(s<best[0])best=[s,X,Z,A_]}return best.slice(1)});
  H.spots=run(H.spots,0,H.rooms.filter(r=>!r.attic&&!r.bs));if(H.upspots)H.upspots=run(H.upspots,1,H.up||[])}

/* ---------- what squatters leave behind goes on clear floor: off the furniture, out of the walls, doorways and stairs ---------- */
function fitIn(H,F,L){const box=(d,x,z)=>{const D=typeof d==='string'?STUFF[d]:d,r=[1e9,-1e9,1e9,-1e9];for(const b of D.b){r[0]=Math.min(r[0],x+b[0]);r[1]=Math.max(r[1],x+b[0]+b[3]);r[2]=Math.min(r[2],z+b[2]);r[3]=Math.max(r[3],z+b[2]+b[5])}return r},bs=F.filter(([d,,y])=>y<4&&!(typeof d==='object'&&d.thin&&d.n==='Curtains')).map(([d,x,,z])=>box(d,x,z));
  // keep two feet clear on both sides of every door and opening
  const at={front:u=>[u,26],rear:u=>[42-u,0],left:u=>[0,u],right:u=>[42,26-u],wx13:u=>[H.x1,u],wx29:u=>[H.x2,u],wz13a:u=>[H.x1+u,H.zm],wz13b:u=>[H.x2+u,H.zm]};for(const g of[...H.doors,...H.gaps,...(H.gdoor?[{p:'front',...H.gdoor}]:[])]){const f=at[g.p];if(!f||g.u1-g.u0>12)continue;const a=f(g.u0),b=f(g.u1),x=a[0]===b[0]?2:0,z=x?0:2;bs.push([Math.min(a[0],b[0])-x,Math.max(a[0],b[0])+x,Math.min(a[1],b[1])-z,Math.max(a[1],b[1])+z])}
  const R=H.rooms.filter(r=>!r.attic&&!r.bs),out=[];for(const[k,x0,z0]of L){let best=null;for(let q=0;q<2;q++){const d=turned(k,q);for(const r of R)for(let x=r.x0+.45;x+d.w<r.x1-.4;x+=.5)for(let z=r.z0+.45;z+d.dp<r.z1-.4;z+=.5){const e=Math.hypot(x-x0,z-z0);if(best&&e>=best[0]||bs.some(b=>x<b[1]+.25&&x+d.w>b[0]-.25&&z<b[3]+.25&&z+d.dp>b[2]-.25))continue;best=[e,d,x,z]}}if(best){out.push([best[1],best[2],0,best[3]]);bs.push([best[2],best[2]+best[1].w,best[3],best[3]+best[1].dp])}}return out}
