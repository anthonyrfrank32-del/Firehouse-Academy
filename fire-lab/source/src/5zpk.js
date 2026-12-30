/* =====================================================================
   THE PARK. Timberline State Forest runs on south past Logging Road:
   mountains along the bottom of the map, hill country between dirt roads,
   open meadows, a blacktop parkway to the visitor center, a lake,
   overlooks, hikers and wild animals. One lot on the parkway is kept
   empty for the two bay forestry station that goes there later.
   ===================================================================== */
// column, street, how far along, how far back, half width, depth
// the overlooks, then the second fire tower. No trees or rocks right at these
const OVK=[[1500,8872,2.9],[2075,8705,.4],[7900,8668,2.6],[470,8850,-2.2],[7836,8720,0],[430,-365,.5],[1420,-432,.4]];
const RSV={c:10,r:32,x:330,set:88,w:88,d:78};
{const B=K_,set=o=>Object.assign(kC,o),v3=a=>a[kC.v%a.length],rod=(b,A,C,r,c,m='wx',n=6)=>{MT=MATS[m]||0;cyl(b,A,C,r,r,kH(c),0,0,0,n);MT=0};
/* broken rock: rings of uneven corners with flat faces between them */
const crag=(x,z,R,H,c,n=7,b=KB_.m,sq=1)=>{const col=kH(c),ring=(y,r,j)=>Array.from({length:n},(_,k)=>{const a=(k+Rn(.5)-.25)/n*6.2832,q=r*(1-j+Rn(j*2));return[x+Math.cos(a)*q,y+Rn(.12*H)-.06*H,z+Math.sin(a)*q*sq]}),L=[ring(-1.2,R,.12),ring(H*.42,R*.86,.16),ring(H*.8,R*.6,.2),ring(H,R*.28,.3)],T=(A,B_,C)=>{let m=nrm(A,B_,C);const o=[(A[0]+B_[0]+C[0])/3-x,(A[1]+B_[1]+C[1])/3-H*.3,(A[2]+B_[2]+C[2])/3-z];if(m[0]*o[0]+m[1]*o[1]+m[2]*o[2]<0)m=m.map(v=>-v);const l=.84+Rn(.3);t3(b,A,B_,C,m,col.map(v=>v*l),'stone')};
  for(let i=0;i<3;i++)for(let k=0;k<n;k++){const a=L[i][k],e=L[i][(k+1)%n],f=L[i+1][(k+1)%n],g=L[i+1][k];T(a,e,f);T(a,f,g)}const t=[x,H*1.04,z];for(let k=0;k<n;k++)T(L[3][k],L[3][(k+1)%n],t)};
const RC=['#6f6b61','#66635a','#777164','#605e58'];
ty_('rock','Rocks',14,14,14,v=>{if(v===0){crag(0,0,2.6,2.2,RC[0],6);crag(3.2,1.4,1.5,1.2,RC[1],5);crag(-2.6,2,1.2,.9,RC[2],5)}else if(v===1){crag(0,0,4.6,4.2,RC[1],7);crag(4.8,2,2.2,1.8,RC[0],6)}else if(v===2){crag(0,0,7.4,9.5,RC[0],8);crag(6.4,3,3.6,4.4,RC[3],6);crag(-5.6,-3.4,3,3.2,RC[1],6)}else if(v===3){crag(0,0,10.5,4.6,RC[2],9,KB_.m,.62);crag(4,-3.6,6.5,7.2,RC[0],7,KB_.m,.7)}else{crag(0,0,5.6,16,RC[3],7);crag(4.6,1.4,3.6,10,RC[1],6);crag(-3.8,2.6,3,6.4,RC[0],6)}});
/* the visitor center: a timber lodge with a glass front on a stone base */
ty_('vcent','Visitor center',100,58,36,v=>{const w=v3(['#8a5a34','#7a6248']),rc=v3(['#2f4a3a','#5a3a2c']),st='#8d877b',tr='#e6dfcc',tm='#a67a4c';set({tr,rc,wc:w});
  B.body(39.8,96.2,-.2,46.2,G0,3.2,st,'stone');const A=B.body(40,96,0,46,3.2,16,w,'lap');B.gable(40,96,0,46,16,15,'z',4,rc,'rib',w,'lap');
  B.body(-.2,40,7.8,42.2,G0,3.2,st,'stone');const W=B.body(0,40,8,42,3.2,11.4,w,'lap');B.gable(0,40,8,42,11.4,8,'x',2.6,rc,'rib',w,'lap');
  const F=faces(40,96,0,46);B.W(F.f,6,3.4,14,10.4,'cur');B.W(F.f,36,3.4,14,10.4,'cur');B.D(F.f,23.6,G0+.2,8.8,8.4,'gl2');B.W(F.f,22,9.6,12,4.6,'cur');for(const[u,h]of[[12,3.6],[20,7],[28.2,7],[36.2,3.6]])K_.fq(F.f,u,17,7.6,h,.16,GLS(),'glass');
  for(const u of[3,14,34])B.W(F.r,u,4.4,8,7,'pic');for(const u of[6,22])B.W(F.b,u,4.4,6,5,'c6');B.D(F.b,42,G0+.2,3.8,7.4,'stl','#5d6a5f');const G=faces(0,40,8,42);for(const u of[3,15,27])B.W(G.f,u,4.4,8,5,'c6');for(const u of[4,20])B.W(G.l,u,4.4,7,5,'c6');for(const u of[5,22])B.W(G.b,u,4.4,6,4.4,'c6');
  // the entry roof on peeled logs, big stone feet under them
  for(const x of[56,80]){K_.box(x-1.6,x+1.6,G0,3.4,-16.6,-13.4,st,'stone');rod(KB_.d,[x,3.4,15],[x,14.4,15],.72,tm,'wx',8)}rod(KB_.d,[52,14.6,15],[84,14.6,15],.7,tm,'wx',8);for(const s of[-1,1])q4(KB_.m,[68,21.5,19],[68,21.5,-.6],[68+s*18,13.6,-.6],[68+s*18,13.6,19],[s*.4,.91,0],rc,'rib');for(const s of[-1,1])rod(KB_.d,[68,21,18.4],[68+s*17.4,13.4,18.4],.5,tm,'wx',6);rod(KB_.d,[68,14.6,18.2],[68,21,18.2],.45,tm,'wx',6);
  K_.box(53.5,82.5,10.4,13.6,-15.9,-15.3,'#2f4d38','wx');text(KB_.d,v===1?'NATURE CENTER':'VISITOR CENTER',[68,12,15.95],[1,0,0],[0,1,0],.25,kH('#efe6cf'));
  // chimney of river stone, patio, flags, a map board, benches
  kbx(KB_.m,96.2,101,G0,34,-27,-19,st,'stone');for(let k=0;k<30;k++){const u=Rn();kbx(KB_.d,101,101.14,.4+Rn(31),1.4+Rn(31),-26.6+u*7,-25+u*7,pk(['#a39c8e','#77716a','#958b7a']),'stone','r')}kbx(KB_.d,95.8,101.4,34,34.7,-27.4,-18.6,'#6d6a62','stone');
  kbx(KB_.d,38,100,G0+.02,G0+.1,0,24,'#a9a498','stone','t');for(const[x,c]of[[30,'us'],[24,'st']]){kbx(KB_.d,x-.2,x+.2,G0,34,12-.2,12+.2,'#c9ced1','metal','fblr');for(let k=0;k<9;k++)kbx(KB_.d,x+.2,x+7.4,27.6+k*.54,28.14+k*.54,11.95,12.05,c==='us'?k%2?'#e9e7e0':'#a3262b':'#23407a','cloth');if(c==='us')kbx(KB_.d,x+.2,x+3.2,29.8,32.46,11.92,12.08,'#2b3d6a','cloth')}
  for(const x of[46,90]){kbx(KB_.d,x-3,x+3,1.2,1.5,19,20.4,'#8a6a46','wx');for(const e of[-2.4,2.4])kbx(KB_.d,x+e-.2,x+e+.2,G0,1.2,19.2,20.2,'#6d5236','wx','flr')}for(let k=0;k<12;k++)B.bush(4+k*3,-1.4-(k%2)*.8,1.2+(k%3)*.2);B.units(8,30,50,56,G0,1)});
/* a deck at the edge of a high place, with a rail and two viewers */
ty_('ovlk','Overlook',28,20,8,()=>{const wd='#94744e',y=3.2;kbx(KB_.m,0,28,y-.4,y,-20,0,wd,'wx','tfblr');for(const x of[.6,14,27.4])for(const f of[.6,19.4])rod(KB_.d,[x,-14,-f],[x,y,-f],.42,'#6b4f35','wx',6);for(const[x0,x1,z0,z1]of[[0,28,-.3,0],[0,.3,-20,0],[27.7,28,-20,0]])for(const h of[1.5,2.6,3.6])kbx(KB_.d,x0,x1,y+h,y+h+.25,z0,z1,'#7b5a3c','wx');for(let k=0;k<8;k++)for(const z of k===0||k===7?[-.15,-10,-19.8]:[-.15])kbx(KB_.d,k*4-.15,k*4+.15,y,y+3.8,z-.15,z+.15,'#7b5a3c','wx','fblr');for(const x of[8,20]){rod(KB_.d,[x,y,-2],[x,y+4,-2],.14,'#5d6a70','metal',6);K_.box(x-.5,x+.5,y+4,y+5,1.3,2.7,'#46617a','metal')}kbx(KB_.d,10,18,y+1.3,y+1.6,-14.6,-13,'#8a6a46','wx');for(const x of[10.6,17.4])kbx(KB_.d,x-.2,x+.2,y,y+1.3,-14.4,-13.2,'#6d5236','wx','flr');kbx(KB_.d,22,26,y+1.4,y+3.4,-.5,-.35,'#2f4d38','wx');B.steps?.(faces(0,28,0,20).b,11,6,y,'#7b5a3c',5)});
/* stone and log gateway over the parkway */
ty_('pgate','Forest gate',60,6,24,()=>{const st='#8d877b',tm='#7a5636';for(const x of[2,58]){K_.box(x-3.4,x+3.4,G0,13.4,-.4,6.4,st,'stone');K_.box(x-3.9,x+3.9,13.4,14.4,-.9,6.9,'#6d6a62','stone');for(let k=0;k<14;k++){const u=Rn(5),h=Rn(12);kbx(KB_.d,x-3.2+u,x-1.8+u,h,h+1,.42,.52,pk(['#a39c8e','#77716a','#958b7a']),'stone','f')}rod(KB_.d,[x,14.4,-3],[x,21.6,-3],1,tm,'wx',8)}rod(KB_.d,[-3,21,-3],[63,21,-3],1.05,tm,'wx',8);rod(KB_.d,[-1,17,-3],[61,17,-3],.8,tm,'wx',8);for(const x of[12,48])rod(KB_.d,[x,17,-3],[x,21,-3],.5,tm,'wx',6);for(const z of[-2.05,-3.95])kbx(KB_.d,15,45,17.4,20.8,z-.12,z+.12,'#2f4d38','wx');text(KB_.d,'TIMBERLINE',[30,19.8,-1.86],[1,0,0],[0,1,0],.24,kH('#efe6cf'));text(KB_.d,'STATE FOREST',[30,18.2,-1.86],[1,0,0],[0,1,0],.2,kH('#efe6cf'));text(KB_.d,'TIMBERLINE',[30,19.8,-4.14],[-1,0,0],[0,1,0],.24,kH('#efe6cf'));text(KB_.d,'STATE FOREST',[30,18.2,-4.14],[-1,0,0],[0,1,0],.2,kH('#efe6cf'))});
ty_('sgR','Forest station sign',18,2,9,()=>{for(const x of[-8,8])kbx(KB_.d,x-.5,x+.5,G0,9,-.5,.5,'#6b4a2f','wy');kbx(KB_.d,-7.6,7.6,2.4,8,-.22,.22,'#4a3a22','wx');['STATE FOREST','FIRE STATION'].forEach((s,i)=>text(KB_.d,s,[0,6.4-i*2,.28],[1,0,0],[0,1,0],.135,kH('#efe6cf')));kbx(KB_.d,-9,9,G0,.7,-1.8,1.8,'#7d776b','stone')})}
/* where everything goes. The hills themselves are in HLS */
const wZone=(x,z)=>z>wrz(26)+20||x<2*WCW&&z>120;
function wPark(add,occ){const W=(...a)=>wild(add,occ,...a),X=c=>c*WCW,H=Math.PI/2;
  // the clearing around the forest station, with the sign by the road
  {const x=X(RSV.c)+RSV.x,z=wrz(RSV.r);occ.push([x-RSV.w-8,x+RSV.w+8,z-RSV.set-RSV.d,z-8]);add('sgR',0,x-RSV.w+16,0,z-26,0,{k:'l'})}
  add('pgate',0,X(1),0,6660,0,{k:'l'});occ.push([X(1)-60,X(1)+60,6640,6680]);
  // on top of the high ground
  for(const[x,z,a]of[...OVK.slice(0,4),...OVK.slice(5)])add('ovlk',0,x,pad_(x-Math.sin(a)*10,z-Math.cos(a)*10,19),z,a,{k:'h'});add('ftwr',0,7836,pad_(7836,8721,20),8734,0,{k:'h'});add('cellt',0,2960,pad_(2960,-500,22),-490,0,{k:'h'});
  W('pavil',0,3300,8180,.4);W('outh',0,3250,8176,.4);W('pavil',0,1500,7760,0);W('rangr',0,2760,7280,H);W('cabin',2,2300,7330,-.6);W('cabin',0,3260,7300,1.1);W('cabin',1,4300,8380,-1);W('pole',0,6060,7300,.5);W('aband',0,8150,7310,-.7);W('barn',1,7060,8220,-1.4);W('sawml',0,8560,7830,2.2);
  for(const[x,z,a]of[[380,7160,.4],[1040,7360,2],[4160,7000,1.2],[2500,8300,-1],[4300,8140,.3],[6200,7420,2],[7250,7340,-.8],[8600,7560,.6],[6100,8420,-2],[3900,8760,1]])W('blind',0,x,z,a);
  for(const[x,z,a]of[[1640,7600,0],[2960,7610,0],[3260,8100,0],[6800,7610,0],[7420,8110,.4],[585,346,0]])add('kiosk',0,x,0,z,a,{k:'l'});
  // broken rock: thick on the mountains, some on every hill, some along the roads
  const near=(x,z)=>{for(const T of trPts())for(let i=0;i<T.length;i+=2)if(Math.abs(T[i][0]-x)<13&&Math.abs(T[i][1]-z)<13)return true;return false},rs=(s=>()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296})(40427),q=small_?.55:1;
  const put=(x,z,v)=>{if(wRd(x,z,0)<16||near(x,z)||z<20||OVK.some(o=>Math.abs(o[0]-x)<30&&Math.abs(o[1]-z)<30))return;for(const o of occ)if(x>o[0]-6&&x<o[1]+6&&z>o[2]-6&&z<o[3]+6&&!(hillY(x,z)>1))return;add('rock',v,x,hill0(x,z),z,rs()*6.28,{k:'t',hl:1})};
  for(const[a,b,w,d,h,rf]of HLS){const n=Math.round((h>100?70:h>40?16:h>14?5:2)*q);for(let k=0;k<n;k++){const t=rs()*6.283,r=Math.sqrt(rs())*.93,x=a+Math.cos(t)*r*w,z=b+Math.sin(t)*r*d,u=rs(),up=hillY(x,z)>h*.55;put(x,z,h>100?up?u<.34?4:u<.7?2:3:u<.5?1:u<.8?2:0:h>30?u<.4?1:u<.7?0:u<.9?2:3:u<.6?0:1)}}
  for(let k=0;k<150*q;k++){const x=rs()*WXM,z=wrz(26)+rs()*(WZM-wrz(26));if(Math.abs(x-8*WCW)<130||hillY(x,z)>0)continue;put(x,z,rs()<.7?0:1)}}
