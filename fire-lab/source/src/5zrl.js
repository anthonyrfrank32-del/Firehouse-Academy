/* =====================================================================
   WHO DOES WHAT, BY WHO GETS THERE FIRST. The first engine fights the
   fire. The next engine gets it a steady water supply. After that the
   open jobs go to whoever comes next: a backup line, water for the
   ladder, the house next door, rapid intervention, then staging. The
   ladder, rescue, chief and medics keep their own work no matter when
   they show up. Only for Recommended and Automatic dispatch.
   ===================================================================== */
const RL={t0:-1,R:{},at:[],w:0,said:{},had:{},no:{}},RLN={atk:'Fire attack',wat:'Water supply',nur:'Tank water',bak:'Backup line',trk:'Water for Truck 8',exp:'Exposure protection',rit:'Rapid intervention',sta:'Staged and ready',res:'Search and rescue'},RLO=['First engine','Second engine','Third engine','Fourth engine','Fifth engine'];
const rlShow=()=>dpM()>0&&!!OWN,rlOn=()=>rlShow()&&OW.ph==='run'&&!SCN&&OW.outs!==1&&!OW.veh;
const rlE=r=>isEng(r)&&!isBr(r),rlAtk=()=>rigs.find(r=>RL.R[r.k]==='atk'),rlHs=r=>r&&teams.find(t=>t.rig===r&&t.kd==='hose');
// the crews the usual plan calls A, B and search, when the jobs go by arrival. undefined leaves it to the old rule
function rlA(){if(!rlOn())return undefined;const r=rlAtk();return r?rlHs(r):undefined}
function rlB(){if(!rlOn()||!rlAtk())return undefined;return rlHs(rigs.find(r=>RL.R[r.k]==='bak'))||null}
function rlS(){return rlOn()?teams.find(t=>t.id==='q3t'&&RL.R.sq3==='res'):undefined}
/* where a truck's water comes from */
const rlLink=r=>{const L=WLq.filter(l=>l.to===r);if(!L.length)return'';if(L.some(l=>l.hyd))return'hyd';if(L.some(l=>l.lk))return'draft';if(L.some(l=>l.dt))return'drop';const f=L.map(l=>l.from).find(Boolean);return!f?'':WLq.some(l=>l.to===f&&(l.hyd||l.lk||l.dt&&DTq))?'relay':'tank'},rlSure=r=>!!r&&/hyd|relay|draft|drop/.test(rlLink(r)),rlLay=r=>LAYS.some(o=>o.r===r)||hyPl(r)||teams.some(q=>q.o?.k==='sup'&&q.o.to===r);
const rlFlow=r=>!!r&&((r.dem||0)>5||!off_&&r.st==='on'&&(r.jk||0)>=1);
/* jobs nobody has yet, in the order they matter */
function rlNeed(E){const has=j=>E.some(r=>RL.R[r.k]===j),A=rlAtk(),L=rigOf('lad'),N=[];if(!A)return['atk'];
  if(!rlSure(A)&&!has('wat')&&!has('nur'))N.push('wat');if(!has('bak'))N.push('bak');if(rlFlow(L)&&!WLq.some(l=>l.to===L)&&!has('trk'))N.push('trk');
  if((expo.some(e=>e.T>60||e.inv>0)||xHas())&&!has('exp'))N.push('exp');if(off_&&!has('rit')&&!teams.some(t=>t.o?.k==='rsb'||t.o?.k==='rit'))N.push('rit');return N}
function rlSet(r,j,why){const old=RL.R[r.k];if(old===j)return;RL.R[r.k]=j;const t=rlHs(r);if(t&&t.auto&&t.o&&['rsb','stg'].includes(t.o.k)){t.o=null;t.th=0}
  const A=rlAtk(),n=RL.at.filter(k=>ENGK.includes(k)).indexOf(r.k),of=j==='wat'&&A&&A!==r?` for ${A.n}`:'',key=r.k+j;if(!RL.said[key]){RL.said[key]=1;say(why?`${r.n}: ${why} ${RLN[j]}${of} is next.`:`${r.n}, ${(RLO[n]||'another engine').toLowerCase()}: ${RLN[j].toLowerCase()}${of}.${AUTO?'':' That is a suggestion. Your orders come first.'}`,'',0,4);logC(`${r.n}: ${RLN[j]}${of}.`)}cmdDraw.k='';crewUI()}
