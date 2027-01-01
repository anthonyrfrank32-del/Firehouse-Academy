/* =====================================================================
   THE CLOCK. Time of day, day of the week, season, weather that rolls
   through, and a shift you can leave and come back to.
   ===================================================================== */
const CLK={t:14,d:2,ap:null,wt:null},SHS={c:0,s:0,n:0,g:0,b:null,t:0};
const tNice=t=>{const h=Math.floor(t)%24,m=Math.floor(t%1*60);return`${h%12||12}:${String(m).padStart(2,'0')} ${h<12?'AM':'PM'}`},sunTimes=()=>({winter:[7.9,17.3],spring:[6.9,19.9],fall:[7.5,18.6]})[MNS.sea]||[6.2,20.9];
// where the sun is and how much light there is. At night the moon takes over the same slot.
function sunUpd(){const[sr,ss]=sunTimes(),t=CLK.t,up=sm3(sr-.7,sr+.9,t)*(1-sm3(ss-.9,ss+.8,t)),wn=MNS.sea==='winter',k=clamp((t-sr)/(ss-sr),0,1),a0=Math.atan2(.46,.55);dayL=up;let el=44.3,az=a0;
  if(up>.1){el=(wn?13:15)+(wn?19:MNS.sea==='fall'?23:30)*Math.sin(k*Math.PI);az=a0+(t-14)/7*1.05}
  goldL=up*clamp(1-(Math.min(t-sr,ss-t)-.2)/2.1,0,1);if(OWN&&wLoc)az-=Math.atan2(wLoc.s,wLoc.c);const e=el*Math.PI/180;SUN[0]=Math.sin(az)*Math.cos(e);SUN[1]=Math.sin(e);SUN[2]=Math.cos(az)*Math.cos(e);
  const n=dayL<.36;if(n!==night){night=n;const b=$('night');b.setAttribute('aria-pressed',n);b.textContent=n?'Night':'Day';if(crewOn)cvBar()}}
function setClock(h){CLK.t=h;sunUpd();shAge=99;clkDraw()}
// what the sky does next, so it builds and clears instead of jumping around
const WXN={warm:{clear:['clear','clear','wind','rain'],wind:['clear','rain','storm'],rain:['storm','clear','rain','clear'],storm:['rain','rain','wind'],snow:['clear'],hsnow:['clear']},winter:{clear:['clear','wind','snow','snow'],wind:['snow','clear'],snow:['hsnow','clear','snow'],hsnow:['snow','snow','wind'],rain:['snow'],storm:['snow']}};
WXN.spring=WXN.warm;WXN.fall={...WXN.warm,clear:['clear','wind','rain','clear']};
const WXS={clear:'Sky is clearing.',rain:'Rain is moving in.',storm:'Thunderstorm is moving in. Watch the wind.',wind:'Wind is picking up. Watch your flow path.',snow:'Snow is starting to fall.',hsnow:'Snow is coming down hard. Watch the load on roofs.'};
function clockStep(dt){SHS.t+=dt;if(MNS.dl){const o=CLK.t;CLK.t+=dt*24/(MNS.dl*60);if(CLK.t>=24){CLK.t-=24;CLK.d=(CLK.d+1)%7}if((CLK.sn=(CLK.sn||0)-dt)<0||Math.abs(CLK.t-o)>.05){CLK.sn=.25;sunUpd()}}
  if(MNS.wx==='auto'){CLK.wt??=rnd(420,200);if((CLK.wt-=dt)<0){CLK.wt=rnd(560,260);const L=WXN[MNS.sea][wx]||['clear'],w=L[Math.random()*L.length|0];if(w!==wx){setWx(w);say(WXS[w],'',0,3)}}}
  if((CLK.dn=(CLK.dn||0)-dt)<0){CLK.dn=1;clkDraw()}if((CLK.sv=(CLK.sv??8)-dt)<0){CLK.sv=10;shSave()}}
function clkDraw(){const e=$('wclk');if(!e)return;const h=OWN&&!OW.menu;if(e.hidden===h)e.hidden=!h;if(!h)return;const s=phone_()?`${WDN[CLK.d].slice(0,3)} ${tNice(CLK.t)}`:`${WDN[CLK.d]} ${tNice(CLK.t)}, ${WX[wx].n.toLowerCase()}`;if(e._s!==s){e._s=s;e.textContent=s}}
// how many windows have a light on: supper time is brightest, and most of town is dark by one in the morning. Stores go by their hours
const litHome=()=>{const t=CLK.t;return!OWN?.46:t<5?.09:t<7.5?.30:t<16?.22:t<22.3?.56:.26},LITK={},litOf=id=>{const m=WL_[id][0];let k=LITK[m];if(k===undefined)k=LITK[m]=/^fs|hosp|polic|nursg|assis|ems/.test(m)?.8:/^(vacnt|aband|afact|dgarg|barn|pole)/.test(m)?.015:/^(dstore|bar|bank|offic|cityh|town|court|libr|laund|restr|ffood|conv|strip|groc|super|hardw|dept|mall|autor|gasst|elem|midsc|highs|commu|chur|cath|dealer|lives|agst)$/.test(m)?-1:/fact|plant|wareh|mfgw|mshop|recyc|truck|istor|agwar|selfs|roads|pmill|chem|brew|steel|rmix|cold|lumb|foodp|print|busg|plast|parcl|weldg|flexu|tankf|scrap|boilr/.test(m)?-2:0;return k>0?k:k===-1?lwOpen(m)?.86:.07:k===-2?(CLK.t>6&&CLK.t<18?.6:.14):litHome()};
// rush hour, supper time and the middle of the night
const trafK=()=>{const t=CLK.t,w=CLK.d>0&&CLK.d<6;if(MENU)return 1;return t<5||t>=23?.3:t<6.5?.55:w&&(t<9||t>=15.5&&t<18.5)?1.2:t>=20?.6:.95};
{const s=OWN&&!MENU?wLoad():null;CLK.t=s?.clk?s.clk[0]:MNS.hr}
const pplAt=n=>{const t=CLK.t,nt=t>=22||t<6;if(!OWN||!nt)return n;return HOMEY||/Apart|Motel|Hotel/i.test(HOUSE.cat||"")?Math.max(1,n):Math.random()<.75?0:Math.min(1,n)};
/* A call has to still be burning when you get there. The pre-burn stops at its peak instead of running until the fuel is
   gone, and a small fire keeps finding the next thing to burn until somebody puts water on it. */
