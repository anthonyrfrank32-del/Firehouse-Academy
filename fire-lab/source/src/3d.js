/* =====================================================================
   FIRE INSIDE THE WALLS. Every stud bay is a small chimney: 16 inches wide,
   eight cells tall. Fire gets in through a hole, a burned-through finish or bad
   wiring, runs up the bay, jumps sideways where a wire or pipe goes through a
   stud, and comes out in the attic if nothing stops it at the top plate.
   ===================================================================== */
const VB=1.3333,VR=8,voids=[];
for(const a of panels)if((a.kind==='wall'||a.kind==='part')&&!a.hi){const nb=Math.ceil(a.w/VB-.05),n=nb*VR;Object.assign(a,{nb,vT:F32(n),vF:F32(n),vM:F32(n).fill(1),vW:F32(n),vC:F32(n),vk:F32(n).fill(1),o0:F32(n),o2:F32(n),vx:new Uint8Array(n*4),vdm:true});voids.push(a)}
let hidF=0,hidN=0,hidAt=null,xray_=false;const eaveQ={front:F32(42),rear:F32(42)};let eaveSaid=false;
function voidReset(){for(const a of voids){for(const k of['vT','vF','vW','vC'])a[k].fill(0);a.vM.fill(1);a.vdm=a.vo=true;for(let b=0;b<a.nb;b++)for(let y=0;y<VR;y++){let n=0;for(let q=0;q<9;q++){const X=clamp(((b+.17+.33*(q%3))*VB*PP)|0,0,a.mw-1),Y=((y+.17+.33*(q/3|0))*PP)|0;if(a.cov[Y*a.mw+X]||a.vd[Y*a.mw+X]||a.mask[(Y*a.mw+X)*2])n++}a.vk[y*a.nb+b]=n>4||!TYM[TY].v||TY===4&&a.kind==='wall'?0:1}}eaveQ.front.fill(0);eaveQ.rear.fill(0);hidF=hidN=0;hidAt=null;eaveSaid=false}
// how much of each side of the bay is open to the air
function voidOpen(a){a.vo=false;const l=a.ly,m=a.mask;for(let b=0;b<a.nb;b++)for(let y=0;y<VR;y++){const c_=y*a.nb+b;if(!a.vk[c_])continue;let p0=0,p2=0;for(let q=0;q<12;q++){const X=clamp(((b+.14+.24*(q&3))*VB*PP)|0,0,a.mw-1),Y=((y+.17+.33*(q>>2))*PP)|0,j=Y*a.mw+X,k=j*4,t=m[j*2];if(t||l[k]&&l[k+1])p0++;if(t||l[k+2]&&l[k+3])p2++}a.o0[c_]=p0/12;a.o2[c_]=p2/12}}
// side 0 faces the panel normal, side 2 is behind it (the room side of an outside wall)
const sideCell=(a,s,x,y)=>{const k=Math.min(y,a.h-1)*a.w+clamp(x|0,0,a.w-1);if(a.kind==='wall')return s?a.ia[k]:-1;const p_=a.N[a.ax==='x'?0:2]>0;return(s===0)===p_?a.ib[k]:a.ia[k]};
const bayTop=a=>a.kind==='wall'?cons===2?1:cons===3?.2:.10:cons===2?.22:.10,bayAir=a=>cons===2?.80:cons===3?(a.kind==='wall'?.34:.55):cons===1?(a.kind==='wall'?.24:.42):a.kind==='wall'?.20:.40,baySlow=a=>a.kind==='wall'&&CN().ins?(cons?.36:.46):1;
function voidStep(dt){hidF=0;hidN=0;let best=0;
  for(const a of voids){if(a.vo||step%30===0)voidOpen(a);const nb=a.nb,air=bayAir(a),slow=baySlow(a),top=bayTop(a),T_=a.vT,F_=a.vF;let live_=0;
    for(let b=0;b<nb;b++){const x=(b+.5)*VB;for(let y=0;y<VR;y++){const c_=y*nb+b;if(!a.vk[c_])continue;const k=y*a.w+clamp(x|0,0,a.w-1),op=Math.max(a.o0[c_],a.o2[c_]);let t=T_[c_];
        // heat in: through the finish, or straight in through a hole
        const pt_=a.T[k];{const g=a.M[k]<a.M0*.45?.85:cons?.46:.52;if(pt_*g>t)t+=(pt_*g-t)*.022*dt}for(const s of[0,2]){const o=s?a.o2[c_]:a.o0[c_],i=sideCell(a,s,x,y);if(i<0)continue;const out=y===1&&Math.abs((x+6)%7-3.5)<.7?.03:0,e=Math.max(o,out);if(e>0&&T[i]>t)t+=(T[i]-t)*Math.min(1,e*.55*dt);if(o>.15&&F[i]>.12&&a.vW[c_]<.1)t=Math.max(t,t+140*dt*o)}
        if(t<30&&!F_[c_]){T_[c_]=t;continue}live_=1;
        const w_=a.vW[c_];if(w_>0){a.vW[c_]=Math.max(0,w_-(.002+t*.00003)*dt);if(t>85)t-=(t-85)*Math.min(1,3.5*dt);if(y&&w_>.3)a.vW[c_-nb]=Math.min(1.5,a.vW[c_-nb]+w_*.12*dt)}
        const go=t>235&&a.vM[c_]>0&&a.vW[c_]<.12?clamp((t-235)/170,.1,1)*Math.min(1,air*slow+op*1.4+(y===VR-1&&a.brk?.3:0)):0;F_[c_]+=(go-F_[c_])*Math.min(1,(go>F_[c_]?.7:1.6)*dt);if(F_[c_]<.01)F_[c_]=0;const f=F_[c_];
        if(f){a.vM[c_]=Math.max(0,a.vM[c_]-f*.0058*dt);t+=f*72*dt;a.vC[c_]=Math.min(1,a.vC[c_]+f*.03*dt);hidF+=f;if(op<.3)hidN+=f;if(f*(1.2-op)>best){best=f*(1.2-op);hidAt=[a,x,y+.5]}
          // up the bay fast, down with falling embers, sideways slowly through the studs or quickly through a drilled hole
          const block=cons===1&&y===3&&a.vM[c_]>.55?.12:1;if(y<VR-1&&a.vk[c_+nb])T_[c_+nb]+=f*175*slow*block*dt;if(y&&a.vk[c_-nb])T_[c_-nb]+=f*13*dt;
          const hole=y===(cons>1?5:2)?3.4:1,thru=a.vM[c_]<.45?4:1;for(const e of[-1,1])if(b+e>=0&&b+e<nb&&a.vk[c_+e])T_[c_+e]+=f*9.5*hole*thru*dt;
          const oz=clamp(x|0,0,a.w-1),A_=a.o[0]+a.U[0]*x,Z_=a.o[2]+a.U[2]*x;
          if(y===VR-1){const g=Math.max(top,1.15-a.vM[c_]*1.5),i=at(clamp(A_|0,0,41),8,clamp(Z_|0,0,25));if(room[i]===5&&g>0){T[i]=Math.min(760,T[i]+f*g*210*dt);G[i]+=f*g*.10*dt;S[i]+=f*g*.05*dt;if(cM[i]>0&&cW[i]<.1)cT[i]=Math.min(520,cT[i]+f*g*46*dt);if(g>.3)say(cons===2&&a.kind==='wall'?`Fire ran the open stud bays and is into ${AT}.`:`Fire burned through the top plate and is into ${AT}.`,'vatt',60,3)}}
          // the finish cooks from behind, smoke pushes out of outlets and the baseboard
          const mf=a.M[k]/a.M0;a.T[k]+=(t*.80-a.T[k])*(a.kind==='wall'&&cons===3?.02:.05+.14*(1-mf))*(cons?.7:1)*dt;if(a.W[k]<.1&&a.M[k]>0)a.M[k]=Math.max(0,a.M[k]-a.M0*f*.0016*dt/(CN().M[a.kind]||1));
          for(const s of[0,2]){const o=s?a.o2[c_]:a.o0[c_],i=sideCell(a,s,x,y);if(i<0)continue;const lk=(y===0||y===VR-1?.010:.003)+o*.05;S[i]+=f*lk*dt;Kn[i]+=f*lk*.5*dt;if(o>.12){T[i]+=f*o*75*dt;G[i]+=f*o*.05*dt}}
          bayFx(a,b,y,c_,f,dt)}
        else if(t>120&&t<235&&y===VR-1&&a.ia[k]>=0)S[a.ia[k]]+=.0009*dt;
        // hot gas climbs even before it lights
        if(y<VR-1&&a.vk[c_+nb]&&t>T_[c_+nb])T_[c_+nb]+=(t-T_[c_+nb])*.16*slow*dt;
        t-=(t-Math.min(t,pt_*.8))*(.05+op*.05)*dt;T_[c_]=clamp(t,0,780)}
      // balloon frame: fire in the attic drops back down the open bays
      if(cons===2&&a.kind==='wall'){const c_=(VR-1)*nb+b,i=at(clamp((a.o[0]+a.U[0]*x)|0,0,41),8,clamp((a.o[2]+a.U[2]*x)|0,0,25));if(a.vk[c_]&&F[i]>.1&&T[i]>T_[c_])T_[c_]+=(T[i]-T_[c_])*.05*dt}}
    a.hid=live_;if(live_||a.vdm)a.vdm=true}
  if(hidN>.7&&hidAt&&!teach.on){const a=hidAt[0];say(`Smoke is pushing from the outlets and baseboard ${wallNm(a,hidAt[1])}. Fire is in the wall. Find it with the thermal camera, then open it up.`,'hid'+a.n,55,2)}}
