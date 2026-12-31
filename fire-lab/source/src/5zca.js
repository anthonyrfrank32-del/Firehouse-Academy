/* =====================================================================
   THE OTHER CALLS, PART 1: WHAT IS ON THE SCENE. Cones, cribbing, rescue
   tools, detectors, hazmat suits, decon, drums, the stretcher and the
   rest of what comes off the rigs.
   ===================================================================== */
if(!MKP){const b={d:F32(42000*BST),n:0},base=actB.n,put=(n,f)=>{const n0=b.n;MT=0;RR=0;f();MT=0;RR=0;MESH[n]=[base+n0,b.n-n0]},hx=c=>typeof c==='string'?Hx(c):c;
const S5=[];{const p=(i,j)=>{const x=i/6*6.2832,y=j/4*3.14159;return[Math.cos(x)*Math.sin(y),Math.cos(y),Math.sin(x)*Math.sin(y)]};for(let i=0;i<6;i++)for(let j=0;j<4;j++){if(j)S5.push(p(i,j),p(i+1,j+1),p(i+1,j));if(j<3)S5.push(p(i,j),p(i,j+1),p(i+1,j+1))}}
const el=(x,y,z,rx,ry,rz,c,m='cloth')=>{c=hx(c);for(const q of S5){const n=[q[0]/rx,q[1]/ry,q[2]/rz],l=1/Math.hypot(...n);vput(b,x+q[0]*rx,y+q[1]*ry,z+q[2]*rz,n[0]*l,n[1]*l,n[2]*l,c,0,0,2*(MATS[m]||0))}},
 lg=(A,B,r0,r1,c,m='metal',n=6)=>{MT=MATS[m]||0;cyl(b,A,B,r0,r1,hx(c),0,0,0,n);MT=0},
 bb=(x,y,z,X,Y,Z,c,m='paint',r=0)=>{MT=MATS[m]||0;RR=r;obb(b,[x,y,z],[X,0,0],[0,Y,0],[0,0,Z],hx(c));RR=0;MT=0},
 bt=(x,y,z,X,Y,Z,a,c,m='paint')=>{const C=Math.cos(a),S=Math.sin(a);MT=MATS[m]||0;obb(b,[x,y,z],[X,0,0],[0,Y*C,Y*S],[0,-Z*S,Z*C],hx(c));MT=0};
const red='#b3231b',blk='#1d1f21',mtl='#aeb4b6',yel='#e2bd16',wd='#b48f5a',wht='#e9ebe8';
/* on the road */
put('polD',()=>{for(const s of[-1,1]){bb(s*3.02,1.98,-.25,.03,.72,2.75,wht,'car');bb(s*3.05,2.03,-.25,.03,.13,2.75,'#2f5f9a','paint')}bb(0,4.80,-.6,1.95,.1,.34,'#15171a','rubber');bb(1.0,5.04,-.6,.95,.19,.32,'#b3170f','glass');bb(-1.0,5.04,-.6,.95,.19,.32,'#1d3f9a','glass');bb(0,5.06,-.6,.12,.2,.33,'#d9dcdb','chrome');bb(0,1.5,7.62,1.7,.62,.1,'#15171a','rubber');for(const s of[-1,1])bb(s*1.1,1.7,7.68,.12,.95,.12,'#15171a','rubber')});
put('cone',()=>{bb(0,.07,0,.55,.07,.55,'#1f2022','rubber');lg([0,.1,0],[0,.85,0],.36,.25,'#e4581c','paint',8);lg([0,.85,0],[0,1.25,0],.25,.19,wht,'paint',8);lg([0,1.25,0],[0,2.2,0],.19,.08,'#e4581c','paint',8)});
put('flar',()=>{lg([0,.12,0],[1.5,.12,0],.07,.07,'#c4271c','paint',6);MT=MATS.emit;ellQ(1.62,.16,.17);MT=0});
function ellQ(x,y,r){for(const q of S5)vput(b,x+q[0]*r,y+q[1]*r,q[2]*r,...q,[1.8,.35,.18],0,0,2*MATS.emit)}
put('crib',()=>{for(let k=0;k<4;k++)for(const s of[-1,1])k&1?bb(s*.62,.17+k*.33,0,.17,.165,.9,'#c2a067','wx'):bb(0,.17+k*.33,s*.62,.9,.165,.17,'#ad8a52','wx')});
put('step',()=>{for(let k=0;k<4;k++)bb(0,.15+k*.29,-.55+k*.37,.3,.145,.95-k*.24,k&1?'#d8c22a':'#2a2d2f','rubber')});
put('strt',()=>{lg([0,0,0],[0,3.6,-1.5],.12,.12,red,'paint',8);lg([0,2.0,-.83],[0,4.6,-1.92],.08,.08,mtl,'metal',8);bb(0,.05,0,.45,.05,.45,blk,'metal');lg([0,.1,.1],[0,.1,-1.9],.04,.04,'#d8a01c','cloth',4)});
/* rescue tools. Held along z, the working end out front */
put('spr',()=>{lg([0,0,-1.1],[0,0,.1],.2,.22,red,'paint',9);bb(0,0,-1.2,.2,.2,.16,blk,'metal');lg([-.3,.32,-.5],[.3,.32,-.5],.05,.05,blk,'rubber',5);for(const s of[-1,1]){lg([s*.27,.02,-.6],[s*.27,.32,-.5],.04,.04,blk,'rubber',5);lg([s*.1,0,.15],[s*.34,0,.75],.13,.1,mtl,'metal',6);lg([s*.34,0,.75],[s*.08,0,1.55],.1,.04,mtl,'metal',6)}});
put('cutt',()=>{lg([0,0,-1.1],[0,0,.15],.2,.22,red,'paint',9);bb(0,0,-1.2,.2,.2,.16,blk,'metal');lg([-.3,.32,-.5],[.3,.32,-.5],.05,.05,blk,'rubber',5);for(const s of[-1,1]){lg([s*.27,.02,-.6],[s*.27,.32,-.5],.04,.04,blk,'rubber',5);lg([s*.06,0,.15],[s*.34,0,.6],.13,.12,'#7e8689','metal',6);lg([s*.34,0,.6],[s*.12,0,1.12],.12,.05,'#7e8689','metal',6)}});
put('ram',()=>{lg([0,0,-1.2],[0,0,.5],.17,.17,red,'paint',9);lg([0,0,.5],[0,0,1.5],.1,.1,'#d6dadb','chrome',8);for(const z of[-1.25,1.55])bb(0,0,z,.2,.2,.06,blk,'metal')});
put('abag',()=>{bb(0,.16,0,1.1,.14,1.1,'#26282b','rubber',.05);bb(0,.31,0,.5,.02,.12,yel);bb(0,.31,0,.12,.02,.5,yel);lg([1.1,.16,.4],[2.6,.06,1.2],.06,.06,'#c4321f','rubber',5)});
put('skey',()=>{lg([0,0,0],[0,4.2,0],.06,.06,mtl,'metal',6);lg([-.75,4.2,0],[.75,4.2,0],.06,.06,mtl,'metal',6)});
put('brom',()=>{lg([.3,4.2,1],[.1,.35,3.1],.05,.05,wd,'wx',5);bb(.1,.24,3.2,.95,.17,.13,'#7a2b1e','cloth')});
put('dabs',()=>{lg([0,.04,0],[0,.09,0],1.6,1.3,'#b9a27a','stone',11);for(const[x,z,r]of[[.7,.9,.7],[-1,.2,.6],[.3,-1.1,.65]])lg([x,.04,z],[x,.13,z],r,r*.6,'#c5b08a','stone',8)});
put('tarp',()=>{bb(0,.03,0,4.2,.03,2.6,'#2f5f9a','cloth');for(const s of[-1,1])bb(s*4.0,.07,0,.08,.012,2.6,'#c9cfd2','cloth');bb(-3.1,.3,1.2,.5,.28,.4,'#26282b','metal',.06);bb(-3.1,.62,1.2,.4,.05,.3,red)});
put('bagO',()=>{bb(0,.75,0,.5,.72,.32,'#c9b78e','cloth',.1);bb(0,.8,.325,.34,.3,.01,'#2d6b3f')});
/* detectors */
const probe=(c,s,o={})=>{bb(0,0,0,.1,.055,.17,c,'paint',.03);bb(0,.06,.03,.068,.01,.07,s,'glass');bb(0,.055,-.09,.05,.012,.03,blk,'rubber');if(o.w)lg([0,0,.16],[0,-.05,o.w],.018,.012,mtl,'metal',5);if(o.d)lg([0,-.02,.3],[0,.02,.3],.2,.2,yel,'paint',9)};
put('g4',()=>probe('#d9c81d','#9fc6b1'));put('cgd',()=>probe('#c4432a','#a8c0a8',{w:.75}));put('pid',()=>probe('#3d5f8c','#b7d3c8',{w:.42}));put('rad',()=>probe('#dcae1a','#c5cfb4',{d:1}));put('lzr',()=>{bb(0,.05,.04,.055,.06,.17,'#d9a01c','paint',.02);bb(0,-.1,-.06,.045,.12,.05,blk,'rubber')});put('php',()=>{bb(0,0,.1,.05,.005,.28,'#efe9cf');bb(0,.004,.3,.05,.005,.08,'#c94a3a')});
// clear wraparound safety glasses, in the frame of the head, and a road vest in the frame of the chest
put('sgls',()=>{for(const s of[-1,1]){bb(s*.105,.045,.318,.092,.056,.012,'#d5e8ee','glass');bb(s*.215,.05,.262,.012,.05,.052,'#d5e8ee','glass');lg([s*.225,.085,.29],[s*.262,.06,-.02],.013,.011,'#15171a','rubber',4)}bb(0,.104,.322,.2,.011,.013,'#15171a','rubber');bb(0,.03,.33,.018,.02,.012,'#15171a','rubber')});
put('rvst',()=>{const R=[[.22,.67,.50],[.62,.68,.50],[.74,.69,.505],[1.12,.71,.505],[1.24,.71,.50],[1.62,.64,.45],[1.88,.44,.34]],n=12;for(let i=0;i<6;i++)for(let k=0;k<n;k++){const P_=(q,j)=>{const a=j/n*6.2832;return[Math.cos(a)*q[1],q[0],Math.sin(a)*q[2]]},N=j=>{const a=j/n*6.2832,x=Math.cos(a)/.7,z=Math.sin(a)/.5,l=Math.hypot(x,z);return[x/l,0,z/l]},sv=i===1||i===3,c=hx(sv?'#dfe3e4':'#cfe024'),A=P_(R[i],k),B=P_(R[i],k+1),C=P_(R[i+1],k+1),D=P_(R[i+1],k);for(const[p,j]of[[A,k],[C,k+1],[B,k+1],[A,k],[D,k],[C,k+1]])vput(b,...p,...N(j),c,0,0,2*(sv?MATS.trm:MATS.cloth))}});
put('tic',()=>{bb(0,.04,.02,.12,.16,.10,'#d9b81c','paint',.03);bb(0,.05,-.09,.095,.075,.012,'#8fd0ff','glass');bb(0,-.2,-.02,.045,.13,.05,blk,'rubber');lg([0,.06,.12],[0,.06,.2],.055,.06,blk,'rubber',7)});
// a 24 foot ladder, bedded, carried on edge
put('lcar',()=>{for(const y of[-.72,.72])for(const x of[-.1,.1])lg([x,y,-7],[x,y,7],.055,.055,x>0?'#c9cfd2':'#aab1b4','metal',4);for(let k=0;k<11;k++)lg([0,-.72,-6.4+k*1.27],[0,.72,-6.4+k*1.27],.05,.05,'#c9cfd2','metal',4)});
put('bino',()=>{for(const s of[-1,1])lg([s*.12,0,-.12],[s*.13,0,.26],.085,.11,blk,'rubber',7);bb(0,.02,.02,.06,.05,.09,blk,'rubber')});
/* moving a patient */
put('bkb',()=>{bb(0,.1,0,.68,.05,3.05,'#e2841c','paint',.03);for(const z of[-2.3,-.6,1.1,2.4])bb(0,.17,z,.7,.012,.09,blk,'cloth')});
const strB=(y,o={})=>{bb(0,y,-.1,.84,.14,2.9,'#24272b','cloth',.06);bt(0,y+.42,-2.3,.8,.1,.95,-.55,'#24272b','cloth');for(const s of[-1,1]){lg([s*.92,y-.18,-3.1],[s*.92,y-.18,3.0],.06,.06,'#d9b51a','paint',5);lg([s*.92,y+.35,-1.2],[s*.92,y+.35,.9],.04,.04,mtl,'metal',4);for(const z of[-1.2,.9])lg([s*.92,y-.1,z],[s*.92,y+.35,z],.03,.03,mtl,'metal',4);lg([s*.7,.42,-2.3],[s*.7,y-.2,1.9],.07,.07,'#d9b51a','paint',5);lg([s*.7,y-.2,-2.1],[s*.7,.42,2.3],.07,.07,'#d9b51a','paint',5);for(const z of[-2.4,2.4])lg([s*.62,.36,z],[s*.8,.36,z],.36,.36,'#17181a','rubber',9)}lg([-.92,y-.18,3.0],[.92,y-.18,3.0],.06,.06,'#d9b51a','paint',5);lg([-.92,y-.18,-3.1],[.92,y-.18,-3.1],.06,.06,'#d9b51a','paint',5);for(const z of[-1.1,.2,1.6])if(o.st)bb(0,y+.62,z,.72,.03,.1,'#c8451f','cloth')};
put('strc',()=>strB(2.55));put('strl',()=>strB(1.05));
put('stch',()=>{bb(0,1.55,.1,.75,.08,.7,'#d9881c','cloth');bt(0,2.75,-.75,.75,1.15,.06,-.12,'#d9881c','cloth');for(const s of[-1,1]){lg([s*.8,.35,-.85],[s*.8,4.2,-.95],.05,.05,mtl,'metal',5);lg([s*.8,1.5,-.7],[s*.8,1.5,1.0],.05,.05,mtl,'metal',5);lg([s*.8,1.5,1.0],[s*.8,.2,1.25],.05,.05,mtl,'metal',5);lg([s*.72,.35,-.85],[s*.88,.35,-.85],.34,.34,'#17181a','rubber',8);lg([s*.72,.18,1.25],[s*.88,.18,1.25],.18,.18,'#17181a','rubber',7)}lg([-.8,4.2,-.95],[.8,4.2,-.95],.05,.05,blk,'rubber',5)});
put('mega',()=>{bb(0,.06,0,1.35,.03,3.3,'#2e5f9a','cloth');for(const s of[-1,1])for(const z of[-2.6,-1.1,.5,2])bb(s*1.45,.09,z,.14,.03,.28,blk,'cloth')});
/* hazmat */
const drum=(c,y0=0,r=1,h=2.9)=>{lg([0,y0,0],[0,y0+h,0],r,r,c,'metal',12);for(const y of[.04,.33,.66,.97])lg([0,y0+h*y-.04,0],[0,y0+h*y+.04,0],r*1.05,r*1.05,c,'metal',12)};
put('drum',()=>{drum('#2b5688');bt(0,1.5,1.0,.36,.36,.02,0,wht)});put('drmy',()=>{lg([0,.02,0],[0,3.5,0],1.3,1.3,'#e0bb1b','paint',12);lg([0,3.3,0],[0,3.65,0],1.38,1.38,'#e0bb1b','paint',12);bb(0,1.8,1.31,.42,.42,.02,wht)});
put('drml',()=>{lg([-1.45,1,0],[1.45,1,0],1,1,'#2b5688','metal',12);for(const x of[-1.42,-.5,.5,1.42])lg([x-.04,1,0],[x+.04,1,0],1.05,1.05,'#2b5688','metal',12)});
put('plug',()=>{el(0,0,0,.26,.26,.3,'#c96a22','rubber')});
put('dcon',()=>{for(const[x,z,X,Z]of[[0,3.4,3.4,.2],[0,-3.4,3.4,.2],[3.4,0,.2,3.4],[-3.4,0,.2,3.4]])bb(x,.4,z,X,.4,Z,'#2f6fb0','cloth',.1);bb(0,.06,0,3.3,.05,3.3,'#3f82c4','cloth');for(const s of[-1,1]){lg([s*2.2,0,0],[s*2.2,7.6,0],.12,.12,'#e3b91d','paint',7);for(const y of[2.2,4.2,6.2])lg([s*2.2,y,0],[s*1.8,y,0],.07,.05,mtl,'metal',5)}lg([-2.2,7.6,0],[2.2,7.6,0],.12,.12,'#e3b91d','paint',7);for(const x of[-1,0,1])lg([x,7.6,0],[x,7.2,0],.06,.12,mtl,'metal',6)});
/* the suit: fully covered, big hood, the air pack is underneath */
const su='#b7c62c',sg='#25282a',suit=(p,f)=>{const go=p==='w',a=f/4*6.2832,bob=go?Math.abs(Math.sin(a))*.07:0,kn=p==='n',hy=kn?1.75:3.0+bob,sy=kn?3.45:4.72+bob;
  for(const s of[-1,1]){const t=go?Math.sin(a)*.45*s:0,h=[s*.32,hy,0],k=kn?s>0?[.36,1.55,1.35]:[-.36,.35,.5]:[s*.34,hy-1.42*Math.cos(t),1.42*Math.sin(t)],e=kn?s>0?[.36,.3,1.3]:[-.36,.3,-1.0]:[s*.34,k[1]-1.32*Math.cos(t-(go?Math.max(0,Math.cos(a)*s)*.75:0)),k[2]+1.32*Math.sin(t-(go?Math.max(0,Math.cos(a)*s)*.75:0))];lg(h,k,.42,.34,su,'paint',7);lg(k,e,.34,.3,su,'paint',7);bb(e[0],e[1]-.12,e[2]+.18,.24,.2,.5,'#d9a516','rubber',.05);
    const S=[s*.78,sy-.1,0],E=kn?[s*.85,sy-.95,.6]:[s*.92,sy-1.0*Math.cos(-t*.8),.05-1.0*Math.sin(t*.8)],W=kn?[s*.4,sy-1.5,1.45]:[s*.82,E[1]-.75,E[2]+.55];lg(S,E,.32,.26,su,'paint',7);lg(E,W,.26,.2,su,'paint',7);el(...W,.17,.2,.17,sg,'rubber')}
  el(0,(hy+sy)/2+.05,-.05,.86,(sy-hy)*.62+.25,.72,su,'paint');el(0,sy-.5,-.55,.55,1.05,.5,su,'paint');el(0,hy+.1,0,.72,.6,.6,su,'paint');el(0,sy+.75,.02,.62,.85,.62,su,'paint');bb(0,sy+.92,.55,.4,.3,.12,'#20262b','glass',.06)};
for(let k=0;k<4;k++)put('zw'+k,()=>suit('w',k));put('zws',()=>suit('s',0));put('zwn',()=>suit('n',0));
/* roads and yards */
const leaf=(x,y,z,r,c)=>el(x,y,z,r,r*.8,r,c,'straw');
for(const[k,x0,x1,r]of[[0,-9.5,-2.6,1.05],[1,-2.4,4.6,.85],[2,4.8,12.5,.6]])put('trd'+k,()=>{lg([x0,1.0-.12*k,0],[x1,.95-.14*k,.15*k],r,r*.86,'#5f4a36','bark'in MATS?'bark':'wx',9);if(k)for(let j=0;j<6*k;j++){const u=j/(6*k),x=x0+(x1-x0)*u,s=j&1?1:-1,z=s*(1.7+(j*7%5)*.55),y=1.4+(j*3%4)*.7;lg([x,1,0],[x+1.1,y,z],.17,.09,'#5f4a36','wx',4);leaf(x+1.4,y+.3,z*1.08,1.25+(j%3)*.28,['#4f7434','#5d8238','#456a30'][j%3])}else lg([x0-.2,1.0,0],[x0,1.0,0],1.0,1.05,'#c9a877','wx',9)});
put('upol',()=>{const A=.2;lg([0,0,0],[Math.sin(A)*11,Math.cos(A)*11,0],.48,.44,'#6b573f','wx',8);lg([Math.sin(A)*11,Math.cos(A)*11,0],[Math.sin(A)*31,Math.cos(A)*31,0],.44,.34,'#6b573f','wx',8);lg([Math.sin(A)*28,Math.cos(A)*28,-4],[Math.sin(A)*28,Math.cos(A)*28,4],.18,.18,'#5d4b36','wx',5);lg([Math.sin(A)*22+.7,Math.cos(A)*22,0],[Math.sin(A)*22+1.2,Math.cos(A)*22+2.6,0],.75,.75,'#8d9496','metal',9)});
put('uplo',()=>{lg([0,0,0],[0,32,0],.48,.34,'#6b573f','wx',8);lg([0,28.6,-4],[0,28.6,4],.18,.18,'#5d4b36','wx',5);lg([.95,21,0],[.95,24,0],.8,.8,'#8d9496','metal',10);for(const z of[-3.4,0,3.4])lg([0,28.7,z],[0,29.3,z],.12,.09,'#6f3a2a','paint',5)});
put('mhol',()=>{lg([0,.0,0],[0,.03,0],1.6,1.6,'#4a4c4d','metal',14);lg([0,.02,0],[0,.05,0],1.32,1.32,'#0a0b0c','stone',14)});put('mhcv',()=>{lg([0,0,0],[0,.18,0],1.3,1.3,'#5d6163','metal',14);for(let k=0;k<4;k++)bb((k&1?.5:-.5),.185,(k&2?.5:-.5),.22,.012,.22,'#3c3f41','metal')});
put('mexc',()=>{for(const s of[-1,1])bb(s*2.0,.7,0,.6,.7,3.1,blk,'rubber',.2);bb(0,1.8,0,1.6,.35,1.9,'#3a3d40','metal');bb(0,3.1,-.9,1.7,1.0,1.7,yel,'paint',.15);bb(0,5.2,.1,1.35,1.5,1.35,'#23292d','glass',.08);bb(0,6.8,.1,1.5,.12,1.5,yel);lg([.2,3.2,1.6],[.2,7.2,4.6],.42,.36,yel,'paint',5);lg([.2,7.2,4.6],[.2,3.0,8.1],.36,.26,yel,'paint',5);lg([.2,4.6,2.0],[.2,6.6,4.4],.13,.1,'#c9ced0','chrome',5);lg([.2,7.5,5.0],[.2,4.4,7.6],.12,.1,'#c9ced0','chrome',5);bt(.2,2.0,8.0,.75,.75,.5,.35,'#6a6e70','metal');bb(0,.7,-3.7,2.4,.55,.15,yel)});
put('pllt',()=>{for(let k=0;k<5;k++)bb(-1.5+k*.75,.42,0,.28,.05,1.6,wd,'wx');for(const z of[-1.45,0,1.45])bb(0,.2,z,1.75,.17,.14,'#96754a','wx')});
put('lumb',()=>{for(let k=0;k<6;k++){const a=k*.52-1.3,C=Math.cos(a),S=Math.sin(a);MT=MATS.wx;obb(b,[k*.5-1.2,.12+(k%2)*.16,k*.3-.8],[C*4,0,S*4],[0,.09,0],[-S*.24,0,C*.24],hx(k%2?wd:'#c9a66c'));MT=0}});
put('sofa',()=>{bb(0,.75,0,3.2,.5,1.3,'#5d6a58','cloth',.12);bb(0,1.7,-1.1,3.2,.9,.35,'#5d6a58','cloth',.12);for(const s of[-1,1])bb(s*3.0,1.2,0,.35,.75,1.3,'#546150','cloth',.12)});
put('dumb',()=>{bb(0,.5,0,1.1,.5,1.1,'#2f3336','metal',.05);lg([0,1,0],[0,1.25,0],1.1,.9,'#6d7376','metal',10);MT=MATS.emit;MT=0});
if(base+b.n>actB.cap)console.warn('scene gear does not fit',base,b.n,actB.cap);if(b.ov)console.warn('scene gear overflow',b.n);gl.bindBuffer(gl.ARRAY_BUFFER,actB.vb);gl.bufferSubData(gl.ARRAY_BUFFER,base*BST*4,b.d,0,b.n*BST);actB.n+=b.n}
if(!MKP){GPU.kept.set('act',actB);GPU.kept.set('mesh',{...MESH});GPU.kept.set('pose',POSE);GPU.kept.set('card',CARD)}
