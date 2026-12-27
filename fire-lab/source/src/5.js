const hideUp=y=>TWO&&camM==='lab'&&cutLv===1&&y>6.4;let cutLv=1; // which floor the cutaway shows in a two-story building
// glide the outside camera to a rig or a firefighter picked in the panel
const RAYM=900;let lookQ=null;const lookAtQ=(x,z,o={})=>{if(camM==='in'||teach.on)return;lookQ={tx:clamp(x,-110,190),tz:clamp(z,-40,105),t:1.6,...o}};

/* ---------- puffs: smoke, steam and flame leaving the house, flame inside ---------- */
const puffs=[],puffCap=small_?420:620;let nFire=0,nSmoke=0;const extL=[];
function puff(k,x,y,z,vx,vy,vz,sz,gr,life,al,den,ins,heat,br){if(k===1?nFire>puffCap:nSmoke>700)return;k===1?nFire++:nSmoke++;
  const q_={k,x,y,z,vx,vy,vz,sz,gr,l:0,ml:life,al,den,ins,br:clamp((br||0)*.45,0,.45),h:heat||0,r:rnd(6.28),vr:rnd(.7,-.7),ox:Math.random(),oy:Math.random(),d:0};puffs.push(q_);return q_}
function holePx(a,k){const U=k%a.w,Y=k/a.w|0;for(let t=0;t<9;t++){const x=U*PP+Math.random()*PP|0,y=Y*PP+Math.random()*PP|0,j=y*a.mw+x;if(a.mask[j*2]&&!a.vd[j]&&(!a.cov[j]||covs[a.cov[j]].open))return pt(a,(x+.5)/PP,(y+.5)/PP)}return null}
function plume(dt){
  const wx=Math.sin(windDir)*wind*.45,wz=-Math.cos(windDir)*wind*.45;extL.length=extF.length=0;vehGlow();acadGlow();if(OWN)evGlow();
  for(const a of panels){if(!a.ext)continue;let fl=0,lx=0,ly=0,lz=0;const N=a.N,n=a.w*a.h;
    for(let k=0;k<n;k++){const o=a.open[k],i=a.ia[k];if(o<=.01||i<0)continue;const q=wo[i];if(q<.25)continue;
      const m=Math.min(1,o*2.6)*Math.min(q,14);
      if(S[i]>.015||V[i]>.1){const r=m*Math.min(1,S[i]*3+V[i]*.4)*(.34+.5*clamp((T[i]-110)/400,0,1))*dt*6/Math.max(6,Math.sqrt(n)*.4);if(Math.random()<r){const b=holePx(a,k);if(b){const st=V[i]>S[i]*2.2;
const hk=clamp((T[i]-110)/400,0,1),e=puff(st?-1:0,b[0],b[1],b[2],N[0]*q*(.34+.52*hk)+rnd(1,-1)*(.5+1.6*hk)+wx*.3,Math.max(1.2,N[1]*q*.6)+hk*5+T[i]*.004+rnd(1),N[2]*q*(.34+.52*hk)+rnd(1,-1)*(.5+1.6*hk)+wz*.3,rnd(1.6,.9)*(1+.45*hk),rnd(1.8,1.15)*(1+.75*hk),rnd(6.5,3.8),clamp(.16+S[i]*(.55+.6*hk),0,.62+.32*hk),clamp(Kb[i]/(S[i]+.01)*1.15,0,1),0,0,Kn[i]/(S[i]+.01));if(e)e.vr=rnd(1,-1)*(.4+2.4*hk)}}}
      const f=G[i]*3+F[i]*.9;if(T[i]>300&&f>.03){const r=m*Math.min(1.1,f)*1.25*dt;if(Math.random()<r){const b=holePx(a,k);if(b){let e_;if(a.kind==='roof'){const g_=flameBase(i);if(!g_)continue;const h_=b[1]-g_[1];e_=puff(1,b[0],g_[1],b[2],rnd(.6,-.6),rnd(2.6,1),rnd(.6,-.6),clamp((h_+rnd(5.5,1.6)*Math.min(1.3,.5+f))/3.2,.7,3),rnd(.7,.1),rnd(1.05,.6),1,0,0,rnd(1,.5))}else{const o_=clamp(q*.55,1.6,7.5)*rnd(1.15,.7);e_=puff(1,b[0]-N[0]*.25,b[1],b[2]-N[2]*.25,N[0]*o_+rnd(.7,-.7),rnd(1.2,.1),N[2]*o_+rnd(.7,-.7),rnd(1.5,.85)*(.75+.4*Math.min(1,f)),rnd(1.5,.6),rnd(1.25,.7),1,0,0,rnd(1,.5));if(e_)e_.wl=a;if(a.n==='gdoor')eaveHit(P.front,k%a.w+2,Math.min(1,f)*.4,1);if(a.n==='front'||a.n==='rear')eaveHit(a,k%a.w,Math.min(1,f)*.5,1)}if(Math.random()<.055)spark(b[0],b[1],b[2],rnd(4,-4),rnd(15,7),rnd(4,-4),[1,.72,.25],rnd(2.2,.7))}}
        fl+=m*Math.min(1,f);lx+=m*f*(a.o[0]+a.U[0]*(k%a.w+.5)+a.V[0]*(k/a.w));ly+=m*f*(a.o[1]+a.V[1]*(k/a.w));lz+=m*f*(a.o[2]+a.U[2]*(k%a.w+.5)+a.V[2]*(k/a.w));extW+=m*f;
        for(let y=1;y<6;y++){const j=k+a.w*y;if(j<n&&a.kind!=='steel')a.A[j]=Math.min(1,a.A[j]+f*.5*dt/y)}
        if(a.n==='front'||a.n==='rear'){const R_=a.n==='front'?P.roofF:P.roofB;for(let y=0;y<3;y++){const j=y*R_.w+k%a.w+1;R_.A[j]=Math.min(1,R_.A[j]+f*.3*dt)}}}}
    if(fl>.5){const w_=extW||1;extL.push([lx/w_+N[0]*2,ly/w_+N[1]*2+1.5,lz/w_+N[2]*2,Math.min(1.25,fl*.045)]);extF.push([lx/w_+N[0]*2,ly/w_+N[1]*2+2,lz/w_+N[2]*2,fl])}extW=0}
  // soffits and ridge only smoke after pressure has blown them open
  if(ventOut&&!FLAT&&step%4===0)for(let k=0;k<5;k++){const x=Math.random()*42|0,e=k%3,z=e===0?0:e===1?25:13,i=at(x,e===2?topA[13]:8,z);if(S[i]>.05&&wo[i]>.3&&Math.random()<S[i]*1.5)puff(0,x+Math.random(),e===2?14.7:7.4,e===0?-1.3:e===1?27.3:13,rnd(.5,-.5),2.5,e===0?-1:e===1?1:0,.8,1.7,rnd(4.5,2.5),clamp(S[i]*.3,.04,.3),clamp(Kb[i]/(S[i]+.01),0,1),0,0,Kn[i]/(S[i]+.01))}
  // flame inside: it stands on whatever is burning, or runs along the ceiling. Nothing hangs in mid-air.
  const H=hot.length;if(H)for(let k=0,m=Math.min(26,3+H*.26);k<m;k++){const i=hot[Math.random()*H|0];if(Math.random()>F[i]*2.2+.08)continue;const j=i-SY-PX-1,x=j%PX,z=(j/PX|0)%PZ,y=j/SY|0,top_=room[i]<5?y>=6&&P.ceil.open[(25-z)*42+x]<.6:y>=topA[clamp(z,0,25)]-1&&y>8&&!roofGone(x,z);
    if(top_){let n=0;for(const e of[i-1,i+1,i-PX,i+PX,i-SY])if(F[e]>.05)n++;if(n<2)continue;const sp=Math.hypot(u[i],w[i]);const q=puff(1,x+Math.random(),y+(room[i]<5?rnd(.75,.35):.3),z+Math.random(),u[i]*.9+rnd(.8,-.8),0,w[i]*.9+rnd(.8,-.8),rnd(1.35,.8)+Math.min(.7,sp*.08),rnd(.9,.3),rnd(1.15,.6),1,0,1,clamp(F[i],.2,1));if(q)q.fl=1;continue}
    const g=flameBase(i);if(!g)continue;const h=y-g[1]+1.2;puff(1,x+Math.random(),g[1]+rnd(.5,.05),z+Math.random(),clamp(u[i],-6,6)*.25,rnd(1.9,.5),clamp(w[i],-6,6)*.25,clamp(h*.36+rnd(.75,.35),.55,2.5),rnd(.5,.05),rnd(.9,.5),1,0,1,clamp(F[i],.2,1))}
}
// walk down a column of flame to what is feeding it
const roofGone=(x,z)=>{const f=z>=13;return P[f?'roofF':'roofB'].open[(f?26-z:z+1)*44+(f?x+1:42-x)]>.55},held=(x,y,z)=>y<8||(y===8?P.ceil.open[(25-z)*42+x]<.7:!roofGone(x,z));
function flameBase(i){let b=i,n=0;const lit=k=>{if(!(cM[k]>0&&cT[k]>cI[k]-40&&cM[k]>c0[k]*.04||qM[k]>0))return false;const j=k-SY-PX-1;return held(j%PX,j/SY|0,(j/PX|0)%PZ)};while(!lit(b)&&n++<8&&fy[b]>.3&&F[b-SY]>.045)b-=SY;const j=b-SY-PX-1,x=j%PX,z=(j/PX|0)%PZ,y=j/SY|0;if(lit(b))return[x,y,z];if(!held(x,y,z)&&y>7)return null;if(y===0||y===8||cM[b-SY]>0&&cT[b-SY]>cI[b-SY]-60)return[x,y,z];for(const e of[b-1,b+1,b-PX,b+PX])if(cM[e]>0&&cT[e]>cI[e]-20)return[x,y,z];return null}
// which way a tongue of flame leans, and how hard heat bends it upward
function lean(q,D,k){let x=q.vx,y=q.vy,z=q.vz,c_=0;if(q.fl){const s=Math.hypot(x,z);if(s<.5){x=Math.cos(q.r);z=Math.sin(q.r);y=.12}else{y=.05*s}}else if(q.wl){c_=q.un?0:.55}else if(q.ins){x*=.5;z*=.5;y=Math.max(y,1)+1}else{y=Math.max(y,1.2);c_=.25}const l=Math.hypot(x,y,z)||1;D[k]=x/l;D[k+1]=y/l;D[k+2]=z/l;D[k+3]=c_*(1-Math.max(0,y/l))}
let extW=0;
/* flame leaving a window or door: thrown out flat, bent up by its own heat, held under the eave, then curls around the gutter and back onto the roof */
function rollOut(q,dt,wx,wz){const a=q.wl,N=a.N,f=!FLAT&&(a.n==='front'||a.n==='rear'||a.n==='gdoor'),d=(q.x-a.o[0])*N[0]+(q.z-a.o[2])*N[2];let vn=q.vx*N[0]+q.vz*N[2];q.un=false;q.vy+=(q.vy<11?17:0)*dt;let vt=[q.vx-vn*N[0],q.vz-vn*N[2]];vt[0]+=(wx-vt[0])*dt*.6;vt[1]+=(wz-vt[1])*dt*.6;
  if(f&&d<1.12&&q.y>6.15&&q.y<7.5&&d>-.4){q.un=q.y>6.5;if(q.y>6.72){q.y=6.72;q.vy=Math.min(q.vy,.4)}vn+=(5.2-vn)*Math.min(1,dt*7);vt[0]+=rnd(9,-9)*dt;}
  else if(f&&q.y>=6.9){vn+=((d>.9?-1.7:.2)-vn)*Math.min(1,dt*3.2);const ry=7.55+Math.max(0,1.05-d)*.5;if(d<1.05&&q.y<ry)q.y=ry}
  else vn+=((d>.55?-.9:.5)-vn)*Math.min(1,dt*(d>.4?2.4:.8));
  if(d<.1&&q.y>0&&vn<0)vn=.3;q.vx=vt[0]+N[0]*vn;q.vz=vt[1]+N[2]*vn;q.vx+=(wx*N[0]*N[0])*dt*.5;q.vz+=(wz*N[2]*N[2])*dt*.5}