function rlTick(dt){
  // everyone is out after a defensive order: crews on Automatic go back to work from the outside, or the ladder never flows
  if(AUTO&&!off_)for(const t of teams)if(t.dfw&&(!t.o||t.o.k==='stg')&&!t.men.some(m=>inside(m)||m.y>4)){t.dfw=0;t.o=null;t.auto=true;t.th=.5}
  if(!rlOn()){if(RL.at.length&&OW.ph!=='run')Object.assign(RL,{t0:-1,R:{},at:[],said:{},had:{},no:{}});return}
  if((RL.w-=dt)>0)return;RL.w=.5;if(RL.t0!==OW.t0){if(!rigs.some(r=>r.st==='on'))Object.assign(RL,{R:{},at:[],said:{},had:{},no:{}});RL.t0=OW.t0}
  for(const r of rigs.filter(r=>r.st==='on'&&!RL.at.includes(r.k)).sort((a,b)=>(a.t0_||0)-(b.t0_||0)))RL.at.push(r.k);
  for(const k in RL.R){const r=rigOf(k);if(!r||!['on','mv'].includes(r.st)){delete RL.R[k];cmdDraw.k=''}}if(BM.ovh!=null){if(!RL.said.ov){RL.said.ov=1;for(const t of teams)if(t.auto&&['rsb','stg'].includes(t.o?.k)&&RL.R[t.rig?.k]){t.o=null;t.th=0}}return}
  const E=rigs.filter(r=>rlE(r)&&(r.st==='on'||RL.R[r.k])).sort((a,b)=>RL.at.indexOf(a.k)-RL.at.indexOf(b.k));if(!E.length)return;
  // somebody has to be on the fire. A crew that already has a line on it keeps it
  if(!rlAtk()){const r=E.find(r=>RL.R[r.k]==='bak')||E.find(r=>teams.some(t=>t.src===r&&t.flow))||E[0];rlSet(r,'atk')}
  const A=rlAtk();for(const r of E)if(rlSure(r))RL.had[r.k]=1;
  for(const r of E){const j=RL.R[r.k];
    if(j==='wat'||j==='nur'){if(rlSure(A)&&!(j==='nur'&&rlLink(A)==='relay')){if(!RL.said.ws){RL.said.ws=1;say(rlLink(A)==='drop'?`${A.n} is drafting from the drop tank.`:`${A.n} has a continuous water supply.`,'',0,4)}const N=rlNeed(E.filter(q=>q!==r));rlSet(r,N[0]||'sta')}else if(j==='wat'&&RL.no[r.k]&&!rlLay(A)){RL.R[r.k]=null;rlSet(r,'nur')}}
    else if(j==='trk'&&(WLq.some(l=>l.to===rigOf('lad'))||!rigOf('lad'))||j==='sta'||!off_&&(j==='rit'||j==='res')/* nobody is inside once it is defensive */||j==='exp'&&!xHas()&&!expo.some(e=>e.T>45||e.inv>0)){const N=rlNeed(E.filter(q=>q!==r));if(N[0])rlSet(r,N[0]);else if(j!=='sta')rlSet(r,'sta')}
    else if(!j){const N=rlNeed(E);rlSet(r,r.k==='sq3'&&off_&&!N.includes('wat')&&!N.includes('atk')&&rigOf('res')?.st!=='on'?'res':N[0]||'sta')}}
  rlGo(E)}