const hotCell=()=>{let b=-1,k=0;for(const i of L){const v=(F[i]||0)*900+(cT[i]||0)+(T[i]||0)*.4;if(v>k){k=v;b=i}}return b},cellXY=i=>[i%PX-.5,yOf(i)+.5,((i/PX|0)%PZ)-.5];
function preStep(){if(hrrS>OW.pre){warp=0;OW.pk=hrrS;return}if(hrrS>(OW.pk||0)*1.02){OW.pk=hrrS;OW.pkn=0;OW.hc=OW.pk>.02&&step%20===0?hotCell():OW.hc}else OW.pkn=(OW.pkn||0)+1;if(OW.pkn>420){if(OW.pk>.12&&hrrS>OW.pk*.35){warp=0;return}OW.pkn=0;if((OW.rl=(OW.rl||0)+1)>4){warp=0;return}feed(1.5+.3*OW.rl)}}
// light the next piece of fuel near the hottest spot
function feed(r){let h=hotCell();if(h<0)h=OW.hc??-1;if(h<0)return false;const p=cellXY(h);let b=-1,k=0;for(const i of L){if(!(cM[i]>.15)||F[i]>.1)continue;const q=cellXY(i),d=Math.hypot(q[0]-p[0],(q[1]-p[1])*.8,q[2]-p[2]);if(d>9)continue;const v=cM[i]*Math.exp(-d/3.5)*(room[i]===room[h]?1:.35);if(v>k){k=v;b=i}}if(b<0)return false;const q=cellXY(b);light(q[0],q[1],q[2],r);return true}
function wKeep(dt){if(OW.veh||BM.wf!=null||OW.ph!=='ring'&&OW.ph!=='run'||warp>0||OW.pre)return;if((OW.kp=(OW.kp||0)-dt)>0)return;OW.kp=3;if(HEADS.some(h=>h.on)||(OW.rl||0)>16||crewG>2)return;OW.pk=Math.max(OW.pk||0,hrrS);const os=rigs.some(r=>r.st==='on'&&BM.os!=null&&simT-BM.os>150);if(!os&&hrrS<Math.max(.25,OW.pk*.6)){OW.rl=(OW.rl||0)+1;feed(1.7)}}
/* ---------- the shift so far, saved in this browser ---------- */
const shCall=()=>{SHS.c++;SHS.s+=vics.filter(q=>q.st!=='in'&&q.st!=='gone'||q.st==='gone').length;SHS.n+=vics.length;SHS.g+=gallons;const f=BM.os==null?null:BM.os-OW.t0;if(f>0&&(SHS.b==null||f<SHS.b))SHS.b=f;OW.cdone=1;setTimeout(shSave,50)};
const shLine=()=>`Shift so far: ${SHS.c} ${SHS.c===1?'call':'calls'}, ${SHS.s} of ${SHS.n} people out${SHS.b!=null?`, fastest first rig ${mmss(SHS.b)}`:''}.`;
const SVK=['hr','wd','dl','sea','wx','cool','cap','fs','auto'];
function shSave(){if(!OWN||OW.menu==='home'||MENU||FGE.on)return;wSave();try{const s=wLoad();if(!s)return;const o={};for(const k of SVK)o[k]=MNS[k];localStorage.setItem('bsfl_save',JSON.stringify({v:1,at:Date.now(),s,set:o,i:OWA,w:JSON.stringify(WAD[OWA]),call:(OW.ph==='ring'||OW.ph==='run')&&!OW.cdone?{i:OWA,k:scene,n:OW.call}:null}))}catch{}}
const shLoad=()=>{try{const s=JSON.parse(localStorage.getItem('bsfl_save')||'null');return s?.v===1&&s.s?s:null}catch{return null}};
addEventListener('pagehide',()=>{if(!OW.going)shSave()});document.addEventListener('visibilitychange',()=>{if(document.hidden)shSave()});
// the map grows between updates, so the address is looked up again. One that is gone just means no call to go back to
mnGo.cont=()=>{const s=shLoad();if(!s)return mnShow('shift');{let i=s.w&&JSON.stringify(WAD[s.i])!==s.w?WAD.findIndex(q=>JSON.stringify(q)===s.w):s.w?s.i:-1;if(i<0||!WAD[i]){i=0;s.call=null}s.i=i;if(s.call)s.call.i=i}Object.assign(MNS,s.set||{});mnSave();mnLoad(s.call?'Going back to your call':'Loading your shift');try{sessionStorage.setItem('bsfl_ow',JSON.stringify(s.s));sessionStorage.setItem('bsfl_fk',s.call?s.call.k:'')}catch{}goWorld(s.call?s.call.i:s.i??0,s.call?1:0,s.call?'Going back to your call':'Loading your shift',1)};
mnGo.world=()=>{mnLoad('Starting your shift');try{for(const k of['bsfl_ow','bsfl_fk'])sessionStorage.removeItem(k)}catch{}goWorld(wPick(),0,'Starting your shift',1)};
{const e=document.createElement('div');e.id='wclk';e.hidden=true;document.body.append(e)}