function puffStep(dt){const wx=Math.sin(windDir)*wind*.8,wz=-Math.cos(windDir)*wind*.8;nFire=nSmoke=0;
  for(let k=puffs.length-1;k>=0;k--){const q=puffs[k];q.l+=dt;if(q.l>q.ml||q.y>62){puffs[k]=puffs[puffs.length-1];puffs.pop();continue}
    if(q.k===1){nFire++;
      if(q.wl)rollOut(q,dt,wx,wz);
      else if(!q.ins){q.vy+=5*dt;q.vx+=(wx-q.vx)*dt*.9;q.vz+=(wz-q.vz)*dt*.9}
      else{ // carried by the gas, stopped by walls and ceilings
        const i=cellAt(q.x,q.y,q.z);if(i<0){q.l=q.ml;continue}if(q.fl){const e=Math.min(1,dt*5);q.vx+=(clamp(u[i],-9,9)*.95-q.vx)*e;q.vz+=(clamp(w[i],-9,9)*.95-q.vz)*e;q.vy=room[i]<5?clamp((7.45-q.y)*3,-1,2):0}
        const X=q.x+q.vx*dt,Z=q.z+q.vz*dt,Y=q.y+q.vy*dt,x0=q.x|0,z0=q.z|0,y0=q.y|0;if((X|0)!==x0&&!(fx[X>q.x?i+1:i]>.35))q.vx=0;if((Z|0)!==z0&&!(fz[Z>q.z?i+PX:i]>.35))q.vz=0;if((Y|0)>y0&&!(fy[i+SY]>.35))q.vy=0}}
    else{nSmoke++;const e=Math.exp(-dt*.55);q.vx=wx+(q.vx-wx)*e+rnd(.9,-.9)*dt*3;q.vz=wz+(q.vz-wz)*e+rnd(.9,-.9)*dt*3;q.vy+=((q.k<0?5:7.5)-q.vy)*dt*.7;q.y<9&&q.z>25.5&&q.z<27.4&&(q.vz=Math.max(q.vz,1.2))}
    q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;q.sz+=q.gr*dt;q.r+=q.vr*dt}}

/* ---------- rays: what is under the finger, what the water hits ---------- */
let camM='lab';
function cast(o,d,max,op={}){let b={t:max};
  for(const a of panels){if(a.gh&&!op.ghost)continue;const q=a.N[0]*d[0]+a.N[1]*d[1]+a.N[2]*d[2];if(Math.abs(q)<1e-5)continue;const r=[a.o[0]-o[0],a.o[1]-o[1],a.o[2]-o[2]],t=(r[0]*a.N[0]+r[1]*a.N[1]+r[2]*a.N[2])/q;if(t<.001||t>=b.t)continue;
    const x=[d[0]*t-r[0],d[1]*t-r[1],d[2]*t-r[2]],U=(x[0]*a.U[0]+x[1]*a.U[1]+x[2]*a.U[2])/(a.lu*a.lu),Y=(x[0]*a.V[0]+x[1]*a.V[1]+x[2]*a.V[2])/(a.lv*a.lv);if(U<0||Y<0||U>=a.w||Y>=a.h)continue;
    const j=(Y*PP|0)*a.mw+(U*PP|0);if(a.vd[j])continue;let el=null;if(a.mask[j*2]){el=covs[a.cov[j]];if(!el||el.gd||el.open&&!(op.els&&el.door&&!el.gone))continue}
    b={t,a,u:U,v:Y,el}}
  if(!op.noObj)for(const g of objs){if(g.d.thin&&!op.thin)continue;for(const q of g.b){let lo=0,hi=b.t;const mn=[q.x,q.y,q.z],mx=[q.x+q.sx,q.y+q.sy*(q.k??1),q.z+q.sz];let ok=true;for(let k=0;k<3;k++){if(Math.abs(d[k])<1e-6){if(o[k]<mn[k]||o[k]>mx[k]){ok=false;break}}else{let s=(mn[k]-o[k])/d[k],e=(mx[k]-o[k])/d[k];if(s>e)[s,e]=[e,s];lo=Math.max(lo,s);hi=Math.min(hi,e);if(lo>hi){ok=false;break}}}if(ok&&lo>.001&&lo<b.t)b={t:lo,g,q}}}
  if(op.vic)for(const q of vics){if(q.gone||q.st==='gone'||!q.J)continue;for(let k=0;k<15;k++){const p_=q.J[k],r=[p_[0]-o[0],p_[1]-o[1],p_[2]-o[2]],t=r[0]*d[0]+r[1]*d[1]+r[2]*d[2];if(t>0&&t<b.t+1.6&&Math.hypot(o[0]+d[0]*t-p_[0],o[1]+d[1]*t-p_[1],o[2]+d[2]*t-p_[2])<.42+t*.008)b={t:Math.max(.1,t-1),vic:q}}}
  if(max>=140&&!op.noSite){const h=castSite(o,d,b.t);if(h)b=h}
  if(b.t>=max&&!b.a&&!b.g&&!b.ground&&!b.vic&&!b.ex&&!b.tr)return null;b.p=[o[0]+d[0]*b.t,o[1]+d[1]*b.t,o[2]+d[2]*b.t];return b}
let vics=[];

/* ---------- water ---------- */
const drops=[];
function chill(i,q){const t=T[i];if(t>35){const d=Math.min(t-30,q);T[i]=t-d;V[i]=Math.min(2.2,V[i]+d*.0009);O[i]*=1-d*.00012;G[i]*=1-Math.min(.3,d*.0008);return d}return 0}
function soak(i,k){if(i<0||room[i]<0)return;cW[i]=Math.min(2.5,cW[i]+.55*k);cT[i]*=1-.5*k;G[i]*=1-.3*k;chill(i,260*k);wetAt=simT}
function wetP(a,U,Y,k){for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){const X=(U|0)+x,Z=(Y|0)+y;if(X<0||Z<0||X>=a.w||Z>=a.h)continue;const j=Z*a.w+X,f=x||y?.5:1;a.W[j]=Math.min(2.2,a.W[j]+.24*k*f);a.T[j]*=1-.34*k*f;a.A[j]*=.6}voidWet(a,U,Y,k)}
// a stream breaks up on what it hits: splash and steam reach the whole room, not just the spot under the nozzle
const RC=HOUSE.rooms.map((_,k)=>L.filter(i=>room[i]===k)),RF=RC.map(l=>l.filter(i=>yOf(i)<5)),RW_=HOUSE.rooms.map(()=>[]);for(const a of panels)if(a.kind!=='floor')for(let k=0;k<a.w*a.h;k++){if(a.ia[k]>=0)RW_[room[a.ia[k]]].push([a,k]);if(a.ib[k]>=0)RW_[room[a.ib[k]]].push([a,k])}
const pickOf=l=>l[Math.random()*l.length|0];
function splash(r,m){for(let n=0;n<9;n++){const i=pickOf(n<5&&r<5?RF[r]:RC[r]);chill(i,300*m);cW[i]=Math.min(2.5,cW[i]+.10*m);cT[i]*=1-.16*m;G[i]*=1-.22*m}for(let n=0;n<4;n++){const[a,k]=pickOf(RW_[r]);a.W[k]=Math.min(2.2,a.W[k]+.16*m);a.T[k]*=1-.2*m}}
function water(dt){
  for(let k=drops.length-1;k>=0;k--){const q=drops[k];q.l-=dt;q.px=q.x;q.py=q.y;q.pz=q.z;q.vy-=32*dt;if(q.k===1){const e=Math.exp(-dt*1.1);q.vx*=e;q.vz*=e}
    let dx=q.vx*dt,dy=q.vy*dt,dz=q.vz*dt,L_=Math.hypot(dx,dy,dz),dead=q.l<0;const nx=q.x+dx,ny=q.y+dy,nz_=q.z+dz;
    const near=nx>-2.5&&nx<44.5&&nz_>-2.5&&nz_<28.5&&ny<16.5;if(site&&!dead&&(nx<-2||nx>44||nz_<-2||nz_>28)&&siteDrop(q,nx,ny,nz_)){dead=true;q.x=nx;q.y=ny;q.z=nz_;if(ny>G0&&Math.random()<.4)puff(-1,nx,ny,nz_,rnd(3,-3),rnd(3,.5),rnd(3,-3),rnd(.6,.3),rnd(2.4,1.4),rnd(.6,.3),.18,0,0)}
    if(!dead&&ny<7&&!q.nv&&vehDrop(q,nx,ny,nz_)){dead=true;q.x=nx;q.y=ny;q.z=nz_}
    if(near&&!dead){const h=cast([q.x,q.y,q.z],[dx/L_,dy/L_,dz/L_],L_+.02);
      if(h){dead=true;q.x=h.p[0];q.y=h.p[1];q.z=h.p[2];if(q.fm&&q.k<2)foamHit(q.x-dx/L_*.4,q.y-dy/L_*.4,q.z-dz/L_*.4,q.fm,q.m*3);
        if(h.el?.win&&q.big&&q.k===0&&(h.el.cv||'glass')==='glass'){breakWin(h.el,h.el.n+' broken by hose stream.')}else if(h.el?.door)h.el.wet=Math.min(2.5,(h.el.wet||0)+.12*q.m);
        if(h.a&&h.a.kind==='dry'&&q.vy<0){const j=(h.v|0)*h.a.w+(h.u|0);h.a.M[j]-=q.g*1.9;h.a.T[j]=Math.max(h.a.T[j],h.a.M[j]<h.a.M0*.55?230:0)}
        {const b=cellAt(h.p[0]-dx/L_*.3,Math.max(.05,h.p[1]-dy/L_*.3),h.p[2]-dz/L_*.3);if(b>=0&&room[b]<5)spill(h.p[0]-dx/L_*.3,h.p[2]-dz/L_*.3,q.g*clamp(1-q.e/q.cap,.25,1));if(grease&&Math.hypot(h.p[0]-grease[0],h.p[1]-grease[1],h.p[2]-grease[2])<2.2)greaseFlash()}
        if(h.a){wetP(h.a,h.u,h.v,q.m);if(!h.el)erode(h.a,h.u,h.v,q);const s=h.a.N[0]*dx+h.a.N[1]*dy+h.a.N[2]*dz>0?-1:1,b=cellAt(q.x+h.a.N[0]*s*.4,q.y+h.a.N[1]*s*.4,q.z+h.a.N[2]*s*.4);if(b>=0)soak(b,q.m*.7);
          if(q.k<2&&b>=0&&drops.length<420)for(let n=0;n<2;n++)drops.push({x:q.x+h.a.N[0]*s*.08,y:q.y+h.a.N[1]*s*.08,z:q.z+h.a.N[2]*s*.08,vx:h.a.N[0]*s*rnd(9,2)+rnd(9,-9)+q.vx*.12,vy:h.a.N[1]*s*rnd(8,2)+rnd(5,-4),vz:h.a.N[2]*s*rnd(9,2)+rnd(9,-9)+q.vz*.12,m:q.m*.6,k:2,l:1.1,e:0,cap:q.cap*.4,g:0})}
        {const b0=cellAt(q.x-dx/L_*.6,Math.max(.1,q.y-dy/L_*.6),q.z-dz/L_*.6);if(b0>=0&&q.k<2)for(let n=0;n<16;n++){const b=cellAt(q.x-dx/L_*.6+rnd(3.2,-3.2),q.y+rnd(3,-1.5),q.z-dz/L_*.6+rnd(3.2,-3.2));if(b>=0&&room[b]===room[b0]){chill(b,420*q.m);cW[b]=Math.min(2.5,cW[b]+.12*q.m);cT[b]*=1-.12*q.m;G[b]*=1-.10*q.m}}}
        if(q.k<2){const b=cellAt(q.x-dx/L_*.6,Math.max(.1,q.y-dy/L_*.6),q.z-dz/L_*.6);if(b>=0)splash(room[b],q.m*(q.can?.45:1))}
        if(h.g){const b=cellAt(q.x,q.y-.1,q.z);soak(b,q.m);if(b>=0){soak(b-SY,q.m*.6);soak(b+1,q.m*.4);soak(b-1,q.m*.4);soak(b+PX,q.m*.4);soak(b-PX,q.m*.4)}}
        if(Math.random()<.3)puff(-1,q.x,q.y,q.z,rnd(3,-3),rnd(3,.5),rnd(3,-3),rnd(.5,.3),rnd(2.4,1.4),rnd(.6,.3),.16,0,0);if(Math.random()<.5)spark(q.x,q.y,q.z,rnd(6,-6),rnd(7,1),rnd(6,-6),[.85,.95,1],.4)}}
    if(!dead){q.x=nx;q.y=ny;q.z=nz_;const i=cellAt(nx,ny,nz_);if(i>=0){const f=q.k===1?330:q.k===2?200:150;let d=chill(i,f*q.m);d+=chill(i+1,f*.4*q.m)+chill(i-1,f*.4*q.m)+chill(i+PX,f*.4*q.m)+chill(i-PX,f*.4*q.m);if(q.k)d+=chill(i+SY,f*.4*q.m);
        cW[i]=Math.min(2.5,cW[i]+.06*q.m);cT[i]*=1-.04*q.m;q.e+=d;if(q.e>q.cap)dead=true;const a=q.k===1?.05:.02;u[i]+=(q.vx*.3-u[i])*a*(fx[i]?1:0);w[i]+=(q.vz*.3-w[i])*a*(fz[i]?1:0)}
      else if(ny<-14)dead=true;
      if(nx>-5&&nz_>24&&nz_<34&&q.k<2){}}
    if(dead){drops[k]=drops[drops.length-1];drops.pop()}}
  for(let k=sparks.length-1;k>=0;k--){const q=sparks[k];q.l-=dt;q.vy-=14*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;if(q.l<0){sparks[k]=sparks[sparks.length-1];sparks.pop()}}
  for(let k=chunks.length-1;k>=0;k--){const q=chunks[k];q.l-=dt;if(q.l<0){if(q.rest)debDirty=true;chunks.splice(k,1);continue}if(q.rest)continue;q.vy-=26*dt;if(q.dr){const e=Math.exp(-q.dr*dt);q.vx=q.vx*e+rnd(3,-3)*dt;q.vy*=e;q.vz=q.vz*e+rnd(3,-3)*dt}q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;q.a+=q.wa*dt;q.b+=q.wb*dt;const f=(cellAt(q.x,1,q.z)>=0?0:site?gh(q.x,q.z):-60)+Math.min(.5,q.sy*.5+.03)+(q.x*7.3%1)*.05;if(q.y<f){q.y=f;q.vy*=-.22;q.vx*=.4;q.vz*=.4;q.wa*=.3;q.wb=0;q.b*=.1;if(Math.abs(q.vy)<1.2){q.rest=true;q.b=q.sh?q.b:q.b*.3;debDirty=true}}}
}

