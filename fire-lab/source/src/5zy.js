/* =====================================================================
   PANELS YOU CAN SEE THROUGH AND PUT AWAY
   ===================================================================== */
const UIO=[[1,'.8'],[2,'.6'],[0,'.96']],uiPz=()=>document.documentElement.style.setProperty('--pz',(UIO.find(q=>q[0]===MNS.ui)||UIO[0])[1]);
const barTog=v=>{const o=document.body.classList.toggle('nobar',v);cvBar();dockSync();return o};
function bareTog(v){const o=document.body.classList.toggle('bare',v);$('uiH').hidden=!o;dockSync()}
function dockSync(){const a=$('dkB'),b=$('dkA');if(a){a.textContent=document.body.classList.contains('nobar')?'Show buttons':'Hide buttons'}if(b)b.textContent='Hide all'}
{const e=document.createElement('button');e.id='uiH';e.hidden=true;e.textContent='Show menus';e.onclick=()=>bareTog(false);document.body.append(e);
 $('hideB').onclick=()=>bareTog();
 const D=document.querySelector('.dockB');for(const[i,n,f]of[['dkB','Hide buttons',()=>barTog()],['dkA','Hide all',()=>bareTog(true)]]){const b=document.createElement('button');b.id=i;b.textContent=n;b.onclick=f;D.append(b)}
 // a hide button on every card that pops up. The card is redrawn a lot, so the button is put back each time.
 const put=(id,n,f)=>{const p=$(id);if(!p)return;const go=()=>{if(p.querySelector(':scope>.hxb')||!p.firstChild)return;const b=document.createElement('button');b.className='hxb';b.textContent=n;b.setAttribute('aria-label',`${n} this card`);b.onclick=e=>{e.stopPropagation();f(p)};p.prepend(b)};new MutationObserver(go).observe(p,{childList:true});go()};
 put('n9','Hide',p=>{p.hidden=true;say(OW.ph==='ring'?'Tap Dispatch to bring the call back.':'Call card hidden.','',0,1)});
 put('owD','Hide',p=>{p.hidden=true});
 const c=$('cdn'),h=document.createElement('button');h.className='hxb';h.textContent='Hide';h.onclick=()=>{const s=c.classList.toggle('slim');h.textContent=s?'Show':'Hide'};c.append(h);
 const r=$('radio');if(r){r.addEventListener('click',()=>{r.classList.add('hxd')});new MutationObserver(()=>r.classList.remove('hxd')).observe(r,{childList:true,characterData:true,subtree:true})}
 new ResizeObserver(()=>document.documentElement.style.setProperty('--cph',$('cp').hidden?'0px':$('cp').offsetHeight+'px')).observe($('cp'));$('stTop').insertBefore($('wclk'),$('clock'));
 const s=document.createElement('style');s.textContent=`
:root{--pz:.8}body.ow,body.cmdv{--gl:rgb(20 22 24/var(--pz))}
#cp,body.cmdv #crew,#cdn,#n9,#cvH,body.cmdv #cvB button,#owB button,#radio{background:rgb(20 22 24/var(--pz))}#hst,#owD,body.ow #cmd{background:rgb(20 22 24/calc(var(--pz)*.5 + .5))}#may{background:rgb(34 14 12/calc(var(--pz)*.5 + .45))}
#cp,body.cmdv #crew,#owB,#cvB,#cdn,#n9,body.ow #left{text-shadow:0 1px 2px #000b}#cp [aria-pressed=true],#crew [aria-pressed=true],#cvB [aria-pressed=true],#owB .wt,#cp .arm,#crew .cm[aria-pressed=true]{text-shadow:none}
#cp .gd button{background:#ffffff14;border-color:#ffffff42}#cp .gd button:hover:not([aria-disabled]){background:#ffffff2b;border-color:#ffffff80}#cp .gd [aria-disabled]{border-color:#ffffff1f;background:repeating-linear-gradient(135deg,#ffffff0a 0 5px,transparent 5px 10px);color:#90969a}
#cp .gd .arm{background:#f0c419;border-color:#f0c419}#cp .gd .gob{background:var(--red);border-color:var(--red)}
body.cmdv #crew>button{background:#ffffff12;border-color:#ffffff2e}body.cmdv #crew .mens button{background:#ffffff0d;border-color:#ffffff26}body.cmdv #crew>.cm{border-color:#f0c419}body.cmdv #crew .mens button[aria-pressed=true],body.cmdv #crew>button[aria-pressed=true]{background:#f1f2f0;color:#141617}body.cmdv #crew>.go{background:var(--red);border-color:var(--red)}
#wclk{font-size:14.500px;color:#c3c7c6;font-variant-numeric:tabular-nums;white-space:nowrap}#wclk[hidden]{display:none}body.cmdv #stTop{gap:10px}
.hxb{position:absolute;right:8px;top:8px;min-height:32px!important;padding:0 10px!important;font-size:14px!important;font-weight:500!important;width:auto!important;background:#ffffff14!important;border:1px solid #ffffff3d!important;color:#e6e8e6!important;border-radius:3px;z-index:1}.hxb:hover{background:#ffffff2b!important}
#n9 h3,#owD h3{padding-right:64px}.hxd{display:none!important}
#cdn .hxb{position:static;margin-top:5px;width:100%!important}#cdn.slim>i,#cdn.slim small,#cdn.slim #cdN{display:none}#cdn.slim{width:auto;display:flex;align-items:center;gap:12px;padding:5px 6px 5px 12px}#cdn.slim div{gap:10px}#cdn.slim b{font-size:20px}#cdn.slim .hxb{margin:0;width:auto!important}
body #may{padding:8px 10px 8px 14px;z-index:5}body #may .mh{display:flex;align-items:center;gap:7px}body #may .mt{flex:1;min-width:0}body #may h3{margin:0;display:flex;justify-content:flex-start;gap:9px;font-size:24px;line-height:1.05}body #may h3 b{font-variant-numeric:tabular-nums;color:#fff;font-weight:600}body #may p{margin:1px 0 0;font-size:15px;line-height:1.2;color:#e3d2cf;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
body #may .mh button{flex:none;min-height:38px;padding:0 12px;font-size:15px;font-weight:600;border-radius:3px;background:#ffffff14;border:1px solid #ffffff4d;color:#f1f2f0}body #may .mh .na{background:var(--red);border-color:var(--red);color:#fff}body #may .na[hidden],body #may .mb[hidden]{display:none}body #may .mb{margin-top:7px;padding-top:6px;border-top:1px solid #ffffff2b}body #may dl{margin:0;font-size:15.5px;grid-template-columns:66px 1fr}body #may ol{margin:6px 0 8px;font-size:14.5px}body #may .two button{min-height:42px;font-size:14px}
body.cmdv #crew>.red{background:var(--red);border-color:var(--red)}body #may.nw{animation:mayf .5s 6 alternate}@keyframes mayf{to{border-color:#fff;background:#6d1710}}@media(prefers-reduced-motion:reduce){body #may.nw{animation:none}}
@media(max-width:1099px){body #may{left:52px;right:6px;top:149px;width:auto;transform:none;padding:5px 6px 5px 10px;border-width:1.5px}body #may h3{font-size:19px;gap:7px}body #may p{font-size:13.5px}body #may .mh{gap:5px}body #may .mh button{min-height:38px;padding:0 10px;font-size:14px}body #may .mb{margin-top:5px;padding-top:5px}body #may dl{font-size:14px;grid-template-columns:58px 1fr;gap:0 8px}body #may ol{margin:4px 0 6px;font-size:13px;gap:0 10px}body #may li::before{width:7px;height:7px;margin-right:4px}body #may .two{grid-template-columns:1fr 1fr;gap:4px}body #may .two button{min-height:38px;font-size:14px}
body.mday #clrC{display:none!important}}
@media(max-width:1099px) and (max-height:500px){body #may{left:auto;right:6px;top:51px;width:min(440px,58vw);padding:3px 5px 3px 9px}body #may h3{font-size:17px}body #may p{font-size:13px}body #may .mh button{min-height:36px}body #may .two{grid-template-columns:repeat(4,1fr)}body #may .two button{font-size:13px;padding:0 3px;line-height:1.05}}
body.nobar #owB,body.nobar #boxB{display:none!important}body.nobar #cvB>*:not(.kp){display:none!important}
body.bare #left,body.bare #right,body.bare #cp,body.bare #crew,body.bare #owB,body.bare #cvB,body.bare #cdn,body.bare #pins,body.bare #tags,body.bare #boxB,body.bare #flB,body.bare #camSeg,body.bare #quick{display:none!important}
#uiH{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:6;background:rgb(20 22 24/.72);border:1px solid #ffffff4d;min-height:42px;padding:0 16px;font-size:16px}#uiH[hidden],body.menu #uiH{display:none!important}
#radio{cursor:pointer;pointer-events:auto}
#dkB,#dkA{display:none}
.sf{border-top:1px solid #ffffff26;padding-top:8px;font-size:15px;color:#b9bebd}
@media(min-width:1100px){body.cmdv #crew{max-height:max(160px,calc(100% - var(--cph,0px) - 186px))}body.ow.cmdv #crew{max-height:max(160px,calc(100% - var(--cph,0px) - 124px))}}
@media(max-width:1099px){body.bare #radio{bottom:calc(70px + env(safe-area-inset-bottom,0px))!important}#cdn:not([data-s=done]):not([data-s=hold]) #cdH{display:none}body.qt #stageT,body.qt #clock,body.qt #stTop i{display:none}body.nobar #camSeg,body.nobar #quick{display:none!important}body.cmdv .dockB{grid-template-columns:repeat(4,1fr)}body.cmdv #dkB,body.cmdv #dkA{display:block}body.cmdv .dockB button{font-size:15px!important}#wclk{font-size:14px}
 #left #cp .gd button{background:#ffffff14}#cdn .hxb,#cdn.slim .hxb{margin:0;width:auto!important;border-width:0 0 0 1px!important;border-radius:0;min-height:36px!important}#cdn.slim{padding:0 0 0 11px}
 #crew button{background:#ffffff12;border-color:#ffffff2e}}
`;document.head.append(s);uiPz()}