const wallNm=(a,x)=>{const X=a.o[0]+a.U[0]*x,Z=a.o[2]+a.U[2]*x,r=a.kind==='wall'?room[a.ia[clamp(x|0,0,a.w-1)]]:room[a.ib[clamp(x|0,0,a.w-1)]];return a.kind==='wall'?`on the ${a.n==='front'?'front':a.n==='rear'?'rear':a.n==='left'?'left':'right'} wall of ${r>=0?RN[r]:'the house'}`:`between ${RN[room[a.ia[clamp(x|0,0,a.w-1)]]]??'the rooms'} and ${RN[r]??'the next room'}`};
// flame and smoke at an opened bay
function bayFx(a,b,y,c_,f,dt){for(const s of[0,2]){const o=s?a.o2[c_]:a.o0[c_];if(o<.12){if(!s&&a.kind==='wall'&&y===VR-1&&Math.random()<f*dt*1.3){const p_=pt(a,(b+Math.random())*VB,7.0);puff(0,p_[0]+a.N[0]*.25,p_[1],p_[2]+a.N[2]*.25,a.N[0]*rnd(2,.6),rnd(2,.6),a.N[2]*rnd(2,.6),rnd(.7,.35),rnd(1.5,.8),rnd(3.6,2),.34,.25,0,0,.35)}else if((y===0||y===VR-1)&&(s||a.kind==='part')&&Math.random()<f*dt*.8){const d=s?-1:1,p_=pt(a,(b+Math.random())*VB,y?7.6:.25);puff(0,p_[0]+a.N[0]*d*.2,p_[1],p_[2]+a.N[2]*d*.2,a.N[0]*d*rnd(.8,.3),y?-.1:rnd(.6,.2),a.N[2]*d*rnd(.8,.3),rnd(.3,.16),rnd(.55,.3),rnd(2.6,1.4),.22,.2,1,0,.35)}continue}
    if(Math.random()<f*o*dt*8){const d=s?-1:1,p_=pt(a,(b+rnd(.8,.2))*VB,y+rnd(.4)),i=sideCell(a,s,(b+.5)*VB,y);const q=puff(1,p_[0]+a.N[0]*d*.10,p_[1],p_[2]+a.N[2]*d*.10,a.N[0]*d*rnd(.9,.2),rnd(1.6,.6),a.N[2]*d*rnd(.9,.2),rnd(.62,.36)*(1+.5*f),rnd(.5,.1),rnd(.8,.45),1,0,i>=0?1:0,clamp(f,.4,1));if(Math.random()<.12)spark(p_[0]+a.N[0]*d*.2,p_[1],p_[2]+a.N[2]*d*.2,a.N[0]*d*rnd(4,1),rnd(3,-1),a.N[2]*d*rnd(4,1),[1,.6,.2],rnd(.9,.4))}}}