/* ---------- tools ---------- */
const TOOLS=[
  {id:'look',n:'Look',tip:'Drag to look around. Tap a door to open or close it.'},
  {id:'h1',n:'1¾" line',gpm:1,tips:[['ss','Combination, straight stream',150],['fog','Combination, fog',150],['sb','7/8" smooth bore',160,.875],['sb','15/16" smooth bore',185,.9375],['sb','1" smooth bore',210,1]],tip:'1¾" line. Pick a nozzle, then hold on the target to flow.'},
  {id:'h2',n:'2½" line',gpm:1,big:true,tips:[['ss','Combination, straight stream',250],['fog','Combination, fog',250],['sb','1-1/8" smooth bore',265,1.125],['sb','1-1/4" smooth bore',325,1.25]],tip:'2½" line. More water and reach. Will break glass.'},
  {id:'dg',n:'Deck gun',gpm:1,big:true,tips:[['sb','1-3/8" tip',500,1.375],['sb','1-1/2" tip',600,1.5],['sb','1-3/4" tip',800,1.75],['sb','2" tip',1000,2],['fog','Master fog',750]],tip:'Deck gun. Exterior master stream. Keep crews and victims clear.'},
  {id:'can',n:'Water can',can:true,gpm:1,tips:[['ss','Stream',2.7],['fog','Fan spray',2.7]],tip:'Water can, 2.5 gallons. Hold to spray. Soak a doorway, trim or a small fire. About 55 seconds of water.'},
  {id:'xt',n:'Extinguisher',xt:true,tray:[],tip:'Extinguishers. Match the class to the fire: A wood and paper, B fuel, C live electrical, D metal and batteries, K cooking oil.'},
  {id:'k12',n:'K-12',tip:'K-12 rotary saw. Drag to cut steel, roof or walls. Close the shape to remove the section.'},
  {id:'saw',n:'Chainsaw',tip:'Chainsaw. For roof decking and walls. Will not cut the steel garage door.'},
  {id:'hook',n:'Forcible',tip:'Irons, axe and hook. Tap doors or glass. Hold on a roof, wall or ceiling to open it up.'},
  {id:'lad',n:'Ladders',tray:[['e24','24 ft extension'],['e35','35 ft extension'],['r14','14 ft roof'],['a10','10 ft attic']],tip:'Pick a ladder, then tap an eave, wall, roof or room. Tap a ladder to take it down.'},
  {id:'ppv',n:'PPV fan',tip:'Tap an exterior door or opening to set the fan. Tap the fan to shut it down. Open an exhaust first.'},
  {id:'flare',n:'Ignite',tip:'Tap a surface or fuel to ignite it.'},
  {id:'pour',n:'Liquid fuel',tray:LK.filter(k=>!LIQ[k].hid).map(k=>[k,LIQ[k].n,LIQ[k].c]),tip:'Select a liquid, drag on the floor to pour, then ignite.'},
  {id:'vic',n:'Victims',tray:[['0','Adult man'],['1','Adult woman'],['2','Large man'],['rm','Remove']],tip:'Pick who, then tap a floor or the yard. Pick Remove, then tap a victim to take them out.'},
  {id:'bag',n:'Med bags',tray:[['tr','Trauma bag'],['o2','O2 bag'],['mo','Heart monitor']],tip:'Tap the ground to set a bag down. Tap a bag to pick it up. Patient care uses the bags beside the patient.'},
  {id:'cov',n:'Board up',tray:[['board','Plywood'],['plexi','Plexiglas'],['glass','Glass']],tip:'Pick a cover, then tap a window to put it on.'},
  {id:'place',n:'Fuel load',tray:Object.keys(STUFF).map(k=>[k,STUFF[k].n,STUFF[k].b[0][6]]),tip:'Select a fuel package and tap a floor to place it.'}];
const tipSel={h1:0,h2:2,dg:1,can:0},pins=[],CAN=2.5;let can=CAN;let lastAim=null;
let tool='look',liq='gas',item='pallets',speed=1,paused=false,gallons=0,tic=false,flowV=false,night=false,sel=3;
const ptr={x:0,y:0,on:false,seen:false};let hit=null,emit=0;const sawS={a:null,u:0,v:0,busy:0,dir:[1,0,0],on:false};
const TL=()=>TOOLS.find(t=>t.id===tool);
const CUT={k12:{roof:5.6,wall:3.8,part:5,steel:4.8,dry:8,floor:0},saw:{roof:9.5,wall:7,part:9,steel:0,dry:10,floor:0}};
function kerf(a,U,Y){const x=Math.round(U*PP),y=Math.round(Y*PP);let n=0;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const X=x+i,Z=y+j;if(X<0||Z<0||X>=a.mw||Z>=a.mh)continue;const k=Z*a.mw+X;if(i>=-1&&i<1&&j>=-1&&j<1){if(!a.mask[k*2]){a.mask[k*2]=255;if(a.kind!=='roof'&&a.kind!=='dry')a.fr[k]=255;n++}}else if(!a.mask[k*2])a.mask[k*2+1]=255}if(n){if(a.n==='gdoor')GD.saw+=n;a.dm=true;dirty=true}return n}
const PXM=Math.max(...panels.map(a=>a.mw*a.mh)),vis=new Uint8Array(PXM),stk=new Int32Array(PXM+8);
function detach(a){if(a.kind==='floor')return;const W=a.mw,H=a.mh,N=W*H;vis.fill(0,0,N);let n=0;const sol=j=>!a.vd[j]&&!a.mask[j*2],add=j=>{if(!vis[j]&&sol(j)){vis[j]=1;stk[n++]=j}};
  for(let x=0;x<W;x++){add((H-1)*W+x);if(a.kind!=='steel')add(x)}for(let y=0;y<H;y++){add(y*W);add(y*W+W-1)}
  if(a.kind==='wall')for(let j=0;j<N;j++)if(!a.vd[j]&&(a.vd[j-1]||a.vd[j+1]||a.vd[j+W]))add(j);
  while(n){const j=stk[--n],x=j%W;if(x)add(j-1);if(x<W-1)add(j+1);if(j>=W)add(j-W);if(j<N-W)add(j+W)}
  let tot=0;for(let j=0;j<N;j++){if(vis[j]||!sol(j))continue;let m=0,k=0;stk[m++]=j;vis[j]=1;const cells=[];while(m){const q=stk[--m],x=q%W;cells.push(q);if(x)addI(q-1);if(x<W-1)addI(q+1);if(q>=W)addI(q-W);if(q<N-W)addI(q+W)}
    function addI(q){if(!vis[q]&&sol(q)){vis[q]=1;stk[m++]=q}}
    for(const q of cells){a.mask[q*2]=255;if(a.kind!=='roof'&&a.kind!=='dry')a.fr[q]=255}tot+=cells.length;const s=a.kind==='steel'?1:a.kind==='roof'||a.kind==='dry'?-1:1;
    for(let q=0,c_=Math.min(16,1+cells.length/70|0);q<c_;q++){const e=cells[Math.random()*cells.length|0],b=pt(a,(e%W)/PP,(e/W|0)/PP),g=Math.min(1.5,Math.sqrt(cells.length)/PP*.55);chunk(b[0],b[1],b[2],a.N[0]*s*rnd(3,1),a.kind==='roof'?-2:rnd(1),a.N[2]*s*rnd(3,1),a.kind==='steel'?(GD.ch>.3?'#5b4b42':GD.ch>.12?'#a39a90':'#dededa'):a.kind==='roof'?(q%2?'#37312f':'#b58b55'):a.kind==='dry'?'#e4dfd3':'#cdbf98',rnd(g,g*.5),.12,rnd(g,g*.5),a.kind==='steel'?40:18)}}
  if(tot){a.dm=true;dirty=true;if(tot>90){bang(.7,a.kind==='steel'?900:260);say(a.kind==='steel'?'Garage door section removed.':a.kind==='roof'?'Roof opened. Open the ceiling below to vent the rooms.':'Section removed.')}}}
function pull(a,U,Y,r){if(TWO&&a.n==='ceil'){const n=peel(a,[2,3],U-r,U+r,Y-r,Y+r,(X,Q)=>Math.hypot(X-U,Q-Y)/r+noise(X*24,Q*24)*.45<1.15);if(!n)return false;debris(a,U,Y,r);bang(.3,380);return true}let n=0;eachPx(a,U-r,U+r,Y-r,Y+r,(j,x,y)=>{const d=Math.hypot(x/PP-U,y/PP-Y)/r;if(d+noise(x*3,y*3)*.45<1.15&&!a.mask[j*2]&&!a.vd[j]){a.mask[j*2]=255;n++}});if(!n)return false;a.dm=true;dirty=true;debris(a,U,Y,r);bang(.3,380);return true}
function doorTap(h){if(h?.a?.n==='gdoor'&&(tool==='look'||tool==='hook')){gdTap(tool==='hook');return true}const e=h?.el;if(!e||!e.door||e.gone)return false;if(e.cv==='board'&&!e.open){pryDoor(e);return true}setDoor(e,!e.open);say(e.n+(e.open?' is open.':' is closed.')+(e.open&&hrrS>.4?' Flow path changed.':''));return true}
function useHook(){if(ptr.on&&chop===0&&vehTool('hook')){chop=.01;return}if(ptr.on&&chop===0&&utilTap())return;const h=cast(...ray(),200,{els:true});if(doorTap(h))return;if(h?.el?.win)return hitWin(h.el,h.el.n+' cleared.');
  if(camM==='lab'){const o=ray(),t=(8-o[0][1])/o[1][1],x=o[0][0]+o[1][0]*t,z=o[0][2]+o[1][2]*t;if(t>0&&x>0&&x<42&&z>0&&z<26){const J_=((26-z)*PP|0)*P.ceil.mw+(x*PP|0);if(!P.ceil.mask[J_*2]&&hookPull(P.ceil,x,26-z,o[1]))return}}
  if(!h?.a)return;const a=h.a;if(a.kind==='dry'||a.kind==='part'||a.kind==='wall'||a.kind==='roof'&&!a.gh){if(a.kind==='roof')shake=Math.max(shake,.05);if(hookPull(a,h.u,h.v,ray()[1]))voidTell(a,h.u,h.v)}else if(a.kind==='steel')say('Garage door is locked. Cut it with the K-12.');else if(a.kind==='floor')say('Nothing to pull there.','nf',6)}
