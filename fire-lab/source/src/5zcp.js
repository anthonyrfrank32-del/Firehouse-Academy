/* =====================================================================
   COMPARTMENTS. Nobody steps off a rig holding anything. Whoever needs a
   tool walks to the side of the rig, opens the door, reaches in and takes
   it. Doors swing or roll up, and close again once people walk away.
   ===================================================================== */
// where the doors are on each rig: middle, half the width, bottom, top. X is how wide the body is
const CPT={eng1:{X:4.09,c:'#9c1712',d:[[-3.85,1.55,2.5,8.0],[-14,1.95,2.5,8.0]]},eng3:{X:4.09,c:'#aab0b3',roll:1,d:[[-3.8,1.5,2.3,8.2],[-14.17,2.12,2.3,8.2]]},ladder:{X:4.09,c:'#9c1712',d:[[-1.3,1.5,2.5,7.8],[-7.6,1.75,5.2,7.8]]},rescue:{X:4.09,c:'#9c1712',d:[[-4.15,1.75,2.4,9.1],[-.15,1.6,2.4,9.1],[-14.28,1.9,2.4,9.1]]},tender:{X:4.09,c:'#aab0b3',roll:1,d:[[-1.82,2.1,2.1,4.95],[-14.8,1.15,2.1,4.95]]},ambo:{X:3.98,c:'#c9cccb',d:[[2.2,1.25,2.7,8.4]]},brush:{X:3.5,c:'#8b9295',roll:1,d:[[-3.6,1.7,4.3,7.6]]}};CPT.eng2=CPT.eng1;
// big and heavy things ride in the last compartment
const CPB=new Set(['swc','saw','ext','spr','cutt','ram','cone','bagO','step','strt','brom','skey','abag','plug']),CPO={res:['ext','spr','cutt','ram','pid','rad','php'],lad:['ext','spr','cutt','ram']};
// how each thing hangs from the hand. body: it is drawn from the feet up
const TOFF={brom:'body',skey:[0,-2.2,.1],cone:[.45,-.95,.35],step:[.5,-.55,.4],strt:[.15,-1.7,.3],bagO:[0,-1.4,.15],bTr:[0,-1.05,.05],bRt:[0,-.95,.05],bO2:[0,-.95,.05],bMo:[0,-.95,.05],swc:[.12,-.25,.45],spr:[.1,-.05,.35],cutt:[.1,-.05,.35],ram:[.1,-.05,.35]};
const cptLoc=(r,x,z)=>{const C=Math.cos(r.yaw),S=Math.sin(r.yaw),dx=x-r.x,dz=z-r.z;return[dx*C-dz*S,dx*S+dz*C]};
const cptRig=(t,it)=>{const ok=r=>r.st==='on'&&!r.tp&&r.m!=='chief'&&(!CPO.res.includes(it)||r.k==='res'||CPO.lad.includes(it)&&r.k==='lad')&&(!isMd(r)||t.kd==='ems'||/^b(Tr|O2|Mo)$/.test(it||'')),m=t.men[0];if(t.rig&&ok(t.rig))return t.rig;return rigs.filter(ok).sort((a,b)=>Math.hypot(a.x-m.x,a.z-m.z)-Math.hypot(b.x-m.x,b.z-m.z))[0]};
function cptAt(r,it,m){const C=CPT[r.m],l=cptLoc(r,m.x,m.z),s=l[0]>1?1:-1;if(!C)return{s,i:-1,X:r.L>12?4.1:3.4,z:-r.L*.55};let i=CPB.has(it)?C.d.length-1:0;const bz=r.cpo?.[s+'|'+i];if(C.d.length>1&&bz&&simT-bz.on<.3)i=(i+1)%C.d.length;return{s,i,X:C.X,z:C.d[i][0]}}
const CPK=[[0,STAND],[.4,{...STAND,ln:.10,h:[3.02,-.05],w:[[-.35,3.35,1.75],[.55,2.75,.7]]}],[.8,{...STAND,ln:-.02,w:[[-.7,3.3,1.1],[.6,2.8,.8]]}],[1.3,{...STAND,ln:.42,h:[2.86,-.3],f:[[.24,-.35,.05],[.24,.35,0]],w:[[-.34,3.75,1.95],[.34,3.75,1.95]],hd:.1}],[1.75,{...STAND,ln:.36,h:[2.88,-.25],f:[[.24,-.35,.05],[.24,.35,0]],w:[[-.34,3.6,1.75],[.34,3.6,1.75]],hd:.1}],[2.3,{...STAND,ln:.05,w:[[-.42,2.95,.95],[.42,2.95,.95]],hd:.15}]];
/* L: what the first and the second firefighter take. null is nothing, x is something that is not carried in the hand. true when done */
function cptGet(t,o,L,dt){const m=t.men[0],n=t.men[1];let g=o.cg;if(!g){const it=L.find(Boolean),r=cptRig(t,it);if(!r)return true;g=o.cg={r,C:cptAt(r,it,m),w:0,fz:0}}const r=g.r,C=g.C;if(r.st!=='on'){o.cg=null;return true}
  const two=n&&L[1]?1:0,P=k=>rp(r,C.s*(C.X+2.55),0,C.z+(two?k?-1:1:0)*C.s*.95),p=P(0),fy=Math.atan2(-C.s*Math.cos(r.yaw),C.s*Math.sin(r.yaw));
  if(!g.at){g.fz+=dt;if(leadTo(t,p[0],p[2],1.3,dt)||Math.hypot(m.x-p[0],m.z-p[2])<2.1||g.fz>28){g.at=1;t.path=null}else return false}
  icMv(m,p[0],p[2],fy,dt,4);if(n){n.busy=true;const q=two?P(1):rp(r,C.s*(C.X+4.6),0,C.z-2.2*C.s);icMv(n,q[0],q[2],fy,dt,5);if(!two)n.pose='fs'}
  if(Math.hypot(m.x-p[0],m.z-p[2])<.8||g.w>0)g.w+=dt;const D=(r.cpo??={})[C.s+'|'+C.i]??={t:0,s:C.s,i:C.i};if(g.w>.35){if(!D.up){D.up=1;bang(.22,CPT[r.m]?.roll?900:520)}D.on=simT}
  for(const[k,e]of[[0,m],[1,n]]){if(!e||k&&!two)continue;const u=g.w-k*.3,it=L[k];fePose(e,feSeg(CPK,Math.max(0,u)),it&&it!=='x'&&u>1.45&&TOFF[it]!=='body'?[{n:it,p:feWld(e,[0,lerp(3.55,2.7,clamp((u-1.6)/.6,0,1))+(/^b(Tr|O2|Mo|agO)$|cone|step/.test(it)?-.75:0),lerp(1.95,1.15,clamp((u-1.6)/.6,0,1))]),yaw:e.yaw+(/^(irn|hok|axe|hal|swc|spr|cutt|ram|strt)$/.test(it)?Math.PI/2:0),pit:0}]:[])}
  if(g.w<2.4+two*.3)return false;L.forEach((it,k)=>{const e=t.men[k];if(e&&it)e.tool=it==='x'?null:it});for(const e of t.men)e.busy=false;o.cg=null;t.path=null;return true}