// water only helps once the wall is open
function voidWet(a,U,Y,k){if(!a.vF||Y>=VR)return;const b=clamp(U/VB|0,0,a.nb-1),y=Y|0;let in_=false;for(let e=-1;e<2;e++){const c_=clamp(y+e,0,VR-1)*a.nb+b,o=Math.max(a.o0[c_],a.o2[c_]);if(o>.1){in_=true;a.vW[c_]=Math.min(1.5,a.vW[c_]+.5*k*Math.min(1,o*2));a.vT[c_]*=1-.35*k}}if(in_&&y<VR-1)for(let e=y+1;e<Math.min(VR,y+4);e++){const c_=e*a.nb+b;a.vT[c_]*=1-.10*k;a.vW[c_]=Math.min(1,a.vW[c_]+.10*k)}
  if(!in_&&a.vF[y*a.nb+b]>.1&&hidN>.3)say('Water is running down the wall face. The fire is behind it. Open the bay first.','vw',9)}
// what the hook found
function voidTell(a,U,Y){if(!a.vF)return;a.vo=true;voidOpen(a);const b=clamp(U/VB|0,0,a.nb-1);let f=0,c_=0,o=0;for(let y=0;y<VR;y++){const k=y*a.nb+b;f=Math.max(f,a.vF[k]);c_=Math.max(c_,a.vC[k]);o=Math.max(o,a.o0[k],a.o2[k])}if(o<.12)return;if(f>.08){let l_=b,r=b;const hot_=q=>{for(let y=0;y<VR;y++)if(a.vF[y*a.nb+q]>.08)return true};while(l_>0&&hot_(l_-1))l_--;while(r<a.nb-1&&hot_(r+1))r++;say(`Fire in this bay. ${r>l_?`It is running ${r-l_+1} bays. `:''}Open it to clean wood on both sides and above, then wet it down.`,'',0,3)}else if(c_>.06||a.vT[b]>120)say('Bay is charred but the fire is out here. Check the bays beside it and the top plate.','',0,2)}
function voidLight(n,x,y){const a=P[n],b=clamp(x/VB|0,0,a.nb-1),k=y*a.nb+b;a.vT[k]=Math.max(a.vT[k],430);a.vF[k]=Math.max(a.vF[k],.5);a.vdm=true}
/* flame lapping under the eave: vinyl soffit is gone in seconds, wood takes longer, then it is in the attic */
function eaveHit(a,x,f,dt){if(FLAT)return;const Q=eaveQ[a.n];if(!Q)return;for(let e=-1;e<2;e++){const k=clamp((x|0)+e,0,41);Q[k]=Math.min(90,Q[k]+f*dt*(e?.6:1))}}
function eaveStep(dt){for(const n of['front','rear']){const Q=eaveQ[n],lim=cons===0?20:cons===1?34:42,z=n==='front'?25:0;for(let k=0;k<42;k++){if(Q[k]<=0)continue;const X=n==='front'?k:41-k;if(Q[k]>lim){const i=at(X,8,z),h=clamp((Q[k]-lim)/14,.1,1);T[i]=Math.min(700,T[i]+h*85*dt);S[i]+=h*.05*dt;G[i]+=h*.03*dt;if(cM[i]>0&&cW[i]<.1)cT[i]=Math.min(480,cT[i]+h*20*dt);if(!eaveSaid){eaveSaid=true;if(!teach.on)say(cons===0?'The vinyl soffit melted. Flame is lapping straight into the attic.':`The soffit burned through. Flame is getting into ${AT} at the eave.`,'eave',60,4);if(cons===0)for(let e=0;e<6;e++)bitOf(X+rnd(1.4,-1.4),7,z?26.7:-.7,[rnd(1,-1),rnd(0,-2),(z?1:-1)*rnd(2)],'#d8d6cd',rnd(1.6,.6),.04,.8,'paint')}}Q[k]-=1.1*dt}}}
// a crew takes the finish off one bay, both layers, a few feet at a time
function openBay(a,x,y,s){const b=x/VB|0,nF=s>0?0:2,x0=b*VB,y0=Math.max(0,y-1.7),y1=Math.min(8,y+1.7);peel(a,[nF,nF+1],x0-.05,x0+VB+.05,y0,y1,(X,Y)=>Y>y0+Math.abs(jag(X*9,3,.3))&&Y<y1-Math.abs(jag(X*9,57,.3)));peel(a,0,x0-.05,x0+VB+.05,y0,y1,()=>true,true);bits(a,x,y,.8,cons?'plas':'gyp',s>0,8);if(cons===2)bits(a,x,y,.8,'lath',s>0,6);a.vo=true;voidOpen(a);bang(.35,380)}

