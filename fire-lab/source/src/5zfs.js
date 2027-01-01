/* =====================================================================
   THE STATE FOREST STATION. Two bays under a timber gable, a long low
   crew wing with a covered porch, river stone along the bottom and a
   green standing seam roof. Home of Engine 320 and Brush 319.
   ===================================================================== */
{const B=K_,rod=(b,A,C,r,c,m='wx',n=6)=>{MT=MATS[m]||0;cyl(b,A,C,r,r,kH(c),0,0,0,n);MT=0},lap='#cdbb93',rf='#22492f',tb='#a8743c',sn='#9b9284',SNC=['#a39a8b','#8b8376','#b1a898','#7d766b','#968c7a'];
// round river stones scattered over a stone wall, and a cap along the top
const rocks=(F,u0,w,h,n)=>{for(let k=0;k<n;k++){const a=.5+Rn(.9),b_=.35+Rn(.5);K_.fq(F,u0+Rn(w-a),G0+.1+Rn(h-b_-.2),a,b_,.37+Rn(.03),pk(SNC),'stone')}},
 wains=(F,u,w,h)=>{K_.on(F,u,G0,w,h,0,.36,sn,'stone','ftse');rocks(F,u+.1,w-.2,h,Math.round(w*h*.42));K_.on(F,u-.1,h,w+.2,.34,0,.6,'#bdb5a6','stone','ftuse')},
 post=(x,f,y1)=>{kbx(KB_.d,x-.95,x+.95,G0,3.3,-f-.95,-f+.95,sn,'stone','tfblr');kbx(KB_.d,x-1.1,x+1.1,3.3,3.6,-f-1.1,-f+1.1,'#bdb5a6','stone','tfblr');kbx(KB_.d,x-.42,x+.42,3.6,y1,-f-.42,-f+.42,tb,'wx','fblr')};
ty_('fs5','State forest station',140,62,34,()=>{const T={tr:'#1d3f2a',wc:lap,wm:'lap',rc:rf};Object.assign(kC,T);const{X0,X1,px}=SBK_.bays('fs5',{pc:lap,pm:'lap',hc:lap,hm:'lap'}),A=faces(X0,X1,0,56);
  for(const[a,z]of px)wains(A.f,a-X0-.1,z-a+.2,3.7);for(let k=0;k<2;k++){const x=3+k*17;B.on(A.f,x-.55,G0,.55,14.4,0,.2,'#e9e3d0','paint','fse');B.on(A.f,x+14,G0,.55,14.4,0,.2,'#e9e3d0','paint','fse');B.on(A.f,x-.55,14,15.1,.6,0,.2,'#e9e3d0','paint','ftuse');B.on(A.f,x+6.3,14.75,1.4,.5,0,1.1,'#2b2f31','metal');for(const e of[-1.35,14.8]){K_.box(X0+x+e-.02,X0+x+e+.58,G0,3.4,-3.3,-2.7,'#e2b51c','paint')}}
  // small shop wing on the left, porch in front of it
  const L=B.body(4,X0,12,50,G0,9.2,lap,'lap');B.gable(4,X0,4,52,9.2,7.4,'x',1.4,rf,'rib',lap,'lap');wains(L.f,0,18,3.4);wains(L.l,0,38,3.4);B.D(L.f,3,G0,3.4,7.2,'half','#22492f');B.W(L.f,10,4.4,5,3.6,'sl');B.R(L.l,3,4.4,4.6,3.6,'sl');for(const x of[4.8,13,21])post(x,4.6,9);kbx(KB_.d,3.4,X0,8.7,9.3,-5,-4.2,tb,'wx','fbtu');kbx(KB_.d,4,X0,G0+.02,G0+.08,-12,-3.4,'#b0ada2','stone','t');kbx(KB_.d,4,X0,9.05,9.1,-12,-4,'#b48a55','wx','u');
  // the long crew wing under one roof with its porch
  const W=B.body(X1,130,9,50,G0,10.4,lap,'lap');B.gable(X1,137,1,51,10.4,9.4,'x',1.6,rf,'rib',lap,'lap');wains(W.f,0,74,3.7);wains(W.r,0,41,3.7);wains(W.b,0,74,3.7);B.D(W.f,5,G0,3.6,7.3,'half','#22492f');B.on(W.f,3.6,7.9,6.4,.5,0,.5,tb,'wx');
  for(let k=0;k<7;k++)B.W(W.f,13.6+k*8.7,4.7,5.4,4,'sl');B.R(W.b,8,4.7,5,4,'sl');B.R(W.r,3,4.7,5,4,'sl');B.D(W.b,35.3,G0,3.4,7.2,'stl','#5d6f62');
  for(let k=0;k<8;k++){const x=X1+2.2+k*10.9;post(x,1.9,10);if(k)rod(KB_.d,[x,8.1,-1.9],[x-1.9,10,-1.9],.18,tb,'wx',4);if(k<7)rod(KB_.d,[x,8.1,-1.9],[x+1.9,10,-1.9],.18,tb,'wx',4)}for(const f of[12,25,38,49])post(135.4,f,10);kbx(KB_.d,X1,136.4,9.9,10.5,-2.4,-1.4,tb,'wx','fbtu');kbx(KB_.d,134.9,135.9,9.9,10.5,-50,-1.4,tb,'wx','lrtu');kbx(KB_.d,X1,136.6,10.3,10.36,-9,-1,'#b48a55','wx','u');kbx(KB_.d,130,136.6,10.3,10.36,-51,-9,'#b48a55','wx','u');
  kbx(KB_.d,X1,137,G0+.02,G0+.1,-9,-.6,'#b0ada2','stone','t');kbx(KB_.d,130,137,G0+.02,G0+.1,-51,-9,'#b0ada2','stone','t');for(const x of[69,86,103,120])kbx(KB_.d,x-.7,x+.7,10.14,10.3,-5.6,-4.4,'#f4f1e4','emit','u');
  for(const x of[73,95,117]){K_.box(x,x+5,1.1,1.4,6.4,8.2,'#7c5a38','wx');K_.box(x,x+5,1.6,3.0,8.2,8.5,'#7c5a38','wx');for(const e of[.4,4.2])K_.box(x+e,x+e+.4,G0,1.1,6.6,8.2,'#2b2f31','metal')}
  // standing seams, ridge caps and a couple of roof vents
  for(let k=0;k<20;k++){const x=X1+1+k*4.05;q4(KB_.d,[x-.07,9.95,1.0],[x+.07,9.95,1.0],[x+.07,19.95,-26],[x-.07,19.95,-26],[0,.93,.36],'#2f5f40','metal')}kbx(KB_.d,X1,138.6,19.7,20.05,-26.5,-25.5,'#1d3f2a','metal');for(const x of[78,112])K_.box(x-.8,x+.8,15,18.2,33,34.6,'#7f8a84','metal');
  // radio masts on the slope behind, a hose rack and a fuel tank
  for(const[x,f,h]of[[62,57,38],[67,60,33],[72,57,36],[77,60,30]]){rod(KB_.d,[x,G0,-f],[x,h,-f],.16,'#b9bec1','metal',5);for(const y of[h-3,h-6.5]){rod(KB_.d,[x-1.5,y,-f],[x+1.5,y,-f],.07,'#b9bec1','metal',4);for(const e of[-1.5,1.5])rod(KB_.d,[x+e,y-1,-f],[x+e,y+1.3,-f],.05,'#b9bec1','metal',4)}for(const e of[-1,1])rod(KB_.d,[x,h*.7,-f],[x+e*5,G0,-f],.04,'#8d9396','metal',3)}
  MT=MATS.metal;cyl(KB_.d,[8,3.6,-56],[17,3.6,-56],1.9,1.9,kH('#dfe2de'),0,0,0,14);MT=0;for(const x of[9.4,15.6])K_.box(x-.4,x+.4,G0,2,54.6,57.4,'#6d7376','metal');K_.box(18.2,19.4,G0,4.6,55,56.6,'#b3281c','metal');
  for(const x of[92,100])for(const f of[55,60])K_.box(x-.2,x+.2,G0,8,f-.2,f+.2,'#7c5a38','wx');for(let k=0;k<7;k++)rod(KB_.d,[92,7.8-k*.4,-55-k*.8],[100,7.8-k*.4,-55-k*.8],.14,k%2?'#d9d3bf':'#d9b21f','cloth',5);
  // stone planters, shrubs and boulders out front, and the walk to the door
  for(let k=0;k<34;k++){const x=81+Rn(55),z=6+Rn(30),r=1+Rn(1.2);MT=0;blob(KB_.d,x,r*.62,z,r,r*.85,kH(pk(['#5d7a35','#6f8a3f','#4d6a32','#8a9140','#3f5c33'])))}for(let k=0;k<13;k++){const x=81+Rn(55),z=6+Rn(32),r=.7+Rn(1.3);MT=MATS.stone;blob(KB_.d,x,r*.3,z,r,r*.6,kH(pk(SNC)));MT=0}
  // how likely a fire is today: green to red, with a pointer
  {const x=8,z=34,R=3.6,C=['#3f8f4a','#3a6fae','#e0c22a','#e07a1f','#c4281d'];for(const e of[-3.4,3.4])kbx(KB_.d,x+e-.3,x+e+.3,G0,8.6,z-.3,z+.3,'#6b4a2f','wy');kbx(KB_.d,x-4.6,x+4.6,3,8.4,z-.18,z+.18,'#5a4028','wx');kbx(KB_.d,x-4.8,x+4.8,8.4,8.9,z-.4,z+.4,'#4a3422','wx');for(let k=0;k<5;k++)for(let j=0;j<3;j++){const a=Math.PI*(1-(k+j/3)/5),b_=Math.PI*(1-(k+(j+1)/3)/5),P=(t,r)=>[x+Math.cos(t)*r,4+Math.sin(t)*r*.86,z+.24];q4(KB_.d,P(a,1),P(a,R),P(b_,R),P(b_,1),[0,0,1],C[k],'paint')}
   const a=1.25;q4(KB_.d,[x-.12,4,z+.3],[x+.12,4,z+.3],[x+Math.cos(a)*3+.05,4+Math.sin(a)*2.7,z+.3],[x+Math.cos(a)*3-.05,4+Math.sin(a)*2.7,z+.3],[0,0,1],'#17191b','paint');text(KB_.d,'FIRE DANGER TODAY',[x,7.86,z+.24],[1,0,0],[0,1,0],.082,kH('#f1efe6'))}
  // flag by the walk
  {const x=67.5,z=40;kbx(KB_.d,x-.2,x+.2,G0,32,z-.2,z+.2,'#c9ced1','metal','fblr');for(let k=0;k<9;k++)kbx(KB_.d,x+.2,x+8.4,26.2+k*.56,26.76+k*.56,z-.05,z+.05,k%2?'#e9e7e0':'#a3262b','cloth');kbx(KB_.d,x+.2,x+3.7,28.44,31.26,z-.09,z+.09,'#2b3d6a','cloth')}},{bays:2});
ty_('fs5r','State forest station roof',140,62,34,()=>{Object.assign(kC,{tr:'#1d3f2a',wc:lap,wm:'lap',rc:rf});const X0=22,X1=56,A=faces(X0,X1,0,56),M=39;B.gable(X0,X1,0,56,15.6,8.8,'z',3,rf,'rib',lap,'lap');for(let k=0;k<14;k++)for(const s of[-1,1]){const f=-2.6+k*4.4;q4(KB_.d,[M+s*20,14.2,-f+.07],[M+s*20,14.2,-f-.07],[M+s*.3,24.45,-f-.07],[M+s*.3,24.45,-f+.07],[s*.46,.89,0],'#2f5f40','metal')}kbx(KB_.d,M-.5,M+.5,24.2,24.65,-59,3,'#1d3f2a','metal');
  // timbers under the front of the gable
  for(const s of[-1,1]){rod(KB_.d,[M+s*18.6,13.2,-.2],[M+s*18.6,14.7,2.7],.3,tb,'wx',4);rod(KB_.d,[M+s*9.6,17.6,-.1],[M+s*9.6,19.4,2.7],.3,tb,'wx',4);rod(KB_.d,[M+s*18.6,14.8,2.6],[M,24.2,2.6],.32,tb,'wx',4)}rod(KB_.d,[M,22.2,-.1],[M,23.8,2.7],.3,tb,'wx',4);rod(KB_.d,[M-7,20.4,2.6],[M+7,20.4,2.6],.3,tb,'wx',4);rod(KB_.d,[M,20.4,2.6],[M,24,2.6],.26,tb,'wx',4);
  B.on(A.f,0,15.2,34,.7,0,.24,'#e9e3d0','paint','ftuse');B.let(A.f,17-6.0,18.1,1.15,'STATE FOREST','#27563a',.16);B.let(A.f,17-5.95,16.35,1.15,'FIRE STATION','#27563a',.16);K_.box(M-1.3,M+1.3,20.8,22.4,-.2,0,'#8a7a58','wx')})}
