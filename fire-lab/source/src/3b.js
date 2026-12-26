/* =====================================================================
   WHAT THE HOUSE IS MADE OF. Every wall, ceiling and roof is a stack:
   finish, lath, insulation, framing, sheathing, siding. The hook takes
   one layer at a time. Studs, joists and rafters stay until they burn.
   ===================================================================== */
const CONS=[
 {k:'light',n:'Newer, lightweight',y:'1990 to now',sub:'Newer lightweight frame, 2x4 trusses',s:1.333,rs:2,ins:1,tip:'Drywall, 2x4 studs, wood trusses held by gusset plates, OSB, vinyl siding. Fails early.',M:{dry:1,part:1,wall:1,roof:1}},
 {k:'ranch',n:'Postwar ranch',y:'1950s',sub:'Postwar ranch, 2x6 rafters',s:1.333,rs:1.333,ins:1,tip:'Plaster over gypsum lath, armored cable, solid rafters and board decking. Holds longer than trusses.',M:{dry:1.7,part:1.5,wall:1.2,roof:1.45}},
 {k:'balloon',n:'Balloon frame',y:'1910s',sub:'Balloon frame, wood lath and plaster',s:1.333,rs:1.333,ins:0,tip:'Plaster on wood lath, knob-and-tube wiring, and open stud bays from sill to attic. Fire can run the walls.',M:{dry:1.6,part:1.45,wall:1.25,roof:1.5}},
 {k:'brick',n:'Brick, ordinary',y:'1920s',sub:'Brick walls, wood inside',s:1.333,rs:1.333,ins:0,tip:'Brick bearing walls with wood joists and rafters set in pockets. Plaster on wire lath, which fights the hook.',M:{dry:2.1,part:1.7,wall:9,roof:1.5}}];