/* once the roof is open there is no box to hold the smoke. It lifts out of the rooms under the hole, takes heat with it, and fresh air drops in behind */
const sky=F32(42*26),skyF=F32(PN).fill(1);let skyN=0,skyA=0;const skyL=[];
function skyCalc(){skyN=0;skyL.length=0;for(let z=0;z<26;z++)for(let x=0;x<42;x++){const a=z>=13?P.roofF:P.roofB,U=clamp(((x+.5-a.o[0])/a.U[0])|0,0,a.w-1),Y=clamp(((z+.5-a.o[2])/a.V[2])|0,0,a.h-1),t=truss[x>>1];let o=a.open[Y*a.w+U];if(t.fall>.9)o=Math.max(o,.85);const k=z*42+x;sky[k]+=((o<.12?0:o)-sky[k])*.35;if(sky[k]<.02)sky[k]=0;if(sky[k]>.05){skyN+=sky[k];skyL.push(k)}
    const c_=P.ceil.open[(25-z)*42+x],f=sky[k];for(let y=0;y<=topA[z];y++){const i=at(x,y,z);skyF[i]=f?y>=FH?1-.93*Math.min(1,f*1.25):1-.72*Math.min(1,f*1.2)*Math.min(1,c_*1.4)*(.35+.65*y/8):1}}}