/* ---------- what a job calls for. The first name is what they take, the rest will do ---------- */
const TIRN=['irn','axe','hal'],THOK=['hok','irn','axe'],CPN={irn:'the irons',hok:'a hook',swc:'the rotary saw',bRt:'the RIT bag',tic:'the thermal camera',bTr:'the trauma bag',bO2:'the oxygen',bMo:'the heart monitor'};
function tlWant(t,o){const M=t.men,k=o.k;if(!M.length||!rigs.some(r=>r.st==='on')||['drv','cmd','may','off'].includes(t.kd)||M.some(inside)||M[0].y>7)return null;let W=null;
  if(t.kd==='ems'){if(k==='treat'&&!t.bg)W=(o.q||{x:1e4,z:0}).st&&bags.some(g=>g.k==='tr'&&Math.hypot(g.x-o.q.x,g.z-o.q.z)<7)||SCN?.mq?.first?[['bMo']]:[['bTr'],['bO2']]}
  else if(k==='search'||k==='srch2'||k==='ves')W=[TIRN,THOK];else if(k==='attack'||k==='car')W=t.line?null:[null,TIRN];else if(k==='vent')W=[['swc','saw'],THOK];else if(k==='ovh')W=t.line?null:[THOK,['tic','hok','irn']];else if(k==='util')W=[TIRN];else if(k==='rsb'||k==='rit')W=M[1]?[TIRN,['bRt']]:[['bRt']];else if(k==='tic')W=[['tic']];else if(k==='heat')W=[['tic']];else if(k==='glass')W=[THOK];else if(k==='fan'||k==='gl'||k==='attic')W=o.fx_?null:[['x']];
  else if(k==='door'&&o.q&&!o.q.gdr&&!o.q.open){const h=feHow(o.q,t);if(h!=='kick')W=[TIRN]}
  if(!W)return null;const L=W.map((w,i)=>w&&M[i]&&(w[0]==='x'||!w.includes(M[i].tool))?w[0]:null);return L.some(Boolean)?L:null}
