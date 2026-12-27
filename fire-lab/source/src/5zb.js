/* =====================================================================
   COUNTY FIRE ACADEMY. A training yard around the burn building: drill
   tower, flashover containers, car fire prop, roof prop, and Station 1.
   Buildings away from the fire are plain outside until you tap one or
   zoom in on it. Then the roof lifts and the inside is drawn.
   ===================================================================== */
const ACAD=()=>SITE.area==='academy',zb_ST={x:100,z0:-36,z1:30,open:false,pin:null,bays:[{k:'med',x:109,w:14,h:13.5},{k:'eng',x:127,w:14,h:13.5},{k:'lad',x:145,w:14,h:13.5}]};
for(const b of zb_ST.bays)Object.assign(b,{door:0,ex:1,cd:1,z:zb_ST.z1-2.6-RIGS[b.k].L});
const FO={on:false,t:0,x:-46,z:-23};
const stX1=192,stHit=p=>ACAD()&&p[0]>zb_ST.x-1&&p[0]<stX1+1&&p[2]>zb_ST.z0-1&&p[2]<zb_ST.z1+3;
// one wall with holes for doors and windows. H: [from, to, bottom, top]
function wallX(b,x0,x1,z,t,y0,y1,holes,C,m){MT=MATS[m]||0;const L_=holes.slice().sort((a,b)=>a[0]-b[0]);let x=x0;for(const h of L_){if(h[0]>x)box(b,x,y0,z,h[0]-x,y1-y0,t,C);if(h[2]>y0)box(b,h[0],y0,z,h[1]-h[0],Math.min(h[2],y1)-y0,t,C);if(h[3]<y1)box(b,h[0],h[3],z,h[1]-h[0],y1-h[3],t,C);x=h[1]}if(x<x1)box(b,x,y0,z,x1-x,y1-y0,t,C);MT=0}
function wallZ(b,z0,z1,x,t,y0,y1,holes,C,m){MT=MATS[m]||0;let z=z0;for(const h of holes.slice().sort((a,b)=>a[0]-b[0])){if(h[0]>z)box(b,x,y0,z,t,y1-y0,h[0]-z,C);if(h[2]>y0)box(b,x,y0,h[0],t,Math.min(h[2],y1)-y0,h[1]-h[0],C);if(h[3]<y1)box(b,x,h[3],h[0],t,y1-h[3],h[1]-h[0],C);z=h[1]}if(z<z1)box(b,x,y0,z,t,y1-y0,z1-z,C);MT=0}
const railT=(b,x0,z0,x1,z1,y,h,C)=>{const l=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(l/4));for(let i=0;i<=n;i++){const f=i/n;cyl(b,[lerp(x0,x1,f),y,lerp(z0,z1,f)],[lerp(x0,x1,f),y+h,lerp(z0,z1,f)],.09,.09,C,0,0,0,5)}for(const e of[1,.66,.33])cyl(b,[x0,y+h*e,z0],[x1,y+h*e,z1],.08,.08,C,0,0,0,5)};
function acadSite(b){const X=hex,Y0=G0,flat=(x,z,w,d,c,h=.03,m='stone')=>{MT=MATS[m];box(b,x,Y0-.5,z,w,.5+h,d,X(c));MT=0},ln=(x,z,w,d,c='#d8d8d2')=>{MT=0;box(b,x,Y0,z,w,.05,d,X(c))};
  // the yard: worn asphalt, painted lanes, a grass strip by the road
  run(70,20,190,0,()=>{flat(-78,-62,280,136,'#55575a',.03);flat(-18,74,16,8,'#55575a',.03);flat(30,74,30,8,'#55575a',.03);flat(zb_ST.x,74,54,8,'#66686a',.03);flat(zb_ST.x-1,30,56,46,'#8f8f8b',.04);
    for(const y of zb_ST.bays)for(const e of[-7.4,7.4])ln(y.x+e-.15,31,.3,40,'#d9b21f');for(let k=0;k<9;k++)ln(-74,-52+k*10,18,.3);for(let x=-74;x<96;x+=14)ln(x,69,8,.35,'#d9b21f');
    // drill ground markings: number cones and a hose lane
    for(let k=0;k<6;k++){const x=-52+k*8;MT=MATS.rubber;box(b,x-.55,Y0,55.4,1.1,.14,1.1,X('#1d1f21'));MT=0;cyl(b,[x,Y0+.1,56],[x,Y0+2.1,56],.42,.08,X('#e0591c'),0,0,0,8);cyl(b,[x,Y0+1,56],[x,Y0+1.4,56],.27,.2,X('#eceae4'),0,0,0,8)}});
  for(const[x,z]of[[-10,34],[74,34],[-70,40],[88,-50]])run(x,z,1,3,()=>{MT=MATS.paint;const R=X('#b3271f');cyl(b,[x,Y0,z],[x,Y0+2.1,z],.36,.34,R,0,0,0,10);ellA(b,x,Y0+2.15,z,.4,.34,.4,R);cyl(b,[x-.62,Y0+1.5,z],[x+.62,Y0+1.5,z],.17,.17,X('#c9c6bb'),0,0,0,8);MT=0});
  // drill tower: four floors of tan block, steel shutters, balconies, a railed roof
  run(57,9,20,48,()=>{const C=X('#b5a78a'),D=X('#a39677'),G=X('#6f7579'),K=X('#4a4f53');MT=MATS.stone;box(b,43.3,Y0-.6,-5,27,46.6,28,C);for(let k=1;k<5;k++)box(b,43.1,Y0+k*11.2-.25,-5.2,27.4,.5,28.4,D);box(b,42.9,Y0-.6,-5.4,27.8,1.8,28.8,X('#8f8a80'));MT=0;
    const sh=(x,y,z,ax)=>{MT=MATS.metal;ax?box(b,x,y,z,.22,3.4,4,G):box(b,x,y,z,4,3.4,.22,G);ax?box(b,x+.2,y+1.5,z+1.7,.14,.5,.7,K):box(b,x+1.7,y+1.5,z+.2,.7,.5,.14,K);MT=0};
    for(let k=0;k<4;k++){const y=Y0+3.6+k*11.2;if(k)sh(47,y,23,0);sh(61,y,23,0);sh(43.1,y,14,1);for(const x of[52,56,66]){MT=MATS.metal;box(b,x,Y0+1.2+k*11.2,23,1.2,.5,.12,K);MT=0}}
    MT=MATS.metal;box(b,46.6,Y0,23,4,7.2,.22,X('#5f666a'));for(let k=1;k<4;k++){const y=Y0+k*11.2;box(b,52.6,y,23,7,.3,5,K);railT(b,52.6,28,59.6,28,y+.3,3.4,X('#9aa1a5'));railT(b,52.6,23.2,52.6,28,y+.3,3.4,X('#9aa1a5'));railT(b,59.6,23.2,59.6,28,y+.3,3.4,X('#9aa1a5'));box(b,54,y+.3,23,3.6,7,.2,X('#5f666a'))}
    const T=Y0+46;box(b,43,T,-5.3,27.6,.4,28.6,X('#807c73'));const R=X('#a9b0b4');railT(b,43.5,22.7,70.2,22.7,T+.4,3.8,R);railT(b,43.5,-4.8,70.2,-4.8,T+.4,3.8,R);railT(b,43.5,-4.8,43.5,22.7,T+.4,3.8,R);railT(b,70.2,-4.8,70.2,22.7,T+.4,3.8,R);cyl(b,[69,T,-3],[69,T+11,-3],.18,.12,R,0,0,0,6);MT=0},{home:{x:43.2,w:27.2,zf:24,d:29,s:1,kd:'tower'}});
    // flashover containers: the crew sits in the near one, the crib burns in the far one. The side comes off while the demo runs.
  const cont=(x,y,z,l,c,op,cut)=>{MT=MATS.metal;const C=X(c),D=X(c).map(k=>k*.72);box(b,x,y,z,l,.4,8,X('#3b3f42'));if(!cut)box(b,x,y+8.2,z,l,.4,8,C);for(const e of cut?[0]:[0,7.8]){box(b,x,y+.4,z+e,l,7.8,.2,C)}if(!op)box(b,x+l-.2,y+.4,z,.2,7.8,8,D);if(op!==1)box(b,x,y+.4,z,.2,7.8,8,D);for(let k=0;k<l/1.6;k++)for(const e of cut?[-.12]:[-.12,8.02])box(b,x+k*1.6+.3,y+.5,z+e,.7,7.6,.12,D);for(const[a,e]of[[0,-.1],[0,7.7],[l-.4,-.1],[l-.4,7.7]])box(b,x+a,y,z+e,.45,cut&&e>0?1.6:8.7,.45,X('#2f3336'));MT=0};
  const inn=()=>{MT=MATS.wx;box(b,-64.4,Y0+1.5,-26.2,15,.25,1.4,X('#8d7047'));for(let k=0;k<4;k++)box(b,-64+k*4.6,Y0+.4,-26,.3,1.2,1,X('#6b553a'));for(let k=0;k<3;k++)box(b,-32-k*1.6,Y0+.4,-26+k*.4,1.3,.5+k*.45,5,X('#a8855a'));MT=MATS.metal;box(b,-45,Y0+6.6,-26.6,17,.12,6.6,X('#8a6f4a'));for(let k=0;k<4;k++){const x=-62.6+k*3.6;MT=MATS.cloth;box(b,x,Y0+1.8,-25.6,1.5,2.5,1,X('#b8965a'));box(b,x,Y0+1.5,-24.8,.6,.6,1.8,X('#b8965a'));box(b,x+.9,Y0+1.5,-24.8,.6,.6,1.8,X('#b8965a'));MT=MATS.paint;ellA(b,x+.75,Y0+4.9,-25.1,.62,.6,.7,X(k?'#26262a':'#b3261e'));MT=MATS.metal;cyl(b,[x+.75,Y0+2,-26.1],[x+.75,Y0+4,-26.1],.35,.35,X('#d9c21f'),0,0,0,8)}MT=0};
  for(const cut of[0,1])run(FO.x,FO.z,24,cut?5:14,()=>{cont(-66,Y0,-27,20,'#7b3a2c',2,cut);cont(-46,Y0,-27,20,'#3f5868',1,cut);if(cut)inn();else{MT=MATS.metal;for(const x of[-58,-38]){box(b,x,Y0+8.6,-24,2.4,.3,2.4,X('#8b9296'));cyl(b,[x+1.2,Y0+8.8,-22.8],[x+1.2,Y0+11.4,-22.8],.5,.5,X('#4d5356'),0,0,0,8)}MT=0;box(b,-44,Y0+9.3,-18.86,16,1.9,.12,X('#d3352a'));signQ(b,'foS',-43.6,-28.4,Y0+9.45,Y0+11.05,-18.7)}MT=MATS.metal;for(const e of[-27.4,-18.9])obb(b,[-24.4,Y0+4.3,e],[1.7,0,0],[0,3.9,0],[0,0,.1],X('#3f5868'));box(b,-25.6,Y0,-26,3,.35,6,X('#5a6165'));MT=0},{fo:cut?'o':'c'});
  // vehicle prop pad
  run(-34,20,14,6,()=>{MT=MATS.stone;box(b,-46,Y0,10,24,.12,20,X('#76726a'));MT=0;for(const[x,z]of[[-46,10],[-22,10],[-46,30],[-22,30]]){MT=MATS.paint;cyl(b,[x,Y0,z],[x,Y0+3.4,z],.3,.3,X('#d9b21f'),0,0,0,8);MT=0}});
  // ventilation roof prop: a pitched deck low to the ground
  run(-60,-46,14,9,()=>{MT=MATS.shg;const S=X('#4b4643');for(const s of[1,-1])obb(b,[-58,Y0+4.4,-46+s*4.6],[10,0,0],[0,.14,.1*s],[0,-2.4*s*s*(s>0?1:-1)*(s>0?1:1),4.6],S);MT=MATS.wx;for(const x of[-67.6,-58,-48.4])for(const z of[-54.6,-46,-37.4])box(b,x-.2,Y0,z-.2,.4,z===-46?6.6:2,.4,X('#9b7b52'));MT=0});
  // classrooms along the back fence
  run(10,-52,52,16,()=>{const C=X('#8a5140'),Bn=X('#b9ab8c');MT=MATS.brick;box(b,-36,Y0-.5,-60,100,12.5,16,C);MT=MATS.stone;box(b,-36.2,Y0+11.4,-60.2,100.4,1.6,16.4,Bn);box(b,-35,Y0+12.9,-59,98,.2,14,X('#58595a'));MT=0;for(let k=0;k<12;k++)winQ_(b,-31+k*8,Y0+3.4,-44,4.6,4.4,'z',1,X('#d9d6cd'));MT=MATS.metal;box(b,64-9,Y0,-44,3.4,7.2,.2,X('#7c2a22'));for(const x of[-20,14,44]){MT=MATS.metal;box(b,x,Y0+13,-55,5,2.6,5,X('#a9afb1'))}MT=0},{home:{x:-36,w:100,zf:-44,d:16,s:1,kd:'class'}});
  // light poles
  for(const[x,z]of[[-74,72],[-74,-20],[86,72],[86,-30]]){run(x,z,2,30,()=>{MT=MATS.metal;cyl(b,[x,Y0,z],[x,28,z],.34,.2,X('#4d5355'),0,0,0,8);for(const s of[-1,1])box(b,x+s*1.6-1,27.6,z-.5,2,.4,1,X('#3c4143'));MT=0});lamps.push([x,27.4,z])}
  for(const[x,z,h]of[[-88,-40,1],[-90,-8,0],[-92,30,1],[-60,-84,0],[-10,-86,1],[40,-82,0],[90,-78,1],[140,-70,0],[196,-60,1],[206,-10,0],[208,40,1]])treeAt(b,x+Rn(6,-6),z+Rn(6,-6),h);
  stationSite(b)}