function skyVent(dt){if(step%12===0)skyCalc();if(!skyL.length)return;let out=0,bl=0,br=0,ht=0;const wd_=1+wind*.05;for(const k of skyL){const x=k%42,z=k/42|0,f=sky[k],c_=P.ceil.open[(25-z)*42+x];for(let y=topA[z];y>=0;y--){const r=y>=FH?f*2.6*wd_:c_>.2?f*Math.min(1,c_*1.3)*(y>=5?1.7:y>=2?1.15:.7)*wd_:0;if(!r)continue;const i=at(x,y,z),e=Math.min(.55,r*dt),s=S[i]*e;out+=s;bl+=Kb[i]*e;br+=Kn[i]*e;if(s)ht=Math.max(ht,T[i]);S[i]-=s;Kb[i]*=1-e;Kn[i]*=1-e;V[i]*=1-e;G[i]*=1-e*.35;T[i]*=1-e*.16;O[i]+=(1-O[i])*e*.8}}
  skyA=Math.min(14,skyA+out*.55);let n=0;while(skyA>1&&n++<4){skyA-=1;let k=skyL[Math.random()*skyL.length|0];for(let t=0;t<3;t++){const e=skyL[Math.random()*skyL.length|0];if(sky[e]*(S[at(e%42,8,e/42|0)]+.02+Math.random()*.1)>sky[k]*(S[at(k%42,8,k/42|0)]+.02))k=e}const h=clamp((ht-60)/500,.1,1);puff(0,k%42+Math.random(),RFB.h>6?topA[k/42|0]+RFB.h*rnd(1,.6):rnd(topA[k/42|0]+1,8),(k/42|0)+Math.random(),rnd(2,-2),4+h*9+rnd(2),rnd(2,-2),rnd(2.7,1.7),rnd(4.4,2.6),rnd(9,5.5),clamp(.34+out*.05,0,.88),clamp(bl/(out+.001)*1.1,0,1),0,0,br/(out+.001))}}