function toolUp(t,dt){const o=t.o;if(!o||o.tk)return false;const L=o.cL||tlWant(t,o),end=()=>{o.tk=1;o.cL=null;if(o.k==='treat'){t.bg=1;if(t.men[0]?.tool==='bTr')t.men[0].t2='bMo'}if(o.gl){o.gl=0;gear(t)}};if(!L){end();return false}
  if(!o.cL){o.cL=L;const N=L.filter(q=>CPN[q]).map(q=>CPN[q]);if(N.length)say(`${t.n} is getting ${N.join(' and ')}.`,'cp'+t.id,8,1)}if(cptGet(t,o,L,dt)){if(o.k==='fan'||o.k==='gl'||o.k==='attic')o.fx_=1;end();return false}return true}
function cptStep(dt){for(const r of rigs)if(r.cpo)for(const k in r.cpo){const D=r.cpo[k],on=simT-D.on<3.5&&r.st==='on';D.t=clamp(D.t+(on?dt*2.6:-dt*1.5),0,1);if(!on&&D.up&&D.t<=0){D.up=0;bang(.2,420)}}}
/* ---------- drawing an open one: dark inside, a shelf, what is on it, and the door ---------- */
const CPW=[[-.62,.0,.18,.5,.32,'#b3231b'],[.1,.0,.3,.34,.3,'#d9a01c'],[.62,.0,.2,.42,.3,'#2f5f9a'],[-.55,1,.26,.3,.28,'#26282b'],[-.02,1,.16,.42,.26,'#c9ced0'],[.5,1,.3,.24,.3,'#c9571c']];
function cptLive(b){if(pzF>4)return;for(const r of rigs){if(!r.cpo||r.st==='away')continue;const T_=CPT[r.m];if(!T_)continue;const S=Math.sin(r.yaw),C=Math.cos(r.yaw),y0_=G0+(r.hy||0),X=[C,0,-S],Z=[S,0,C],bx=(x,y,z,a,h,w,cl,m='metal',ang=0)=>{const p=rp(r,x,0,z),c=Math.cos(ang),s=Math.sin(ang);MT=MATS[m]??0;obb(b,[p[0],y0_+y,p[2]],[(X[0]*c+Z[0]*s)*a,0,(X[2]*c+Z[2]*s)*a],[0,h,0],[(Z[0]*c-X[0]*s)*w,0,(Z[2]*c-X[2]*s)*w],hex(cl));MT=0};
    for(const k in r.cpo){const D=r.cpo[k],q=T_.d[D.i];if(!q||D.t<.02)continue;const[zc,hw,y0,y1]=q,s=D.s,h=(y1-y0)/2,ym=(y0+y1)/2,x=s*(T_.X+.035),o=T_.roll?D.t:1;
      // the opening, only as high as the door has gone up
      const top=T_.roll?y0+(y1-y0)*o:y1,hh=(top-y0)/2;if(hh<.05)continue;bx(x,y0+hh,zc,.012,hh,hw-.06,'#0e1012','rubber');for(const e of[-1,1])bx(x+s*.02,y0+hh,zc+e*(hw-.05),.03,hh,.05,'#b9bec0');if(top>ym+.1)bx(x+s*.03,ym,zc,.04,.05,hw-.1,'#9aa0a3');bx(x+s*.03,y0+.04,zc,.05,.05,hw-.04,'#b9bec0');
      for(const[u,l,w,e,,c]of CPW){const y=(l?ym:y0)+.08+e*Math.min(1,h/2.6);if(y+e*.8>top)continue;bx(x+s*.05,y,zc+u*hw,.05,e*Math.min(1,h/2.6),w*hw*.62,c,'paint')}
      if(T_.roll)bx(x+s*.06,top,zc,.07,.09,hw,'#cfd4d6','chrome');else{const a=D.t*1.9;for(const e of[-1,1]){const w=hw/2,zh=zc+e*hw,cx=Math.sin(a)*w,cz=Math.cos(a)*w;bx(s*(T_.X+.06)+s*cx,ym,zh-e*cz,.05,h,w-.03,T_.c,'metal',-s*e*a);bx(s*(T_.X+.06)+s*cx+(-e)*0,ym,zh-e*cz,.055,h*.86,w*.8,'#aeb4b6','metal',-s*e*a)}}}}}
// carrying a ground ladder between them on the way to the wall
function ladCarry(dr){for(const t of teams){const o=t.o;if(!o||!o.tk||!['vent','gl','ves'].includes(o.k)||(o.s||0)>0||o.l||o.via||aer?.k==='roof'&&o.k==='vent'||t.don)continue;const m=t.men[0],n=t.men[1],dx=n?m.x-n.x:0,dz=n?m.z-n.z:0,l=Math.hypot(dx,dz),a=n&&l>3&&l<14?Math.atan2(dx,dz):m.yaw,S=Math.sin(a),C=Math.cos(a);if(m.y>7||inside(m))continue;dr('lcar',m.x-S*4-C*.72,m.y+4.05,m.z-C*4+S*.72,a)}}