let chop=0;function holdHook(dt){if(tool!=='hook'||!ptr.on)return;chop+=dt;if(chop>.42){chop=0;const h=cast(...ray(),200,{els:true});if(h&&!h.el)useHook()}}
function light(x,y,z,r,k=1){for(let Y=Math.floor(y-r);Y<=y+r;Y++)for(let Z=Math.floor(z-r);Z<=z+r;Z++)for(let X=Math.floor(x-r);X<=x+r;X++){const i=cellAt(X+.5,Y+.5,Z+.5);if(i<0||(X+.5-x)**2+(Y+.5-y)**2+(Z+.5-z)**2>r*r+.6)continue;T[i]=Math.max(T[i],620*k);G[i]+=.25;cW[i]=0;if(cM[i]>0||qM[i]>0)cT[i]=Math.max(cT[i],430*k)}}
function useFlare(){if(vehTool('flare'))return;const h=hit;if(!h)return;if(h.ex||h.tr)return lightSite(h);const q=h.p,N=h.a?h.a.N:[0,0,0];if(h.a){const s=N[0]*(q[0]-eye[0])+N[1]*(q[1]-eye[1])+N[2]*(q[2]-eye[2])>0?-1:1;const j=(h.v|0)*h.a.w+(h.u|0);if(h.a.K)h.a.T[j]=Math.max(h.a.T[j],430);light(q[0]+N[0]*s*.5,q[1]+N[1]*s*.5,q[2]+N[2]*s*.5,1.1)}else light(q[0],q[1]+.2,q[2],1.2)}
function usePour(dt){const h=hit;if(!h||!ptr.on)return;const q=h.p,L_=LIQ[liq];if(h.ground||h.ex||h.tr)return say('Pour it inside the house.','pg',5);const i=cellAt(q[0],Math.max(.2,q[1]+(h.a?.kind==='floor'?.2:-.2)),q[2]);if(i<0)return;
  if(h.a?.kind==='floor'){const a=h.a,r=.95*L_.sp;for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){const d=Math.hypot(x,y)/r;if(d>1.4)continue;const k=cellAt(q[0]+x,.2,q[2]+y);if(k>=0){const am=(1.4-d)*22*dt*(L_.thick||1);qM[k]=Math.min(46*(L_.thick||1),qM[k]+am);qK[k]=LK.indexOf(liq)}}
    eachPx(a,h.u-r*1.3,h.u+r*1.3,h.v-r*1.3,h.v+r*1.3,(j,x,y)=>{const d=Math.hypot(x/PP-h.u,y/PP-h.v)/r;if(d+noise(x*2.3,y*2.3)*.55<1.2)a.mask[j*2+1]=Math.min(125,a.mask[j*2+1]+22)});a.dm=true;pud=hex(L_.c)}
  else{qM[i]=Math.min(60,qM[i]+24*dt);qK[i]=LK.indexOf(liq)}}
let pud=[1,1,1];
function usePlace(){const h=hit,d=STUFF[item];if(!h)return;if(h.ground||h.ex||h.tr||h.a&&h.a.kind!=='floor'&&h.a.kind!=='dry')return say('Tap a floor inside the house.','pf',3);const w_=Math.max(...d.b.map(b=>b[0]+b[3])),e=Math.max(...d.b.map(b=>b[2]+b[5])),x=clamp(h.p[0]-w_/2,.6,41.4-w_),z=clamp(h.p[2]-e/2,.3,25.7-e);if(objs.length>40)return say('Fuel load limit reached. Reset to clear.');addObj(d,x,Math.max(0,h.p[1]),z);bang(.2,220);say(d.n+' placed.')}
function line_(id,sel,n,g,dt,acc){const t=TOOLS.find(q=>q.id===id),[k,,gpm]=t.tips[sel],fg=k==='fog',sb=k==='sb',rate=t.can?46:Math.min(190,gpm*.52),hv=t.can?.62:clamp(gpm/60/rate/.032,1,2.7);if(t.can){if(can<=0){say('The can is empty. Tap Refill.','ce',4);return}can=Math.max(0,can-gpm/60*dt);if(can<=0){ptr.on=false;trayFor(t);say('The can is empty. Tap Refill.')}}gallons+=gpm/60*dt;acc.e+=rate*dt;
  while(acc.e>1){acc.e--;if(drops.length>620)break;const sp=t.can?(fg?34:52):(fg?48:sb?96:80)*(gpm>450?1.2:1),sc=t.can?(fg?.17:.012):fg?.21:sb?.0045:.013,dx=g[0]-n[0],dy=g[1]-n[1],dz=g[2]-n[2],L_=Math.hypot(dx,dy,dz)||1,tt=L_/sp,j=()=>rnd(sc,-sc)*sp,f=Math.random()*dt;
    drops.push({ev:curEv,x:n[0]+dx/L_*sp*f,y:n[1]+dy/L_*sp*f,z:n[2]+dz/L_*sp*f,vx:dx/tt+j(),vy:dy/tt+16*tt+j(),vz:dz/tt+j(),m:t.can?.24:(fg?.72:sb?1.02:.86)*Math.sqrt(hv),can:t.can,k:fg?1:0,l:2.6,e:0,cap:(fg?6800:5600)*hv*(curFoam?1.4:1),big:t.big||sb&&gpm>200,sb,g:gpm/60/rate,fm:curFoam})}}
const mainE={e:0};
function hose(dt){for(const q of pins)line_(q.id,q.sel,q.n,q.g,dt,q);const t=TL();if(!t.tips||!ptr.on)return;const n=nozzle(),g=hit?hit.p:[0,1,2].map(k=>eye[k]+rayD[k]*60);lastAim={id:t.id,n,g};curFoam=t.can?null:pFoam;line_(t.id,tipSel[t.id],n,g,dt,mainE);curFoam=null}
function lockLine(){if(!lastAim||lastAim.id!==tool)return say('Flow the line on a target first, then lock it.');if(pins.length>2)return say('Three lines are already locked.');const t=TL();pins.push({id:tool,sel:tipSel[tool],n:lastAim.n.slice(),g:lastAim.g.slice(),e:0});say(t.n+' locked on that spot. Pick another tool and keep working.')}

/* ---------- camera ---------- */
let nearD=.12,farD=1600,eye=[0,0,0],FW=[0,0,-1],RT=[1,0,0],UP=[0,1,0],tx=.5,ty=.4,rayD=[0,0,-1];const VP=F32(16);
const BNX=[-110,190,-60,110];const VZ=OVER?1.55:TWO?1.18:1,VY=OVER?12:TWO?6.6:4.6;const orb={yaw:-.42,pit:.5,z:(innerWidth<1100?1.05:1.4)*VZ,tx:21,ty:VY,tz:13},walk={x:21,y:5.4,z:22,yaw:0,pit:0,fly:null},stick={x:0,y:0},stick2={x:0,y:0},mv_=[0,0,0];
function camera(dt){PXA=PIX&&(camM!=='in'||!teach.on);
  const as=RW/RH;if(camM==='in'){
    if(walk.fly){const f=walk.fly;f.t=Math.min(1,f.t+dt*1.7);const k=f.t*f.t*(3-2*f.t);for(const q of['x','y','z','yaw','pit'])walk[q]=lerp(f.a[q],f.b[q],k);if(f.t>=1)walk.fly=null}
    const mx=stick.x+(keys.d?1:0)-(keys.a?1:0),mz=stick.y+(keys.w?1:0)-(keys.s?1:0),my=(keys.e||vy>0?1:0)-(keys.q||vy<0?1:0),run=keys.shift?2.2:1,k_=1-Math.exp(-dt*9);
    walk.yaw+=(stick2.x*2.1+((keys.right?1:0)-(keys.left?1:0))*1.7)*dt;walk.pit=clamp(walk.pit+(stick2.y*1.5+((keys.up?1:0)-(keys.down?1:0))*1.2)*dt,-1.4,1.4);if(mx||mz||my||stick2.x||stick2.y)walk.fly=null;
    const s=Math.sin(walk.yaw),c_=Math.cos(walk.yaw);mv_[0]+=((s*mz+c_*mx)*10*run-mv_[0])*k_;mv_[2]+=((-c_*mz+s*mx)*10*run-mv_[2])*k_;{const hs_=walk.x>0&&walk.x<42&&walk.z>0&&walk.z<26&&walk.y<(TWO?16:9.5);mv_[1]+=((my*5.5+(hs_?0:Math.sin(walk.pit)*mz*10))*run-mv_[1])*k_}walk.x=clamp(walk.x+mv_[0]*dt,-90,130);walk.z=clamp(walk.z+mv_[2]*dt,-90,120);walk.y=clamp(walk.y+mv_[1]*dt,walk.x>0&&walk.x<42&&walk.z>0&&walk.z<26?.7:gh(walk.x,walk.z)+.95,60);
    eye=[walk.x,walk.y,walk.z];const cp_=Math.cos(walk.pit);FW=[s*cp_,Math.sin(walk.pit),-c_*cp_];ty=as<1?.82:.62;tx=ty*as}
  else{if(PXA){for(const[a,b_]of[['up','w'],['down','s'],['left','a'],['right','d']])if(keys[a]&&!keys[b_])keys[b_]=2;else if(keys[b_]===2&&!keys[a])keys[b_]=false}if(camM!=='in'&&(keys.w||keys.s||keys.a||keys.d)){lookQ=null;const s=Math.sin(orb.yaw),c_=Math.cos(orb.yaw),q=(keys.shift?2:1)*15*orb.z*dt,z_=(keys.w?1:0)-(keys.s?1:0),x_=(keys.d?1:0)-(keys.a?1:0);const w_=camM==='out'||OWN?1:0;orb.tx=clamp(orb.tx+(-s*z_+c_*x_)*q,w_?BNX[0]:-10,w_?BNX[1]:52);orb.tz=clamp(orb.tz+(-c_*z_-s*x_)*q,w_?BNX[2]:-10,w_?BNX[3]:40)}if(lookQ&&camM!=='in'){const k_=1-Math.exp(-dt*4.5);for(const q of['tx','tz','z','pit','yaw'])if(lookQ[q]!=null)orb[q]+=(lookQ[q]-orb[q])*k_;if((lookQ.t-=dt)<0){if(lookQ.yaw!=null){while(lookQ.yaw>Math.PI){lookQ.yaw-=6.283185307}while(lookQ.yaw<-Math.PI)lookQ.yaw+=6.283185307;orb.yaw=lookQ.yaw}lookQ=null}}ty=PXA?as<1?.27:.15:.36;tx=ty*as;const D=Math.max(29/tx,20/ty)*orb.z*.95,cp_=Math.cos(orb.pit);const oy=orb.ty-(innerWidth<1100&&!teach.on?6.5*orb.z:0);eye=[orb.tx+Math.sin(orb.yaw)*cp_*D,Math.max(site?gh(orb.tx+Math.sin(orb.yaw)*cp_*D,orb.tz+Math.cos(orb.yaw)*cp_*D)+1.15:-30,oy+Math.sin(orb.pit)*D),orb.tz+Math.cos(orb.yaw)*cp_*D];FW=[orb.tx-eye[0],oy-eye[1],orb.tz-eye[2]];const l=Math.hypot(...FW);FW=FW.map(k=>k/l)}
  farD=OWN&&camM!=='in'?Math.max(1600,Math.hypot(eye[0]-orb.tx,eye[1]-orb.ty,eye[2]-orb.tz)*2.6):1600;
  camMat(camM!=='in'?PXA?Math.max(1,Math.hypot(eye[0]-orb.tx,eye[1]-orb.ty,eye[2]-orb.tz)*.38):1:eye[0]>-3&&eye[0]<45&&eye[2]>-3&&eye[2]<30&&eye[1]<14?.12:.4);
  const h=[FW[0],FW[2]],hl=Math.hypot(...h)||1;for(const a of panels)a.gh=camM==='lab'&&(a.kind==='roof'||a.kind==='dry'&&!((TWO||FIN)&&cutLv===2&&a.n==='ceil')||a.hi&&cutLv===1||a.ext&&-(a.N[0]*h[0]+a.N[2]*h[1])/hl>.12)}
function camMat(nr_){const l=Math.hypot(FW[0],FW[2])||1;RT=[-FW[2]/l,0,FW[0]/l];UP=[RT[1]*FW[2]-RT[2]*FW[1],RT[2]*FW[0]-RT[0]*FW[2],RT[0]*FW[1]-RT[1]*FW[0]];
  // the drawn look moves in whole pixels, so nothing crawls while the view slides
  if(PXA&&camM!=='in'){const D_=(orb.tx-eye[0])*FW[0]+(orb.ty-eye[1])*FW[1]+(orb.tz-eye[2])*FW[2];pzF=2*D_*ty/RH;for(const A of[RT,UP]){const a=eye[0]*A[0]+eye[1]*A[1]+eye[2]*A[2],e=Math.round(a/pzF)*pzF-a;for(let k=0;k<3;k++)eye[k]+=A[k]*e}}
  const n=nearD=nr_,f=farD,A=-(f+n)/(f-n),B=-2*f*n/(f-n),d=(a)=>-(a[0]*eye[0]+a[1]*eye[1]+a[2]*eye[2]);
  VP.set([RT[0]/tx,UP[0]/ty,-A*FW[0],FW[0],RT[1]/tx,UP[1]/ty,-A*FW[1],FW[1],RT[2]/tx,UP[2]/ty,-A*FW[2],FW[2],d(RT)/tx,d(UP)/ty,-A*d(FW)+B,d(FW)]);}
