/* =====================================================================
   FITTING THE INSIDE TO THE REAL BUILDING. The fire, the crews and the
   rooms all run on a plan 42 by 26 feet with floors 8 feet apart. wrp
   says where a spot on that plan really is in the building on the map,
   and wun goes the other way. Away from the building nothing moves.
   ===================================================================== */
let wX=0,wY=0,wZ=0;const KWP=(()=>{if(!KF)return null;const set=(WAX?.a||WAD0[OWX<0?0:OWX])?.[6],xl=20-KF.W/2+KF.x0,xr=20-KF.W/2+KF.x1,zf=26-KF.f0,zr=26-KF.f1,zi=Math.max(40,26+(set?clamp(set,33,130):66)-16),a0=Math.min(-64,xl-64),a1=Math.max(106,xr+64),b0=Math.min(-90,zr-70);
  const y=KF.yk.map(k=>k.slice());for(let j=1;j<y.length;j++)y[j][1]=Math.max(y[j][1],y[j-1][1]+.02);y.push([y[y.length-1][0]+30,y[y.length-1][1]+30]);
  return{xl,xr,zf,zr,zi,x:[[a0,a0],[-20,xl-20],[0,xl],[42,xr],[62,xr+20],[a1,a1]],z:[[b0,b0],[-20,zr-20],[0,zr],[26,zf],[zi,zi]],y,X:20-KF.W/2,Z:26}})();
const pcw=(K,v,i,o)=>{const n=K.length;if(v<=K[0][i]||v>=K[n-1][i])return v+(v<=K[0][i]?K[0][o]-K[0][i]:K[n-1][o]-K[n-1][i]);for(let j=1;j<n;j++)if(v<=K[j][i]){const p=K[j-1],q=K[j];return p[o]+(v-p[i])/(q[i]-p[i])*(q[o]-p[o])}return v};
// how much of the sideways shift is left out in front, and how much of the floor height at the edge of the building
const wfz=z=>z<=28?1:z>=KWP.zi?0:1-(z-28)/(KWP.zi-28),wfy=(x,z)=>{const d=Math.max(-x,x-42,-z,z-26);return d<=.7?1:d>=5?0:1-(d-.7)/4.3};
function wrp(x,y,z){if(!KWP){wX=x;wY=y;wZ=z;return}if(x<KWP.x[0][0]||x>KWP.x[5][0]||z>=KWP.zi||z<KWP.z[0][0]){wX=x;wY=y;wZ=z;return}wZ=pcw(KWP.z,z,0,1);const f=wfz(z);wX=x+(pcw(KWP.x,x,0,1)-x)*f;const g=wfy(x,z);wY=g>0?y+(pcw(KWP.y,y,0,1)-y)*g:y}
function wun(X,Y,Z){if(!KWP||Z>=KWP.zi||Z<KWP.z[0][1])return[X,Y,Z];const z=pcw(KWP.z,Z,1,0),f=wfz(z);let x=X;if(f>=1)x=pcw(KWP.x,X,1,0);else for(let j=1,K=KWP.x;j<6;j++){const p=K[j-1],q=K[j],P=p[0]+(p[1]-p[0])*f,Q=q[0]+(q[1]-q[0])*f;if(X<=Q||j===5){x=X<=K[0][0]||X>=K[5][0]?X:p[0]+(X-P)/(Q-P)*(q[0]-p[0]);break}}
  const g=wfy(x,z);let y=Y;if(g>=1)y=pcw(KWP.y,Y,1,0);else if(g>0){const h=pcw(KWP.y,0,0,1);y=Y-h*g}return[x,y,z]}