// standing by with no line working off it: no reason to tie up a hydrant
const rlIdle=r=>rlOn()&&['rit','sta','res','exp',null].includes(RL.R[r.k])&&!teams.some(t=>t.line&&t.src===r)&&(r.dem||0)<5;
/* water comes first. When the crew that should be getting it is busy on a line, the driver goes */
const rlSup=(r,to)=>{if(!to||r===to&&!rlE(to))return null;const h=rlHyd(to);if(h)return h;const d=Math.hypot(r.x-to.x,r.z-to.z);return r!==to&&d<190&&(rlSure(r)||(r.tank||0)>80)&&!WLq.some(l=>l.from===r)?{k:'sup',to,from:r,sz:rlSure(r)?supSz:'2.5'}:null};
function rlGo(E){if(!AUTO)return;const A=rlAtk(),L=rigOf('lad'),W=[];if(A&&(!rlLink(A)||rlLink(A)==='tank'&&rlHyd(A)))W.push([A,[...E.filter(r=>RL.R[r.k]==='wat'),...(A.tank<A.cap*.6?[A]:[]),...(A.tank<A.cap*.45?E.filter(r=>r!==A):[])]]);
  if(L&&rlFlow(L)&&!rlLink(L))W.push([L,E.filter(r=>RL.R[r.k]==='trk')]);
  // one hydrant will not carry both master streams
  if(L&&L.dem>1000&&L.in>5&&L.in<L.dem*.85&&L.tank<L.cap*.6&&L.ms!==1){L.ms=1;say('Truck 8 is going down to one master stream. That hydrant can not keep up with two.','',0,4);crewUI()}
  for(const r of E)if(r!==A&&!rlLink(r)&&(r.out||0)>30&&r.tank<r.cap*.6)W.push([r,[r]]);
  for(const[to,R]of W){if(rlLay(to))continue;for(const r of R){const hs=rlHs(r),dr=teams.find(t=>t.rig===r&&t.kd==='drv'),t=hs&&hs.auto&&!hs.line&&(!hs.o||['rsb','stg'].includes(hs.o.k))?hs:dr&&(!dr.o||dr.o.k==='pan')?dr:null,o=t&&rlSup(r,to);if(!o)continue;t.o=o;t.path=null;say(`${t.n} is getting ${to.n} a water supply.`,'rlg'+to.k,20,3);break}}}
/* what an engine crew on Automatic does about its job. undefined: the usual plan for the building */
function rlSop(t){if(!rlOn()||t.kd!=='hose'||!rlE(t.rig||{})||BM.ovh!=null)return undefined;const r=t.rig,j=RL.R[r.k],A=rlAtk();if(!j)return r.st==='on'?null:undefined;
  if((j==='wat'||j==='nur')&&!t.line&&A){if(fedBy(A)&&!(j==='wat'&&rlLink(A)==='tank'&&!rlLay(A)))return j==='nur'?{k:'rsb'}:null;const q=j==='wat'?rlHyd(A):null;if(q)return q;if(j==='wat')RL.no[r.k]=1;const d=Math.hypot(r.x-A.x,r.z-A.z);return r!==A&&(r.tank||0)>80&&!WLq.some(l=>l.from===r)&&d<190?{k:'sup',to:A,from:r,sz:'2.5'}:null}
  if(j==='trk'&&!t.line){const L=rigOf('lad');if(L&&!rlLay(L)){const h=rlHyd(L);if(h)return h;if(rlSure(r)&&Math.hypot(r.x-L.x,r.z-L.z)<190)return{k:'sup',to:L,from:r,sz:supSz}}return null}
  if(j==='rit'&&!t.line)return{k:'rsb'};if(j==='sta'&&!t.line)return{k:'stg'};if(j==='res'&&!t.line)return BM.ps==null&&off_&&!t.srch?(t.srch=true,{k:'search'}):{k:'rsb'};return undefined}
