/* =====================================================================
   THE SANDBOX IN PLAY. The tools work on whatever building you tap, not
   only the one the last call was at. One building at a time is built to
   burn on the inside, so tapping another one gets that one ready, keeps
   the view, the floor and the tool you had, and then does what you
   tapped. Hose lines, the can, extinguishers, ladders, fans and bags are
   the crews' job out here, so those stay in Training and the Fire Lab.
   ===================================================================== */
const SBNO=/^(h1|h2|can|xt|lad|ppv|bag)$/,SBTP=/^(flare|place|cov|vic)$/,sbList=()=>OWN?TOOLS.filter(t=>!SBNO.test(t.id)):TOOLS;
{const s=document.createElement('style');s.textContent=['h1','h2','can','xt','lad','ppv','bag'].map(k=>`body.ow #tools button[data-t=${k}]`).join()+'{display:none!important}@media(min-width:1100px){body.ow:not(.cmdv):not(.menu) #cdn{right:352px}}@media(max-width:1099px){body.ow #pullc{right:auto!important;left:8px!important;top:150px!important}}';document.head.append(s)}
let SBF=0,SBR=null;
const sbBusy=()=>hrrS>.3||vHrr>.3||evAny();
// using a tool with nothing going on: the shift waits, and somebody calls 911 once it shows
const sbMark=()=>{if(OWN&&OW.ph==='quiet'&&!OW.self){OW.self=.01;OW.veh=false}};
// is the tap on some other building, in front of the one that is ready?
function sbOther(o,d,h){if(!OWN||OW.menu||crewOn||tool==='look')return null;const n=inAt(o,d);if(n&&n.t<Math.min(h&&!h.ex&&!h.ground&&!h.tr&&!h.ev?h.t:1e9,flAt(o,d)<0?1e9:flAt.t))return n;return!OW.rdy&&OW.ph==='quiet'&&h&&(h.a||h.g)&&CALLQ?{q:CALLQ,i:Math.max(0,flCur()),again:1}:null}
function sbGo(n){const q=n.q,nm=KTY[WL_[q.id][0]].n;if(n.st)return say(`${nm} is yours. The tools work on every other building.`,'',0,2);
  if(OW.ph==='back')return say('Crews are still picking up. Try again when they are back in service.','',0,3);
  {const b=OBL.find(b=>b.q===q);if(b&&obTool(b))return}
  if(OW.ph!=='quiet'){if(tool==='flare'){const e=[...EV,...expo].find(e=>e.g&&e.g.kit===q);if(e){if(e.p){for(const p of e.p.slice(0,2)){p.T=330;p.W=0;p.F=.4}exDirty=true}else evIgnite(e);return say(`Ignited the ${nm.toLowerCase()}.`,'',0,2)}}return say(`A call is running, so the tools stay on the building in this call. ${tool==='flare'?'That one is too far away to light.':'Ignite also works on the ones next to it.'}`,'',0,4)}
  if(sbBusy()&&!n.again)return say(`Something is still burning at ${wname(WAD[OWA])}. Finish that one first.`,'',0,4);
  let i=q.adr;if(i==null){i=wNear(q);if(i<0)return say('No road close enough to that one. Pick another building.','',0,3);if(tool!=='flare')return say(`That ${nm.toLowerCase()} only takes Ignite. Use the other tools on a building with an address.`,'',0,4);try{sessionStorage.setItem('bsfl_kb',q.bi)}catch{}return wForce('out',i)}
  const op=PKB&&PKB.q===q?PKB.i:n.again&&camM==='lab'?n.i:null;SBF=op||0;try{sessionStorage.setItem('bsfl_sb',JSON.stringify({t:tool,it:item,lq:liq,vk:vicK,cv:covK,cm:cutMode,x:ptr.x,y:ptr.y,z:orb.z,pit:orb.pit,ty:orb.ty,fl:op}))}catch{}goWorld(i,0,`Getting ${wname(WAD[i])} ready`)}
// one tap with the tool in hand
function sbRun(){rayD=ray()[1];hit=cast(eye,rayD,RAYM,{vic:true});if(tool==='vic'){if(vicK==='rm'&&hit?.vic){const q=hit.vic;dropVic(q);say(`Patient ${q.id} removed.`)}else{hit=cast(eye,rayD,RAYM);useVic()}trayFor(TL());return}
  if(hit?.vic||!hit)hit=cast(eye,rayD,RAYM);sbMark();if(tool==='cov')return tapCover();ptr.on=true;chop=0;if(tool==='flare')useFlare();else if(tool==='place')usePlace();else if(tool==='hook')useHook();ptr.on=false}
// the building is ready: put everything back the way it was and finish the tap
function sbBack(s){let B=null;try{B=JSON.parse(sessionStorage.getItem('bsfl_sb')||'null');sessionStorage.removeItem('bsfl_sb')}catch{}if(!B)return;
  if(s?.cam){const p=wF(s.cam[0],s.cam[1]);orb.tx=clamp(p[0]-WO[0],BNX[0],BNX[1]);orb.tz=clamp(p[1]-WO[1],BNX[2],BNX[3]);orb.yaw=s.cam[3]-Math.atan2(wLoc.s,wLoc.c)}Object.assign(orb,{z:B.z,pit:B.pit,ty:B.ty});lookQ=null;CV.fol=null;CV.roof='on';CV.rt=0;crewMode(false);item=B.it;liq=B.lq;vicK=B.vk;covK=B.cv;cutMode=B.cm;pick(B.t,true);OW.self=.01;OW.veh=false;
  if(B.fl!=null)flGo(Math.min(B.fl,FLVS.length-1));else setCam('out',true);SBR={...B,w:1.1};say(`${wname(WAD[OWA])} is ready. ${/^(k12|saw)$/.test(B.t)?'Pull the starter, then cut.':B.t==='pour'?'Drag on a floor to pour.':B.t==='dg'?'Hold on the target to flow.':'The tools work here now.'}`,'',0,4)}
function sbTick(dt){if(!SBR||(SBR.w-=dt)>0)return;const B=SBR;SBR=null;if(tool!==B.t||!(SBTP.test(B.t)||B.t==='hook'))return;const x=ptr.x,y=ptr.y;ptr.x=B.x;ptr.y=B.y;camera(0);sbRun();ptr.x=x;ptr.y=y;ptr.seen=false}
