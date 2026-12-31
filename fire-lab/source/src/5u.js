/* =====================================================================
   BUILDING SETUP PANEL, FLOORS UNDER LOAD, and the readouts that say how
   the structure is holding and what is controlling the fire.
   ===================================================================== */
/* ---------- the floor between the stories: 21 bays of 2 ft, front half and rear half ---------- */
const FLK={v0:{r:.0046},v1:{r:.0031},v2:{r:.0031},j3:{r:.0027},bow:{r:.0027},bar:{r:.0036},stt:{r:.0036},tim:{r:.0009},con:{r:0}};
const FSEG=[];if(TWO)for(let k=0;k<21;k++)for(const h of[0,1])FSEG.push({k,h,s:1,sag:0,down:false,L:.3});
const segAt=(x,z)=>TWO?FSEG[clamp(x/2|0,0,20)*2+(z>=13?1:0)]:null,segM=q=>q.s-q.L;
function floorReset(){for(const q of FSEG){q.s=HOUSE.vacant?.86:1;q.sag=0;q.down=false;q.L=.3}ignT=null;FWT=0}
let ignT=null,FWT=0,weakN=0;
function floorStep(dt){if(!TWO)return;const R_=FLK[RK],C_=P.ceil,men=typeof teams==='undefined'?[]:allMen();let bad=0;weakN=0;
  for(const q of FSEG){if(q.down)continue;const x0=q.k*2,z0=q.h*13;let tu=0,ta=0,M=0,C=0,w=0,n=0;for(let z=z0;z<z0+13;z+=2)for(let x=x0;x<x0+2;x++){const j=(25-z)*42+x,i=at(x,7,z);tu+=T[i];ta+=T[i+SY];M+=clamp(C_.M[j]/C_.M0,0,1);C+=C_.C[j];w+=Math.min(1,C_.W[j]);n++}tu/=n;ta/=n;M/=n;C/=n;w/=n;
    const h=clamp((tu-170)/330,0,1.25)+clamp((ta-260)/600,0,.35),pr=.25+.75*(1-M);if(h>0&&R_.r)q.s=Math.max(0,q.s-R_.r*h*pr*(1-.85*w)*dt);
    let L=.3+(SET.fuel==='heavy'?.07:SET.fuel==='light'?-.04:0);for(const m of men)if(m.lv&&Math.abs(m.x-x0-1)<1.6&&m.z>=z0&&m.z<z0+13)L+=.035;L+=Math.min(.2,FWT/9000);q.L=L;const g=segM(q);
    if(g<.2)weakN++;if(g<.28){bad++;q.sag=Math.min(1,q.sag+dt*.05);if(h>0&&Math.random()<dt*.05)ping();const r=HOUSE.rooms.find(r=>!r.attic&&x0+1>=r.x0&&x0+1<r.x1&&z0+6>=r.z0&&z0+6<r.z1);say(g<.12?`Floor over the ${r?r.n.toLowerCase():'fire'} is about to go. Nobody on it, nobody under it.`:`Floor over the ${r?r.n.toLowerCase():'fire'} is getting soft and sagging.`,'fs'+(g<.12),40,g<.12?3:2);
      if(g<.16&&AUTO&&!(BM.uc!=null&&hrrS<.15&&simT-BM.uc>15))for(const t of men.length?teams:[]){const m=t.men[0];if(!m||['ems','drv','cmd','may','off','rit'].includes(t.kd)||t.o?.k==='move'||!inside(m))continue;if(Math.abs(m.x-x0-1)<3&&m.z>z0-2&&m.z<z0+15&&!(t.fsT>simT)){t.fsT=simT+25;if(t.o?.q?.tow)continue;say(`Command to ${t.n}: the floor is going. Back out now.`,'fb'+t.id,20,3);give(t,{k:'move',x:clamp(8+t.no*6,4,40),z:44});t.auto=true;t.noUp=simT+60}}}
    if(g<=0)floorDown(q)}
  if(bad>7)pullOut('Command: floors are failing. All crews out. Going defensive.')}
