
/* =====================================================================
   VICTIMS AND BLS CARE. Smoke, heat and low oxygen in the cell where a victim lies drive how sick they are.
   Physiology is simplified and sped up for play.
   ===================================================================== */
const TYPES=[
  {n:'Adult male',kg:84,gel:4,c:['#3b6ea5','#2c3140','#c98f6a','#3a2a20'],inj:null},
  {n:'Adult female',kg:47,gel:3,c:['#a3486f','#39424e','#e0ac86','#6b3f22'],inj:{w:'left forearm',limb:true,t:'Bright red blood is spurting from the left forearm. Cut by window glass.'}},
  {n:'Large adult male',kg:112,gel:5,c:['#6b7d3a','#4a3d33','#8a5a3c','#17131a'],inj:null}];
const SPOTS=HOUSE.spots;
const TARP={x:-13,z:15};let nVic=2,openP=null;
function newVic(k,x,z,a,id){const t=TYPES[k%3],j=k%3,q={id,...t,x,z,a,y:0,st:'in',mv:0,co:[rnd(.42,.33),.06,.17][j],burn:[0,0,.2][j],blood:1,bleed:t.inj?1:0,oxy:[.6,.93,.8][j],hr:92,rr:20,av:'A',rh:'sinus',down:0,opa:false,gelIn:0,o2:0,soot:[.6,.1,.4][j],suct:false,sens:{},found:{},log:[],bp:null,bpT:0,comp:[],vent:[],cprT:0,roscs:0,shocks:0,t0:null,warm:false,dress:false,pads:false,adv:null,pos3(){return[this.x,this.y,this.z]}};q.pos=Object.assign(()=>q.pos3(),{open:false});hurtInit(q,t.inj?.t);return q}
function makeVics(){const sp=[...SPOTS.map(q=>[...q,0]),...(HOUSE.upspots||[]).map(q=>[...q,8.05])].sort(()=>Math.random()-.5),out=[];const y=$('nvic');nVic=y?+y.value:2;
  for(let k=0;k<nVic;k++){const[x,z,a,y]=sp[k],q=newVic(k,x,z,a,k+1);q.y=y;out.push(q)}return out}