function ray(){const x=ptr.x*2-1,y=1-ptr.y*2;const d=[0,1,2].map(k=>FW[k]+RT[k]*x*tx+UP[k]*y*ty),l=Math.hypot(...d);return[eye.slice(),d.map(k=>k/l)]}
/* tools float at the pointer, no operator */
function nozzle(){if(camM==='in'&&(!hit||hit.t<7))return[0,1,2].map(k=>eye[k]+FW[k]*1.4+RT[k]*.7-UP[k]*.75);const t=hit?hit.t:40,d=Math.min(8.5,t*.45),q=hit?hit.p:[0,1,2].map(k=>eye[k]+rayD[k]*40),e=Math.max(.12,Math.min(1,t/60));return[0,1,2].map(k=>q[k]-rayD[k]*d+RT[k]*2.6*e+(k===1?-.4:0)-UP[k]*1.6*e)}

/* ---------- things drawn as boxes each frame ---------- */
const bas=(yaw)=>[[Math.cos(yaw),0,-Math.sin(yaw)],[0,1,0],[Math.sin(yaw),0,Math.cos(yaw)]],sc=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const HX={coat:hex('#c79d57'),lime:hex('#e4f24a'),blk:hex('#1b181e'),scba:hex('#3a3f49'),hel:hex('#26212a'),shield:hex('#d8402f'),boot:hex('#1f1c20'),mask:hex('#8fd6e6'),steel:hex('#c4cad0'),org:hex('#e8641b'),wht:hex('#f7f2e4'),brn:hex('#8b5f33'),red:hex('#b5281f'),yel:hex('#c99a1c'),jkt:hex('#b8912f')};
function sawModel(b,o,D,N,kind,t){const f=v=>{const l=Math.hypot(...v)||1;return v.map(k=>k/l)};let d=f(D);const dn=d[0]*N[0]+d[1]*N[1]+d[2]*N[2];d=f(d.map((k,j)=>k-N[j]*dn));const s=[d[1]*N[2]-d[2]*N[1],d[2]*N[0]-d[0]*N[2],d[0]*N[1]-d[1]*N[0]];
  const at_=(a,h,c_)=>[0,1,2].map(k=>o[k]-d[k]*a+N[k]*h+s[k]*c_),q=(a,h,c_,l,w_,e,cl,m='paint',r=.08)=>{MT=MATS[m];RR=r;obb(b,at_(a,h,c_),sc(d,l/2),sc(N,e/2),sc(s,w_/2),cl)},c2=(A,B,r,cl,m='rubber',r2=r)=>{MT=MATS[m];cyl(b,at_(...A),at_(...B),r,r2,cl,0,0,0,10)},dk=hex('#1c1d1f'),gr=hex('#43474b'),org=hex('#d9641e'),st=hex('#aab0b4');
  if(kind==='k12'){MT=MATS.chrome;cyl(b,at_(0,.42,-.035),at_(0,.42,.035),.72,.72,st,0,0,0,30);cyl(b,at_(0,.42,-.07),at_(0,.42,.07),.17,.17,gr,0,0,0,12);if(t)for(let k=0;k<4;k++){const a=t*22+k*1.57;MT=MATS.paint;RR=0;obb(b,[0,1,2].map(j=>at_(0,.42,0)[j]+(d[j]*Math.cos(a)+N[j]*Math.sin(a))*.45),d.map((m,j)=>(m*Math.cos(a)+N[j]*Math.sin(a))*.22),d.map((m,j)=>(-m*Math.sin(a)+N[j]*Math.cos(a))*.02),sc(s,.04),gr)}
    for(let k=0;k<7;k++){const a=.25+k*.42,p_=at_(Math.cos(a)*-.0+Math.cos(a)*.78*-1*-1,.42+Math.sin(a)*.78,0),X_=[0,1,2].map(j=>d[j]*Math.sin(a)+N[j]*Math.cos(a)),Y_=[0,1,2].map(j=>-d[j]*Math.cos(a)+N[j]*Math.sin(a));MT=MATS.metal;RR=.03;obb(b,p_,sc(X_,.19),sc(Y_,.05),sc(s,.15),gr)}
    q(1.05,.62,.12,1.5,.16,.3,gr,'metal',.04);q(2.35,.78,0,1.35,.78,.82,org,'paint',.14);q(2.3,1.25,0,1,.6,.2,dk,'paint',.08);q(2.35,.32,0,1.4,.82,.14,dk,'rubber',.05);q(2.75,.78,.41,.6,.06,.5,dk,'paint',.03);c2([3.05,1.12,0],[3.75,1.0,0],.11,dk);c2([3.75,1.0,0],[3.7,.4,0],.11,dk);c2([3.7,.4,0],[3.05,.42,0],.09,dk);c2([1.5,.85,-.46],[1.5,1.75,-.3],.08,dk);c2([1.5,1.75,-.3],[1.5,1.75,.36],.09,dk);c2([1.5,1.75,.36],[1.5,.85,.5],.08,dk);c2([2,1.3,.2],[2,1.44,.2],.12,dk,'paint')}
  else{const j=t?Math.sin(t*90)*.012:0;q(.1,.34+j,0,2.5,.05,.32,st,'chrome',.0);c2([-1.15,.34+j,-.026],[-1.15,.34+j,.026],.16,st,'chrome');q(.1,.51+j,0,2.5,.09,.05,dk,'paint',0);q(.1,.17+j,0,2.5,.09,.05,dk,'paint',0);c2([-1.15,.34+j,-.04],[-1.15,.34+j,.04],.19,dk,'paint');for(let k=0;k<9;k++){const x=-1+((k*.27+(t*7)%.27));q(x,.56+j,0,.09,.11,.05,st,'chrome',0)}
    q(2.05,.55,0,1.45,.8,.72,org,'paint',.14);q(1.95,1.0,0,1.05,.62,.24,hex('#d9d9d4'),'paint',.08);q(1.3,.4,.36,.5,.12,.4,gr,'metal',.04);c2([2.7,.95,0],[3.55,.82,0],.11,dk);c2([3.55,.82,0],[3.5,.28,0],.1,dk);c2([3.5,.28,0],[2.6,.3,0],.1,dk);c2([1.35,.6,-.5],[1.35,1.5,-.32],.075,dk);c2([1.35,1.5,-.32],[1.35,1.5,.34],.08,dk);c2([1.35,1.5,.34],[1.35,.6,.48],.075,dk);q(.98,1.2,0,.06,.7,.55,dk,'paint',.03)}
  MT=0;RR=0}
// pressurized water extinguisher: steel tank, gauge, short hose and tip
function canModel(b,n,g,z){const nm=v_=>{const l=Math.hypot(...v_)||1;return v_.map(k=>k/l)},D=nm(g.map((k,j)=>k-n[j])),s=nm([-D[2],.0001,D[0]]),dk=hex('#17181a'),st=hex('#c6cacc'),o=[n[0]-D[0]*1.5*z+s[0]*1.05*z,n[1]-1.75*z,n[2]-D[2]*1.5*z+s[2]*1.05*z],P_=(y,x=0,f=0)=>[o[0]+s[0]*x*z+D[0]*f*z,o[1]+y*z,o[2]+s[2]*x*z+D[2]*f*z],c2=(A,B,r,r2,cl,m)=>{MT=MATS[m];cyl(b,A,B,r*z,r2*z,cl,0,0,0,22)};
  c2(P_(-.98),P_(-.9),.36,.38,dk,'rubber');c2(P_(-.9),P_(.92),.4,.4,st,'chrome');c2(P_(.92),P_(1.08),.4,.32,st,'chrome');c2(P_(1.08),P_(1.17),.32,.14,st,'chrome');c2(P_(-.3),P_(.48),.405,.405,hex('#b3261e'),'paint');c2(P_(-.02),P_(.2),.41,.41,hex('#ece9e0'),'paint');c2(P_(1.17),P_(1.36),.12,.12,HX.steel,'metal');
  c2(P_(1.42,-.1),P_(1.5,.62),.055,.05,dk,'rubber');c2(P_(1.36,0),P_(1.3,.55),.05,.045,HX.steel,'metal');c2(P_(1.28,0,.1),P_(1.28,0,.19),.1,.1,hex('#ece9e0'),'paint');
  const a=P_(1.3,-.12),e=n.map((k,j)=>k-D[j]*.75*z),c_=[(a[0]+e[0])/2-s[0]*.9*z,Math.min(a[1],e[1])-.75*z,(a[2]+e[2])/2-s[2]*.9*z];let q=a;for(let k=1;k<=12;k++){const t=k/12,u_=1-t,r=[0,1,2].map(j=>u_*u_*a[j]+2*u_*t*c_[j]+t*t*e[j]);c2(q,r,.075,.075,dk,'rubber');q=r}
  c2(e,n.map((k,j)=>k-D[j]*.2*z),.1,.085,dk,'rubber');c2(n.map((k,j)=>k-D[j]*.2*z),n,.07,.05,hex('#b98a35'),'metal');MT=0}
function nozModel(b,n,g,big,tip,gun,on,now,z){const nm=v_=>{const l=Math.hypot(...v_)||1;return v_.map(k=>k/l)},D=nm(g.map((k,j)=>k-n[j])),s=nm([-D[2],.0001,D[0]]),h=[s[1]*D[2]-s[2]*D[1],s[2]*D[0]-s[0]*D[2],s[0]*D[1]-s[1]*D[0]],r_=(gun?.55:big?.36:.26)*z;
    const A_=(a,u_=0,v_=0)=>n.map((k,j)=>k-D[j]*a*z+h[j]*u_*z+s[j]*v_*z),c2=(a,e,r0,r1,cl,m)=>{MT=MATS[m];cyl(b,A_(a),A_(e),r0,r1,cl,0,0,0,16)},dk=hex('#1b1c1e');
    if(tip[0]==='sb'){const e=clamp((tip[3]||1)*.36,.28,.7);c2(-1.15,.5,r_*e,r_*.85,HX.steel,'metal');c2(-1.17,-1.1,r_*e*1.18,r_*e*1.18,HX.steel,'metal');c2(-1.18,-1.16,r_*e*.7,r_*e*.7,dk,'paint');c2(.5,.62,r_*1.05,r_*1.05,dk,'rubber')}else{c2(0,.42,r_*1.16,r_*1.16,dk,'rubber');for(let k=0;k<3;k++)c2(.05+k*.11,.1+k*.11,r_*1.24,r_*1.24,dk,'rubber');c2(.42,.6,r_*.95,r_*.95,HX.steel,'metal')}c2(.6,1.1,r_*1.05,r_*.92,big?hex('#2b2e31'):hex('#9c2b22'),'metal');c2(1.1,2.5,r_*.78,r_*.82,HX.steel,'metal');c2(2.5,2.95,r_*1.18,r_*1.18,HX.steel,'metal');for(let k=0;k<3;k++)c2(2.58+k*.13,2.63+k*.13,r_*1.3,r_*1.3,HX.steel,'metal');
    MT=MATS.rubber;for(const v_ of[-1,1])cyl(b,A_(1.7,0,v_*.34),A_(1.35,.82,v_*.34),.055*z,.055*z,dk,0,0,0,8);cyl(b,A_(1.35,.82,-.36),A_(1.35,.82,.36),.085*z,.085*z,big?dk:hex('#a88419'),0,0,0,10);cyl(b,A_(1.75,-.2),A_(1.95,-1),.12*z,.1*z,dk,0,0,0,10);
    MT=MATS.cloth;let pv=n.map((k,j)=>k-D[j]*2.95*z);for(let k=1;k<9;k++){const w_=on?Math.sin(now*19+k*.8)*.03:0,nx=pv.map((m,j)=>m-D[j]*.72*z+(j===1?-.05*k*k*.42*z:0)+s[j]*w_);cyl(b,pv,nx,r_*.8,r_*.8,big?hex('#cfc7ad'):hex('#b79a3a'),0,0,0,14);ell(b,nx,[r_*.8,0,0],[0,r_*.8,0],[0,0,r_*.8],big?hex('#cfc7ad'):hex('#b79a3a'));pv=nx}MT=0}