function treeAt(b,x,z,k){const h=k?34+Rn(8):26+Rn(8),r=k?8:9;run(x,z,r,h,()=>{MT=MATS.wy;cyl(b,[x,G0-.4,z],[x,G0+h*.5,z],.9,.5,hex('#5a4632'),0,0,0,8);MT=MATS.leaf;const C=hex(k?'#2f4a2c':'#4c6b2f');if(k)for(let j=0;j<4;j++)cyl(b,[x,G0+h*(.16+j*.2),z],[x,G0+h*(.44+j*.19),z],r*(1-j*.22),.3,C,0,0,0,9);else for(let j=0;j<5;j++){const a=j*2.4;blob(b,x+Math.cos(a)*r*.4,G0+h*(.62+(j%3)*.12),z+Math.sin(a)*r*.4,r*.62,h*.18,C)}MT=0})}

/* ---------- Station 1 ---------- */
function stationSite(b){const X=hex,Y0=G0,x0=zb_ST.x,x1=stX1,z0=zb_ST.z0,z1=zb_ST.z1,BR='#7f4335',LS='#a99c7c',GN='#8b8c88',RD='#a12a22',zw=-8,xw=zb_ST.x+54;
  const holes=[...zb_ST.bays.map(q=>[q.x-q.w/2,q.x+q.w/2,Y0,Y0+q.h])],whol=[[xw+3,xw+6.4,Y0,Y0+7.2],[xw+12,xw+17,Y0+2.8,Y0+7.4],[xw+18.4,xw+23.4,Y0+2.8,Y0+7.4]];
  // floor and apron, in both views
  run((x0+x1)/2,(z0+z1)/2,58,0,()=>{MT=MATS.stone;box(b,x0,Y0-.6,z0,54,.72,z1-z0,X('#a3a5a4'));box(b,xw,Y0-.6,zw,x1-xw,.72,z1-zw,X('#9c8f7b'));MT=0;for(const q of zb_ST.bays)for(const e of[-6.8,6.6])box(b,q.x+e,Y0+.12,z0+4,.24,.03,z1-z0-5,X('#d9b21f'))},{st:'b'});
  // closed: the whole building
  run((x0+x1)/2,(z0+z1)/2,60,32,()=>{const H1=Y0+17,H2=Y0+29,x2=x0+18;
    wallX(b,x0,xw,z1-1,1,Y0-.6,H1,holes,X(BR),'brick');MT=MATS.brick;box(b,x0,Y0-.6,z0,1,17.6,z1-z0-1,X(BR));box(b,x0,Y0-.6,z0,54,17.6,1,X(BR));box(b,xw-1,Y0-.6,z0,1,17.6,z1-z0-1,X(BR));
    // second floor over the engine and ladder bays
    wallX(b,x2,xw,z1-1,1,H1,H2,[],X(BR),'brick');MT=MATS.brick;box(b,x2,H1,z1-40,36,12,39,X(BR));MT=MATS.stone;box(b,x2-.3,H2-3.4,z1-40.3,36.6,3.6,40.9,X(LS));box(b,x0-.2,H1-2.6,z0-.2,54.4,2.8,z1-z0+.4,X(LS));box(b,x2+1,Y0+14.2,z1-.1,34,3.4,.5,X('#b9ac8c'));const RF=X('#58595a');box(b,x2+1,H2+.1,z1-39,34,.2,38.2,RF);box(b,x0+1,H1+.1,z0+1,52,.18,z1-z0-41.6,RF);box(b,x0+1,H1+.1,z1-41,16.6,.18,39.6,RF);box(b,x0-.2,Y0-.6,z1-.1,54.4,.1,.3,X(GN));
    MT=0;for(const x of[x2+4,x2+7.8,x2+11.6,x2+20.8,x2+24.6,x2+28.4])winQ_(b,x,H1+2,z1,3,6.2,'z',1,X('#e6e4dc'));for(let k=0;k<6;k++)winQ_(b,x2-.1,H1+2,z1-37+k*6,6.2,3,'x',-1,X('#e6e4dc'));
    // one-story offices and living quarters
    wallX(b,xw,x1,z1-1,1,Y0-.6,Y0+12.4,whol,X(BR),'brick');MT=MATS.brick;box(b,x1-1,Y0-.6,zw,1,13,z1-zw-1,X(BR));box(b,xw,Y0-.6,zw,x1-xw,13,1,X(BR));MT=MATS.stone;box(b,xw-.1,Y0+11,zw-.2,x1-xw+.4,2.4,z1-zw+.5,X(LS));box(b,xw+1.1,Y0+13.3,zw+1,x1-xw-2,.2,z1-zw-2,X('#58595a'));box(b,xw+.6,Y0-.6,z1-.1,x1-xw,2.6,.35,X(GN));
    MT=0;for(const h of whol.slice(1))winQ_(b,h[0],h[2],z1-.4,h[1]-h[0],h[3]-h[2],'z',1,X('#cfc7ad'));MT=MATS.metal;box(b,whol[0][0],Y0,z1-.5,3.4,7.2,.2,X(RD));
    for(const q of zb_ST.bays)for(const e of[-q.w/2-1.3,q.w/2+.3]){MT=MATS.stone;box(b,q.x+e,Y0-.6,z1-.1,1,4,.8,X(GN));MT=MATS.paint;cyl(b,[q.x+e+.5,Y0+8.4,z1+.5],[q.x+e+.5,Y0+9.4,z1+.5],.32,.32,X('#d3352a'),0,0,0,8)}MT=MATS.paint;cyl(b,[xw+1.6,Y0+9.2,z1+.05],[xw+1.6,Y0+9.2,z1+.4],1.3,1.3,X('#b3261e'),0,0,0,16);
    MT=MATS.metal;for(const[x,z]of[[x0+30,z0+14],[x0+42,z0+22],[xw+14,zw+10]]){box(b,x,z<0&&x<xw?H1+.2:Y0+13.4,z,5,2.8,5,X('#a9afb1'))}MT=0;signQ(b,'stN',x2+3,xw-3,Y0+14.7,Y0+17.1,z1+.46)},{st:'c'});
  // open: walls cut low, everything inside
  run((x0+x1)/2,(z0+z1)/2,60,9,()=>{const h=Y0+4.4,W=X(BR),IN=X('#cfc9ba'),cut=l=>l.map(q=>[q[0],q[1],q[2],99]);
    wallX(b,x0,xw,z1-1,1,Y0-.6,h,cut(holes),W,'brick');MT=MATS.brick;box(b,x0,Y0-.6,z0,1,h-Y0+.6,z1-z0-1,W);box(b,x0,Y0-.6,z0,54,8.6,1,W);wallZ(b,z0,z1-1,xw-1,1,Y0,h+3.4,[[2,5.4,Y0,Y0+7]],X('#9a978e'),'stone');wallX(b,xw,x1,z1-1,1,Y0-.6,h,whol.map(q=>[q[0],q[1],q[2],99]),W,'brick');MT=MATS.brick;box(b,x1-1,Y0-.6,zw,1,8.4,z1-zw-1,W);box(b,xw,Y0-.6,zw,x1-xw,8.4,1,W);
    const F_=(x,y,z,w,hh,d,c,m='paint',r=.05)=>{MT=MATS[m]||0;RR=r;box(b,x,Y0+.12+y,z,w,hh,d,X(c));RR=0;MT=0};
    // turnout gear rack along the wall
    for(let k=0;k<12;k++){const z=z0+6+k*3.1;F_(xw-3.2,0,z,.12,7,.12,'#c7332a','metal');F_(xw-3.2,6.4,z,2.2,.12,3.1,'#c7332a','metal');F_(xw-2.9,2.2,z+.5,1.5,3.4,2,'#b8965a','cloth',.2);F_(xw-2.95,3.1,z+.45,1.6,.28,2.1,'#dff04a','cloth',.05);F_(xw-2.7,.1,z+.7,1.1,1.1,1.6,'#22211f','rubber',.12);F_(xw-2.8,6.6,z+.7,1.3,.8,1.6,k%5?'#26262a':'#b3261e','paint',.35)}
    // hose rack, workbench, air bottles, extinguishers
    for(let j=0;j<4;j++)for(let k=0;k<4;k++)F_(x0+1.4,.6+j*1.7,z0+3+k*3.2,3,1.1,2.8,['#d9b21f','#cfc7ad','#b3261e','#d9b21f'][(j+k)%4],'cloth',.5);F_(x0+1.2,0,z0+2.6,.2,7.4,13.6,'#6d7376','metal');
    F_(x0+8,0,z0+1.4,12,3,2.6,'#5d646a','metal');F_(x0+7.8,3,z0+1.2,12.4,.2,3,'#8d7047','wx');F_(x0+9,3.2,z0+1.6,1.4,.9,1,'#b3261e');F_(x0+14,3.2,z0+1.6,2.2,.7,1.2,'#2b2f33','metal');
    for(let k=0;k<6;k++){MT=MATS.paint;cyl(b,[x0+24+k*1.1,Y0+.1,z0+2.2],[x0+24+k*1.1,Y0+4.3,z0+2.2],.42,.42,X('#d9c21f'),0,0,0,10);cyl(b,[x0+24+k*1.1,Y0+4.3,z0+2.2],[x0+24+k*1.1,Y0+4.8,z0+2.2],.16,.16,X('#c9cdcf'),0,0,0,8)}F_(x0+32,0,z0+1.4,4,5,3,'#39434a','metal',.1);F_(x0+38,0,z0+1.4,3.4,4,2.6,'#c9cdcf','metal',.1);
    // living quarters: watch office, day room, kitchen, bunks
    const wl=(x,z,w,d,hh=7.6)=>{MT=MATS.stone;box(b,x,Y0+.12,z,w,hh,d,IN);MT=0};wl(xw+10,14,.4,15);wl(xw,13.6,6,.4);wl(xw+9,13.6,x1-xw-10,.4);wl(xw+20,-7,.4,20.6);wl(xw+4,3,.4,0.1);
    F_(xw+1.2,0,18,2.4,2.5,8,'#7a5a3c','wx');F_(xw+1.4,2.5,19,1.2,1.6,2.4,'#17191b');F_(xw+1.4,2.5,22.6,1.2,1.6,2.4,'#17191b');F_(xw+4.6,.9,20.6,1.8,.4,1.8,'#2a2c2f','cloth');F_(xw+4.6,1.3,22.2,1.8,1.9,.3,'#2a2c2f','cloth');
    for(let k=0;k<4;k++){const x=xw+13+k*5.6,z=16.4;F_(x,.4,z,3.6,1.1,3.6,'#5b3a2a','cloth',.3);F_(x,1.2,z+2.9,3.6,2.2,.8,'#5b3a2a','cloth',.25);F_(x-.4,.6,z,.6,1.7,3.6,'#5b3a2a','cloth',.2);F_(x+3.4,.6,z,.6,1.7,3.6,'#5b3a2a','cloth',.2)}F_(xw+18,2.4,28.4,8,4.2,.3,'#101214','glass');
    F_(xw+1,0,-6.8,14,3,2.4,'#8a6644','wx');F_(xw+.9,3,-6.9,14.2,.16,2.6,'#d9d6cc','stone');F_(xw+15.2,0,-6.8,3.2,6.4,2.8,'#c9cdcf','metal');F_(xw+5,3.1,-6.6,3,.2,2,'#1b1d1f','metal');F_(xw+4,2.4,4,10,.25,4,'#7a5a3c','wx',.1);for(const x of[5,12.6])F_(xw+x,0,5.8,.5,2.4,.5,'#2a2c2f','metal');for(let k=0;k<4;k++)for(const z of[2,9])F_(xw+4.6+k*2.4,0,z,1.4,1.6,1.4,'#33414a','cloth',.1);
    for(let k=0;k<4;k++){const z=-6+k*4.8;F_(x1-9,.9,z,7,.9,3.4,'#33414a','cloth',.2);F_(x1-9,.2,z,7.2,.7,3.4,'#6b4a2f','wx');F_(x1-3.4,1.7,z+.5,1.6,.5,2.4,'#eceae4','cloth',.2);F_(x1-1.8,0,z,.4,3,3.4,'#6b4a2f','wx')}
    // the pole nobody uses any more, and the flag
    MT=MATS.chrome;cyl(b,[x0+20.6,Y0,z0+7],[x0+20.6,Y0+15,z0+7],.16,.16,X('#d9b84a'),0,0,0,10);MT=MATS.rubber;box(b,x0+18.9,Y0+.12,z0+5.3,3.4,.3,3.4,X('#23272a'));MT=0},{st:'o'})}