const unresp=q=>q.av==='U'||q.rh!=='sinus',arrest=q=>q.rh!=='sinus',gag=q=>q.av==='A'||q.av==='V'||q.av==='P'&&q.oxy>.62;
const airway=q=>{let a=q.av==='A'||q.av==='V'?1:.3;if(q.pos.open)a=Math.max(a,.78);if(q.opa)a=Math.max(a,q.pos.open?.92:.7);if(q.gelIn)a=Math.max(a,q.gelIn===q.gel?1:.5);if(q.soot>.35&&!q.suct&&!q.gelIn)a*=.72;return a};
const FIO={0:.21,nc:.34,nrb:.88,bvm:.95};
const rate=(a,s)=>{const t=clockT;while(a.length&&t-a[0]>s)a.shift();return a.length<2?0:(a.length-1)/(a[a.length-1]-a[0])*60};
function medStep(dt0){
  for(const q of vics){
    if(q.st==='gone'||q.ic&&SCN&&BM.os==null)continue;const dt=q.ic?dt0*.5:dt0;
    let fresh=1;
    if(q.st==='in'){const i=at(clamp(q.x|0,0,41),0,clamp(q.z|0,0,25)),t=T[i],s=S[i]+S[i+SY]*.5,fl=R[i]*150;fresh=clamp(O[i],.2,1);q.co=Math.min(.62,q.co+s*(.75+.75*clamp(Kb[i]/(S[i]+.02),0,1))*(q.rr/18)*.0085*dt);q.soot=Math.min(1,q.soot+s*.02*dt);
      if(t>50||fl>2.2)q.burn=Math.min(.95,q.burn+(Math.max(0,t-50)*.00006+Math.max(0,fl-2.2)*.0016)*dt)}
    else{const o=FIO[q.o2];q.co=Math.max(.01,q.co-q.co*(o>.8?.0075:o>.3?.0025:.0012)*dt)}
    q.blood=Math.max(.2,q.blood-(q.bleed+q.wd.reduce((a,w_)=>a+(w_.st==='inside'&&!q.fx.some(f=>f.p===w_.p&&f.set)?w_.r:0),0))*.0032*dt*(arrest(q)?.2:1));
    // breathing
    const a=airway(q),v=rate(q.vent,16);let br=arrest(q)?0:q.rr/16;if(q.o2==='bvm'||q.gelIn)br=Math.max(br*.6,v>0?(v>22?.85:Math.min(1.1,v/9)):br*.6);br*=a*(q.holes.some(h=>h.p==='ch'&&!h.sealed)?.7:1);
    const f=q.st==='in'?.21*fresh:FIO[q.o2]*(q.o2==='nrb'&&q.rr<8?.6:1),alv=clamp((f-.05)*5.2,0,1)*clamp(br,0,1.05);
    const cr=rate(q.comp,4),cpr=arrest(q)&&q.comp.length&&clockT-q.comp[q.comp.length-1]<2.2?(cr>=95&&cr<=125?1:cr>70?.65:.35):0;q.cpr=cpr;
    const tgt=clamp((Math.min(1,alv*1.05))*(1-q.co*1.15)-Math.max(0,.6-q.blood)*.9,0,.99),flow=arrest(q)?cpr*.62:1;
    q.oxy+=(tgt*(arrest(q)?.35+flow*.65:1)-q.oxy)*dt*(arrest(q)?.03+flow*.05:.055);
    if(!arrest(q)){
      q.av=q.oxy>.8&&q.co<.2&&q.blood>.55?'A':q.oxy>.68&&q.co<.32?'V':q.oxy>.5?'P':'U';
      const h=clamp(88+(.97-q.oxy)*95+(1-q.blood)*95+q.burn*30-(q.oxy<.42?(.42-q.oxy)*420:0),28,178);q.hr+=(h-q.hr)*dt*.12;
      const r=q.oxy<.4?5:q.av==='U'?7:clamp(17+(.97-q.oxy)*32+(1-q.blood)*12,8,36);q.rr+=(r-q.rr)*dt*.1;
      if(q.oxy<.3||q.blood<.36){q.down+=dt;if(q.down>9){q.rh=q.blood<.45?'pea':Math.random()<.55?'vf':'pea';q.dn=0;q.comp.length=0;note(q,'No pulse. Patient is in cardiac arrest.','bad');if(q.st==='out')say('Patient '+q.id+' has lost a pulse.')}}else q.down=Math.max(0,q.down-dt)}
    else{q.dn=(q.dn||0)+dt;if(q.rh==='vf'&&q.dn>150&&!cpr)q.rh='asys';if(q.rh==='pea'&&q.dn>110&&!cpr)q.rh='asys';if(q.rh==='asys'&&cpr&&q.oxy>.5&&q.dn>20&&Math.random()<dt*.02)q.rh='vf';
      if(cpr)q.cprT+=dt;if(q.rh==='pea'&&q.cprT>22&&q.oxy>.5&&q.blood>.5&&q.bleed<.3&&Math.random()<dt*.07)rosc(q)}
    if(q.bpT>0){q.bpT-=dt;if(q.bpT<=0){if(arrest(q)){q.bp=null;note(q,'Cuff can\'t get a pressure.','bad')}else{const s=Math.round(clamp(128*q.blood*(q.oxy<.45?.75:1)+(q.hr>110?6:0)+rnd(4,-4),52,170));q.bp=[s,Math.round(s*.62)];note(q,`Blood pressure ${q.bp[0]} over ${q.bp[1]}.`)}}}
  }}
function rosc(q){setTimeout(()=>openP===q&&drawMed(),0);q.rh='sinus';q.hr=112;q.rr=4;q.oxy=Math.max(q.oxy,.56);q.av='U';q.down=0;q.roscs++;q.cprT=0;q.comp.length=0;note(q,'Pulse is back. Stop compressions, keep breathing for the patient.','good');say('Pulse is back on patient '+q.id+'.')}