let cons=0;const CN=()=>CONS[cons],lathed=()=>cons>0,PLAN=HM||BT==='apt'?{rear:1,wx13:2}:{};
for(const a of panels){a.ly=new Uint8Array(a.mw*a.mh*4);a.fr=new Uint8Array(a.mw*a.mh);a.io=new Uint8Array(a.mw*a.mh);a.up=new Uint8Array(a.mw*a.mh*4);a.M1=a.M0;a.K1=a.K;a.I1=a.ign}
const shut=(a,j)=>{const l=a.ly,k=j*4;if(a.kind==='roof')return!(l[k]&&l[k+1]);if(a.kind==='dry')return!(l[k+2]&&l[k+3]&&a.io[j]);return!(l[k]&&l[k+1]&&l[k+2]&&l[k+3]&&a.io[j])};
function layReset(){for(const a of panels){a.ly.fill(0);a.fr.fill(0);a.io.fill(a.kind==='dry'||a.kind==='wall'&&CN().ins?0:255);a.hits=0;if(HOUSE.open&&a.kind!=='roof'){for(let j=0,k=a.mw*a.mh;j<k;j++){a.ly[j*4+2]=255;if(a.kind!=='dry')a.ly[j*4+3]=255}a.io.fill(255)}}}
function layOpen(){for(const a of panels)for(let j=0;j<a.mw*a.mh;j++)if(a.mask[j*2]||a.vd[j])a.fr[j]=255}
// take channel(s) off wherever the shape says, and open the panel where nothing is left
function peel(a,ch,U0,U1,V0,V1,f,io){let n=0;eachPx(a,U0,U1,V0,V1,(j,x,y)=>{if(a.mask[j*2]||a.vd[j])return;let g=false;const X=(x+.5)/PP,Y=(y+.5)/PP;if(io?!a.io[j]:ch.some(c_=>!a.ly[j*4+c_]))g=f(X,Y,x,y);if(!g)return;if(io)a.io[j]=255;else for(const c_ of ch)a.ly[j*4+c_]=255;n++;if(!shut(a,j))a.mask[j*2]=255});if(n){a.dm=true;dirty=true}return n}
const jag=(x,y,k=1)=>(noise(x*2.7,y*2.7)-.5)*k;
/* pieces that come off, by material */
function bits(a,U,Y,r,mt,front,n=8){const s=front?1:-1,upw=a.kind==='dry',rf=a.kind==='roof',C_=Math.max(a.C[(clamp(Y|0,0,a.h-1))*a.w+clamp(U|0,0,a.w-1)],a.D[(clamp(Y|0,0,a.h-1))*a.w+clamp(U|0,0,a.w-1)]),dk=C_>.5;for(let k=0;k<n;k++){const b=pt(a,clamp(U+rnd(r,-r),0,a.w),clamp(Y+rnd(r,-r),0,a.h)),o=upw?-.2:.2,p_=b.map((q,j)=>q+a.N[j]*(upw?o:s*o)),v_=upw?[rnd(1.4,-1.4),rnd(0,-2),rnd(1.4,-1.4)]:a.N.map((q,j)=>q*s*rnd(4,1.4)+rnd(1,-1)+(j===1?rnd(rf?3:1.5):0));
    if(mt==='gyp')bitOf(...p_,v_,dk?['#3b332c','#6e655a'][k%2]:DRY_[k%4],rnd(1.3,.35),.045,rnd(1,.25),'stone');
    else if(mt==='plas'){bitOf(...p_,v_,dk?'#4a443d':['#b9b4a7','#a39d90','#cbc6b9'][k%3],rnd(.5,.12),.07,rnd(.45,.12),'stone');if(k<3)puff(0,...p_,rnd(1,-1),rnd(.5,-1),rnd(1,-1),rnd(.7,.4),rnd(1.4,.8),rnd(2.4,1.2),.3,.1,0,0,.05)}
    else if(mt==='lath')bitOf(...p_,v_,dk?'#1f1a17':['#7d6546','#8c7350','#6b5539'][k%3],rnd(1.35,.5),.03,.125,'wx');
    else if(mt==='wire')bitOf(...p_,v_,'#6d7173',rnd(2.2,1),.025,rnd(1.1,.5),'metal');
    else if(mt==='board')bitOf(...p_,v_,dk?'#1d1917':['#a8845a','#94744d'][k%2],rnd(1.5,.5),.07,rnd(.5,.25),'wx');
    else if(mt==='osb')bitOf(...p_,v_,dk?'#1d1917':['#b08f62','#9d7d52'][k%2],rnd(1.1,.35),.045,rnd(.8,.3),'wx');
    else if(mt==='shg')bitOf(...p_,v_,['#3a3634','#4a4440','#2f2c2b'][k%3],rnd(1,.4),.035,rnd(.7,.35),'stone');
    else if(mt==='side')bitOf(...p_,v_,dk?'#2a2622':['#dedcd2','#cfcdc3'][k%2],rnd(2.2,.9),.05,.42,cons?'wx':'paint');
    else if(mt==='blow'){const s_=rnd(.42,.13);bitOf(...p_,v_,dk&&k%2?'#2b2826':['#8f8c86','#7c7973','#a19e97','#6d6a65'][k%4],s_,s_*.6,s_*rnd(1.3,.7),'cloth','f',3.4)}
    else if(mt==='batt')bitOf(...p_,v_,dk?'#3a2c2a':cons?['#b9a55c','#a8944e'][k%2]:['#c98b91','#d29aa0'][k%2],rnd(2,.9),rnd(.34,.2),rnd(1.1,.7),'cloth','b',2)}}
