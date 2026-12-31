/* =====================================================================
   THE LAY OF THE LAND. The street plan is worked out on a straight grid,
   then the whole map is bent: downtown sits on an angle, subdivision
   streets wind, and country roads follow the land. wF takes a point of the
   plan to the map, wG goes back. The block with the fire stays straight and
   level with the simulation, and the map turns around it to fit.
   ===================================================================== */
const sm3=(a,b,x)=>{const t=x<=a?0:x>=b?1:(x-a)/(b-a);return t*t*(3-2*t)};
function wF1(x,z){let X=x,Z=z;
  {const dx=x-2950,dz=z-800,r=Math.hypot(dx,dz*1.2);if(r<2500){const a=-.165*(1-sm3(850,2500,r)),c=Math.cos(a),s=Math.sin(a);X=2950+dx*c-dz*s;Z=800+dx*s+dz*c}}
  const n=1-sm3(2000,2500,z),E=sm3(4500,5500,x)*n,W=(1-sm3(1700,2500,x))*n;
  if(E){const q=(x-4500)/560,p=z/360+.4;Z+=E*(52*Math.sin(q)+20*Math.sin(q*2.3+1));X+=E*(40*Math.sin(p)+14*Math.sin(p*2.1+x/1900))}
  if(W){Z+=W*40*Math.sin(x/390+.6);X+=W*34*Math.sin(z/370)}
  const S=sm3(1950,2200,z)*(1-sm3(2760,3000,z))*(1-sm3(2700,3500,x));if(S){Z+=S*44*Math.sin(x/250+.5);X+=S*38*Math.sin(z/205+x/900)}
  const R=sm3(2950,3400,z);if(R){Z+=R*(92*Math.sin(x/610+.9)+26*Math.sin(x/255));X+=R*(84*Math.sin(z/430+.4)+22*Math.sin(z/210+x/1500))}
  // the woods: dirt roads wind around the high ground. Station 4 and the trailer park stay fairly straight
  const wm=Math.max((1-sm3(1180,1820,x))*(1-sm3(2350,2560,z)+sm3(3130,3330,z)),sm3(4460,4760,z)*(1-sm3(4300,4760,x)),sm3(5960,6200,z)*(1-(1-sm3(300,520,Math.abs(x-5120)))))*(1-(1-sm3(330,720,Math.hypot(x-330,z-6500))))*(1-(1-sm3(700,1050,Math.hypot(x-3200,(z-5440)*1.5))));if(wm>0){Z+=wm*(31*Math.sin(x/112+z/330)+11*Math.sin(x/61+2));X+=wm*(33*Math.sin(z/108+x/410+1)+10*Math.sin(z/57))}
  // the park roads bend more, except by the freeway
  const r2=sm3(6790,7220,z)*sm3(320,660,Math.abs(x-5120));if(r2>0){Z+=r2*38*Math.sin(x/205+z/700+.6);X+=r2*40*Math.sin(z/190+x/900+.3)}
  return[X,Z]}
/* the bend is worked out once, on a net of 32 foot squares that is kept for the whole visit, and read back with a smooth curve
   between the knots. That is several times quicker than the sums, and this gets asked half a million times while the map is laid out */