/* ---------- drawing victims ---------- */
function drawVics(b,now){for(const q of vics){if(q.st==='gone'||!q.J||hideUp(q.y-1.5))continue;if(KWP){const c=q.J[2],h=(c[1]>7?8.05:c[1]<-.3?G0:0);wrpM(c[0],h,c[2]);WMD=2;oX=wX-c[0];oY=wY-h;oZ=wZ-c[2]}if(OWN&&camM==='out'&&!inV(q.J[2][0]+(KWP?oX:0),q.J[2][2]+(KWP?oZ:0),14,14))continue;const J=q.J,C=q.c.map(hex),ins=q.st==='in'?1:0,ch=Math.min(.28,q.burn*.35+q.soot*.14),sk=C[2],sh=C[0],pn=C[1],nm=v_=>{const l=Math.hypot(...v_)||1;return v_.map(k=>k/l)},sb_=(A,B)=>[A[0]-B[0],A[1]-B[1],A[2]-B[2]],md=(A,B,f=.5)=>[0,1,2].map(k=>lerp(A[k],B[k],f)),cr_=(a,e)=>[a[1]*e[2]-a[2]*e[1],a[2]*e[0]-a[0]*e[2],a[0]*e[1]-a[1]*e[0]];
    const D=nm(sb_(J[2],J[1])),W0=nm(sb_(J[3],J[4])),N=nm(cr_(W0,D)),W_=cr_(D,N),br=Math.sin(now*(q.rr/9.5))*.035*(arrest(q)?0:1)+(q.cpr&&q.comp.length&&clockT-q.comp[q.comp.length-1]<.14?-.12:0),off=(p_,a,e,f=0)=>[0,1,2].map(k=>p_[k]+N[k]*a+W_[k]*e+D[k]*f);
    const el=(p_,a,e,f,cl,m)=>{MT=MATS[m];ell(b,p_,sc(D,a),sc(N,e),sc(W_,f),cl,ch,17,ins)},lm=(A,B,r0,r1,cl,m)=>{MT=MATS[m];cyl(b,A,B,r0,r1,cl,ch,17,ins,12);ell(b,A,[r0,0,0],[0,r0,0],[0,0,r0],cl,ch,17,ins);ell(b,B,[r1,0,0],[0,r1,0],[0,0,r1],cl,ch,17,ins)};
    const H=J[0],hd=nm(sb_(J[0],J[1])),hw=nm(cr_(N,hd)),hn=cr_(hd,hw),ho=(a,e,f)=>[0,1,2].map(k=>H[k]+hd[k]*a+hn[k]*e+hw[k]*f),he=(a,e,f,x,y,z,cl,m)=>{MT=MATS[m];ell(b,ho(a,e,f),sc(hd,x),sc(hn,y),sc(hw,z),cl,ch,17,ins)};
    const gh=bonesV&&openP===q,HB=bd(q,'hd');if(gh)skel(b,q,ins);{MT=gh?MATS.ghost:MATS.flesh;ell(b,ho(0,0,0),sc(hd,.41),sc(hn,.35),sc(hw,.295),sk,HB,17,ins)}if(!gh){he(.09,-.05,0,.40*(HB>.5?.96:1),.335*(HB>.5?.94:1),.325*(HB>.5?.94:1),HB>.4?hex('#14100e'):C[3],'cloth');he(-.10,.33,0,.10,.09,.055,sk,'skin');he(-.02,0,.30,.10,.10,.05,sk,'skin');he(-.02,0,-.30,.10,.10,.05,sk,'skin');he(-.24,.15,0,.13,.14,.17,sk,'skin')}lm(ho(-.2,-.06,0),off(J[1],.03,0),.165,.2,sk,'skin');
    const tor=(p_,a,e,f,cl,k)=>{const d=bd(q,k),bare=d>.46;MT=gh?MATS.ghost:bare?MATS.flesh:MATS.cloth;ell(b,p_,sc(D,a),sc(N,e),sc(W_,f),bare?sk:soot3(cl,d+ch*.25),bare?d:.04,17,ins)};tor(off(md(J[1],J[2],.20),.05+br*.6,0),.72,.40+br*.6,.70,sh,'ch');tor(off(md(J[1],J[2],.58),.02+br*.4,0),.70,.355,.58,sh,'ab');tor(off(J[2],.0,0),.50,.37,.60,pn,'xx');
    for(const[s,e_,h_]of[[3,5,7],[4,6,8]]){const L_=s===3?'l':'r';limbDraw(b,q,L_+'a',J[s],J[e_],.225,.165,sh,'cloth',ins,sk,gh);limbDraw(b,q,L_+'f',J[e_],J[h_],.15,.105,sk,'skin',ins,sk,gh);const f=nm(sb_(J[h_],J[e_])),g=nm(cr_(f,[0,1,0]));MT=MATS.skin;ell(b,J[h_].slice(0,3).map((k,j)=>k+f[j]*.18),sc(f,.23),sc(cr_(f,g),.075),sc(g,.14),sk,ch,17,ins)}
    for(const[s,e_,h_]of[[9,11,13],[10,12,14]]){const L_=s===9?'l':'r';limbDraw(b,q,L_+'t',J[s],J[e_],.30,.215,pn,'cloth',ins,sk,gh);limbDraw(b,q,L_+'s',J[e_],J[h_],.205,.135,pn,'cloth',ins,sk,gh);const f=nm(sb_(J[h_],J[e_])),t=nm([0,1,2].map(k=>N[k]*.8+f[k]*.35));MT=MATS.rubber;ell(b,J[h_].slice(0,3).map((k,j)=>k+f[j]*.12+t[j]*.16),sc(t,.36),sc(f,.16),sc(nm(cr_(f,t)),.15),hex('#26262a'),ch,17,ins)}
    if(q.o2==='nrb'||q.o2==='bvm'&&!q.gelIn){he(-.16,.33,0,.2,.13,.17,hex('#cfe0e2'),'glass');if(q.o2==='nrb')he(-.52,.36,0,.32,.08,.19,hex('#dfe9e9'),'glass')}if(q.o2==='bvm'||q.gelIn){lm(ho(-.14,.36,0),ho(-.14,.66,0),.08,.1,hex(q.gelIn?'#7fb98a':'#3b6e8f'),'paint');he(-.14,.72,.5,.23,.23,.44,hex('#4d7f9f'),'rubber')}
    const Q=(p_,a,e,f,cl,m)=>{MT=MATS[m];RR=.04;obb(b,p_,sc(D,a),sc(N,e),sc(W_,f),cl,0,10,ins);RR=0};if(q.pads){Q(off(md(J[1],J[2],.12),.45,-.3),.2,.02,.16,HX.wht,'paint');Q(off(md(J[1],J[2],.5),.33,.42),.2,.02,.16,HX.wht,'paint')}if(q.warm)el(off(md(J[2],J[11],.4),.04,0),1.7,.46,.86,hex('#bfc5c8'),'metal');
    if(!gh)injDraw(b,q,ins,N);MT=0;
    if(q.st==='in'&&camM==='lab'||q.st==='out'&&camM!=='in'){const h=q.st==='in'?9.2:3.4,cl=arrest(q)&&q.st==='out'?HX.red:hex('#e9ecec');cyl(b,[q.x,q.y+.5,q.z],[q.x,h,q.z],.035,.035,cl,0,0,0,6);MT=MATS.paint;ell(b,[q.x,h+.2,q.z],[.3,0,0],[0,.3,0],[0,0,.3],q.st==='in'?HX.red:hex('#1f6391'));MT=0}}}