/* one pull of the hook or one swing of the axe */
const INS_N=()=>cons?'Rock wool':'Fiberglass';
function hookPull(a,U,Y,d){const front=a.kind!=='dry'&&a.N[0]*d[0]+a.N[1]*d[1]+a.N[2]*d[2]<0,j=(clamp(Y*PP|0,0,a.mh-1))*a.mw+clamp(U*PP|0,0,a.mw-1),l=a.ly,k=j*4,s=a.kind==='roof'||a.kind==='dry'?CN().rs:CN().s,of=a.kind==='dry'?1:0,b=Math.floor((U+of)/s),x0=b*s-of,x1=x0+s,nF=front?0:2,nL=front?1:3,wd_=()=>[Math.random()<.35?x0-s:x0,Math.random()<.3?x1+s:x1],o=T_=>{bang(T_[1]||.3,T_[2]||380);say(T_[0],'',0,1);return true};
  const bay=(h0,h1,e=.22)=>{const[a0,a1]=wd_();return[a0-.03,a1+.03,Y-h0,Y+h1,(X,V_)=>V_>Y-h0+Math.abs(jag(X*9,3,e*2.4))+.02&&V_<Y+h1-Math.abs(jag(X*9,57,e*2.4))]},blob=(r,q=.7)=>[U-r*1.3,U+r*1.3,Y-r*1.3,Y+r*1.3,(X,V_)=>Math.hypot(X-U,V_-Y)/r+jag(X*8,V_*8,q)<1];
  if(a.kind==='roof'){if(!front)return false;
    if(!l[k]){peel(a,[0],...blob(.85));bits(a,U,Y,.7,'shg',true,9);return o(['Shingles are off. Deck is showing.',.35,300])}
    if(cons===0){const f=blob(.72,.8);f[4]=(g=>(X,V_)=>g(X,V_)&&X>x0-.02&&X<x1+.02)(f[4]);if(!peel(a,[0,1],...f))return false;bits(a,U,Y,.6,'osb',true,8)}
    else{const h=.5,r0=Math.floor(Y/h)*h;peel(a,[0,1],x0-.02,x1+.02,r0,r0+h,()=>true);bits(a,U,Y,.6,'board',true,4)}
    return o([cons?'A deck board is out between the rafters.':'Deck is open between the trusses. Keep going to widen it.',.5,240])}
  if(a.kind==='wall'&&front){if(cons===3){spark(...pt(a,U,Y).map((q,i)=>q+a.N[i]*.2),a.N[0]*8,4,a.N[2]*8,[1,.8,.4],.3);return o(['Brick. The hook will not open it.',.4,900])}
    if(!l[k]){const e=cons===2?.33:cons===1?.67:.42,r0=Math.floor(Y/e)*e;peel(a,[0],U-1.5,U+1.5,r0-e,r0+e*2,(X,V_,x)=>{const w_=Math.floor(V_/e);return Math.abs(X-U)<.75+noise(w_*31,7)*.7});bits(a,U,Y,.7,'side',true,4);return o([cons?'Siding is off. Boards are behind it.':'Vinyl siding pulled off. Sheathing is behind it.'])}
    if(!l[k+1]){if(cons===2){peel(a,[1],U-1.4,U+1.4,Y-1.1,Y+1.1,(X,V_)=>{const w_=Math.floor((X+V_)/.72);return w_===Math.floor((U+Y)/.72)||w_===Math.floor((U+Y)/.72)+1&&Math.abs(X-U)<1});bits(a,U,Y,.7,'board',true,5)}else{peel(a,[1],...blob(.8));bits(a,U,Y,.6,cons?'board':'osb',true,7)}return o(['Sheathing is open. You can see the studs.',.45,260])}}
  if(a.kind==='wall'&&!front&&l[k+2]&&l[k+3]&&a.io[j]){if(cons===3)return o(['Solid brick behind the plaster.',.35,800]);if(!l[k+1]){peel(a,[1],...blob(.75));bits(a,U,Y,.6,cons?'board':'osb',true,6);return o(['Sheathing punched out from inside.',.45,260])}peel(a,[0],...blob(.8));bits(a,U,Y,.6,'side',true,4);return o(['Siding is out. The wall is open to the outside.',.4,300])}
  // finish, then lath, then insulation, then whatever is on the far side
  if(!l[k+nF]){
    if(cons===0){const f=bay(rnd(1.5,.9),rnd(1.5,.9));peel(a,[nF,nL],...f);bits(a,U,Y,1,'gyp',front,10);
      if(a.kind==='dry'&&insul<.5){peel(a,0,f[0],f[1],f[2],f[3],(X,V_,x,y)=>l[((y*a.mw)+x)*4+2]>0,true);bits(a,U,Y,1.1,'blow',front,18);return o(['Drywall is down in that bay. The blown insulation came with it.',.4,320])}
      return o([a.kind==='dry'?'Drywall is down. Batts are still up between the trusses.':a.kind==='wall'?'Drywall is off. Insulation is still in the bay.':'Drywall is off. Studs and wiring are showing.',.35,360])}
    peel(a,[nF],...blob(rnd(.95,.7),.9));bits(a,U,Y,.7,'plas',front,14);return o([cons===1?'Plaster is off. Gypsum lath is behind it.':cons===2?'Plaster is off. Wood lath is behind it.':'Plaster is off. Wire lath is behind it.',.4,420])}
  if(!l[k+nL]){
    if(cons===1){peel(a,[nF,nL],...bay(rnd(.8,.6),rnd(.8,.6),.12));bits(a,U,Y,.7,'gyp',front,7);if(a.kind==='dry'&&insul<.5){peel(a,0,U-1.2,U+1.2,Y-1.2,Y+1.2,(X,V_,x,y)=>l[((y*a.mw)+x)*4+3]>0,true);bits(a,U,Y,.9,'blow',front,14)}return o(['Gypsum lath is off.'])}
    if(cons===2){const e=.15,w_=[x0-.03,x1+.03];peel(a,[nF,nL],w_[0]-s,w_[1]+s,Y-.62,Y+.62,(X,V_)=>{const r=Math.floor(V_/e),h=noise(r*17+a.w,5);return X>(h>.62?w_[0]-s:w_[0]+(h<.25?.35:0))&&X<(h<.36?w_[1]+s:w_[1]-(h>.7?.4:0))&&Math.abs(V_-Y)<.45+h*.2});bits(a,U,Y,.8,'lath',front,9);if(a.kind==='dry'){peel(a,0,U-2,U+2,Y-1,Y+1,(X,V_,x,y)=>l[((y*a.mw)+x)*4+3]>0,true);bits(a,U,Y,.8,'blow',front,8)}return o(['Lath is pulled off the '+(a.kind==='dry'?'joists':'studs')+'.',.4,520])}
    a.hits=(a.hits||0)+1;if(a.hits%3){bits(a,U,Y,.4,'plas',front,5);return o([a.hits%3===1?'Wire lath. It bends but holds. Keep pulling.':'The wire is letting go of the nails.',.3,1500])}
    peel(a,[nF,nL],x0-s-.03,x1+s+.03,Y-.95,Y+.95,(X,V_)=>Math.abs(V_-Y)<.8+jag(X*8,9,.3));bits(a,U,Y,1.1,'wire',front,3);bits(a,U,Y,1.1,'plas',front,12);if(a.kind==='dry')peel(a,0,x0-s,x1+s,Y-1,Y+1,(X,V_,x,y)=>l[((y*a.mw)+x)*4+3]>0,true);return o(['A whole sheet of wire lath came down.',.6,300])}
  if(!a.io[j]){peel(a,0,x0-.03,x1+.03,Y-1.6,Y+1.6,()=>true,true);bits(a,U,Y,.7,'batt',front,3);return o([INS_N()+' is out of the bay. '+(a.kind==='dry'?'You can see into the attic.':'Check the studs and the wiring.'),.2,200])}
  if(a.kind==='part'){const fF=front?2:0,fL=front?3:1;peel(a,[fF,fL],...blob(.7));bits(a,U,Y,.6,cons?'plas':'gyp',!front,8);return o(['Through to the next room.',.4,340])}
  return false}