const WN_K=32,WNx=-1600,WNz=-1600,WNw=Math.ceil((WXM+3200)/32)+4,WNh=Math.ceil((WZM+3200)/32)+4,WNT=(()=>{let t=__E.keep.get('bend');if(!t){t=new Float64Array(WNw*WNh*2);for(let j=0,k=0;j<WNh;j++)for(let i=0;i<WNw;i++){const x=WNx+i*32,z=WNz+j*32,p=wF1(x,z);t[k++]=p[0]-x;t[k++]=p[1]-z}__E.keep.set('bend',t)}return t})();
function wF0(x,z){const u=(x-WNx)/32,v=(z-WNz)/32,i=Math.floor(u),j=Math.floor(v);if(i<1||j<1||i>WNw-3||j>WNh-3)return wF1(x,z);const f=u-i,g=v-j,f2=f*f,f3=f2*f,g2=g*g,g3=g2*g,a0=(-f3+2*f2-f)*.5,a1=(3*f3-5*f2+2)*.5,a2=(-3*f3+4*f2+f)*.5,a3=(f3-f2)*.5,b0=(-g3+2*g2-g)*.5,b1=(3*g3-5*g2+2)*.5,b2=(-3*g3+4*g2+g)*.5,b3=(g3-g2)*.5,T=WNT,w=WNw*2;let k=((j-1)*WNw+i-1)*2,X=0,Z=0;
  X+=b0*(a0*T[k]+a1*T[k+2]+a2*T[k+4]+a3*T[k+6]);Z+=b0*(a0*T[k+1]+a1*T[k+3]+a2*T[k+5]+a3*T[k+7]);k+=w;X+=b1*(a0*T[k]+a1*T[k+2]+a2*T[k+4]+a3*T[k+6]);Z+=b1*(a0*T[k+1]+a1*T[k+3]+a2*T[k+5]+a3*T[k+7]);k+=w;X+=b2*(a0*T[k]+a1*T[k+2]+a2*T[k+4]+a3*T[k+6]);Z+=b2*(a0*T[k+1]+a1*T[k+3]+a2*T[k+5]+a3*T[k+7]);k+=w;X+=b3*(a0*T[k]+a1*T[k+2]+a2*T[k+4]+a3*T[k+6]);Z+=b3*(a0*T[k+1]+a1*T[k+3]+a2*T[k+5]+a3*T[k+7]);return[x+X,z+Z]}
let wLoc=null;
function wF(x,z){const p=wF0(x,z),L=wLoc;if(!L)return p;const dx=p[0]-L.X,dz=p[1]-L.Z,X=L.X+dx*L.c-dz*L.s,Z=L.Z+dx*L.s+dz*L.c,b=L.b,e=Math.hypot(Math.max(b[0]-x,0,x-b[1]),Math.max(b[2]-z,0,z-b[3]));if(e>=640)return[X,Z];const k=1-sm3(0,640,e);return[X+(L.X+L.g*(x-L.x)-X)*k,Z+(L.Z+L.g*(z-L.z)-Z)*k]}
// back from the map to the plan
function wG(X,Z,g0){let x=g0?g0[0]:X,z=g0?g0[1]:Z;if(!g0&&wLoc){const L=wLoc,dx=X-L.X,dz=Z-L.Z;x=L.X+dx*L.c+dz*L.s;z=L.Z-dx*L.s+dz*L.c}for(let i=0;i<7;i++){const p=wF(x,z),ex=X-p[0],ez=Z-p[1];if(Math.abs(ex)+Math.abs(ez)<.02)break;const a=wF(x+4,z),b=wF(x,z+4),A=(a[0]-p[0])/4,C=(a[1]-p[1])/4,B=(b[0]-p[0])/4,D=(b[1]-p[1])/4,d=A*D-B*C||1;x+=(ex*D-ez*B)/d;z+=(ez*A-ex*C)/d}return[x,z]}
// which way a heading on the plan points on the map
const wYaw=(x,z,a)=>{const s=Math.sin(a)*4,c=Math.cos(a)*4,p=wF(x-s,z-c),q=wF(x+s,z+c);return Math.atan2(q[0]-p[0],q[1]-p[1])},wTurn=(x,z)=>wYaw(x,z,Math.PI/2)-Math.PI/2;
const WIV={x:-1500,z:-1500,s:32,w:0,h:0,t:null};
// the ground picture needs the way back for every spot, so it is worked out once on a coarse net
function wInvTex(){const s=small_?44:32,w=Math.ceil((WXM+3000)/s)+1,h=Math.ceil((WZM+3000)/s)+1,o=F32(w*h*4);Object.assign(WIV,{s,w,h});const L=wLoc;let up=new Array(w);
  for(let j=0;j<h;j++){let l=null;for(let i=0;i<w;i++){const X=WIV.x+i*s,Z=WIV.z+j*s;let x,z;const u=up[i];if(u&&l&&up[i-1]){x=l[0]+u[0]-up[i-1][0];z=l[1]+u[1]-up[i-1][1]}else if(l){x=l[0]+s*L.c;z=l[1]-s*L.s}else if(u){x=u[0]+s*L.s;z=u[1]+s*L.c}else{const g=wG(X,Z);x=g[0];z=g[1]}
      // the net is dense, so the guess is close and the slope can be the turn of the map
      for(let k=0;k<12;k++){const p=wF(x,z),ex=X-p[0],ez=Z-p[1];x+=ex*L.c+ez*L.s;z+=ez*L.c-ex*L.s;if(Math.abs(ex)+Math.abs(ez)<.15)break}
      l=[x,z];if(i)up[i-1]=up.p;up.p=l;const q=(j*w+i)*4;o[q]=x-X;o[q+1]=z-Z}up[w-1]=up.p}
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const q=(j*w+i)*4,a=i?q-4:q,b=i<w-1?q+4:q,c=j?q-w*4:q,d=j<h-1?q+w*4:q,dx=(b-a)/4*s,dz=(d-c)/4/w*s,xx=1+(o[b]-o[a])/dx,xz=(o[d]-o[c])/dz,zx=(o[b+1]-o[a+1])/dx,zz=1+(o[d+1]-o[c+1])/dz;o[q+2]=1/Math.hypot(xx,xz);o[q+3]=1/Math.hypot(zx,zz)}
  WIV.o=o;WIV.t=tex(gl.TEXTURE_2D,gl.NEAREST);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,w,h,0,gl.RGBA,gl.FLOAT,o)}