function vicTap(q){if(q.st==='in'){q.fx=q.x;q.fz=q.z;q.tx=TARP.x+3.2;q.tz=TARP.z+.5+(q.id-1)*4;q.mv=0;q.st='move';say(`Victim located. Removing patient ${q.id} to the treatment area.`);bang(.2,300);return true}if(q.st==='out'){openMed(q);return true}return false}
function chip(){const n=vics.filter(q=>q.st==='out').length;$('emsB').textContent=n?'EMS '+n:'EMS';$('emsB').setAttribute('aria-pressed',n>0)}

/* ---------- patient care screen ---------- */
let medTab='X',ecgX=0,ecgP=0,lastBeat=0,skill=null;
function note(q,t,k){q.log.unshift({t,k,at:simT-(q.t0??simT)});if(q.log.length>40)q.log.pop();if(openP===q)drawLog()}
function openMed(q){openP=q;$('med').hidden=false;kneel(q);medTab='X';skill=null;if(!q.log.length)note(q,`${q.n}, about ${q.kg} kg, pulled from the fire. ${q.av==='A'?'Eyes open, coughing.':q.av==='U'||arrest(q)?'Not moving.':'Groaning, slow to respond.'}`);drawMed()}
const ACT={
  X:[['look','Check for major bleeding'],['tq','Tourniquet'],['pack','Pack and hold pressure']],
  A:[['open','Open the airway'],['suct','Suction'],['opa','Oral airway (OPA)'],['gel3','i-gel size 3'],['gel4','i-gel size 4'],['gel5','i-gel size 5']],
  B:[['chk','Look, listen, feel'],['nc','Nasal cannula, 4 L'],['nrb','Non-rebreather, 15 L'],['bvm','Bag-valve mask, 15 L']],
  C:[['pulse','Check pulse and skin'],['cpr','Start compressions'],['warm','Keep warm']],
  I:[],
  Monitor:[['spo2','Pulse ox'],['spco','CO sensor'],['ecg','Heart leads'],['nibp','Blood pressure'],['pads','Defib pads'],['anal','Analyze rhythm'],['shock','Shock']]};