// rig sitting in its bay
const inBay=q=>{const r=rigOf(q.k);return !r||r.bay===q};
const bayAt=q=>{const r=rigOf(q.k);return r&&r.bay===q?[r.x,r.z,r.yaw]:[q.x,q.z,0]};
function stationStep(dt){if(!ACAD())return;
  const near=camM!=='in'&&orb.z<1.35&&orb.tx>zb_ST.x-6&&orb.tx<stX1+6&&orb.tz>zb_ST.z0-8&&orb.tz<zb_ST.z1+16,w=zb_ST.pin??near;if(w!==zb_ST.open){zb_ST.open=w;shAge=99}
  for(const q of zb_ST.bays){const r=rigOf(q.k),out=r&&r.bay===q;const dw=out||r&&r.outT>0?1:0;q.door=clamp(q.door+(dw?1:-1)*dt/2.2,0,1);const hook=!r;q.ex=clamp(q.ex+(hook?dt/1.6:-dt/.9),0,1);q.cd=clamp(q.cd+(hook?dt/1.6:-dt/.35),0,1);if(r&&!out&&r.outT>0)r.outT-=dt}
  if(FO.on){FO.t+=dt;const T_=FO.t,k=clamp(T_/18,0,1)*(T_>58?Math.max(0,1-(T_-58)/8):1);if(Math.random()<dt*(6+30*k)){const x=-25.6+rnd(.6),z=-23+rnd(2.6,-2.6);puff(0,x,G0+6.6+rnd(1.2),z,rnd(4,2),rnd(3,1.4),rnd(1,-1),rnd(2,1.2),rnd(2.4,1.4),rnd(3.4,2),.5+.4*k,.35+.5*k,0)}
    if(T_>3)for(let n=0;n<2;n++)if(Math.random()<dt*16)puff(1,-33+rnd(3,-1.5),G0+1.6+rnd(1.2),-23.4+rnd(2,-2),rnd(.8,-.8),rnd(7,4),rnd(.6,-.6),rnd(1.7,1),rnd(1.2,.5),rnd(.8,.5),1,0,0,rnd(1,.6));if(T_>12&&Math.random()<dt*46*k)puff(1,rnd(-27,-32-24*k),G0+rnd(8,6.8-2*k),-23+rnd(3,-3),rnd(6,2),rnd(1.4),rnd(1,-1),rnd(1.5,.8),rnd(1.2,.5),rnd(.9,.5),1,0,0,rnd(1,.5));if(T_>26&&k>.6&&Math.random()<dt*26)puff(1,-26+rnd(1),G0+rnd(8,5.6),-23+rnd(3,-3),rnd(9,5),rnd(5,2),rnd(1.4,-1.4),rnd(1.9,1),rnd(1.6,.8),rnd(.8,.45),1,0,0,rnd(1,.6));
    for(const[t,s]of[[2,'Flashover container: the crib is lit. Watch the smoke bank down from the ceiling.'],[14,'Flame is finding its way into the smoke layer. That is rollover starting.'],[27,'Rollover is running to the door. Everything below it is heating up.'],[42,'A short pulse at the ceiling cools the layer. Too much steam and it banks down on the crew.'],[62,'Container is venting. Demo is done.']])if(T_>=t&&T_-dt<t)say(s,'',0,4);if(T_>68)FO.on=false}}
