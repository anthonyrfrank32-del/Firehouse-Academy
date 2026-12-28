/* =====================================================================
   THE LOADER. Shows a dark screen before anything heavy runs, starts the
   game, and starts it over with another building without ever reloading
   the page. If the graphics card gives up it brings the game back lighter
   and says so, instead of leaving a white window.
   ===================================================================== */
(()=>{'use strict';
const W=window,D=document,L=D.getElementById('ldr'),RAF0=W.requestAnimationFrame.bind(W),keep=new Set([L,...D.body.querySelectorAll(':scope>script')]);
const H0=[...D.body.children].filter(e=>!keep.has(e)).map(e=>e.outerHTML).join('\n'),C0=D.body.className,HN=new Set(D.head.children);
// storage that still works when the browser blocks it
const box=n=>{let r=null;try{r=W[n];r.getItem('x')}catch{r=null}const m={};return{getItem(k){try{const v=r&&r.getItem(k);if(v!=null)return v}catch{}return k in m?m[k]:null},setItem(k,v){m[k]=String(v);try{r&&r.setItem(k,v)}catch{try{r.removeItem(k)}catch{}}},removeItem(k){delete m[k];try{r&&r.removeItem(k)}catch{}}}};
const SS=box('sessionStorage'),LS=box('localStorage'),two=f=>{let d=0;const g=()=>{if(!d){d=1;f()}};RAF0(()=>RAF0(g));W.setTimeout(g,250)};
let E=null,N=0,lost=[],why='',AU=false;
const gpu=()=>{try{const g=D.createElement('canvas').getContext('webgl2');if(!g)return'no WebGL 2';const x=g.getExtension('WEBGL_debug_renderer_info'),s=g.getParameter(x?x.UNMASKED_RENDERER_WEBGL:g.RENDERER);g.getExtension('WEBGL_lose_context')?.loseContext();return s}catch(e){return'unknown'}};
const say=t=>{D.getElementById('ldT').textContent=t};
function up(msg,snap){L.className='';D.getElementById('ldF').hidden=true;say(msg||'Loading');D.getElementById('ldB').style.backgroundImage=snap?`url(${snap})`:'';L.hidden=false}
// something went wrong and it can't fix itself: say what, and give a report to send
function fail(h,p,err){const F=D.getElementById('ldF');L.hidden=false;L.className='bad';F.hidden=false;D.getElementById('ldH').textContent=h;D.getElementById('ldP').textContent=p;const r=[D.getElementById('mnV')?.textContent.split('.').slice(0,2).join('.')||'Project Fireground',h,String(err&&err.stack||err||why||'').slice(0,900),gpu(),navigator.userAgent,`${innerWidth}x${innerHeight} at ${devicePixelRatio}`,'starts '+N+', card resets '+lost.length].join('\n');D.getElementById('ldR').textContent=r;D.getElementById('ldC').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(r);b.textContent='Copied'}catch{D.getElementById('ldR').hidden=false;b.textContent='Copy the text below'}};D.getElementById('ldA').onclick=()=>{lost=[];up('Loading');start({k:'house',then:'menu'})}}
// everything the game hangs on the window or the page is remembered, so it can all come off again
const add0=EventTarget.prototype.addEventListener;EventTarget.prototype.addEventListener=function(t,f,o){const x=this??W;if(E&&!E.dead&&(x===W||x===D||x===D.body||x===D.documentElement||x===W.visualViewport||W.MediaQueryList&&x instanceof MediaQueryList))E.offs.push([x,t,f,o]);return add0.call(x,t,f,o)};
async function start(go){const e=E={dead:false,offs:[],obs:[],go,n:++N,au:AU,lite:Math.min(2,+(LS.getItem('bsfl_lite')||0)),say,again,
    tick:()=>new Promise(r=>two(()=>{if(!e.dead)r()})),ready:()=>two(()=>two(()=>{if(!e.dead)L.hidden=true})),
    lost:()=>{if(e.dead)return;const t=performance.now();lost=lost.filter(q=>t-q<240000);lost.push(t);why='The graphics card stopped';const l=Math.min(2,e.lite+1);LS.setItem('bsfl_lite',l);let on=false;try{on=!!e.save?.()}catch{}if(lost.length>3)return end(()=>fail('Your graphics card keeps stopping','Close other tabs and games, update the graphics driver, and check that hardware acceleration is on in the browser settings. Then try again.'));again({k:'house',then:'menu',res:on,lost:1},'The graphics card reset. Bringing the game back with lighter graphics')}};
  const raf=f=>W.requestAnimationFrame(t=>{if(!e.dead)f(t)}),to=(f,ms,...a)=>W.setTimeout(()=>{if(!e.dead)f(...a)},ms),iv=(f,ms)=>{const i=W.setInterval(()=>{e.dead?W.clearInterval(i):f()},ms);return i};
  try{await W.__fg(e,raf,to,iv,SS,LS)}catch(x){if(e.dead)return;console.error(x);if(/webgl2/.test(x&&x.message))return L.hidden=true;fail('The game could not start','Send this report so it can be fixed.',x)}}
function end(then){const e=E;if(!e||e.dead)return then();two(()=>{if(e.dead)return;e.dead=true;try{AU=!!e.off?.()}catch{}for(const[t,k,f,o]of e.offs)t.removeEventListener(k,f,o);for(const o of e.obs)try{o.disconnect()}catch{}e.offs=[];e.obs=[];
  for(const c of[...D.head.children])if(!HN.has(c)&&c.tagName==='STYLE')c.remove();for(const c of[...D.body.children])if(!keep.has(c))c.remove();D.body.className=C0;D.body.removeAttribute('style');D.documentElement.removeAttribute('style');L.insertAdjacentHTML('beforebegin',H0);W.requestAnimationFrame=RAF0;W.WF=undefined;try{delete W.OLD}catch{}then()})}
function again(go,msg){up(msg||SS.getItem('bsfl_msg')||'Loading',SS.getItem('bsfl_snap'));end(()=>two(()=>start(go)))}
W.__fgRun=()=>two(()=>start(null));
})();