const TIPS={X:'Exsanguination first. Find and stop major bleeding before anything else.',A:'An i-gel needs a patient with no gag reflex. Sizes by weight: 3 is 30 to 60 kg, 4 is 50 to 90, 5 is 90 and up.',B:'Smoke patients get 100% oxygen. Too slow or not breathing, use the bag.',C:'No pulse means compressions, 100 to 120 a minute.',I:'Look, then feel, head to toe. Splint in the position found. Leave stuck objects in.',Monitor:'Pulse ox can read falsely high after smoke. The CO sensor shows why.'};
function act(k){const q=openP;if(!q)return;const N=(t,c_)=>note(q,t,c_);q.did??={};bagFor(q,k);handsTo(k);const first=!q.did[k];q.did[k]??=simT-q.t0;
  if(INJK.includes(k))injAct(q,k,N);
  else if(k==='open'){q.pos.open=true;N(unresp(q)||q.av==='P'?'Head tilt, chin lift. Airway is open.'+(q.soot>.35&&!q.suct?' Soot and spit in the mouth.':''):'Patient is holding their own airway.','good')}
  else if(k==='suct'){q.suct=true;N(q.soot>.35?'Suctioned soot and secretions. Mouth is clear.':'Mouth is clear.','good')}
  else if(k==='opa'){if(gag(q))N('Patient gags. OPA is out. They still have a reflex.','bad');else{q.opa=true;N('OPA is in. No gag.','good')}}
  else if(k.startsWith('gel')){const s=+k[3];if(gag(q))N('Patient gags on it. Pulled the i-gel. Not for someone with a gag reflex.','bad');else if(!q.pos.open)N('Position the head first, then try again.');else{q.gelIn=s;q.opa=false;q.o2='bvm';q.did.bvm??=simT-q.t0;N(s===q.gel?`Size ${s} i-gel is seated. Good chest rise, CO₂ waveform showing. Keep bagging.`:`Size ${s} i-gel is leaking and the chest barely rises. Wrong size for about ${q.kg} kg.`,s===q.gel?'good':'bad')}}
  else if(k==='chk')N(arrest(q)?'Not breathing.':q.rr<9?`Breathing ${Math.round(q.rr)} a minute and shallow. That is not enough.`:`Breathing ${Math.round(q.rr)} a minute.${q.soot>.3?' Soot around the nose and mouth, hoarse.':''}`,arrest(q)||q.rr<9?'bad':'');
  else if(k==='nc'){q.o2='nc';N('Nasal cannula on at 4 L. Too little oxygen for smoke inhalation.')}
  else if(k==='nrb'){q.o2='nrb';N(arrest(q)||q.rr<9?'Non-rebreather on at 15 L, but the patient is not moving enough air. Use the bag.':'Non-rebreather on at 15 L. Bag is full.',arrest(q)||q.rr<9?'bad':'good')}
  else if(k==='bvm'){q.o2='bvm';N(q.av==='A'?'Patient is awake and breathing. A non-rebreather fits better.':'Bag-valve mask at 15 L. Squeeze until the chest rises.','good')}
  else if(k==='pulse')N(arrest(q)?'No pulse at the neck for 10 seconds.':`Pulse is ${Math.round(q.hr)}, ${q.blood<.7?'weak. Skin is pale and cool.':q.hr<55?'slow. Skin is gray.':'strong.'}${q.burn>.12?' Burns on the arms and face.':''} Level of response: ${{A:'alert',V:'responds to voice',P:'responds to pain',U:'unresponsive'}[q.av]}.`,arrest(q)?'bad':'');
  else if(k==='cpr'){if(!arrest(q))N('Patient has a pulse. No compressions.');else{skill='cpr';if(innerWidth<700)medTab='';N('Compressions started. Tap the beat.','good')}}
  else if(k==='burn'){q.dress=true;N(q.burn>.08?'Dry, clean dressings over the burns.':'No burns that need a dressing.','good')}
  else if(k==='warm'){q.warm=true;N('Blanket on. Keeping the patient warm.','good')}
  else if(['spo2','spco','ecg'].includes(k)){q.sens[k]=true;N({spo2:'Pulse ox is on.',spco:'CO sensor is on.',ecg:'Leads are on. Heart tracing is up.'}[k])}
  else if(k==='nibp'){q.bpT=4;q.sens.nibp=true;N('Cuff is inflating.')}
  else if(k==='pads'){q.pads=true;q.sens.ecg=true;N('Pads are on.')}
  else if(k==='anal'){if(!q.pads)N('Put the pads on first.');else if(!arrest(q)){q.adv=false;N('No shock advised. Patient has a pulse.')}else{q.adv=q.rh==='vf';N(q.adv?'Shock advised. Clear the patient.':'No shock advised. Go back to compressions.',q.adv?'bad':'')}}
  else if(k==='shock'){if(!q.pads)N('Put the pads on first.');else if(!q.adv)N('The monitor will not charge. Analyze first.');else{q.adv=null;q.shocks++;bang(.9,160);ecgKick=.5;if(q.rh==='vf'&&Math.random()<clamp((q.oxy-.18)*1.7+q.cprT*.012,.12,.85))rosc(q);else{if(Math.random()<.35)q.rh='pea';N('Shock delivered. Straight back to compressions.');skill='cpr'}}}
  if(k!=='cpr'&&k!=='shock'&&arrest(q)&&skill==='cpr'){}drawMed()}