function floorDown(q){if(q.down)return;q.down=true;q.s=0;const C_=P.ceil,x0=q.k*2,z0=q.h*13,z1=z0+13,big=small_?1:2,r=HOUSE.rooms.find(r=>!r.attic&&x0+1>=r.x0&&x0+1<r.x1&&z0+6>=r.z0&&z0+6<r.z1);
  for(const e of[-2,2]){const o=FSEG[FSEG.indexOf(q)+e];if(o&&!o.down)o.s-=.03+FRM[RK].sk*.12}
  eachPx(C_,x0,x0+2,26-z1+.4,26-z0-.4,(j,x,y)=>{if(noise(x*1.7+q.k*5,y*1.7)>.1){C_.mask[j*2]=255;C_.fr[j]=255}});C_.dm=true;dirty=true;
  for(let z=z0;z<z1;z++)for(let x=x0;x<x0+2;x++)for(let y=0;y<4;y++){const a=at(x,y+8,z),b=at(x,y,z);if(cM[a]>0){const m=cM[b]+cM[a];cT[b]=(cT[b]*cM[b]+cT[a]*cM[a])/m;cS[b]=Math.max(cS[b],cS[a]);cK[b]=Math.max(cK[b],cK[a]);cI[b]=Math.min(cI[b],cI[a]);cM[b]=m;c0[b]=Math.max(c0[b],m);cM[a]=c0[a]=0}}
  for(const o of objs)if(o.y>7.6&&(o.x0+o.x1)/2>x0-.6&&(o.x0+o.x1)/2<x0+2.6&&(o.z0+o.z1)/2>z0&&(o.z0+o.z1)/2<z1){o.y-=8;for(const k of['y0','y1'])if(o[k]!=null)o[k]-=8;for(const b of o.b){b.y-=8;b.oy-=8;b.i=cellAt(b.x+b.sx/2,b.y+b.sy/2,b.z+b.sz/2)}objDirty=true}
  const wood=RK!=='bar'&&RK!=='stt'&&RK!=='con';hngFloor(q.k,q.h,clamp(C_.C[(26-z0-7)*42+x0]||0,0,1));for(let m=0;m<4*big;m++){const z=rnd(z1-1,z0+1);chunk(rnd(x0+2,x0),rnd(7.6,5),z,rnd(2,-2),rnd(0,-4),rnd(2,-2),wood?['#4a3626','#2d2521'][m&1]:['#8d8b85','#6c4a40'][m&1],m&1?rnd(5,2):.14,m&1?.13:.3,m&1?.3:rnd(5,2.4),240)}for(let m=0;m<6*big;m++)bitOf(rnd(x0+2,x0),rnd(7.4,4),rnd(z1,z0),[rnd(2,-2),rnd(0,-3),rnd(2,-2)],m%2?'#8b8478':'#5b5249',rnd(2.6,.8),.05,rnd(2,.6),'stone');
  for(let m=0;m<6;m++)puff(0,rnd(x0+2,x0),rnd(6,1),rnd(z1,z0),rnd(6,-6),rnd(3),rnd(6,-6),rnd(1.6,.8),rnd(4,2),rnd(4,2),.5,.35,0,0,.2);if(T[at(x0,7,z0+6)]>140)for(let m=0;m<24;m++)spark(rnd(x0+2,x0),rnd(8,2),rnd(z1,z0),rnd(7,-7),rnd(14,3),rnd(7,-7),[1,.7,.25],rnd(2,.7));
  bang(1,95);bang(.7,210);shake=Math.max(shake,.4);say(`The second floor let go over the ${r?r.n.toLowerCase():'first floor'}.`,'fd',3,4);logC?.('Floor collapse.');
  for(const v of vics)if(v.st==='in'&&Math.abs(v.x-x0-1)<2.2&&v.z>z0-1&&v.z<z1+1){v.still=0;if(!v.hitR){v.hitR=true;hurt(v,'roof')}}
  if(typeof teams!=='undefined')for(const t of teams.slice())for(const m of t.men.slice()){if(!inside(m)||Math.abs(m.x-x0-1)>1.7||m.z<z0-.5||m.z>z1+.5||['may','off'].includes(t.kd))continue;if(m.lv){m.lv=0;m.y=.05;m.hp=Math.min(m.hp,.6);mayday(m,'fell')}else mayday(m,'trap')}}
/* everybody out, fight it from the street */
function pullOut(msg){if(evac||typeof teams==='undefined'||!teams.some(t=>t.men.some(inside)||t.men.some(m=>m.y>4)))return;evac=simT;off_=false;for(const t of teams)if(!['ems','drv','cmd','may','off'].includes(t.kd)&&t.o?.k!=='rit'&&t.o?.k!=='ob'){if(t.o?.k==='pnr'||t.o?.rf&&!t.men.some(m=>inside(m)||m.y>4)||t.o?.q?.tow||t.men.every(m=>m.z>43&&m.y<9)||!AUTO&&!t.men.some(m=>inside(m)||m.y>4||hotZone(m)))continue;give(t,{k:'move',x:clamp(6+t.no*7,4,60),z:46+(t.no&1)*3});t.auto=AUTO}say(msg,'',0,6);bang(.5,500);bang(.5,700)}