function dyn(dt,now){const b=live;b.n=0;b.ov=0;gdDraw(b);boardDraw(b);
  for(const d of doors){const a=P[d.p];if(d.gl||d.barn){doorX(b,d);continue}if(d.gone||a.gh)continue;const wd=d.u1-d.u0,o=pt(a,d.u0,0),U=sc(a.U,1/a.lu);let D=U;if(d.open){const s=a.N.map(k=>-k);D=[U[0]*.12+s[0]*.99,0,U[2]*.12+s[2]*.99]}const nn=[D[2],0,-D[0]],ins=d.open||a.ax?1:0,ch=d.char||0,C=hex(d.c),O=(x,y,z)=>[o[0]+D[0]*x+nn[0]*z-a.N[0]*.06,y,o[2]+D[2]*x+nn[2]*z-a.N[2]*.06];RR=.02;MT=0;obb(b,O(wd/2,3.4,0),sc(D,wd/2-.02),[0,3.38,0],sc(nn,.075),C,ch,ch*500,ins);
    for(const z of[-.085,.085])for(const x of[.27,.73])for(const[y,h]of[[1.35,.85],[3.35,.75],[5.35,.85]]){RR=.05;obb(b,O(wd*x,y,z),sc(D,wd*.155),[0,h,0],sc(nn,.022),C,ch,ch*500,ins)}RR=0;MT=MATS.chrome;for(const z of[-1,1]){cyl(b,O(wd-.28,3.15,z*.07),O(wd-.28,3.15,z*.26),.05,.05,HX.steel,ch,0,ins,8);cyl(b,O(wd-.24,3.15,z*.26),O(wd-.66,3.15,z*.26),.045,.045,HX.steel,ch,0,ins,8)}MT=0}
  for(const q of wins){const a=P[q.p];if(a.gh||q.open||q.cv!=='board')continue;const m=(q.u0+q.u1)/2,y=(q.v0+q.v1)/2,U=sc(a.U,1/a.lu),c1=pt(a,m,y),N_=a.N,ch=clamp((q.heat||0)/q.lim,0,1),O=(x,v_,d)=>[c1[0]+U[0]*x+N_[0]*d,c1[1]+v_,c1[2]+U[2]*x+N_[2]*d];MT=BT==='burn'?MATS.metal:MATS.wx;obb(b,O(0,0,.16),sc(U,(q.u1-q.u0)/2+.28),[0,(q.v1-q.v0)/2+.28,0],sc(N_,.035),hex(BT==='burn'?'#747b7f':'#a3835a'),ch,ch*380);for(const e of[-1,1])obb(b,O(0,e*(q.v1-q.v0)*.27,.24),sc(U,(q.u1-q.u0)/2+.1),[0,.15,0],sc(N_,.06),hex(BT==='burn'?'#4d5357':'#7f6240'),ch,ch*380);MT=MATS.metal;for(const e of[-1,1])for(const f of[-1,1])obb(b,O(f*(q.u1-q.u0)*.36,e*(q.v1-q.v0)*.27,.32),sc(U,.06),[0,.06,0],sc(N_,.03),HX.steel);MT=0}
  for(const q of wins){const a=P[q.p];if(a.gh||q.open)continue;const m=(q.u0+q.u1)/2,y=(q.v0+q.v1)/2,U=sc(a.U,1/a.lu);const c1=pt(a,m,y);MT=0;RR=.02;const w_=(q.u1-q.u0)/2,h_=(q.v1-q.v0)/2,Nn=a.N;for(const e of[-h_+.07,0,h_-.07])obb(b,[c1[0]-Nn[0]*.05,c1[1]+e,c1[2]-Nn[2]*.05],sc(U,w_),[0,e?.07:.085,0],sc(Nn,.08),HX.wht);const cl_=q.u1-q.u0>5?[-w_+.06,-1.2,1.2,w_-.06]:[-w_+.06,w_-.06];for(const e of cl_)obb(b,[pt(a,m+e,y)[0]-Nn[0]*.05,y,pt(a,m+e,y)[2]-Nn[2]*.05],sc(U,.065),[0,h_,0],sc(Nn,.08),HX.wht);RR=0;for(const e of q.u1-q.u0>5?[-2.35,0,2.35]:[0])obb(b,[pt(a,m+e,y)[0]-Nn[0]*.03,y+h_/2,pt(a,m+e,y)[2]-Nn[2]*.03],sc(U,.025),[0,h_/2,0],sc(Nn,.03),HX.wht)}
  medGear(b,now);
  if(debDirty)debBuild();for(const q of chunks)if(!q.rest)chunkDraw(b,q,cellAt(q.x,Math.max(.1,q.y),q.z)>=0?1:0);drawFans(b,now);drawUtil(b);
  for(const q of pins){const t=TOOLS.find(e=>e.id===q.id);nozModel(b,q.n,q.g,t.big,t.tips[q.sel],t.id==='dg',true,now,1)}
  const t=TL(),shown=ptr.seen||ptr.on;
  if(t.can&&shown)canModel(b,nozzle(),hit?hit.p:[0,1,2].map(k=>eye[k]+rayD[k]*40),camM==='in'&&(!hit||hit.t<7)?.42:1);
  else if(t.gpm&&shown)nozModel(b,nozzle(),hit?hit.p:[0,1,2].map(k=>eye[k]+rayD[k]*40),t.big,t.tips[tipSel[t.id]],t.id==='dg',ptr.on,now,camM==='in'&&(!hit||hit.t<7)?.32:1);
  else if(shown&&hit&&camM!=='x'){const p_=hit.p,k=clamp(hit.t/60,.25,1),o=(x,y,q=0)=>[0,1,2].map(j=>p_[j]-rayD[j]*1.2+RT[j]*x*k+UP[j]*y*k-FW[j]*q),bx=(c_,X_,Y_,Z_,cl,ht=0,ch=0)=>obb(b,c_,sc(RT,X_*k),sc(UP,Y_*k),sc(FW,Z_*k),cl,ch,ht);
    if(tool==='flare'){obb(b,o(1.1,-1.1),[0,1,2].map(j=>(RT[j]-UP[j])*.85*k),[0,1,2].map(j=>(RT[j]+UP[j])*.13*k),sc(FW,.18*k),HX.red);obb(b,o(.2,-.2),[0,1,2].map(j=>(RT[j]-UP[j])*.2*k),[0,1,2].map(j=>(RT[j]+UP[j])*.16*k),sc(FW,.2*k),hex('#fff2a8'));if(Math.random()<.6)spark(...o(0,0),rnd(3,-3),rnd(4),rnd(3,-3),[1,.7,.35],.35)}
    else if(tool==='pour'){const c_=hex(LIQ[liq].c);bx(o(1.9,1.7),.85,1,.5,liq==='putty'?hex('#d9d3c6'):liq==='dies'?HX.yel:liq==='kero'?hex('#2f5fb0'):liq==='thin'?hex('#c4cad0'):HX.red);bx(o(1.9,1.7,.03),.5,.4,.5,c_);bx(o(1.9,2.95),.5,.1,.14,HX.blk);obb(b,o(.75,2.1),[0,1,2].map(j=>(RT[j]*.6-UP[j]*.35)*k),sc(UP,.12*k),sc(FW,.12*k),HX.blk);if(ptr.on)for(let j=0;j<3;j++)bx(o(.1+rnd(.06,-.06),1.6-j*.6-rnd(.3)),.09,.28,.09,c_)}
    else if(tool==='hook'){obb(b,o(2.4,-2),[0,1,2].map(j=>(RT[j]*1.2-UP[j])*1.9*k),[0,1,2].map(j=>(RT[j]+UP[j]*1.2)*.07*k),sc(FW,.1*k),HX.yel);bx(o(.1,.05),.3,.09,.09,HX.steel);bx(o(-.2,-.2),.08,.3,.09,HX.steel)}
    else if(tool==='place'&&hit.p[1]<4){const d=STUFF[item];for(const q of d.b)obb(b,[p_[0]-1.6+q[0]+q[3]/2,p_[1]+2+q[1]+q[4]/2+Math.sin(now*3)*.15,p_[2]-1+q[2]+q[5]/2],[q[3]/2,0,0],[0,q[4]/2,0],[0,0,q[5]/2],hex(q[6]))}}
  {const q=cutQ[0],tn=q?q.tool:tool;if(q||(tool==='k12'||tool==='saw')&&hit?.a&&(ptr.seen||ptr.on)&&hit.a.kind!=='floor'){const a=q?q.a:hit.a,o=q?pt(a,q.u,q.v):hit.p,s=(a.N[0]*(eye[0]-o[0])+a.N[1]*(eye[1]-o[1])+a.N[2]*(eye[2]-o[2]))>0?1:-1,j=sawS.busy>.5?.03:eng[tn]?.012:0,D=cut0&&!q&&cut0.B!==cut0.A?[0,1,2].map(k=>a.U[k]*(cut0.B[0]-cut0.A[0])+a.V[k]*(cut0.B[1]-cut0.A[1])):sawS.dir;sawModel(b,o.map(k=>k+rnd(j,-j)),Math.hypot(...D)>.01?D:a.U,sc(a.N,s),tn,eng[tn]?now:0)}}
  drawRockets(b);stationLive(b);propDraw(b);vehDraw(b,now);sysDraw(b,now);crewLive(b,now);teachLive(b);
  if(typeof drawVics==='function')drawVics(b,now)}

/* ---------- line and glass batch ---------- */
const fl={d:F32(34000*7),n:0,vao:gl.createVertexArray(),vb:gl.createBuffer()};gl.bindVertexArray(fl.vao);gl.bindBuffer(gl.ARRAY_BUFFER,fl.vb);gl.bufferData(gl.ARRAY_BUFFER,fl.d.byteLength,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,28,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,28,12);
const fv=(x,y,z,r,g,b,a)=>{const k=fl.n*7;if(k>fl.d.length-7)return;const d=fl.d;d[k]=x;d[k+1]=y;d[k+2]=z;d[k+3]=r;d[k+4]=g;d[k+5]=b;d[k+6]=a;fl.n++};
const tr=Array.from({length:300},()=>({l:0,x:0,y:0,z:0}));
function tracers(dt){for(const q of tr){q.l-=dt;let i=cellAt(q.x,q.y,q.z);if(q.l<0||i<0&&!q.o){q.o=false;q.l=rnd(2.4,.8);for(let k=0;k<10;k++){i=L[Math.random()*L.length|0];if(k>8||c[i]>.2&&wo[i]<-.5||Math.hypot(u[i],v[i],w[i])>1.6)break}const j=i-SY-PX-1;q.x=j%PX+Math.random();q.z=(j/PX|0)%PZ+Math.random();q.y=(j/SY|0)-YB+Math.random()}
    let X=0,Y=0,Z=0,t=0;if(i>=0){X=(u[i]+u[i+1])*.5;Y=(v[i]+v[i+SY])*.5;Z=(w[i]+w[i+PX])*.5;t=T[i];if(c[i]>.2&&wo[i]>1){const f=wo[i];if(q.z>25)Z=Math.max(Z,f);else if(q.z<1)Z=Math.min(Z,-f);else if(q.x>41)X=Math.max(X,f);else if(q.x<1)X=Math.min(X,-f);if(room[i]===5)Y=Math.max(Y,f*.8);q.o=true;q.hx=X;q.hz=Z}}else{X=q.hx*.6;Z=q.hz*.6;Y=6;t=q.t}
    q.t=t;const s=Math.hypot(X,Y,Z);if(!paused){q.x+=X*dt;q.y+=Y*dt;q.z+=Z*dt}if(s<.7)continue;const k=clamp(.16,0,1.6/s*1.4),C=t>230?[1,.33,.18]:t>60?[1,.72,.3]:[.4,.82,1];fv(q.x-X*k,q.y-Y*k,q.z-Z*k,...C,.25);fv(q.x,q.y,q.z,...C,1)}}

/* ---------- draw ---------- */
const qb={d:F32(1100*16),vao:gl.createVertexArray(),vb:gl.createBuffer(),q:gl.createBuffer()};gl.bindVertexArray(qb.vao);gl.bindBuffer(gl.ARRAY_BUFFER,qb.q);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(Array.from({length:14},(_,i)=>[i&1?1:-1,(i>>1)/3-1]).flat()),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,qb.vb);gl.bufferData(gl.ARRAY_BUFFER,qb.d.byteLength,gl.DYNAMIC_DRAW);for(let k=0;k<4;k++){gl.enableVertexAttribArray(k+1);gl.vertexAttribPointer(k+1,4,gl.FLOAT,false,64,k*16);gl.vertexAttribDivisor(k+1,1)}
const lights=F32(32);let site=1,shAge=99,ambN=1;
const K3=(l,v)=>l&&gl.uniform3f(l,...v);
// in the cutaway nothing shows above the floor being looked at
const cutY=()=>camM==='lab'?(TWO?cutLv===1?8.02:16.02:FIN&&cutLv===2?1e3:8.02):1e3;
function setLit(U,tc){if(U.uCut!==undefined)gl.uniform1f(U.uCut,cutY());if(U.uFol!==undefined)gl.uniform1f(U.uFol,camM==='in'?1.5:Math.hypot(eye[0]-orb.tx,eye[1]-orb.ty,eye[2]-orb.tz)*.66);gl.uniformMatrix4fv(U.uVP,false,VP);gl.uniform4fv(U.uL,lights);const fk=.88+Math.sin(clockT*13)*.06+Math.sin(clockT*37)*.05+Math.sin(clockT*5.3)*.05;K3(U.uLC,PXA?[3.5*fk,1.18*fk,.24*fk]:[3.6*fk,1.45*fk,.34*fk]);K3(U.uSun,SUN);K3(U.uCam,eye);gl.uniformMatrix4fv(U.uSM,false,SM);
  {const o_=ovK,k_=(1-.86*o_)*dayL*dayL,m_=(1-dayL)**2*(1-.6*o_),g_=goldL*(1-.7*o_),sn=clamp((snowG-.1)*5,0,1),D=[lerp(.50,.62,o_)*(1+.16*g_),lerp(.64,.66,o_)*(1-.16*g_),lerp(.88,.72,o_)*(1-.26*g_)];K3(U.uSunC,[2.75*k_+.10*m_,2.52*k_*(1-.34*g_)+.13*m_,2.15*k_*(1-.62*g_)+.21*m_]);K3(U.uSky,[nd(.035,D[0]),nd(.05,D[1]),nd(.095,D[2])]);K3(U.uGnd,[nd(.02,lerp(.34,.55,sn)),nd(.022,lerp(.33,.57,sn)),nd(.03,lerp(.28,.62,sn))])}
  if(flashL>.02){K3(U.uSky,[1.2+flashL*2.5,1.3+flashL*2.6,1.6+flashL*3].map(k=>k*Math.min(1,flashL*1.4)+.3*(1-Math.min(1,flashL))))}
  if(U.uHz){const o_=ovK,k_=[nd(.02,1),nd(.028,1),nd(.05,1)];gl.uniform4f(U.uHz,lerp(.66,.40,o_)*k_[0],lerp(.74,.43,o_)*k_[1],lerp(.80,.46,o_)*k_[2],site&&!(PXA&&camM!=='in')?lerp(.72,1,o_):0)}
  if(U.uSnow!==undefined)gl.uniform1f(U.uSnow,snowG);
  if(U.uPxl!==undefined)gl.uniform1f(U.uPxl,PXA?1+(camM==='in'?.06:pzF):0);if(U.uFo!==undefined)gl.uniform1f(U.uFo,PXA?.016:.055);gl.uniform1f(U.uIn,camM==='lab'?nd(.22,.52):camM==='in'?nd(power?.17:.035,power?.40:.22):nd(power?.16:.03,.24));if(BT==='barn'&&!night&&camM==='in')gl.uniform1f(U.uIn,.46);gl.uniform1f(U.uTic,tc);gl.uniform1f(U.uTime,clockT)}
