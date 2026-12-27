/* =====================================================================
   GAME MENU. The city runs behind it. Opens first, and again as a pause
   screen from inside the open world.
   ===================================================================== */
const MNS=(()=>{const d={look:'px',res:2,snd:1,tod:'day',wx:'clear',auto:0,adm:0,cool:180,cap:0,fs:0};try{Object.assign(d,JSON.parse(localStorage.getItem('bsfl_set2')||'{}'))}catch{}return d})(),mnSave=()=>{try{localStorage.setItem('bsfl_set2',JSON.stringify(MNS))}catch{}};
const MN={on:false,pg:'home',i:0,t:0,f:1};
// slow passes over the map: from, to (place on the plan, height, turn), seconds
const MNC=[[[2760,1000,7.4,-.80],[3300,800,6.8,-.70],15],[[5000,2960,15,-.86],[5230,2760,13.6,-.70],14],[[3030,640,4.7,-.80],[3090,640,4.4,-.74],11],[[4080,1000,8,-.74],[4210,800,7.4,-.84],13],[[3080,3520,7,-.80],[3420,3520,7,-.72],13],[[5450,1120,4.8,-.82],[5400,1100,4.6,-.74],10],[[6250,2980,9,-.72],[6060,3120,8.4,-.82],12],[[1450,3800,13,-.80],[1750,4050,12,-.74],12]];
function mnTick(dt){if(MN.pg==='pause'||OW.menu!=='home')return;const C=MNC[MN.i],T=C[2];MN.t+=dt;const k=MN.t/T,q=k*k*(3-2*k)*.35+k*.65,[A,B]=C,p=wF(lerp(A[0],B[0],q),lerp(A[1],B[1],q)),still_=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const yw=lerp(A[3],B[3],still_?0:q)-Math.atan2(wLoc.s,wLoc.c),z=lerp(A[2],B[2],q)*(innerWidth<innerHeight?1.25:1.45),wide=innerWidth>innerHeight,W=pzF*RW,H=pzF*RH;CV.fol=null;lookQ=null;
  // keep the subject clear of the words
  const s=Math.sin(yw),c=Math.cos(yw),ox=wide?-W*.15:0,oz=wide?0:H*.13;Object.assign(orb,{tx:p[0]-WO[0]+c*ox+s*oz,tz:p[1]-WO[1]-s*ox+c*oz,z,yaw:yw,pit:.66,ty:3});
  const f=MN.t<.8?1-MN.t/.8:MN.t>T-.7?(MN.t-T+.7)/.7:0;if(Math.abs(f-MN.f)>.01){MN.f=f;$('mnF').style.opacity=f}if(MN.t>=T){MN.t=0;MN.i=(MN.i+1)%MNC.length}}
const mnApply=()=>{const n=MNS.tod==='night';if(n!==night)$('night').click();if(MNS.wx!=='auto'&&wx!==MNS.wx)setWx(MNS.wx,true);FSP=FSV[MNS.fs]??FSV[0];if(!!MNS.snd!==sound)$('snd').click();if(AUTO!==!!MNS.auto)setAuto(!!MNS.auto);OW.adm=!!MNS.adm;document.body.classList.toggle('adm',OW.adm);if((MNS.look==='px')!==PIX)setLook(MNS.look==='px')};
const mnGo={
  world(){MN.on=false;$('mn').hidden=true;document.body.classList.remove('menu');OW.menu=false;owStart()},
  resume(){MN.on=false;$('mn').hidden=true;document.body.classList.remove('menu');OW.menu=false;paused=false;wBar()},
  train(){mnLoad('Loading the fire academy');goBld('burn','lab')},setup(){mnLoad('Loading Fire Lab');goBld('house','setup')},calls(){mnLoad('Loading Fire Lab');goBld('house','er')},teach(){mnLoad('Loading the class');goBld('house','teach')},about(){mnLoad('Loading');goBld('house','intro')},
  quit(){mnLoad('Loading the city');try{sessionStorage.removeItem('bsfl_ow')}catch{}goBld('house','menu')}};