// lights from the container when it is going
function acadGlow(){if(FO.on&&FO.t>12)extL.push([-31,G0+5,-23,Math.min(1.25,.3+FO.t*.02)])}
// driving out: straight onto the apron, round the turn, then down the road to the parking spot
function bayOut(r,dt){const q=r.bay,pz=parkZ(),blk_=rigs.some(o=>o!==r&&o.st==='on'&&Math.abs(o.z-pz)<8&&o.x<q.x&&o.x+o.L>r.px+r.L),zE=blk_?pz+10.8:pz,R=clamp(q.x-r.px-1,12,26);r.yaw??=0;r.bt=(r.bt||0)+dt;if(r.bt<2.4){r.v=0;return}
  // one at a time: the rig going farthest leaves first, and nobody pulls out in front of traffic
  if(!(r.bs>0)&&rigs.some(o=>o!==r&&(o.bay?o.bs>0||o.px<r.px:o.st!=='on'&&o.st!=='away'&&o.x>q.x-75&&o.x<q.x+Math.max(130,(o.v||0)*5.5)&&o.z>55))){r.v=0;return}
  if(r.zE==null){r.zE=zE;r.R_=R}const zs=r.zE-r.R_,L1=zs-q.z,L2=r.R_*Math.PI/2;r.v+=clamp(17*RSPD[r.sp??1]-r.v,-20*dt,8*dt);r.bs=(r.bs||0)+Math.max(.5,r.v)*dt;const s=r.bs;
  if(s<L1){r.x=q.x;r.z=q.z+s;r.yaw=0}else if(s<L1+L2){const a=(s-L1)/r.R_;r.x=q.x-r.R_+r.R_*Math.cos(a);r.z=zs+r.R_*Math.sin(a);r.yaw=-a}else{r.x=q.x-r.R_-(s-L1-L2);r.z=r.zE;r.yaw=-Math.PI/2;r.bay=null;r.outT=0}}