let clockT=0;
let sunNext=null;
function shadows(){{const C=camM==='in'?[walk.x+FW[0]*18,4,walk.z+FW[2]*18]:[orb.tx,4,orb.tz],E=camM==='in'?48:clamp(orb.z*(small_?50:62),58,OWN?1500:small_?92:120)|0;PXA?sunMap(C,E):sunMap([20,TWO?9:4,13],30)}gl.bindFramebuffer(gl.FRAMEBUFFER,shF);gl.viewport(0,0,shN,shN);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,3);
  gl.useProgram(SSP.g);gl.uniformMatrix4fv(SSP.U.uVP,false,SM);for(const a of panels){if(a.gh)continue;gl.bindVertexArray(a.vao);bind(2,gl.TEXTURE_2D,a.tM);gl.drawArrays(gl.TRIANGLES,0,a.nx*a.ny*6)}
  gl.useProgram(SSB.g);gl.uniformMatrix4fv(SSB.U.uVP,false,SM);gl.uniform4f(SSB.U.uOff,0,0,0,0);gl.uniform1f(SSB.U.uPch,0);for(const b of[still,stillR,trB,objB,debB,live]){if(camM==='lab'&&(b===still||b===stillR||b===trB))continue;gl.uniform1f(SSB.U.uMode,b===objB?1:0);gl.bindVertexArray(b.vao);gl.drawArrays(gl.TRIANGLES,0,b.n)}if(PXA&&site&&!night){gl.uniform1f(SSB.U.uMode,0);drawSite(SSB.U,0,1)}gl.disable(gl.POLYGON_OFFSET_FILL)}