function mnLoad(m){$('mn').hidden=false;$('mn').classList.add('ld');$('mnLt').textContent=m}
const MNP={
  home:()=>({n:[['Play','play'],['Fire Lab','lab'],['Multiplayer','multi'],['Mods','mods'],['Settings','set']]}),
  pause:()=>({n:[['Resume','!resume'],['Settings','set'],['Quit to menu','!quit']]}),
  play:()=>({h:'Play',c:[['Open World','The whole county on one map. Wait in quarters, take the 911 call, send your rigs through real traffic and run the scene.','!world','Start shift'],['Training Map','The county fire academy. Burn building, drill tower, flashover container and a car to burn, with no one in danger.','!train','Go to the academy']]}),
  lab:()=>({h:'Fire Lab',c:[['Set up a building','28 buildings. Pick how it is built, what protects it and who is inside, then start the fire where you want it.','!setup','Set it up'],['Pick a call','Choose a building and a cause, then dispatch the rigs yourself.','!calls','See the calls'],['Fire behavior class','15 slides with a live fire beside each one.','!teach','Open the slides'],['About this game','What it does, and what it is not for.','!about','Read more']]}),
  multi:()=>({h:'Multiplayer',x:`<p class="nt">Not playable yet. This is where you and your friends will run a department together, 4 to 6 to a room.</p><div class="rm"><header><b>Your room</b><span>1 of 6</span></header>${[['Command','You'],['Engine 1','Open seat'],['Ladder 1','Open seat'],['Medic 1','Open seat'],['Engine 2','Open seat'],['Dispatch','Open seat']].map(([a,b],i)=>`<div${i?' class="op"':''}><b>${a}</b><span>${b}</span></div>`).join('')}</div><div class="two"><button disabled>Host a room</button><button disabled>Join with a code</button></div>`}),
  mods:()=>({h:'Mods',x:`<p class="nt">Not working yet. This is where rigs, stations and paint schemes made by players will show up.</p><div class="rm"><header><b>Installed</b><span>1</span></header><div><b>BloxSolutions base pack</b><span>On</span></div></div><div class="md">${[['Rigs','Engines, ladders, medics'],['Stations','Buildings and bays'],['Paint and names','Your department on the doors'],['Gear','Helmets, coats, packs'],['Maps','New towns and roads'],['Sounds','Sirens, air horns, radio']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div><div class="two"><button disabled>Browse mods</button><button disabled>Add a file</button></div>`}),
  set:()=>({h:'Settings',s:[['look','Graphics',[['px','Pixel'],['real','Smooth']]],['res','Sharpness',[[0,'Low'],[1,'Medium'],[2,'High']]],['snd','Sound',[[1,'On'],[0,'Off']]],['tod','Time of day',[['day','Day'],['night','Night']]],['wx','Weather',[['auto','Changes'],['clear','Clear'],['rain','Rain'],['storm','Storm'],['snow','Snow']]],['auto','Crews',[[0,'Wait for your orders'],[1,'Work on their own']]],['cool','Cool down between calls',COOL],['fs','Fire speed',[[0,'Realistic'],[1,'Faster'],[2,'Fastest']]]]})};
function mnShow(p){MN.pg=p;const d=MNP[p](),L=$('mnN'),P=$('mnP');$('mn').dataset.p=d.n?'root':'sub';
  if(d.n){L.textContent='';for(const[n,g]of d.n){const b=document.createElement('button');b.textContent=n;b.onclick=()=>{audio();g[0]==='!'?mnGo[g.slice(1)]():mnShow(g)};L.append(b)}P.hidden=true;MN.root=p;return}
  P.hidden=false;P.innerHTML=`<header><h2>${d.h}</h2><button id="mnB">Back</button></header><div id="mnC"></div>`;$('mnB').onclick=()=>mnShow(MN.root);const C=$('mnC');
  if(d.c)for(const[h,t,g,b]of d.c){const a=document.createElement('article');a.innerHTML=`<h3>${h}</h3><p>${t}</p><button class="go">${b}</button>`;a.querySelector('button').onclick=()=>{audio();mnGo[g.slice(1)]()};C.append(a)}
  if(d.x)C.innerHTML=d.x;
  if(d.s)for(const[k,n,o]of d.s){const r=document.createElement('div');r.className='st';r.innerHTML=`<span>${n}</span><div role="group" aria-label="${n}"></div>`;for(const[v,l]of o){const b=document.createElement('button');b.textContent=l;b.setAttribute('aria-pressed',MNS[k]===v);b.onclick=()=>{MNS[k]=v;mnSave();for(const e of r.querySelectorAll('button'))e.setAttribute('aria-pressed',e===b);if(k==='res')quality=mnRes();mnApply()};r.lastChild.append(b)}C.append(r)}
  P.scrollTop=0}
const mnRes=()=>[.45,.7,1][MNS.res]*QM;
function mnOpen(p){MN.on=true;OW.menu=p;document.body.classList.add('menu');$('mn').hidden=false;$('mn').className=p==='pause'?'pz':'';if(p==='pause')paused=true;mnShow(p)}
addEventListener('keydown',e=>{if(!OWN||e.key!=='Escape')return;if(MN.on){if(MNP[MN.pg]().n){if(MN.root==='pause')mnGo.resume()}else mnShow(MN.root)}else if(!openP&&$('owD').hidden&&$('calls').hidden)mnOpen('pause')});