const wrpA=p=>{wrp(p[0],p[1],p[2]);return[wX,wY,wZ]};
// decks and steps in front of the doors, for feet to stand on
const DKS=(()=>{if(!KF)return[];const o=[],X=KWP.X,Z=26;for(const[f,x,z,u,w,y,p]of KF.K.p)if(f==='f')o.push([X+x+u,X+x+u+w,Z+z,Z+z+p,y,0]);for(const[f,x,z,u,w,y,g]of KF.K.s)if(f==='f'){const n=Math.max(1,Math.round((y+.75)/.62));o.push([X+x+u,X+x+u+w,Z+z+(g||0),Z+z+(g||0)+n*.95,y,1])}return o})();
const deckY=(X,Z)=>{let h=-99;for(const d of DKS)if(X>d[0]-.4&&X<d[1]+.4&&Z>d[2]-1&&Z<d[3]+.3)h=Math.max(h,d[5]?d[4]-(d[4]+.75)*clamp((Z-d[2])/(d[3]-d[2]),0,1):d[4]);return h};
// where the feet of somebody standing at a spot on the plan really are
function wrpM(x,y,z){wrp(x,y,z);if(KWP&&y<1.2&&(x<-.3||x>42.3||z<-.3||z>26.3)){const h=deckY(wX,wZ);if(h>wY)wY=h}else if(KWP&&y>(TWO?15.4:7.9)&&KRH){const h=krhAt(wX,wZ);if(h>-50)wY=Math.max(wY-3,h+(y-(FLAT?RFH:Math.min(FH+6.4,FH-.5+(13-Math.abs(z-13))*.5))))}}
const wrpR=p=>{wrpM(p[0],p[1],p[2]);return[wX,wY,wZ]};
// the top of the real roof, on a two foot grid
let KRH=null;const krhAt=(X,Z)=>{const g=KRH,i=Math.floor((X-g.x)/2),j=Math.floor((Z-g.z)/2);return i<0||j<0||i>=g.w||j>=g.d?-99:g.h[j*g.w+i]};
/* what the drawing code does with each corner it is given: 0 leaves it, 1 fits it to the building, 2 moves the whole thing by the same amount */
let WMD=0,oX=0,oY=0,oZ=0,oA=1,oC=1;
// a piece of furniture keeps its place in its room: as close to each wall as it was, never through one
function furnFit(a,c,e,f,y){const up=y>7.6,L=up?HOUSE.up||[]:HOUSE.rooms.filter(r=>!r.attic&&!r.bs),X=(a+c)/2,Z=(e+f)/2,r=X>0&&X<42&&Z>0&&Z<26&&y>-1?L.find(r=>X>=r.x0&&X<=r.x1&&Z>=r.z0&&Z<=r.z1)||{x0:0,x1:42,z0:0,z1:26}:null;wrp(X,up?Math.max(y,8.02):y,Z);const o={x:wX-X,y:wY-y,z:wZ-Z,a:1,c:1};if(!r)return o;
  const ax=(lo,hi,r0,r1,q0,q1)=>{const w=hi-lo,W=r1-r0,V=q1-q0-.5,k=V/W,n=Math.min(w,Math.max(w*k*1.2,Math.min(w,V*.45)),V),t=W-w>.05?clamp((lo-r0)/(W-w),0,1):.5,s=q0+.25+t*(V-n);return[s-lo*(n/w),n/w]},x=k=>KWP.xl+k*(KWP.xr-KWP.xl)/42,z=k=>KWP.zr+k*(KWP.zf-KWP.zr)/26;[o.x,o.a]=ax(a,c,r.x0,r.x1,x(r.x0),x(r.x1));[o.z,o.c]=ax(e,f,r.z0,r.z1,z(r.z0),z(r.z1));return o}
// the same fit for the graphics card, only inside the building
const WGL=KWP?`vec3 Wi(vec3 p){p.x=(p.x-(${gf(KWP.xl)}))*${gf(42/(KWP.xr-KWP.xl))};p.z=(p.z-(${gf(KWP.zr)}))*${gf(26/(KWP.zf-KWP.zr))};float y=p.y;${KWP.y.slice(1).map((q,j)=>{const p=KWP.y[j],s=(q[0]-p[0])/(q[1]-p[1]);return`${j?'else ':''}if(y<${gf(q[1])}||${j===KWP.y.length-2?'true':'false'})p.y=${gf(p[0])}+(y-(${gf(p[1])}))*${gf(s)};`}).join('')}return p;}
const vec4 WB=vec4(${gf(KWP.xl)},${gf(KWP.zr)},${gf(KWP.xr)},${gf(KWP.zf)});const vec2 WY=vec2(${gf(wrpA([21,7.4,13])[1])},${gf(wrpA([21,7.98,13])[1])}),WB2=vec2(${gf(wrpA([21,0,13])[1])},${gf(wrpA([21,7.98,13])[1]+1.2)});`:`vec3 Wi(vec3 p){return p;}
const vec4 WB=vec4(0.,0.,42.,26.);const vec2 WY=vec2(7.4,8.);`;