function sceneA(tc){
  gl.bindFramebuffer(gl.FRAMEBUFFER,f1);gl.viewport(0,0,RW,RH);gl.clearColor(tc?.05:0,tc?.05:0,tc?.055:0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.disable(gl.BLEND);
  bind(3,gl.TEXTURE_2D,nTex);bind(7,gl.TEXTURE_2D,shT);bind(5,gl.TEXTURE_2D,stT);
  if(!tc){gl.disable(gl.DEPTH_TEST);gl.useProgram(KSH.g);const U=KSH.U;camU(U);K3(U.uSun,SUN);gl.uniform1f(U.uNight,1-dayL);gl.uniform1f(U.uGo,goldL);gl.uniform1f(U.uSite,site);gl.uniform1f(U.uCity,site&&SITE.area==='city'?1:0);gl.uniform1f(U.uOv,ovK);gl.uniform1f(U.uFl,flashL);gl.uniform1f(U.uTime,clockT);gl.bindVertexArray(none);gl.drawArrays(gl.TRIANGLES,0,3)}
  gl.enable(gl.DEPTH_TEST);
  gl.useProgram(BSH.g);setLit(BSH.U,tc);gl.uniform4f(BSH.U.uOff,0,0,0,0);const lab_=camM==='lab',hG=k=>lab_&&P[k].gh?1:0;for(const b of[still,stillR,trB,objB,debB,live]){if((b===stillR||b===trB)&&lab_)continue;if(b===still)gl.uniform4f(BSH.U.uBnd,hG('front'),hG('rear'),hG('left'),hG('right'));else gl.uniform4f(BSH.U.uBnd,0,0,0,0);gl.uniform1f(BSH.U.uCut,lab_&&b===still?7:cutY());gl.uniform1f(BSH.U.uMode,b===objB?1:0);gl.bindVertexArray(b.vao);gl.drawArrays(gl.TRIANGLES,0,b.n)}
  gl.uniform1f(BSH.U.uCut,1e3);drawSite(BSH.U,tc);
  gl.useProgram(PSH.g);const U=PSH.U;setLit(U,tc);gl.uniform3f(U.uPud,...pud);
  for(const a of panels){if(a.gh&&(tc||!a.ext)||a.hideP||a.off)continue;gl.bindVertexArray(a.vao);bind(0,gl.TEXTURE_2D,a.tA);bind(1,gl.TEXTURE_2D,a.tB);bind(2,gl.TEXTURE_2D,a.tM);bind(4,gl.TEXTURE_2D,a.tS);bind(10,gl.TEXTURE_2D,a.tY);bind(11,gl.TEXTURE_2D,a.tV||noV);gl.uniform2f(U.uVn,a.nb||0,a.w);gl.uniform1f(U.uXr,xray_&&!tc?1:0);gl.uniform1f(U.uCn,cons);gl.uniform1f(U.uPn,PLAN[a.n]||0);K3(U.uNo,a.N);K3(U.uU,a.U);K3(U.uW,a.V);gl.uniform2f(U.uSz,a.w,a.h);gl.uniform1f(U.uGhost,a.gh?1:0);gl.uniform1f(U.uBoth,a.kind==='part'||a.kind==='dry'||a.kind==='floor'?1:0);gl.uniform1f(U.uKind,a.kind==='part'?3.8:KIND[a.kind]);gl.uniform1f(U.uTicK,a.kind==='roof'?.75:a.kind==='steel'?1:.3);gl.drawArrays(gl.TRIANGLES,0,a.nx*a.ny*6)}
  if(site){gl.useProgram(GSH.g);setLit(GSH.U,tc);{const D=OWN?Math.max(700,Math.hypot(eye[0]-orb.tx,eye[1]-orb.ty,eye[2]-orb.tz)*.62):420;gl.uniform4f(GSH.U.uGq,OWN?orb.tx:21,OWN?orb.tz:13,D,0);gl.uniform4f(GSH.U.uWw,OWN?WO[0]:0,OWN?WO[1]:0,0,OWN&&wTa?1:0);gl.uniform4f(GSH.U.uWb,WIV.x,WIV.z,WIV.s,0);bind(13,gl.TEXTURE_2D,WIV.t||nTex);bind(14,gl.TEXTURE_2D,wTa||nTex);bind(15,gl.TEXTURE_2D,wTg||nTex)}gl.uniform1f(GSH.U.uNight,1-dayL);gl.uniform4f(GSH.U.uRd,ROAD.z,ROAD.h,ROAD.k,SITE.clim==='dry'?1:SITE.clim==='cold'?.22:0);gl.uniform1f(GSH.U.uWet,wetG);if(GSH.U.uGF){const l=Math.hypot(FW[0],FW[2])||1;gl.uniform4f(GSH.U.uGF,FW[0]/l,FW[2]/l,Math.max(.3,-FW[1]/l),0)}gl.uniform1f(GSH.U.uOv,ovK);gl.bindVertexArray(none);{const lk=SITE.area==='lake'&&!OWN,N=small_?84:140;gl.uniform1f(GSH.U.uLk,lk?1:0);gl.uniform1i(GSH.U.uGn,N);if(lk)gl.drawArrays(gl.TRIANGLES,0,N*N*6);else gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}}
}
function camU(U){K3(U.uCam,eye);K3(U.uFw,FW);K3(U.uRt,RT);K3(U.uUp,UP);if(U.uTan)gl.uniform2f(U.uTan,tx,ty);if(U.uNc)gl.uniform1f(U.uNc,nearD);if(U.uFr)gl.uniform1f(U.uFr,farD)}
const full=()=>{gl.bindVertexArray(none);gl.drawArrays(gl.TRIANGLES,0,3)};
function occl(){gl.bindFramebuffer(gl.FRAMEBUFFER,fA_);gl.viewport(0,0,RW>>1,RH>>1);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.useProgram(ASH.g);camU(ASH.U);gl.uniform1f(ASH.U.uAs,RW/RH);gl.uniform1f(ASH.U.uAsM,PXA?1500:150);bind(1,gl.TEXTURE_2D,dT1);full()}
function volume(tc){gl.bindFramebuffer(gl.FRAMEBUFFER,f2);gl.viewport(0,0,RW,RH);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.useProgram(VSH.g);const U=VSH.U;camU(U);bind(0,gl.TEXTURE_2D,cT1);bind(1,gl.TEXTURE_2D,dT1);bind(2,gl.TEXTURE_2D,aoT);bind(3,gl.TEXTURE_2D,nTex);bind(6,gl.TEXTURE_3D,vTex);gl.uniform1f(U.uTime,clockT);const up_=(TWO||FIN)&&cutLv===2;gl.uniform1f(U.uK,camM==='lab'?up_?.12:.34:1);gl.uniform1f(U.uKA,camM==='lab'?up_?.30:.10:1);gl.uniform1f(U.uAmbS,nd(.25,1));gl.uniform1f(U.uTic,tc);gl.uniform1f(U.uPxl,PXA&&!tc?1:0);gl.uniform1i(U.uSt2,PXA?34:26);if(PXA)gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);full();if(PXA)gl.drawBuffers([gl.COLOR_ATTACHMENT0])}
function glow(){gl.useProgram(DSH.g);const U=DSH.U,w=RW>>2,h=RH>>2;gl.viewport(0,0,w,h);const go=(f,t,x,y,q)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,f);bind(0,gl.TEXTURE_2D,t);gl.uniform2f(U.uDir,x,y);gl.uniform1f(U.uFirst,q);full()};go(fB1,cT2,0,0,1);go(fB2,bT1,1.6/w,0,0);go(fB1,bT2,0,1.6/h,0);go(fB2,bT1,3.4/w,0,0);go(fB1,bT2,0,3.4/h,0)}
function presentX(){gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,RW,RH);gl.useProgram(XSH.g);const U=XSH.U;gl.uniform1f(U.uNc,nearD);gl.uniform1f(U.uFr,farD);bind(0,gl.TEXTURE_2D,cT2);bind(1,gl.TEXTURE_2D,dT1);gl.activeTexture(gl.TEXTURE0+13);gl.bindTexture(gl.TEXTURE_2D,pT);gl.uniform1i(U.uM,13);bind(2,gl.TEXTURE_2D,bT1);gl.uniform1f(U.uTime,clockT%60);gl.uniform1f(U.uEx,Math.exp(nd(.5306,-.5798))*(camM==='in'?nd(1.3,1.35):1));gl.uniform1f(U.uPz,2*ty/RH);const f=camM==='in'?Math.max(2,Math.round(RH/150)):clamp(Math.round(.34/pzF),2,6);gl.uniform3i(U.uFb,f,Math.max(2,Math.round(f*.8)),0);full()}
function present(tc){if(PXA&&!tc)return presentX();gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,RW,RH);gl.useProgram(ZSH.g);bind(0,gl.TEXTURE_2D,cT2);bind(2,gl.TEXTURE_2D,bT1);gl.uniform1f(ZSH.U.uTic,tc);gl.uniform1f(ZSH.U.uTime,clockT%7);gl.uniform1f(ZSH.U.uEx,Math.exp(nd(.4055,-.4155))*(camM==='in'?nd(1.3,1.35):1));full()}
let shake=0,shMode='';
function draw(dt,now){
  target();if(!RW)return;camera(dt);if(shake>.01){for(let k=0;k<3;k++)eye[k]+=rnd(shake,-shake)*(camM==='in'?.12:.6);shake*=Math.exp(-dt*3.2)}
  rayD=ray()[1];if(ptr.on||ptr.seen||frameN%6===0)hit=ptr.seen||ptr.on?cast(eye,rayD,RAYM):null;
  if(sagV){sagV=0;mesh(P.roofF);mesh(P.roofB);trusses()}else if(frameN%90===0)trusses();
  for(const a of panels){if(a.dm){a.dm=false;a.dc=true;shAge=99;bind(2,gl.TEXTURE_2D,a.tM);{const u_=a.up,m=a.mask,F_=a.fr,I_=a.io;for(let j=0,k=0,n=a.mw*a.mh;j<n;j++,k+=4){u_[k]=m[j*2];u_[k+1]=m[j*2+1];u_[k+2]=I_[j];u_[k+3]=F_[j]}}gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,a.mw,a.mh,gl.RGBA,gl.UNSIGNED_BYTE,a.up);bind(10,gl.TEXTURE_2D,a.tY);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,a.mw,a.mh,gl.RGBA,gl.UNSIGNED_BYTE,a.ly);a.vo=true}if(a.vdm){a.vdm=!!a.hid;const q=a.vx;for(let j=0;j<a.vT.length;j++){q[j*4]=a.vF[j]*255;q[j*4+1]=clamp(a.vT[j]*.32,0,255);q[j*4+2]=a.vC[j]*255;q[j*4+3]=clamp(a.vW[j],0,1)*255}bind(11,gl.TEXTURE_2D,a.tV);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,a.nb,VR,gl.RGBA,gl.UNSIGNED_BYTE,q)}if(a.ds){a.ds=false;bind(4,gl.TEXTURE_2D,a.tS);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,a.w,a.h,gl.RGBA,gl.UNSIGNED_BYTE,a.st)}}
  if(OWN)wCull();volUp();objState();dyn(dt,now);upBox(live);
  const md=camM+panels.map(a=>a.gh?1:0).join('');if(++shAge>(PXA&&!small_?2:14)||md!==shMode||PXA&&camM!=='in'&&Math.hypot(sunC[0]-orb.tx,sunC[2]-orb.tz)>14*Math.max(1,orb.z*.6)){shAge=0;shMode=md;shadows()}
  // fire light
  lights.fill(0);const cen=stat.map(()=>[0,0,0,0]);for(const i of hot){const j=i-SY-PX-1,q=cen[room[i]],f=F[i];q[0]+=(j%PX+.5)*f;q[1]+=((j/SY|0)-YB+.5)*f;q[2]+=((j/PX|0)%PZ+.5)*f;q[3]+=f}
  cen.sort((a,b)=>b[3]-a[3]).slice(0,5).forEach((q,k)=>{if(q[3]>.1){lights[k*4]=q[0]/q[3];lights[k*4+1]=q[1]/q[3];lights[k*4+2]=q[2]/q[3];lights[k*4+3]=Math.min(3.2,.25+q[3]*.045)}});extL.sort((a,b)=>b[3]-a[3]).slice(0,3).forEach((q,k)=>lights.set(q,20+k*4));
  sceneA(0);occl();volume(0);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  // glass: clear up close, picks up sky at a slant, blackens with soot
  fl.n=0;siteFx();cvFx();teachFx();const cy_=cutY()-.1;for(const q of wins){const a=P[q.p];if(q.open||a.gh||q.v0+a.o[1]>cy_||q.cv==='board')continue;const s=q.soot||0,sg=q.cv==='plexi'?clamp((q.heat/q.lim-.4)*1.5,0,.9):0,A=pt(a,q.u0,q.v0),B=pt(a,q.u1,q.v0),C=pt(a,q.u1,q.v1-sg*1.3),D=pt(a,q.u0,q.v1-sg*.8),out=(eye[0]-A[0])*a.N[0]+(eye[2]-A[2])*a.N[2]>0;for(const k of[A,B,C,A,C,D]){const v_=[k[0]-eye[0],k[1]-eye[1],k[2]-eye[2]],l=Math.hypot(...v_),co=Math.abs(v_[0]*a.N[0]+v_[2]*a.N[2])/l,fr=.10+.75*(1-co)**3,ry=clamp(v_[1]/l*.5+.55+(k===C||k===D?.22:0),0,1),n_=nd(.18,1);fv(k[0]+a.N[0]*.02,k[1],k[2]+a.N[2]*.02,lerp(lerp(.40,.80,ry)*n_,.05,s),lerp(lerp(.45,.87,ry)*n_,.042,s),lerp(lerp(.47,.96,ry)*n_,.038,s),lerp(out&&!night?fr+.13:fr*.5+.05,.95,s))}}
  for(const q of wins){if(!q.cl||q.open||P[q.p].gh||q.v0+P[q.p].o[1]>cy_)continue;const a=P[q.p],m=pt(a,q.u0,q.v0),d=Math.hypot(m[0]-eye[0],m[1]-eye[1],m[2]-eye[2]),wd_=Math.max(.012,d*.0005),n_=nd(.35,1);for(const e of q.cl){const X=e[2]-e[0],Y=e[3]-e[1],l=Math.hypot(X,Y)||1,nx=-Y/l*wd_,ny=X/l*wd_,o=a.N,g=k=>{const b=pt(a,k[0],k[1]);fv(b[0]+o[0]*.035,b[1],b[2]+o[2]*.035,.86*n_,.9*n_,.92*n_,.8)},A=[e[0]-nx,e[1]-ny],B=[e[2]-nx,e[3]-ny],C=[e[2]+nx,e[3]+ny],D=[e[0]+nx,e[1]+ny];g(A);g(B);g(C);g(A);g(C);g(D)}}
  const gl0=fl.n;
  for(const q of drops){const wd=(q.k===1?.045:q.k===2?.035:q.big?.13:.085),X=q.x-q.px,Y=q.y-q.py,Z=q.z-q.pz,vx=q.x-eye[0],vy_=q.y-eye[1],vz=q.z-eye[2];let a=Y*vz-Z*vy_,c_=Z*vx-X*vz,e=X*vy_-Y*vx;const m=wd*(q.k===1?.85:1.4)/(Math.hypot(a,c_,e)||1);a*=m;c_*=m;e*=m;const k=q.k===2?.42:q.k===1?.34:.66,h=q.k===0?.75:.5,W_=(x,y,z,o)=>fv(x,y,z,.80,.87,.92,o);
    // a streak: solid down the middle, nothing at the edges
    const tx=q.px-X*h,ty=q.py-Y*h,tz=q.pz-Z*h,cx=lerp(tx,q.x,.68),cy=lerp(ty,q.y,.68),cz=lerp(tz,q.z,.68);for(const s of[-1,1]){const lx=cx+a*s,ly=cy+c_*s,lz=cz+e*s;W_(tx,ty,tz,0);W_(cx,cy,cz,k);W_(lx,ly,lz,0);W_(q.x+X*.12,q.y+Y*.12,q.z+Z*.12,0);W_(cx,cy,cz,k);W_(lx,ly,lz,0)}}
  sprayFx(now);streamFx(now);
  if(typeof wires==='function'&&!ACAD()&&!OWN)wires();
  const gn=fl.n;drawWx();const wn=fl.n;
  if(flowV)tracers(dt);cutPreview();const tn=fl.n;
  for(const q of sparks){const h=q.c[0]>.95&&q.c[2]<.8,f=h?clamp(q.l*1.6,.25,1):1,e=h?[1.5,.62*f+.18,.12*f]:q.c;fv(q.x-q.vx*.014,q.y-q.vy*.014,q.z-q.vz*.014,e[0],e[1],e[2],0);fv(q.x,q.y,q.z,e[0],e[1],e[2],h?.9*f:.8)}
  gl.bindBuffer(gl.ARRAY_BUFFER,fl.vb);gl.bufferSubData(gl.ARRAY_BUFFER,0,fl.d,0,fl.n*7);
  const flat=g=>{gl.useProgram(FSH.g);const U=FSH.U;gl.uniformMatrix4fv(U.uVP,false,VP);gl.uniform1f(U.uNr,nearD);gl.uniform1f(U.uFr,farD);K3(U.uCam,eye);K3(U.uFw,FW);bind(1,gl.TEXTURE_2D,dT1);gl.uniform2f(U.uPx,1/RW,1/RH);gl.uniform1f(U.uX,0);gl.uniform1f(U.uGain,g);gl.bindVertexArray(fl.vao);return U};
  // puffs, far to near
  for(const q of puffs)q.d=(q.x-eye[0])*FW[0]+(q.y-eye[1])*FW[1]+(q.z-eye[2])*FW[2];puffs.sort((a,b)=>b.d-a.d);let n=0;const D=qb.d;
  const lab2=camM==='lab',up1=TWO&&lab2&&cutLv===1;for(const q of puffs){if(q.d<.2||n>=1090||up1&&q.ins&&q.y>8)continue;const f=q.l/q.ml,k=n*16;D[k]=q.x;D[k+1]=q.y;D[k+2]=q.z;D[k+3]=q.sz*(q.k===1?1-.2*f:1);D[k+4]=q.r;D[k+5]=f;D[k+6]=q.k===1?q.h:q.al*Math.min(1,f*8)*(1-f*f)*(lab2&&!q.ins?.28:1);D[k+7]=q.ins?(camM==='lab'?.5:1):0;D[k+8]=q.ox;D[k+9]=q.oy;D[k+10]=q.k===1?(q.fl?1:0):q.den;D[k+11]=q.k===1?1:q.k<0?-1:q.br;if(q.k===1)lean(q,D,k+12);n++}
  const pd=()=>{if(!n)return;gl.bindBuffer(gl.ARRAY_BUFFER,qb.vb);gl.bufferSubData(gl.ARRAY_BUFFER,0,D,0,n*16);gl.useProgram(QSH.g);const U=QSH.U;setLit(U,0);camU(U);bind(1,gl.TEXTURE_2D,dT1);bind(6,gl.TEXTURE_3D,vTex);bind(3,gl.TEXTURE_2D,nTex);gl.uniform2f(U.uPx,1/RW,1/RH);gl.uniform1f(U.uShell,camM==="lab"?0:1);gl.uniform1f(U.uPxl,PXA?1:0);if(PXA)gl.bindFramebuffer(gl.FRAMEBUFFER,fP);gl.bindVertexArray(qb.vao);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,14,n);if(PXA)gl.bindFramebuffer(gl.FRAMEBUFFER,f2)};
  const tri=()=>{const g=nd(.5,1.25);flat(g);gl.drawArrays(gl.TRIANGLES,0,gl0);flat(nd(.35,1.5));gl.drawArrays(gl.TRIANGLES,gl0,gn-gl0)};if(camM==='in'&&eye[0]>0&&eye[0]<42&&eye[2]>0&&eye[2]<26&&eye[1]<EAVE+3){pd();tri()}else{tri();pd()}
  let U=flat(2.2);if(wn>gn){gl.uniform1f(U.uGain,bolt?6:1.3);gl.drawArrays(gl.LINES,gn,wn-gn);gl.uniform1f(U.uGain,2.2)}if(tn>wn){gl.uniform1f(U.uX,1);gl.drawArrays(gl.LINES,wn,tn-wn);gl.uniform1f(U.uX,0)}gl.uniform1f(U.uGain,3.2);gl.drawArrays(gl.LINES,tn,fl.n-tn);gl.disable(gl.BLEND);glow();present(0);
  if(tic){const s=cv.getBoundingClientRect(),r=$('ticbox').getBoundingClientRect(),k=RW/s.width,x=(r.left+12-s.left)*k|0,y=(s.bottom-r.bottom+32)*k|0,W_2=(r.width-24)*k|0,H_=(r.height-44)*k|0;gl.enable(gl.SCISSOR_TEST);gl.scissor(x,y,W_2,H_);sceneA(1);volume(1);present(1);gl.disable(gl.SCISSOR_TEST);
    if(frameN%6===0){const px=(r.left+r.width/2-s.left)/s.width,py=(r.top+12+(r.height-44)/2-s.top)/s.height,ox=ptr.x,oy=ptr.y;ptr.x=px;ptr.y=py;const h=cast(...ray(),140);ptr.x=ox;ptr.y=oy;let t=0;if(h){if(h.a){const j=(h.v|0)*h.a.w+(h.u|0);t=h.a.T[j]*(h.a.ext&&h.a.kind==='wall'&&h.a.N[0]*rayD[0]+h.a.N[2]*rayD[2]<0?.3:1)}else if(h.g){const i=h.q.i;t=i>=0?cT[i]:0}else if(h.ex)t=h.ex.T;else if(h.tr)t=h.tr.T;const i=cellAt(...h.p);if(i>=0)t=Math.max(t,T[i]*.8)}$('ticT').textContent=Math.round(t*1.8+68)+'°F'}}
}