/* ---------- freeways and ramps, as ribbons over the map ---------- */
const WRB=[],WX0=8*WCW,WZ0=wrz(11),WDH=52.5,GY=G0;
const wY69=x=>x<2000?lerp(1.3,20,sm3(740,1560,x)):lerp(lerp(20,1.3,sm3(4330,4900,x)),20,sm3(5340,5930,x))+GY*0;
function wBez(P,n,y){const o=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t,a=u*u*u,b=3*u*u*t,c=3*u*t*t,d=t*t*t;o.push([a*P[0][0]+b*P[1][0]+c*P[2][0]+d*P[3][0],a*P[0][1]+b*P[1][1]+c*P[2][1]+d*P[3][1],y(t)])}return o}
function wRib(n,k,G,w,o={}){const N=G.length,r={n,k,N,w,X:F32(N),Y:F32(N),Z:F32(N),S:F32(N),nx:F32(N),nz:F32(N),gx:F32(N),gz:F32(N),W:F32(N).fill(w),b:[1e9,-1e9,1e9,-1e9],...o};G.forEach((g,i)=>{const p=wF(g[0],g[1]);r.gx[i]=g[0];r.gz[i]=g[1];r.X[i]=p[0];r.Z[i]=p[1];r.Y[i]=g[2];if(g[3])r.W[i]=g[3];r.b=[Math.min(r.b[0],p[0]),Math.max(r.b[1],p[0]),Math.min(r.b[2],p[1]),Math.max(r.b[3],p[1])]});
  for(let i=0;i<N;i++){const a=Math.max(0,i-1),b=Math.min(N-1,i+1),dx=r.X[b]-r.X[a],dz=r.Z[b]-r.Z[a],l=Math.hypot(dx,dz)||1;r.nx[i]=-dz/l;r.nz[i]=dx/l;if(i)r.S[i]=r.S[i-1]+Math.hypot(r.X[i]-r.X[i-1],r.Z[i]-r.Z[i-1])}r.L=r.S[N-1];WRB.push(r);return r}