function stationDraw(U,dr){if(!ACAD())return;for(const q of zb_ST.bays)if(!rigOf(q.k)){const d=RIGS[q.k];dr(d.m,q.x,G0+.1,q.z,0,rigTint(d.m));if(d.dec)dr(d.dec,q.x,G0+.1,q.z,0);dgDraw(dr,U,d.m,q.x,G0+.1,q.z,0);if(q.k==='lad'){dr('ljs',q.x,G0+.1,q.z,0);const T_=rp({x:q.x,z:q.z,yaw:0},0,0,0);ladBed(U,dr,q)}}}
function ladBed(U,dr,q){if(typeof aerBed==='function')aerBed(U,dr,q)}
// doors, exhaust hose, shore power: the parts that move
function stationLive(b){if(!ACAD())return;const X=hex,Y0=G0,z1=zb_ST.z1;
  for(const q of zb_ST.bays){const n=6,h=q.h/n,up=q.door*q.h,C=X('#a12a22');MT=MATS.paint;for(let k=0;k<n;k++){const y=k*h+up;if(zb_ST.open&&y>4.2||y>q.h-.2)continue;const hh=Math.min(h-.08,(zb_ST.open?4.4:q.h)-y);if(hh<.1)continue;RR=.04;box(b,q.x-q.w/2+.1,Y0+y,z1-.75,q.w-.2,hh,.28,C);RR=0;if(k===2){MT=MATS.glass;for(const e of[-4.6,-1.4,1.8])box(b,q.x+e,Y0+y+.5,z1-.45,2.8,Math.min(1.3,hh-.3),.06,X('#5b6b74'));MT=MATS.paint}}MT=0;
    if(!zb_ST.open&&q.door<.05)continue;const lift=zb_ST.open||true;if(!lift)continue;const[rx,rz]=bayAt(q),here=inBay(q)&&Math.abs(rz-q.z)<1.5;
    // exhaust: rail, trolley, hose down to the tailpipe on the officer side, just ahead of the rear axle
    const ex=q.x-5.9,L_=RIGS[q.k].L,tz=q.z-L_*.36,ty=Y0+1.7,top=Y0+13.6;MT=MATS.metal;box(b,ex-.18,top,zb_ST.z0+6,.36,.4,z1-zb_ST.z0-9,X('#9aa1a5'));box(b,ex-.4,top-.5,tz-.7,.8,.5,1.4,X('#d9b21f'));
    const e=q.ex*q.ex*(3-2*q.ex),end=[lerp(ex-.1,q.x-(q.k==='med'?3.7:4.1),e),lerp(Y0+7.4,ty,e),tz+lerp(0,.2,e)],mid=[ex-.8*e-.1,lerp(Y0+10.4,Y0+4.4,e),tz+lerp(0,-1.4,e)];MT=MATS.rubber;let p=[ex,top-.4,tz];for(let k=1;k<=12;k++){const t=k/12,u_=1-t,s=[0,1,2].map(j=>u_*u_*[ex,top-.4,tz][j]+2*u_*t*mid[j]+t*t*end[j]);cyl(b,p,s,.36,.36,X(k%2?'#d9691f':'#c25a18'),0,0,0,8);p=s}MT=MATS.metal;cyl(b,p,[p[0]+.9*e,p[1]-.5*(1-e),p[2]],.42,.34,X('#23272a'),0,0,0,8);
    // shore power: reel on the ceiling, yellow cord to the plug behind the driver door
    const cx=q.x+6.2,cz=q.z+L_*.42,c=q.cd*q.cd*(3-2*q.cd);MT=MATS.paint;cyl(b,[cx-.4,top,cz],[cx+.4,top,cz],.75,.75,X('#c7332a'),0,0,0,12);const P1=[lerp(cx,q.x+(q.k==='med'?3.7:4.12),c),lerp(Y0+8.4,Y0+5.6,c),cz],P0=[cx,top-.7,cz],Pm=[cx+.2,lerp(Y0+10,Y0+4.6,c),cz];MT=MATS.rubber;p=P0;for(let k=1;k<=9;k++){const t=k/9,u_=1-t,s=[0,1,2].map(j=>u_*u_*P0[j]+2*u_*t*Pm[j]+t*t*P1[j]);cyl(b,p,s,.11,.11,X('#e3c21f'),0,0,0,6);p=s}MT=0;box(b,p[0]-.2,p[1]-.25,p[2]-.2,.4,.5,.4,X('#1b1d1f'))}
  MT=0;RR=0}