/* ---------- readouts ---------- */
const word_=p=>p>.78?'Holding':p>.5?'Weakened':p>.25?'Sagging':p>0?'Failing':'Down';
function structNow(){const o=[],bar=(n,p,t)=>o.push({n,p:clamp(p,0,1),t:t||word_(p)});
  if(OVER||RK==='con')bar('Roof',1,OVER?`Floor above holding`:'Holding');else{const l=truss.map(q=>q.down?0:clamp((q.s-.28)/.72,0,1)),dn=truss.filter(q=>q.down).length;l.sort((a,b)=>a-b);bar('Roof',(l[0]+l[1]+l[2])/3,dn?`${dn} of 21 down`:null)}
  if(TWO){let w=null;for(const q of FSEG)if(!w||segM(q)<segM(w))w=q;const dn=FSEG.filter(q=>q.down).length;bar('Second floor',clamp(segM(w)/.7,0,1),dn?`${dn*26} sq ft down`:null)}
  {let p=1,t=null;const W=[P.front,P.rear,P.left,P.right];if(W.some(a=>a.lean>=1e9)){p=0;t='Wall down'}else if(W.some(a=>a.lean)){p=.15;t='Leaning, clear the zone'}else if(TY>=3){let m=0;for(const a of W){let q=0,n=0;for(let k=0;k<a.w*Math.min(a.h,FH);k++){q+=clamp(a.M[k]/a.M0,0,1);n++}m=Math.max(m,1-q/n)}p=1-m*1.4-truss.filter(q=>q.down).length/21*(TY===5?.55:.45)}bar('Walls',p,t)}return o}
const openSq=()=>{let s=0;for(const q of wins)if(q.open)s+=(q.u1-q.u0)*(q.v1-q.v0);for(const d of doors)if(d.open&&P[d.p].ext)s+=(d.u1-d.u0)*d.v1;if(HOUSE.gdoor&&GD.f>.05)s+=63*GD.f;for(const a of[P.roofF,P.roofB])for(const k of a.open)s+=k;return s};
function drive(){const o=[],vq=vehHtml();if(vq)o.push(vq);if(ignT==null&&hrrS>.03)ignT=simT;if(hrrS<.03&&hidF<.2&&!hot.length)return vq;let r=0;stat.forEach((s,k)=>{if(s.top>stat[r].top)r=k});const s=stat[r];let m=0,m0=0,wt=0,ar=0;for(const i of RC[r])if(c0[i]>1){m+=cM[i];m0+=c0[i];wt+=Math.min(1,cW[i])*c0[i]}const fl=m0?m/m0:0;wt=m0?wt/m0:0;
  const low=s.o<.66,why=wt>.35?'Water is winning.':low?'Short on air. Opening it up will make it grow.':fl<.3?'Running out of fuel.':'Plenty of air. It is limited by the fuel.';o.push(`<b>${low?'Air controlled':wt>.35?'Being knocked down':'Fuel controlled'}</b>, ${RN[r].toLowerCase()}. ${why}`);
  if(ignT!=null){const t=simT-ignT;o.push(`<b>Burning</b> ${t/60|0}:${String(t%60|0).padStart(2,'0')}`)}o.push(`<b>Fuel left</b> ${Math.round(fl*100)}%, ${{light:'light',ord:'ordinary',heavy:'heavy'}[SET.fuel]} load`);o.push(`<b>Openings</b> ${Math.round(openSq())} sq ft, oxygen ${Math.round(s.o*21)}%`);
  if(wind){const d=[Math.sin(windDir),0,-Math.cos(windDir)],q=[...wins.filter(q=>q.open),...doors.filter(d_=>d_.open&&P[d_.p].ext)].find(q=>P[q.p].N[0]*d[0]+P[q.p].N[2]*d[2]<-.5);o.push(`<b>Wind</b> ${wind} mph${q?`, pushing in at the ${q.n.toLowerCase()}`:', no opening on that side'}`)}
  o.push(`<b>Frame</b> ${TY<3?'adds no fuel':TY===4?'burns slow and hot':TY===3?'burns inside brick walls':'is burning too'}`);let A=0;stat.forEach((q,k)=>{const R_=HOUSE.rooms[k];if(q.F>1||q.top>300)A+=R_.attic?(TWO?1092*.5:1092*.3):(R_.x1-R_.x0)*(R_.z1-R_.z0)});if(A){const n=Math.max(60,Math.round(A/3/10)*10),g=+$('kGPM').textContent.replace(/,/g,'')||0;o.push(`<b>Water</b> needs about ${n} gpm (length × width ÷ 3), flowing ${g}`)}return o.join('<br>')}
function structTick(){$('stru').innerHTML=structNow().map(q=>`<div class="sb_"><span>${q.n}</span><i style="--p:${Math.round(q.p*100)}%;--c:${q.p>.6?'#8fc7a0':q.p>.3?'#f0c419':'#e2564a'}"></i><em>${q.t}</em></div>`).join('');const d=drive();$('drv').innerHTML=d;$('drvH').hidden=!d}