// a spot on a ribbon: how far along, how far right of the middle
const wRi=(r,s)=>{let a=0,b=r.N-1;while(b-a>1){const m=(a+b)>>1;r.S[m]<=s?a=m:b=m}return[a,(s-r.S[a])/((r.S[b]-r.S[a])||1)]},wRp=(r,s,o,dy=0)=>{const[a,f]=wRi(r,clamp(s,0,r.L)),b=a+1;return[lerp(r.X[a]+r.nx[a]*o,r.X[b]+r.nx[b]*o,f),lerp(r.Y[a],r.Y[b],f)+dy,lerp(r.Z[a]+r.nz[a]*o,r.Z[b]+r.nz[b]*o,f)]};
// where a map point falls on a ribbon, or null when it is far off
function wRn(r,X,Z,pad){const m=r.w+(pad||0);if(X<r.b[0]-m||X>r.b[1]+m||Z<r.b[2]-m||Z>r.b[3]+m)return null;let b=0,bd=1e18;for(let i=0;i<r.N;i++){const d=(r.X[i]-X)**2+(r.Z[i]-Z)**2;if(d<bd){bd=d;b=i}}const tx_=r.nz[b],tz_=-r.nx[b],dx=X-r.X[b],dz=Z-r.Z[b],al=dx*tx_+dz*tz_;if((b===0&&al<-1||b===r.N-1&&al>1))return null;const lat=dx*r.nx[b]+dz*r.nz[b],j=clamp(al>0?b+1:b-1,0,r.N-1),f=Math.min(1,Math.abs(al)/(Math.abs(r.S[j]-r.S[b])||1));if(Math.abs(lat)>r.W[b]+(pad||0))return null;return{r,lat,y:lerp(r.Y[b],r.Y[j],f),s:r.S[b]+al,i:b}}
function wRibs(){WRB.length=0;const q=(a,b,st,f)=>{const n=Math.round(Math.abs(b-a)/st),o=[];for(let i=0;i<=n;i++)o.push(f(a+(b-a)*i/n));return o};
  // I-69 runs west to east, I-75 south to north
  const F69=wRib('69','m',q(-1380,WXM+900,small_?32:24,x=>[x,WZ0,wY69(x)]),WDH),F75=wRib('75','m',q(WZM+900,-900,small_?32:24,z=>[WX0,z,20]),WDH);
  const A=49,R=112,yN=20,rot=(P,k)=>P.map(p=>{let[x,z,y,w]=p;for(let i=0;i<k;i++)[x,z]=[z,-x];return[x,z,y,w]}),put=(P,k)=>P.map(p=>[WX0+p[0],WZ0+p[1],p[2],p[3]]);
  // heights: even turns start on 75 and end on 69, odd turns the other way
  const Yh=(k,P,t0,t1)=>{const o=rot(P,k),n=o.length;return o.map((p,i)=>{const t=sm3(t0,t1,i/(n-1)),on=u=>u?wY69(WX0+p[0]):yN,a=on(k&1),b=on(!(k&1));return[p[0],p[1],lerp(a,b,t)+.09,p[3]]})};
  for(let k=0;k<4;k++){const L=[];for(let i=0;i<=10;i++)L.push([A,-(A+R)*i/10]);for(let i=1;i<=(small_?26:36);i++){const f=i/(small_?26:36)*4.712;L.push([A+R-R*Math.cos(f),-(A+R)-R*Math.sin(f)])}for(let i=1;i<=10;i++)L.push([(A+R)*(1-i/10),-A]);wRib('L'+k,'r',put(Yh(k,L,.24,.74),k),10,{fr:k&1?'69':'75',to:k&1?'75':'69',end:0});
    const O=wBez([[A,640],[A,452],[452,A],[640,A]],small_?34:46,()=>0);wRib('O'+k,'r',put(Yh(k,O,.22,.78),k),10,{fr:k&1?'69':'75',to:k&1?'75':'69',end:0})}
  // exits: s 1 leaves the freeway, s -1 gets on
  const ex=(id,ew,cx,cz,h,len,off,p1,p2,yt)=>{for(const side of[1,-1])for(const s of[1,-1]){const n=small_?22:30,P=wBez([[-len,A],[-p1,A],[-p2,off],[-h,off]],n,t=>t),o=P.map(([a,b,t],i)=>{const f=1-t,y=lerp(GY+.16,20.09,sm3(yt[0],yt[1],f)),x=a*side*s,z=b*side;return ew?[cx+x,cz+z,y,i>=n-1?i===n?16:11.5:0]:[cx+z,cz-x,y,i>=n-1?i===n?16:11.5:0]});if(s<0)o.reverse();wRib(id+side+s,'r',o,10,{end:s,ex:id})}};
  ex('G',1,5*WCW,WZ0,17.6,600,128,350,230,[.06,.80]);ex('M',0,WX0,wrz(3),17.6,440,98,215,110,[.02,.60]);ex('T',0,WX0,wrz(17),9.6,600,122,350,230,[.06,.80])}