let ecgKick=0;
function press(kind){const q=openP;if(!q)return;const a=kind==='cpr'?q.comp:q.vent;a.push(clockT);bang(kind==='cpr'?.12:.2,kind==='cpr'?190:900);
  if(kind==='bag'&&q.o2!=='bvm'&&!q.gelIn)return;skillText();const b=$(kind==='cpr'?'push':'bag');b.classList.add('hit');if(kind==='cpr')hands.push_=1;else hands.sq=1;setTimeout(()=>b.classList.remove('hit'),90)}
function skillText(){const q=openP;if(!q)return;let t='';{const r=Math.round(rate(q.comp,4)),n=q.comp.length;q.cn=(q.cn||0);t=!arrest(q)?'Pulse is back. Stop.':r<1?'Tap 100 to 120 times a minute':`${r} a minute. ${r<100?'Faster':r>120?'Slow down':'Good rate'}`;$('skT').textContent=t}
  {const r=rate(q.vent,16),last=q.vent.length?clockT-q.vent[q.vent.length-1]:99;t=q.vent.length<2?'One breath every 6 seconds':`${Math.round(r)} breaths a minute. ${r>14?'Too fast':r<7?'A little faster':'Good rate'}${last>7?'. Breath due':''}`;$('bgT').textContent=t}}
function drawLog(){const q=openP;$('mlog').innerHTML=q.log.slice(0,14).map(l=>`<li class="${l.k||''}">${l.t.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</li>`).join('')}
const MTAB={X:'Bleeding',A:'Airway',B:'Breathing',C:'Circulation',I:'Injuries',Monitor:'Monitor'};
function drawMed(){const q=openP;if(!q)return;$('mname').textContent=`Patient ${q.id}: ${q.n.toLowerCase()}, ${q.kg} kg`;$('mtabs').innerHTML=Object.keys(ACT).map(k=>`<button data-k="${k}" aria-pressed="${k===medTab}"${k==='X'&&q.bleed>.4&&q.did?.look!=null||k==='C'&&arrest(q)&&q.did?.pulse!=null?' class="al"':''}><i>${k[0]}</i>${MTAB[k]}</button>`).join('');$('mtip').textContent=TIPS[medTab]||'';$('mpop').hidden=!medTab;
  const on={tq:q.wd.some(w_=>w_.st==='tq'),pack:q.wd.some(w_=>w_.st==='packed'),exam:q.exam,bones:bonesV,splint:q.fx.length&&q.fx.every(f=>f.set),stab:q.holes.some(h=>h.sec),seal:q.holes.some(h=>h.sealed),dress:q.cuts.length&&q.cuts.every(c_=>c_.dr),cool:q.cool,open:q.pos.open,suct:q.suct,opa:q.opa,gel3:q.gelIn===3,gel4:q.gelIn===4,gel5:q.gelIn===5,nc:q.o2==='nc',nrb:q.o2==='nrb',bvm:q.o2==='bvm',cpr:skill==='cpr',burn:q.dress,warm:q.warm,spo2:q.sens.spo2,spco:q.sens.spco,ecg:q.sens.ecg,nibp:!!q.bp,pads:q.pads};
  $('mact').innerHTML=(medTab==='I'?injActs(q):ACT[medTab]||[]).map(([k,n])=>`<button data-k="${k}" aria-pressed="${!!on[k]}">${n}</button>`).join('');
  const bag=q.o2==='bvm'||q.gelIn>0,cp_=skill==='cpr'&&arrest(q);$('skill').hidden=!bag&&!cp_;$('push').hidden=$('skT').hidden=!cp_;$('bag').hidden=$('bgT').hidden=!bag;skillText();
  drawLog()}
