/* =====================================================================
   SIRENS AND AIR HORNS. Real recordings, one voice per rig, louder when
   you are close. Every rig has the full set. Medics have no Federal Q
   and no air horn.
   ===================================================================== */
const SNF={q:[22.6,`%%snd:q%%`,.5],pc:[9.135292,`%%snd:pc%%`,.42],wail:[4.96125,`%%snd:wail%%`,.4],yelp:[.747583,`%%snd:yelp%%`,.38],pri:[.53375,`%%snd:pri%%`,.34],man:[2.5795,`%%snd:man%%`,.4],horn:[.505333,`%%snd:horn%%`,.62]};
const SNN={wail:'Wail',yelp:'Yelp',pri:'Priority',pc:'Power Call',man:'Manual'},SND={},SNV=new Map(),isMed=r=>MDKS.includes(r.k);
function sndLoad(){if(sndLoad.d||!ac)return;sndLoad.d=1;for(const k in SNF){try{const b=atob(SNF[k][1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);SNF[k][1]='';const p=ac.decodeAudioData(u.buffer,q=>{SND[k]=q},()=>{});p?.catch?.(()=>{})}catch{}}}
// one looping voice. key is the rig and which box it is: electronic siren, Federal Q or air horn
function sndVoice(key,k,v,pan,rate=1){let s=SNV.get(key);if(s&&s.k!==k){sndStop(key);s=null}if(!s){if(!SND[k])return;const o=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter(),p=ac.createStereoPanner?ac.createStereoPanner():null;o.buffer=SND[k];o.loop=true;o.loopStart=.1;o.loopEnd=.1+SNF[k][0];f.type='lowpass';f.frequency.value=9000;g.gain.value=0;o.connect(f);f.connect(g);p?(g.connect(p),p.connect(ac.destination)):g.connect(ac.destination);o.start(0,k==='q'?.1:.1+Math.random()*Math.min(.3,SNF[k][0]*.5));s={k,o,g,f,p};SNV.set(key,s)}
  const t=ac.currentTime;s.g.gain.setTargetAtTime(v,t,k==='horn'?.02:.12);s.f.frequency.setTargetAtTime(2200+9000*Math.min(1,v*3.2),t,.2);s.p?.pan.setTargetAtTime(clamp(pan,-.85,.85),t,.15);s.o.playbackRate.setTargetAtTime(rate,t,.3);s.seen=frameN}
function sndStop(key,q){const s=SNV.get(key);if(!s)return;SNV.delete(key);const t=ac.currentTime,c=s.k==='q'&&!q;if(c)s.o.playbackRate.setTargetAtTime(.45,t,1.3);s.g.gain.cancelScheduledValues(t);s.g.gain.setTargetAtTime(0,t,c?1.1:s.k==='horn'?.03:.09);try{s.o.stop(t+(c?5:.6))}catch{}}
// what each rig runs until you pick something else
const SRD={eng:['wail',1],en2:['yelp',1],en3:['wail',1],lad:['pc',1],res:['wail',1],ten:['wail',0],tn2:['yelp',0],bc:['yelp',0],med:['wail',0],me2:['yelp',0],me3:['wail',0],en4:['yelp',1],sq3:['pc',1],bru:['yelp',0],f17:['wail',0],f18:['yelp',0],f20:['yelp',0]};
const sirK=r=>r.srn??SRD[r.k]?.[0]??'wail',sirQ=r=>!isMed(r)&&(r.fq??!!SRD[r.k]?.[1]);
function sirenTick(){if(!ac)return;const run=sound&&!paused&&!OW.menu&&!teach.on;if(run&&rigs.some(r=>r.siren||r.hrn>0||r.fqOn))sndLoad();const seen=new Set();
  if(run){const L_=rigs.filter(r=>r.st!=='away'&&(r.siren||r.fqOn||r.hrn>0)).map(r=>{const dx=r.x-orb.tx,dz=r.z-orb.tz;return{r,d:Math.hypot(dx,dz),px:(dx*Math.cos(orb.yaw)-dz*Math.sin(orb.yaw))/Math.max(60,pzF*RW*.6)}}).sort((a,b)=>a.d-b.d).slice(0,small_?3:5);
    for(const{r,d,px}of L_){const v=1/(1+(d/210)**2)/(1+(orb.z/7)**2);if(v<.012)continue;
      if(r.siren&&!(r.hold>0)){let k=sirK(r);
        // left alone, a crew works the siren: yelp close to a crossing, wail down the street
        if(r.srn==null&&r.wp){const g=r.g_||[0,0],nx=Math.abs(((g[0]+320)%640)-320),nz=Math.abs(((g[1]-124+124)%248)-124);if(k==='wail'&&nx<95&&nz<60)k='yelp'}
        const K=r.k+':e';seen.add(K);sndVoice(K,k,v*SNF[k][2],px)}
      if((r.siren&&sirQ(r)&&!(r.hold>0))||r.fqOn){const K=r.k+':q';seen.add(K);sndVoice(K,'q',v*SNF.q[2],px)}
      if(r.hrn>0&&!isMed(r)){const K=r.k+':h';seen.add(K);sndVoice(K,'horn',v*SNF.horn[2],px)}}}
  for(const k of[...SNV.keys()])if(!seen.has(k))sndStop(k,!run)}
function sirStep(dt){for(const r of rigs){if(r.hrn>0)r.hrn-=dt;if(r.siren&&!(r.hold>0)&&r.srn==null&&!isMed(r)&&(r.wp||r.st==='go')&&(r.hn=(r.hn??rnd(9,4))-dt)<0){r.hn=rnd(17,8);r.hrn=rnd(1.3,.7)}}}
function sirPick(r,k){audio();sndLoad();if(k==='off'){r.siren=false;r.fqOn=false;r.fq=false}else if(k==='q'){if(isMed(r))return;const on=!(r.fqOn||r.siren&&sirQ(r));r.fq=on;r.fqOn=on&&!r.siren}else if(k==='horn'){if(isMed(r))return;r.hrn=1.1}else{if(r.siren&&sirK(r)===k){r.siren=false;r.fqOn=r.fq&&!isMed(r)&&r.fqOn}else{if(!r.siren&&r.fq==null)r.fq=!!r.fqOn;r.srn=k;r.siren=true;r.lights=true}}sirenTick();crewUI()}
const sirTab=(r,B)=>[...Object.keys(SNN).map(k=>B('s_'+k,SNN[k],{ind:r.siren&&sirK(r)===k,dis:r.st==='away',f:()=>sirPick(r,k)})),...(isMed(r)?[]:[B('s_q','Federal Q',{ind:!!(r.fqOn||r.siren&&sirQ(r)),dis:r.st==='away',f:()=>sirPick(r,'q')}),B('s_horn','Air horn',{dis:r.st==='away',f:()=>sirPick(r,'horn')})]),B('s_off','All off',{dis:!r.siren&&!r.fqOn,f:()=>sirPick(r,'off')})];