/* ---------- setup panel ---------- */
let BS=null;
function setOpen(){BS={k:BT,...SET,ppl:+$('nvic').value};document.body.classList.remove('intro');$('bset').hidden=false;setDraw();$('bset').scrollTop=0}
const setClose=()=>{$('bset').hidden=true};
function setDraw(){const y=$('bsB'),H=BLDS[BS.k];y.textContent='';const add=(h,t)=>{const s=document.createElement('section'),e=document.createElement('h3');e.textContent=h;s.append(e);if(t){const p=document.createElement('p');p.textContent=t;s.append(p)}y.append(s);return s},
  seg=(s,k,l,f)=>{const d=document.createElement('div');d.className='sg';for(const[v,n,sub]of l){const b=document.createElement('button');b.type='button';b.innerHTML=`<b>${n}</b>${sub?`<span>${sub}</span>`:''}`;b.setAttribute('aria-pressed',String(BS[k])===String(v));b.onclick=()=>{BS[k]=v;f?.(v);setDraw()};d.append(b)}s.append(d);return d};
  {const s=add('Building'),e=$('blS').cloneNode(true);e.id='bsK';e.setAttribute('aria-label','Building');e.value=BS.k;e.onchange=()=>{const p=BS.ppl;BS={k:e.value,...setDef(e.value),ppl:p,wind:BS.wind};setDraw()};s.append(e)}
  {const s=add('Construction type',TYN[BS.ty].t);const p=s.lastChild;p.remove();seg(s,'ty',[1,2,3,4,5].map(t=>[t,TYN[t].n,TYN[t].s]),v=>{const r=rfFor(BS.k,v);if(!r.includes(BS.rf))BS.rf=r.includes('j3')?'j3':r[0]}).classList.add('w');s.append(p)}
  {const s=add('Roof and floor framing');seg(s,'rf',rfFor(BS.k,BS.ty).map(r=>[r,FRM[r].n,FRM[r].y]));const p=document.createElement('p');p.textContent=FRM[BS.rf].t;s.append(p)}
  {const s=add('Number of floors'),l=flFor(BS.k);seg(s,'fl',l.map(n=>[n,n]));if(l.length===1){const p=document.createElement('p');p.textContent=l[0]===1?'This plan is one story. Pick a two-story plan for a second floor.':'This plan is two stories. Flat-roof apartments, hotels and mills go higher.';s.append(p)}}
  if(0){const s=add('Basement');seg(s,'bsm',[['none','None'],['open','Unfinished','Storage and utilities'],['fin','Finished','Rec room and a bedroom']])}
  {const s=add('Load on the roof');seg(s,'load',[['none','Normal'],['hvac','Rooftop units'],['snow','Heavy snow']])}
  {const s=add('Status');seg(s,'occ',[['occ','Occupied','Furnished, people home'],['vac','Vacant','Boarded, utilities off']],v=>{if(v==='vac'){BS.alm='none';if(BS.spr==='on'||BS.spr==='weak')BS.spr='shut';if(BS.stp==='on')BS.stp='bad'}})}
  {const s=add('People trapped');seg(s,'ppl',[0,1,2,3,4,5,6].map(n=>[n,n]))}
  {const s=add('Sprinklers');seg(s,'spr',[['none','None'],['on','Working','City water on'],['weak','Weak','Low pressure, some stuck heads'],['shut','Valve shut','Engine must feed it']])}
  {const s=add('Standpipe');seg(s,'stp',[['none','None'],['on','Working','Outlet on each floor'],['bad','Out of service','Stripped or broken']])}
  {const s=add('Fire alarm');seg(s,'alm',[['none','None'],['on','Working'],['bad','Dead']])}
  {const s=add('Fuel load');seg(s,'fuel',[['light','Light','Few furnishings'],['ord','Ordinary','Normal contents'],['heavy','Heavy','Storage or clutter']])}
  {const s=add('Burning before the 911 call');seg(s,'age',[[0,'Just started'],[15,'About 3 minutes'],[35,'About 8 minutes'],[60,'About 15 minutes']])}
  {const s=add('Wind');seg(s,'wind',[[0,'Calm'],[10,'10 mph'],[20,'20 mph'],[30,'30 mph']])}}
$('bsGo').onclick=()=>{const k=BS.k,s={...BS};delete s.k;goBld(k,'calls',s)};$('bsX').onclick=setClose;$('bsD').onclick=()=>{BS={k:BS.k,...setDef(BS.k),ppl:2,wind:0};setDraw()};for(const b of document.querySelectorAll('.bsO'))b.onclick=()=>{$('calls').hidden=true;setOpen()};