/* monitor: sweeping heart tracing, pulse and CO2 waveforms */
const mc=$('mon'),mg=mc.getContext('2d');
function ecgWave(q,ph){if(ecgKick>0)return Math.random()*2-1;if(q.rh==='vf')return Math.sin(clockT*31)*.35+Math.sin(clockT*23.7+1)*.3+Math.sin(clockT*41)*.16;if(q.rh==='asys')return Math.sin(clockT*2)*.02;const g=(m,s,a)=>a*Math.exp(-((ph-m)**2)/(2*s*s));if(q.cpr)return Math.sin(clockT*11)*.45;if(q.rh==='pea')return g(.35,.04,.55)-g(.45,.05,.3)+g(.7,.07,.18);return g(.18,.025,.13)-g(.285,.009,.12)+g(.31,.011,1)-g(.335,.011,.24)+g(.56,.045,.24)}
function monitor(dt){const q=openP;if(!q)return;medFrame(q,dt);ecgKick=Math.max(0,ecgKick-dt);const r=mc.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),W=r.width*d|0,H=r.height*d|0;if(!W)return;if(mc.width!==W||mc.height!==H){mc.width=W;mc.height=H;mg.fillStyle='#07100c';mg.fillRect(0,0,W,H);ecgX=0}
  const sp=W/4.2,rows=[['ecg','#5dff7a',.24,.36],['spo2','#58d6ff',.56,.2],['co2','#ffe45c',.9,.2]],hr=q.rh==='sinus'?q.hr:q.rh==='pea'?38:0,n=Math.max(1,Math.ceil(sp*dt/d)),st=dt/n;
  for(let k=0;k<n;k++){ecgP+=st*hr/60;if(ecgP>=1){ecgP-=1;if(q.sens.ecg&&q.rh==='sinus'&&sound&&!paused)beep(420+q.oxy*420)}const x0=ecgX;ecgX+=sp*st;if(ecgX>=W)ecgX=0;mg.fillStyle='#07100c';mg.fillRect(ecgX,0,sp*.12,H);
    const vals=[q.sens.ecg?ecgWave(q,ecgP):null,q.sens.spo2&&(q.rh==='sinus'||q.cpr)?Math.max(0,Math.sin(((q.cpr?clockT*1.8:ecgP)%1)*6.28-1.2))*.9*(q.blood)+Math.max(0,Math.sin(((q.cpr?clockT*1.8:ecgP)%1)*6.28-3))*.25-.4:q.sens.spo2?-.4:null,q.gelIn||q.o2==='bvm'?(()=>{const l=q.vent.length?clockT-q.vent[q.vent.length-1]:99;return(l>1.1&&l<2.9?clamp((l-1.1)*5,0,1)*clamp((2.9-l)*9,0,1):0)*etco(q)/45-.5})():null];
    vals.forEach((v_,j)=>{if(v_==null)return;const[,c_,y,h]=rows[j],Y=(y-v_*h*(j?.55:.6))*H,p_=q['_y'+j];if(p_!=null&&ecgX>x0){mg.strokeStyle=c_;mg.lineWidth=2*d;mg.beginPath();mg.moveTo(x0,p_);mg.lineTo(ecgX,Y);mg.stroke()}q['_y'+j]=Y})}
  if(frameN%10===0){const s=(k,v_)=>{$(k).textContent=v_},see=arrest(q)?(q.cpr?Math.round(q.oxy*100):'--'):Math.round(clamp((q.oxy+q.co*1.02)*100,38,100));s('vHR',q.sens.ecg?(q.rh==='sinus'?Math.round(q.hr):q.rh==='pea'?38:q.rh==='vf'?'---':0):'--');s('vO2',q.sens.spo2?see:'--');s('vCO',q.sens.spco&&!arrest(q)?Math.round(q.co*100):'--');s('vRR',q.gelIn||q.o2==='bvm'?Math.round(rate(q.vent,16)):q.did?.chk!=null?Math.round(arrest(q)?0:q.rr):'--');s('vBP',q.bpT>0?'...':q.bp?q.bp.join('/'):'--');s('vC2',(q.gelIn||q.o2==='bvm')&&q.vent.length?Math.round(etco(q)):'--');skillText()}}