const rlHyd=r=>{const h=freeHyd(r);return h&&Math.abs(h.x-r.x)<(hsOf(rlE(r)?r:rlAtk()||r).ldh||0)-60?{k:'sup',to:r,hyd:h,sz:supSz}:null};
/* ---------- what it says on the unit ---------- */
function rlJob(r){if(!rlShow()||!r||r.st!=='on'||!rlOn())return'';const j=RL.R[r.k];if(j)return['sta','rit','res'].includes(j)&&rlHs(r)?.line&&BM.ovh==null?'Extra line':RLN[j];return r.k==='lad'?rlFlow(r)&&(r.dem>5||aer?.pipe&&!aer.off)?'Master stream':'Truck work':r.k==='res'?'Search and rescue':r.k==='bc'?'Command':isMd(r)?vics.some(q=>q.st==='out')?'Patient care':'Medical standby':isTk(r)?tkSt(r)||'Tank water':''}
function rlWs(r){if(!r?.cap||!['on','mv'].includes(r.st)&&!r.sh&&!r.df)return'';if(r.sh)return r.sh.s==='fill'?'Refilling the tank':'Water shuttle active';if(r.df)return r.df.on?'Drafting':'Setting up a draft';
  const k=rlLink(r),to=WLq.filter(l=>l.from===r).map(l=>l.to.n),p=r.tank/r.cap,o=r.out||0,i=r.in||0,net=o-i,left=net>5?r.tank/net*60:0,mm=s=>`${s/60|0}:${String(Math.round(s)%60).padStart(2,'0')}`;
  if(k&&!WLq.some(l=>l.to===r&&l.ch>=1))return'Establishing water supply';if(p<.01&&i<5)return'Tank empty';if(k&&o>40&&i>5&&i<o*.92&&p<.2)return`Not enough water, ${Math.round(i/10)*10} of ${Math.round(o/10)*10} gpm`;if(k&&o>40&&i<5&&p<.6||!k&&RL.had[r.k]&&o>5)return'Water supply interrupted';
  if(to.length)return k&&k!=='tank'?`Relay pumping to ${to.join(' and ')}`:`Temporary water for ${to.join(' and ')}${left?`, ${mm(left)} left`:''}`;
  if(k==='drop')return'Drafting from the drop tank';if(k==='draft')return'Drafting';if(k==='hyd'||k==='relay')return`Continuous water supply${k==='relay'?', by relay':''}`;if(k==='tank')return'Temporary water supply';if(rlLay(r))return'Establishing water supply';
  if(o>5)return`${p<.25?'Low tank water':'Operating on tank water'}${left?`, ${mm(left)} left`:''}`;return RL.R[r.k]==='atk'?'Awaiting water supply':p>.97?'Tank full':''}
// while crews wait for your orders it is only a suggestion
const rlSt=r=>{const j=rlJob(r);return!j||!RL.R[r.k]||AUTO||rlHs(r)?.auto?j:`Suggested: ${j.toLowerCase()}`};
function rlInfo(r){if(!rlOn()||!r)return'';const w=rlWs(r);return(w?`<span>Water <b>${w}</b></span>`:'')+(r.cap&&r.st==='on'?`<span>In <b>${Math.round((r.in||0)/10)*10} gpm</b></span>`:'')}
/* ---------- the list on the command board, in the order they got there ---------- */
const rlKey=()=>rlOn()?RL.at.map(k=>k+rlJob(rigOf(k))+(rlWs(rigOf(k))||'').split(',')[0]).join():'';
function rlBoard(e,E){if(!rlOn()||!RL.at.length)return;e.append(E('h3',null,'Jobs by arrival'));const u=E('table');let n=0;for(const k of RL.at){const r=rigOf(k);if(!r||r.st==='ret')continue;const tr=E('tr');tr.append(E('td','n',`${++n}. ${r.n}`),E('td',null,stOf(k)),E('td',null,(rlWs(r)||'').split(',')[0]));u.append(tr)}e.append(u);
  const N=rlNeed(rigs.filter(r=>rlE(r)&&r.st==='on')).filter(j=>j!=='atk'||!rlAtk());if(N.length&&BM.ovh==null)e.append(E('p','sub',`Still open: ${N.map(j=>RLN[j].toLowerCase()).join(', ')}.`))}