// tapping things on the yard
function acadTap(o,d){if(!ACAD())return false;const g=groundHit(o,d);let hitS=false;for(let y=0;y<30&&!hitS;y+=3){const t=(G0+y-o[1])/d[1];if(t<=0)continue;const p=[o[0]+d[0]*t,0,o[2]+d[2]*t];if(p[0]>zb_ST.x&&p[0]<(y>13?zb_ST.x+54:stX1)&&p[2]>(y>17?zb_ST.z1-40:zb_ST.z0)&&p[2]<zb_ST.z1)hitS=true}
  if(hitS&&!(crewOn&&(SEL.men.size||SEL.rig))){zb_ST.pin=!zb_ST.open;shAge=99;if(zb_ST.pin)lookAtQ(142,2,{z:isoZ()*1.15});say(zb_ST.pin?'Station 1. Rigs are on the exhaust system and shore power. Both let go when they roll out. Tap again to put the roof back.':'Roof is back on.','',0,3);if(!zb_ST.pin)setTimeout(()=>{zb_ST.pin=null},900);return true}
  if(g&&g[0]>-68&&g[0]<-24&&g[2]>-30&&g[2]<-14){if(FO.on){FO.on=false;say('Flashover demo stopped.')}else{FO.on=true;FO.t=0;lookAtQ(-36,-14,{z:isoZ()*.8});say('Lighting the crib in the flashover container.','',0,2)}return true}return false}