const etco=q=>q.gelIn&&q.gelIn!==q.gel?6:arrest(q)?8+q.cpr*12:clamp(24+q.blood*16-(rate(q.vent,16)>16?12:0),10,48);
let bpAt=0;function beep(f){if(!ac)return;try{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=f;g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);o.connect(g).connect(au.m);o.start(t);o.stop(t+.1)}catch{}}
/* hand-off report */
function handoff(){const q=openP,D=q.did||{},mm=t=>`${t/60|0}:${String(t%60|0).padStart(2,'0')}`,L_=[];const add=(ok,t)=>L_.push(`<li class="${ok?'good':'bad'}">${ok?'Done':'Missed'}: ${t}</li>`);
  add(D.look!=null,D.look!=null?`checked for major bleeding at ${mm(D.look)}`:'checking for major bleeding');if(q.wd.some(w_=>w_.st!=='inside'))add(q.bleed<.1,q.bleed<.1?`bleeding stopped at ${mm(Math.max(D.tq??0,D.pack??0,D.dress??0))}`:'stopping the bleeding');if(q.fx.length||q.holes.length||q.cuts.length)add(q.exam,'head-to-toe check');if(q.fx.length)add(q.fx.every(f=>f.set),`splint${q.fx.length>1?'s':''} on the ${q.fx.map(f=>PART[f.p][0]).join(' and ')}`);for(const h of q.holes)add(!h.pulled&&h.sec||h.sealed,h.pulled?`leaving the object in the ${PART[h.p][0]}`:`securing the object in the ${PART[h.p][0]}`);
  const hi=Math.min(D.nrb??1e9,D.bvm??1e9);add(hi<1e9,hi<1e9?`high-flow oxygen at ${mm(hi)}`:'high-flow oxygen for smoke inhalation');if(q.roscs||arrest(q)){add(q.cprT>0||q.roscs,'compressions for cardiac arrest');add(D.anal!=null,'rhythm check with pads')}
  add(D.spco!=null,D.spco!=null?`CO level found, ${Math.round(q.co*100)}% now`:'checking a CO level');add(D.nibp!=null,'blood pressure');if(q.gelIn)add(q.gelIn===q.gel,`i-gel size for ${q.kg} kg`);if(q.burn>.1)add(q.dress,'burn dressings');
  const end=arrest(q)?'Still in cardiac arrest at hand-off, compressions going.':q.av==='A'?'Alert and talking at hand-off.':q.av==='U'?'Unresponsive with a pulse at hand-off.':'Slow to respond but improving at hand-off.';
  $('mrep').innerHTML=`<h3>Hand-off, patient ${q.id}</h3><p>${end} You had them for ${mm(simT-q.t0)}.</p><ul>${L_.join('')}</ul><button id="mdone">Complete hand-off</button>`;$('mrep').hidden=false;$('mdone').onclick=()=>{q.st='gone';$('mrep').hidden=true;closeMed();chip();say(`Patient ${q.id} transported.`)}}
function closeMed(){bonesV=false;standUp();openP=null;$('med').hidden=true;$('mrep').hidden=true}
$('mtabs').onclick=e=>{const b=e.target.closest('button');if(b){medTab=medTab===b.dataset.k?'':b.dataset.k;drawMed()}};$('mact').onclick=e=>{const b=e.target.closest('button');if(b){audio();act(b.dataset.k)}};
for(const[i,k]of[['push','cpr'],['bag','bag']]){$(i).onpointerdown=e=>{e.preventDefault();audio();press(k)};$(i).onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();press(k)}}}$('mback').onclick=closeMed;$('mgo').onclick=handoff;
$('emsB').onclick=()=>{const o=vics.filter(q=>q.st==='out');if(o.length)return openMed(o[0]);if(vics.some(q=>q.st==='move'))return say('Patient removal in progress.');if(vics.some(q=>q.st==='in'))return say(`${vics.filter(q=>q.st==='in').length} still inside. Markers show in Cutaway. Grab a victim and drag them out an open door.`);say('No patients on scene.')};
$('mnext').onclick=()=>{const o=vics.filter(q=>q.st==='out');if(o.length>1){openP=o[(o.indexOf(openP)+1)%o.length];skill=null;kneel(openP);drawMed()}else note(openP,'No other patients outside yet.')};
